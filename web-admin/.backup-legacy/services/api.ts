const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

export interface DailyRevenueSummary {
  report_date_wib: string; total_orders: number; completed_orders: number; active_orders: number;
  cancelled_orders: number; gross_subtotal: string; total_delivery_fee: string; total_penalty_fee: string;
  gross_revenue: string; cash_revenue: string; wallet_revenue: string; coupon_order_fees: string;
}
export interface CourierCashSettlement {
  courier_id: string; courier_name: string; courier_phone: string | null;
  completed_cash_orders: number; cash_to_deposit: string; empty_gallons_collected: number;
}
export interface WarehouseStockItem {
  id: string; depot_id: string; depot_name: string; sku: string; product_name: string;
  category: string; unit_label: string; stock_quantity: number; empty_gallon_stock: number;
  is_available: boolean; is_low_stock: boolean;
}
export interface DailyReportResponse {
  success: boolean;
  data: { revenue_summary: DailyRevenueSummary; courier_cash_settlements: CourierCashSettlement[]; warehouse_stock: WarehouseStockItem[] };
}
export interface OrderRecord {
  id: string; order_number: string; depot_id: string; user_id: string; customer_name: string;
  customer_phone: string | null; courier_id: string | null; courier_name: string | null;
  assigned_at: string | null; status: string; payment_method: string; payment_status: string;
  total_amount: string; district: string; landmark: string;
  items: Array<{ product_id: string; product_name: string; quantity: number; empty_gallons_expected: number }>;
  total_empty_gallons_expected: number;
}
export interface ActiveCourierRecord {
  id: string; full_name: string; phone_number: string | null; active_orders_count: number;
  pending_orders_count: number; on_delivery_orders_count: number; active_items_load: number;
}
export interface GallonDepositLogItem {
  id: string; user_id: string; customer_name: string; order_number: string | null;
  mutation_type: string; coupon_delta: number; balance_before: number; balance_after: number;
  notes: string | null; created_at_wib: string;
}

export async function fetchDailyReport(params?: { depot_id?: string; date?: string }): Promise<DailyReportResponse> {
  const qs = new URLSearchParams();
  if (params?.depot_id) qs.set('depot_id', params.depot_id);
  if (params?.date) qs.set('date', params.date);
  const res = await fetch(`${API_BASE_URL}/reports/daily${qs.toString() ? `?${qs}` : ''}`, { cache: 'no-store' });
  if (!res.ok) throw new Error(`Gagal memuat laporan harian (HTTP ${res.status})`);
  return res.json();
}

export function getDailyReportCsvExportUrl(params?: { depot_id?: string; date?: string }): string {
  const qs = new URLSearchParams();
  if (params?.depot_id) qs.set('depot_id', params.depot_id);
  if (params?.date) qs.set('date', params.date);
  return `${API_BASE_URL}/reports/daily/export${qs.toString() ? `?${qs}` : ''}`;
}

export async function fetchOrders(params?: { depot_id?: string }): Promise<{ success: boolean; data: OrderRecord[] }> {
  const qs = new URLSearchParams();
  if (params?.depot_id) qs.set('depot_id', params.depot_id);
  const res = await fetch(`${API_BASE_URL}/orders${qs.toString() ? `?${qs}` : ''}`, { cache: 'no-store' });
  if (!res.ok) throw new Error(`Gagal memuat daftar pesanan (HTTP ${res.status})`);
  return res.json();
}

export async function fetchActiveCouriers(params?: { depot_id?: string }): Promise<{ success: boolean; data: ActiveCourierRecord[] }> {
  const qs = new URLSearchParams();
  if (params?.depot_id) qs.set('depot_id', params.depot_id);
  const res = await fetch(`${API_BASE_URL}/couriers${qs.toString() ? `?${qs}` : ''}`, { cache: 'no-store' });
  if (!res.ok) throw new Error(`Gagal memuat daftar kurir (HTTP ${res.status})`);
  return res.json();
}

export async function assignOrderCourier(orderId: string, courierId: string) {
  const res = await fetch(`${API_BASE_URL}/orders/${orderId}/assign-courier`, {
    method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ courier_id: courierId }),
  });
  const payload = await res.json();
  if (!res.ok || !payload.success) throw new Error(payload.message || 'Gagal menugaskan kurir.');
  return payload;
}

export async function fetchGallonDepositBalance(params: { user_id: string; depot_id: string }) {
  const qs = new URLSearchParams(params);
  const res = await fetch(`${API_BASE_URL}/deposits/balance?${qs}`, { cache: 'no-store' });
  const payload = await res.json();
  if (!res.ok || !payload.success) throw new Error(payload.message || 'Gagal memuat saldo kupon.');
  return payload;
}

export async function fetchGallonDepositLogs(params: { user_id: string; depot_id?: string; mutation_type?: string; limit?: number }) {
  const qs = new URLSearchParams({ user_id: params.user_id });
  if (params.depot_id) qs.set('depot_id', params.depot_id);
  if (params.mutation_type) qs.set('mutation_type', params.mutation_type);
  if (params.limit) qs.set('limit', String(params.limit));
  const res = await fetch(`${API_BASE_URL}/deposits/logs?${qs}`, { cache: 'no-store' });
  const payload = await res.json();
  if (!res.ok || !payload.success) throw new Error(payload.message || 'Gagal memuat histori kupon.');
  return payload;
}

export async function topUpGallonDeposit(
  body: { user_id: string; depot_id: string; coupons_to_add: number; package_price: number; payment_method: 'cash' | 'transfer' | 'qris' | 'wallet'; notes?: string },
  idempotencyKey?: string
) {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (idempotencyKey) headers['Idempotency-Key'] = idempotencyKey;
  const res = await fetch(`${API_BASE_URL}/deposits/topup`, { method: 'POST', headers, body: JSON.stringify(body) });
  const payload = await res.json();
  if (!res.ok || !payload.success) throw new Error(payload.message || 'Gagal melakukan top-up kupon.');
  return payload;
}
