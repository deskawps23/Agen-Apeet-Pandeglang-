import { CartEntry } from '../components/CartDrawer';

export interface OrderReportPayload {
  orderId: string;
  customerName: string;
  customerPhone: string;
  area: string;
  address: string;
  paymentMethod: string;
  notes?: string;
  items: CartEntry[];
  totalAmount: number;
}

export function generateOrderId(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const rnd = Math.floor(1000 + Math.random() * 9000);
  return `APEET-${y}${m}${day}-${rnd}`;
}

export async function sendOrderToSheet(payload: OrderReportPayload): Promise<void> {
  const metaEnv = (import.meta as unknown as { env?: Record<string, string> }).env;
  const url = metaEnv?.VITE_APEET_REPORT_WEBHOOK;
  if (!url || url.includes('PASTE_URL_WEB_APP')) return;

  const data = {
    orderId: payload.orderId,
    customerName: payload.customerName,
    customerPhone: payload.customerPhone,
    area: payload.area,
    address: payload.address,
    paymentMethod: payload.paymentMethod,
    notes: payload.notes || '-',
    totalQty: payload.items.reduce((acc, e) => acc + e.qty, 0),
    totalAmount: payload.totalAmount,
    items: payload.items.map((e) => ({
      id: e.product.id,
      name: e.product.name,
      qty: e.qty,
      price: e.product.price,
      subtotal: e.product.price * e.qty,
    })),
  };

  try {
    await fetch(url, {
      method: 'POST',
      mode: 'no-cors',
      keepalive: true,
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(data),
    });
  } catch {
    // Tetap lanjutkan ke WhatsApp bila jaringan lambat
  }
}
