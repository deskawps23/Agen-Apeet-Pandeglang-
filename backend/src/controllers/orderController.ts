import { sendOrderCreatedToGAS } from '../utils/appsScriptSync';
import { Request, Response } from 'express';
import { pool } from '../config/db';

export async function listOrders(req: Request, res: Response): Promise<void> {
  const { depot_id, status, district } = req.query;
  try {
    const result = await pool.query(
      `SELECT o.id, o.order_number, o.depot_id, o.user_id, cust.full_name AS customer_name, cust.phone_number AS customer_phone,
              o.courier_id, cour.full_name AS courier_name, o.assigned_at, o.status, o.payment_method, o.payment_status,
              o.subtotal, o.delivery_fee, o.penalty_fee, o.total_amount, o.courier_notes, o.created_at,
              COALESCE(addr.district, 'Pandeglang') AS district, COALESCE(addr.address_text, '') AS address_text, COALESCE(addr.landmark, '') AS landmark,
              COALESCE(json_agg(json_build_object('product_id', oi.product_id, 'product_name', p.name, 'quantity', oi.quantity, 'empty_gallons_expected', oi.empty_gallons_expected)) FILTER (WHERE oi.id IS NOT NULL), '[]'::json) AS items,
              COALESCE(SUM(oi.empty_gallons_expected), 0)::int AS total_empty_gallons_expected
       FROM orders o
       JOIN users cust ON o.user_id = cust.id
       LEFT JOIN users cour ON o.courier_id = cour.id
       LEFT JOIN addresses addr ON o.address_id = addr.id
       LEFT JOIN order_items oi ON o.id = oi.order_id
       LEFT JOIN products p ON oi.product_id = p.id
       WHERE ($1::uuid IS NULL OR o.depot_id = $1::uuid)
         AND ($2::varchar IS NULL OR o.status = $2::varchar)
         AND ($3::varchar IS NULL OR LOWER(COALESCE(addr.district, '')) = LOWER($3::varchar))
       GROUP BY o.id, cust.full_name, cust.phone_number, cour.full_name, addr.district, addr.address_text, addr.landmark
       ORDER BY o.created_at DESC;`,
      [depot_id ? String(depot_id) : null, status ? String(status) : null, district && String(district) !== 'Semua' ? String(district) : null]
    );
    res.json({ success: true, data: result.rows });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Gagal mengambil daftar pesanan.' });
  }
}

export async function createOrder(req: Request, res: Response): Promise<void> {
  const { user_id, depot_id, address_id, delivery_type = 'instant', scheduled_for = null, payment_method, courier_notes = '', items } = req.body;
  if (!user_id || !depot_id || !address_id || !payment_method || !Array.isArray(items) || items.length === 0) {
    res.status(400).json({ success: false, message: 'Data pesanan tidak lengkap.' });
    return;
  }
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const depotRes = await client.query('SELECT delivery_fee, is_open FROM depots WHERE id = $1', [depot_id]);
    if (depotRes.rows.length === 0 || !depotRes.rows[0].is_open) throw new Error('Depo tidak ditemukan atau tutup.');
    const deliveryFee = Number(depotRes.rows[0].delivery_fee);

    let subtotal = 0, totalPenaltyFee = 0, totalRefillRequested = 0;
    const preparedItems: any[] = [];
    for (const item of items) {
      const prodRes = await client.query('SELECT id, name, category, price, empty_gallon_required, empty_gallon_penalty, stock_quantity FROM products WHERE id = $1', [item.product_id]);
      if (prodRes.rows.length === 0) throw new Error(`Produk ${item.product_id} tidak ditemukan.`);
      const product = prodRes.rows[0];
      if (product.stock_quantity < item.quantity) throw new Error(`Stok ${product.name} tidak mencukupi.`);
      const isCoupon = payment_method === 'gallon_deposit' && product.category === 'refill';
      if (isCoupon) totalRefillRequested += item.quantity;
      const unitPrice = isCoupon ? 0 : Number(product.price);
      const expectedEmpty = product.empty_gallon_required ? Math.min(item.empty_gallons_to_return, item.quantity) : 0;
      const itemPenalty = product.empty_gallon_required ? Math.max(0, item.quantity - expectedEmpty) * Number(product.empty_gallon_penalty) : 0;
      const lineTotal = unitPrice * item.quantity + itemPenalty;
      subtotal += unitPrice * item.quantity;
      totalPenaltyFee += itemPenalty;
      preparedItems.push({ product_id: product.id, name: product.name, quantity: item.quantity, unit_price: unitPrice, empty_gallons_expected: expectedEmpty, line_total: lineTotal });
    }

    if (payment_method === 'gallon_deposit' && totalRefillRequested > 0) {
      const depRes = await client.query('SELECT gallon_balance FROM gallon_deposits WHERE user_id = $1 AND depot_id = $2', [user_id, depot_id]);
      const bal = depRes.rows.length > 0 ? Number(depRes.rows[0].gallon_balance) : 0;
      if (bal < totalRefillRequested) throw new Error(`Saldo kupon tidak mencukupi (tersedia: ${bal}, butuh: ${totalRefillRequested}).`);
    }

    const totalAmount = subtotal + deliveryFee + totalPenaltyFee;
    const orderNumber = `APT-PDG-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(100 + Math.random() * 900)}`;
    const orderInsert = await client.query(
      `INSERT INTO orders (order_number, user_id, depot_id, address_id, delivery_type, scheduled_for, payment_method, payment_status, subtotal, delivery_fee, penalty_fee, total_amount, status, courier_notes)
       VALUES ($1, $2, $3, $4, $5, $6, $7, 'unpaid', $8, $9, $10, $11, 'pending', $12) RETURNING *`,
      [orderNumber, user_id, depot_id, address_id, delivery_type, scheduled_for, payment_method, subtotal, deliveryFee, totalPenaltyFee, totalAmount, courier_notes]
    );
    const createdOrder = orderInsert.rows[0];
    for (const p of preparedItems) {
      await client.query(
        'INSERT INTO order_items (order_id, product_id, quantity, unit_price, empty_gallons_expected, empty_gallons_collected, line_total) VALUES ($1, $2, $3, $4, $5, 0, $6)',
        [createdOrder.id, p.product_id, p.quantity, p.unit_price, p.empty_gallons_expected, p.line_total]
      );
    }
    await client.query('COMMIT');
    void sendOrderCreatedToGAS({ order_id: createdOrder.id, order_number: createdOrder.order_number, user_id, depot_id, address_id, payment_method, subtotal, delivery_fee: deliveryFee, penalty_fee: totalPenaltyFee, total_amount: totalAmount, items: preparedItems });
    res.status(201).json({ success: true, message: 'Pesanan berhasil dibuat.', data: { ...createdOrder, items: preparedItems } });
  } catch (error: any) {
    await client.query('ROLLBACK');
    res.status(400).json({ success: false, message: error.message || 'Gagal membuat pesanan.' });
  } finally {
    client.release();
  }
}

