import { sendCustomerRegistrationToGAS, sendStockistRegistrationToGAS } from '../utils/appsScriptSync';
import { Request, Response } from 'express';
import { pool } from '../config/db';

export async function registerCustomer(req: Request, res: Response): Promise<void> {
  const {
    full_name,
    phone_number,
    customer_type = 'rumah_tangga',
    zone_number = null,
    district = 'Pandeglang',
    address_text,
    landmark = '',
    lat = null,
    lng = null,
    deposit_mode = 'pinjam_galon',
    borrowed_empty_gallons = 0,
    notes = ''
  } = req.body;

  if (!full_name || !phone_number || !address_text) {
    res.status(400).json({ success: false, message: 'full_name, phone_number, dan address_text wajib diisi.' });
    return;
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    let userId: string;
    const existingUser = await client.query(
      'SELECT id FROM users WHERE phone_number = $1 LIMIT 1',
      [String(phone_number).trim()]
    );

    if (existingUser.rows.length > 0) {
      userId = existingUser.rows[0].id;
      await client.query(
        'UPDATE users SET full_name = $1, updated_at = NOW() WHERE id = $2',
        [String(full_name).trim(), userId]
      );
    } else {
      const insertedUser = await client.query(
        'INSERT INTO users (full_name, phone_number) VALUES ($1, $2) RETURNING id',
        [String(full_name).trim(), String(phone_number).trim()]
      );
      userId = insertedUser.rows[0].id;
    }

    const addrRes = await client.query(
      `INSERT INTO addresses (user_id, district, address_text, landmark, zone_number, lat, lng)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id`,
      [userId, district, address_text, landmark, zone_number, lat, lng]
    );
    const addressId = addrRes.rows[0].id;

    const profileRes = await client.query(
      `INSERT INTO customer_profiles
         (user_id, customer_type, zone_number, default_address_id, deposit_mode, borrowed_empty_gallons, notes)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       ON CONFLICT (user_id) DO UPDATE SET
         customer_type = EXCLUDED.customer_type,
         zone_number = COALESCE(EXCLUDED.zone_number, customer_profiles.zone_number),
         default_address_id = EXCLUDED.default_address_id,
         deposit_mode = EXCLUDED.deposit_mode,
         borrowed_empty_gallons = GREATEST(customer_profiles.borrowed_empty_gallons, EXCLUDED.borrowed_empty_gallons),
         notes = COALESCE(NULLIF(EXCLUDED.notes, ''), customer_profiles.notes),
         updated_at = NOW()
       RETURNING *`,
      [userId, customer_type, zone_number, addressId, deposit_mode, Number(borrowed_empty_gallons) || 0, notes]
    );

    await client.query('COMMIT');
    void sendCustomerRegistrationToGAS({ user_id: userId, address_id: addressId, full_name, phone_number, customer_type, zone_number, district, address_text, deposit_mode, borrowed_empty_gallons });
    res.status(201).json({
      success: true,
      message: 'Pendaftaran pelanggan berhasil disimpan.',
      data: { user_id: userId, address_id: addressId, profile: profileRes.rows[0] }
    });
  } catch (error: any) {
    await client.query('ROLLBACK');
    res.status(400).json({ success: false, message: error.message || 'Gagal mendaftarkan pelanggan.' });
  } finally {
    client.release();
  }
}

export async function listStockists(req: Request, res: Response): Promise<void> {
  const { zone_number, status } = req.query;
  try {
    const result = await pool.query(
      `SELECT s.*, dz.name AS zone_name,
              COALESCE(json_agg(json_build_object(
                'product_id', ss.product_id,
                'product_name', p.name,
                'variant_sku', ss.variant_sku,
                'stock_quantity', ss.stock_quantity,
                'empty_gallons_on_hand', ss.empty_gallons_on_hand,
                'reorder_level', ss.reorder_level
              )) FILTER (WHERE ss.id IS NOT NULL), '[]'::json) AS stocks
       FROM stockists s
       LEFT JOIN distribution_zones dz ON s.zone_number = dz.zone_number
       LEFT JOIN stockist_stocks ss ON s.id = ss.stockist_id
       LEFT JOIN products p ON ss.product_id = p.id
       WHERE ($1::smallint IS NULL OR s.zone_number = $1::smallint)
         AND ($2::varchar IS NULL OR s.status = $2::varchar)
       GROUP BY s.id, dz.name
       ORDER BY s.created_at DESC`,
      [zone_number ? Number(zone_number) : null, status ? String(status) : null]
    );
    res.json({ success: true, data: result.rows });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Gagal mengambil daftar stokis.' });
  }
}

