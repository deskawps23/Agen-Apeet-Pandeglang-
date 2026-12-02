import { Request, Response } from 'express';
import { pool } from '../config/db';

export async function topUpGallonDeposit(req: Request, res: Response): Promise<void> {
  const { user_id, depot_id, coupons_to_add, package_price, payment_method = 'cash', notes = '' } = req.body;
  if (!user_id || !depot_id || !Number.isInteger(coupons_to_add) || coupons_to_add <= 0) {
    res.status(400).json({ success: false, message: 'Parameter user_id, depot_id, dan coupons_to_add (> 0) wajib diisi.' });
    return;
  }
  if (typeof package_price !== 'number' || package_price < 0) {
    res.status(400).json({ success: false, message: 'Parameter package_price wajib diisi dengan nilai valid.' });
    return;
  }
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const userRes = await client.query('SELECT id, full_name, wallet_balance FROM users WHERE id = $1', [user_id]);
    if (userRes.rows.length === 0) throw new Error('Akun pelanggan tidak ditemukan.');
    const depotRes = await client.query('SELECT id, name FROM depots WHERE id = $1', [depot_id]);
    if (depotRes.rows.length === 0) throw new Error('Depo Agen Apeet Pandeglang tidak ditemukan.');

    if (payment_method === 'wallet') {
      const currentWallet = Number(userRes.rows[0].wallet_balance);
      if (currentWallet < package_price) throw new Error('Saldo wallet tidak mencukupi.');
      await client.query('UPDATE users SET wallet_balance = wallet_balance - $1, updated_at = NOW() WHERE id = $2', [package_price, user_id]);
    }

    const depositRes = await client.query(
      `INSERT INTO gallon_deposits (user_id, depot_id, gallon_balance, updated_at)
       VALUES ($1::uuid, $2::uuid, $3::integer, NOW())
       ON CONFLICT (user_id, depot_id)
       DO UPDATE SET gallon_balance = gallon_deposits.gallon_balance + EXCLUDED.gallon_balance, updated_at = NOW()
       RETURNING id, user_id, depot_id, gallon_balance, updated_at;`,
      [user_id, depot_id, coupons_to_add]
    );
    await client.query('COMMIT');
    res.status(201).json({
      success: true,
      message: `Berhasil menambahkan ${coupons_to_add} kupon galon untuk ${userRes.rows[0].full_name}.`,
      data: { deposit: depositRes.rows[0], transaction_summary: { coupons_added: coupons_to_add, package_price, payment_method, notes } },
    });
  } catch (error: any) {
    await client.query('ROLLBACK');
    res.status(400).json({ success: false, message: error.message || 'Gagal menambah saldo kupon galon.' });
  } finally {
    client.release();
  }
}

export async function getGallonDepositBalance(req: Request, res: Response): Promise<void> {
  const { user_id, depot_id } = req.query;
  if (!user_id || !depot_id) {
    res.status(400).json({ success: false, message: 'Query parameter user_id dan depot_id wajib diisi.' });
    return;
  }
  try {
    const result = await pool.query(
      `SELECT gd.id, gd.user_id, u.full_name, gd.depot_id, d.name AS depot_name,
              COALESCE(gd.gallon_balance, 0) AS gallon_balance, gd.updated_at
       FROM users u CROSS JOIN depots d
       LEFT JOIN gallon_deposits gd ON gd.user_id = u.id AND gd.depot_id = d.id
       WHERE u.id = $1::uuid AND d.id = $2::uuid;`,
      [user_id, depot_id]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ success: false, message: 'Data pelanggan atau depo tidak ditemukan.' });
      return;
    }
    res.json({ success: true, data: result.rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Gagal memeriksa saldo kupon galon.' });
  }
}

export async function getGallonDepositLogs(req: Request, res: Response): Promise<void> {
  const { user_id, depot_id, mutation_type, limit = '20', offset = '0' } = req.query;
  if (!user_id) {
    res.status(400).json({ success: false, message: 'Query parameter user_id wajib diisi.' });
    return;
  }
  const parsedLimit = Math.min(Math.max(parseInt(String(limit), 10) || 20, 1), 100);
  const parsedOffset = Math.max(parseInt(String(offset), 10) || 0, 0);
  const allowed = ['topup', 'order_usage', 'order_refund', 'admin_adjustment'];
  const normType = typeof mutation_type === 'string' && allowed.includes(mutation_type) ? mutation_type : null;

  try {
    const [logsRes, countRes] = await Promise.all([
      pool.query(
        `SELECT gdl.id, gdl.user_id, u.full_name AS customer_name, u.phone_number, gdl.depot_id, d.name AS depot_name,
                gdl.order_id, o.order_number, gdl.mutation_type, gdl.coupon_delta, gdl.balance_before, gdl.balance_after,
                gdl.notes, gdl.created_at, TO_CHAR(gdl.created_at AT TIME ZONE 'Asia/Jakarta', 'YYYY-MM-DD HH24:MI:SS') AS created_at_wib
         FROM gallon_deposit_logs gdl
         JOIN users u ON gdl.user_id = u.id
         JOIN depots d ON gdl.depot_id = d.id
         LEFT JOIN orders o ON gdl.order_id = o.id
         WHERE gdl.user_id = $1::uuid AND ($2::uuid IS NULL OR gdl.depot_id = $2::uuid) AND ($3::varchar IS NULL OR gdl.mutation_type = $3::varchar)
         ORDER BY gdl.created_at DESC LIMIT $4 OFFSET $5;`,
        [String(user_id), depot_id ? String(depot_id) : null, normType, parsedLimit, parsedOffset]
      ),
      pool.query(
        `SELECT COUNT(*)::int AS total_records FROM gallon_deposit_logs
         WHERE user_id = $1::uuid AND ($2::uuid IS NULL OR depot_id = $2::uuid) AND ($3::varchar IS NULL OR mutation_type = $3::varchar);`,
        [String(user_id), depot_id ? String(depot_id) : null, normType]
      ),
    ]);
    res.json({ success: true, data: logsRes.rows, pagination: { total: countRes.rows[0]?.total_records ?? 0, limit: parsedLimit, offset: parsedOffset } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Gagal mengambil histori mutasi kupon galon.' });
  }
}