export async function updateOrderStatusByCourier(req: Request, res: Response): Promise<void> {
  const { id } = req.params;
  const { status, proof_photo_url, collected_gallons } = req.body;
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    if (Array.isArray(collected_gallons)) {
      for (const cg of collected_gallons) {
        await client.query('UPDATE order_items SET empty_gallons_collected = $1 WHERE order_id = $2 AND product_id = $3', [cg.empty_gallons_collected, id, cg.product_id]);
      }
    }
    const paymentStatus = status === 'completed' ? 'paid' : null;
    const result = await client.query(
      'UPDATE orders SET status = $1, proof_photo_url = COALESCE($2, proof_photo_url), payment_status = COALESCE($3, payment_status) WHERE id = $4 RETURNING *;',
      [status, proof_photo_url || null, paymentStatus, id]
    );
    if (result.rows.length === 0) throw new Error('Pesanan tidak ditemukan.');
    await client.query('COMMIT');
    res.json({ success: true, message: `Status diperbarui menjadi ${status}.`, data: result.rows[0] });
  } catch (error: any) {
    await client.query('ROLLBACK');
    res.status(400).json({ success: false, message: error.message || 'Gagal memperbarui status.' });
  } finally {
    client.release();
  }
}

export async function assignCourierToOrder(req: Request, res: Response): Promise<void> {
  const { id } = req.params;
  const { courier_id } = req.body;
  if (!id || !courier_id) {
    res.status(400).json({ success: false, message: 'Parameter id dan courier_id wajib diisi.' });
    return;
  }
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const orderRes = await client.query('SELECT id, order_number, status FROM orders WHERE id = $1::uuid FOR UPDATE', [id]);
    if (orderRes.rows.length === 0) throw new Error('Pesanan tidak ditemukan.');
    if (['cancelled', 'completed'].includes(orderRes.rows[0].status)) throw new Error('Pesanan selesai/batal tidak bisa ditugaskan.');
    const courRes = await client.query('SELECT id, full_name, phone_number FROM users WHERE id = $1::uuid', [courier_id]);
    if (courRes.rows.length === 0) throw new Error('Data kurir tidak ditemukan.');
    const upd = await client.query(
      `UPDATE orders SET courier_id = $1::uuid, assigned_at = NOW(), updated_at = NOW() WHERE id = $2::uuid
       RETURNING id, order_number, depot_id, courier_id, status, assigned_at, updated_at;`,
      [courier_id, id]
    );
    await client.query('COMMIT');
    res.json({ success: true, message: `Kurir ${courRes.rows[0].full_name} berhasil ditugaskan.`, data: { ...upd.rows[0], courier: courRes.rows[0] } });
  } catch (error: any) {
    await client.query('ROLLBACK');
    res.status(400).json({ success: false, message: error.message || 'Gagal menetapkan kurir.' });
  } finally {
    client.release();
  }
}

export async function getLastOrder(req: Request, res: Response): Promise<void> {
  const { user_id } = req.query;
  try {
    const orderRes = await pool.query(
      `SELECT o.*, json_agg(json_build_object('product_id', oi.product_id, 'product_name', p.name, 'quantity', oi.quantity, 'empty_gallons_expected', oi.empty_gallons_expected)) AS items
       FROM orders o JOIN order_items oi ON o.id = oi.order_id JOIN products p ON oi.product_id = p.id
       WHERE o.user_id = $1 AND o.status = 'completed' GROUP BY o.id ORDER BY o.completed_at DESC LIMIT 1`,
      [user_id]
    );
    if (orderRes.rows.length === 0) {
      res.status(404).json({ success: false, message: 'Belum ada riwayat pesanan.' });
      return;
    }
    res.json({ success: true, data: orderRes.rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Gagal mengambil pesanan terakhir.' });
  }
}
