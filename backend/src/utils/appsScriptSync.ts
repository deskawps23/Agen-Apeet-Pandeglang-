export type ApeetSyncEvent =
  | 'customer_register'
  | 'stockist_register'
  | 'order_created';

export interface AppsScriptSyncPayload<T = Record<string, unknown>> {
  event: ApeetSyncEvent;
  source: string;
  timestamp: string;
  data: T;
}

const DEFAULT_APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbziF5IkXW67PZFi2BobqMuUUutNxZFhn0q1MSk2cFGBeN_9QV0vpFLTSc_c8-DJvbGQOg/exec';

function sanitizeData<T>(payload: T): T {
  if (!payload || typeof payload !== 'object') return payload;
  if (Array.isArray(payload)) {
    return payload.map((item) => sanitizeData(item)) as unknown as T;
  }
  const forbiddenKeys = new Set([
    'revenue_share',
    'revenue_sharing',
    'bagi_hasil',
    'commission_rate',
    'profit_share'
  ]);
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(payload as Record<string, unknown>)) {
    if (forbiddenKeys.has(k.toLowerCase())) continue;
    out[k] = sanitizeData(v);
  }
  return out as T;
}

export async function syncToAppsScript<T = Record<string, unknown>>(
  event: ApeetSyncEvent,
  data: T,
  options?: { endpointUrl?: string; source?: string; timeoutMs?: number }
): Promise<{ ok: boolean; status?: number; responseText?: string; error?: string }> {
  const url =
    options?.endpointUrl ||
    process.env.APEET_APPS_SCRIPT_URL ||
    DEFAULT_APPS_SCRIPT_URL;
  const source = options?.source || 'agen-apeet-pandeglang';
  const timeoutMs = options?.timeoutMs || 8000;

  const body: AppsScriptSyncPayload<T> = {
    event,
    source,
    timestamp: new Date().toISOString(),
    data: sanitizeData(data),
  };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    const text = await res.text();
    return {
      ok: res.ok,
      status: res.status,
      responseText: text,
    };
  } catch (err: any) {
    return {
      ok: false,
      error: err?.message || 'Gagal mengirim data ke Google Apps Script.',
    };
  } finally {
    clearTimeout(timer);
  }
}

export const sendCustomerRegistrationToGAS = (payload: Record<string, unknown>) =>
  syncToAppsScript('customer_register', payload);

export const sendStockistRegistrationToGAS = (payload: Record<string, unknown>) =>
  syncToAppsScript('stockist_register', payload);

export const sendOrderCreatedToGAS = (payload: Record<string, unknown>) =>
  syncToAppsScript('order_created', payload);