export async function registerStockist(req: Request, res: Response): Promise<void> {
  const {
    stockist_name,
    owner_name,
    phone_number,
    zone_number,
    depot_id = null,
    district = '',
    address_text,
    landmark = '',
    lat,
    lng,
    initial_stocks = []
  } = req.body;

  if (!stockist_name || !owner_name || !phone_number || !zone_number || !address_text || lat === undefined || lng === undefined) {
    res.status(400).json({
      success: false,
      message: 'stockist_name, owner_name, phone_number, zone_number, address_text, lat, dan lng wajib diisi.'
    });
    return;
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    const code = `STK-Z${zone_number}-${Date.now().toString().slice(-6)}`;
    const insStockist = await client.query(
      `INSERT INTO stockists
         (stockist_code, stockist_name, owner_name, phone_number, zone_number, depot_id, district, address_text, landmark, lat, lng, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, 'pending_verification')
       RETURNING *`,
      [code, stockist_name, owner_name, phone_number, Number(zone_number), depot_id, district, address_text, landmark, Number(lat), Number(lng)]
    );
    const stockist = insStockist.rows[0];

    if (Array.isArray(initial_stocks)) {
      for (const st of initial_stocks) {
        if (!st.product_id) continue;
        const qty = Math.max(0, Number(st.stock_quantity) || 0);
        const emptyQty = Math.max(0, Number(st.empty_gallons_on_hand) || 0);
        await client.query(
          `INSERT INTO stockist_stocks
             (stockist_id, product_id, variant_sku, stock_quantity, empty_gallons_on_hand, reorder_level)
           VALUES ($1, $2, $3, $4, $5, $6)
           ON CONFLICT (stockist_id, product_id) DO UPDATE SET
             stock_quantity = stockist_stocks.stock_quantity + EXCLUDED.stock_quantity,
             empty_gallons_on_hand = stockist_stocks.empty_gallons_on_hand + EXCLUDED.empty_gallons_on_hand,
             updated_at = NOW()`,
          [stockist.id, st.product_id, st.variant_sku || null, qty, emptyQty, Number(st.reorder_level) || 5]
        );
        if (qty > 0 || emptyQty > 0) {
          await client.query(
            `INSERT INTO stockist_stock_logs
               (stockist_id, product_id, mutation_type, qty_delta, empty_gallon_delta, notes)
             VALUES ($1, $2, 'restock_in', $3, $4, 'Stok awal pendaftaran stokis')`,
            [stockist.id, st.product_id, qty, emptyQty]
          );
        }
      }
    }

    await client.query('COMMIT');
    void sendStockistRegistrationToGAS({ stockist_code: stockist.stockist_code, stockist_name: stockist.stockist_name, owner_name: stockist.owner_name, phone_number: stockist.phone_number, zone_number: stockist.zone_number, district: stockist.district, address_text: stockist.address_text, lat: stockist.lat, lng: stockist.lng, status: stockist.status });
    res.status(201).json({
      success: true,
      message: 'Pendaftaran stokis berhasil diajukan (status: pending_verification).',
      data: stockist
    });
  } catch (error: any) {
    await client.query('ROLLBACK');
    res.status(400).json({ success: false, message: error.message || 'Gagal mendaftarkan stokis.' });
  } finally {
    client.release();
  }
}

export async function updateStockistStock(req: Request, res: Response): Promise<void> {
  const { id } = req.params;
  const { product_id, mutation_type = 'restock_in', qty_delta = 0, empty_gallon_delta = 0, notes = '' } = req.body;

  if (!id || !product_id) {
    res.status(400).json({ success: false, message: 'Parameter id stokis dan product_id wajib diisi.' });
    return;
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    const stRes = await client.query('SELECT id, stockist_name FROM stockists WHERE id = $1::uuid FOR UPDATE', [id]);
    if (stRes.rows.length === 0) throw new Error('Stokis tidak ditemukan.');

    const deltaQty = Number(qty_delta) || 0;
    const deltaEmpty = Number(empty_gallon_delta) || 0;

    const upStock = await client.query(
      `INSERT INTO stockist_stocks (stockist_id, product_id, stock_quantity, empty_gallons_on_hand)
       VALUES ($1::uuid, $2::uuid, GREATEST(0, $3), GREATEST(0, $4))
       ON CONFLICT (stockist_id, product_id) DO UPDATE SET
         stock_quantity = stockist_stocks.stock_quantity + $3,
         empty_gallons_on_hand = stockist_stocks.empty_gallons_on_hand + $4,
         updated_at = NOW()
       RETURNING *`,
      [id, product_id, deltaQty, deltaEmpty]
    );

    const row = upStock.rows[0];
    if (row.stock_quantity < 0 || row.empty_gallons_on_hand < 0) {
      throw new Error('Stok produk atau galon kosong stokis tidak boleh kurang dari 0.');
    }

    await client.query(
      `INSERT INTO stockist_stock_logs
         (stockist_id, product_id, mutation_type, qty_delta, empty_gallon_delta, notes)
       VALUES ($1::uuid, $2::uuid, $3, $4, $5, $6)`,
      [id, product_id, mutation_type, deltaQty, deltaEmpty, notes]
    );

    await client.query('COMMIT');
    res.json({
      success: true,
      message: `Stok stokis ${stRes.rows[0].stockist_name} berhasil diperbarui.`,
      data: row
    });
  } catch (error: any) {
    await client.query('ROLLBACK');
    res.status(400).json({ success: false, message: error.message || 'Gagal memperbarui stok stokis.' });
  } finally {
    client.release();
  }
}
