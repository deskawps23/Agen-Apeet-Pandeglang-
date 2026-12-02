import { Request, Response } from 'express';
import { pool } from '../config/db';

function escapeCsv(val: unknown): string {
  return `"${String(val ?? '').replace(/"/g, '""')}"`;
}

async function queryReportData(depotId: string | null, dateStr: string | null) {
  const targetDateSql = dateStr ? '$2::date' : "(NOW() AT TIME ZONE 'Asia/Jakarta')::date";
  const params: Array<string | null> = [depotId];
  if (dateStr) params.push(dateStr);

  const [revRes, courRes, stockRes] = await Promise.all([
    pool.query(
      `SELECT TO_CHAR(${targetDateSql}, 'YYYY-MM-DD') AS report_date_wib,
              COUNT(*)::int AS total_orders,
              COUNT(*) FILTER (WHERE o.status = 'completed')::int AS completed_orders,
              COUNT(*) FILTER (WHERE o.status IN ('pending', 'on_delivery'))::int AS active_orders,
              COUNT(*) FILTER (WHERE o.status = 'cancelled')::int AS cancelled_orders,
              COALESCE(SUM(o.subtotal) FILTER (WHERE o.status = 'completed'), 0)::numeric(12, 2) AS gross_subtotal,
              COALESCE(SUM(o.delivery_fee) FILTER (WHERE o.status = 'completed'), 0)::numeric(12, 2) AS total_delivery_fee,
              COALESCE(SUM(o.penalty_fee) FILTER (WHERE o.status = 'completed'), 0)::numeric(12, 2) AS total_penalty_fee,
              COALESCE(SUM(o.total_amount) FILTER (WHERE o.status = 'completed'), 0)::numeric(12, 2) AS gross_revenue,
              COALESCE(SUM(o.total_amount) FILTER (WHERE o.status = 'completed' AND o.payment_method = 'cash'), 0)::numeric(12, 2) AS cash_revenue,
              COALESCE(SUM(o.total_amount) FILTER (WHERE o.status = 'completed' AND o.payment_method = 'wallet'), 0)::numeric(12, 2) AS wallet_revenue,
              COALESCE(SUM(o.total_amount) FILTER (WHERE o.status = 'completed' AND o.payment_method = 'gallon_deposit'), 0)::numeric(12, 2) AS coupon_order_fees
       FROM orders o
       WHERE ($1::uuid IS NULL OR o.depot_id = $1::uuid) AND (o.created_at AT TIME ZONE 'Asia/Jakarta')::date = ${targetDateSql};`,
      params
    ),
    pool.query(
      `SELECT COALESCE(o.courier_id::text, 'unassigned') AS courier_id,
              COALESCE(u.full_name, 'Belum Ditugaskan') AS courier_name,
              u.phone_number AS courier_phone,
              COUNT(o.id) FILTER (WHERE o.status = 'completed' AND o.payment_method = 'cash')::int AS completed_cash_orders,
              COALESCE(SUM(o.total_amount) FILTER (WHERE o.status = 'completed' AND o.payment_method = 'cash'), 0)::numeric(12, 2) AS cash_to_deposit,
              COALESCE(SUM(oi.empty_gallons_collected) FILTER (WHERE o.status = 'completed'), 0)::int AS empty_gallons_collected
       FROM orders o
       LEFT JOIN users u ON o.courier_id = u.id
       LEFT JOIN order_items oi ON oi.order_id = o.id
       WHERE ($1::uuid IS NULL OR o.depot_id = $1::uuid) AND (o.created_at AT TIME ZONE 'Asia/Jakarta')::date = ${targetDateSql}
       GROUP BY o.courier_id, u.full_name, u.phone_number
       ORDER BY cash_to_deposit DESC, courier_name ASC;`,
      params
    ),
    pool.query(
      `SELECT p.id, p.depot_id, d.name AS depot_name, p.sku, p.name AS product_name, p.category, p.unit_label,
              p.stock_quantity, p.empty_gallon_stock, p.is_available, (p.stock_quantity <= 30) AS is_low_stock
       FROM products p JOIN depots d ON p.depot_id = d.id
       WHERE ($1::uuid IS NULL OR p.depot_id = $1::uuid)
       ORDER BY p.category ASC, p.name ASC;`,
      [depotId]
    ),
  ]);

  return { revenue_summary: revRes.rows[0], courier_cash_settlements: courRes.rows, warehouse_stock: stockRes.rows };
}

export async function getDailyReport(req: Request, res: Response): Promise<void> {
  const { depot_id, date } = req.query;
  try {
    const data = await queryReportData(depot_id ? String(depot_id) : null, date ? String(date) : null);
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Gagal mengambil laporan harian.' });
  }
}

export async function exportDailyReportCsv(req: Request, res: Response): Promise<void> {
  const { depot_id, date } = req.query;
  try {
    const { revenue_summary: rev, courier_cash_settlements: cours, warehouse_stock: stocks } = await queryReportData(
      depot_id ? String(depot_id) : null,
      date ? String(date) : null
    );
    const dateLabel = rev?.report_date_wib || new Date().toISOString().slice(0, 10);
    const lines: string[] = [
      ['BAGIAN', 'METRIK', 'NILAI'].map(escapeCsv).join(','),
      ['RINGKASAN_HARIAN', 'Tanggal (WIB)', dateLabel].map(escapeCsv).join(','),
      ['RINGKASAN_HARIAN', 'Total Pesanan', rev?.total_orders ?? 0].map(escapeCsv).join(','),
      ['RINGKASAN_HARIAN', 'Pesanan Selesai', rev?.completed_orders ?? 0].map(escapeCsv).join(','),
      ['RINGKASAN_HARIAN', 'Omzet Selesai (Rp)', rev?.gross_revenue ?? 0].map(escapeCsv).join(','),
      ['RINGKASAN_HARIAN', 'Tunai COD (Rp)', rev?.cash_revenue ?? 0].map(escapeCsv).join(','),
      '',
      ['SETORAN_KURIR', 'Nama Kurir', 'No. HP', 'Order Tunai', 'Galon Kosong', 'Wajib Setor (Rp)'].map(escapeCsv).join(','),
      ...cours.map((c: any) => ['SETORAN_KURIR', c.courier_name, c.courier_phone || '-', c.completed_cash_orders, c.empty_gallons_collected, c.cash_to_deposit].map(escapeCsv).join(',')),
      '',
      ['STOK_GUDANG', 'SKU', 'Produk', 'Stok Isi', 'Galon Kosong', 'Status'].map(escapeCsv).join(','),
      ...stocks.map((w: any) => ['STOK_GUDANG', w.sku, w.product_name, w.stock_quantity, w.empty_gallon_stock, w.is_low_stock ? 'PERLU RESTOCK' : 'AMAN'].map(escapeCsv).join(',')),
    ];
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="laporan-harian-agen-apeet-pandeglang-${dateLabel}.csv"`);
    res.status(200).send('\uFEFF' + lines.join('\r\n'));
  } catch (error) {
    res.status(500).json({ success: false, message: 'Gagal mengekspor CSV.' });
  }
}
