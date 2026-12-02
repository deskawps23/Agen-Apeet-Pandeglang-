import { Request, Response } from 'express';
import { pool } from '../config/db';

export async function getActiveCouriers(req: Request, res: Response): Promise<void> {
  const { depot_id } = req.query;
  try {
    const result = await pool.query(
      `SELECT u.id, u.full_name, u.phone_number, u.role, COALESCE(u.is_active, TRUE) AS is_active,
              COUNT(o.id) FILTER (WHERE o.status IN ('pending', 'on_delivery') AND ($1::uuid IS NULL OR o.depot_id = $1::uuid))::int AS active_orders_count,
              COUNT(o.id) FILTER (WHERE o.status = 'pending' AND ($1::uuid IS NULL OR o.depot_id = $1::uuid))::int AS pending_orders_count,
              COUNT(o.id) FILTER (WHERE o.status = 'on_delivery' AND ($1::uuid IS NULL OR o.depot_id = $1::uuid))::int AS on_delivery_orders_count,
              COALESCE(SUM(oi.quantity) FILTER (WHERE o.status IN ('pending', 'on_delivery') AND ($1::uuid IS NULL OR o.depot_id = $1::uuid)), 0)::int AS active_items_load
       FROM users u
       LEFT JOIN orders o ON o.courier_id = u.id
       LEFT JOIN order_items oi ON oi.order_id = o.id
       WHERE u.role = 'courier' AND COALESCE(u.is_active, TRUE) = TRUE
       GROUP BY u.id, u.full_name, u.phone_number, u.role, u.is_active
       ORDER BY active_orders_count ASC, u.full_name ASC;`,
      [depot_id ? String(depot_id) : null]
    );
    res.json({ success: true, data: result.rows });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Gagal mengambil daftar kurir aktif.' });
  }
}
