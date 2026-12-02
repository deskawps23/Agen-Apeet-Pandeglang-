'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from '@/components/Sidebar';
import {
  fetchDailyReport, getDailyReportCsvExportUrl, fetchOrders, fetchActiveCouriers,
  assignOrderCourier, fetchGallonDepositBalance, fetchGallonDepositLogs, topUpGallonDeposit,
  DailyRevenueSummary, CourierCashSettlement, WarehouseStockItem, OrderRecord, ActiveCourierRecord, GallonDepositLogItem,
} from '@/services/api';
import {
  ShoppingBag, Droplet, RefreshCw, Banknote, AlertTriangle, CheckCircle2,
  MapPin, Download, RotateCw, Truck, Ticket, PlusCircle, History,
} from 'lucide-react';

const CUSTOMER_OPTIONS = [
  { id: '11111111-1111-1111-1111-111111111104', name: 'Bu Siti Aminah' },
  { id: '11111111-1111-1111-1111-111111111105', name: 'Warung Pak Hendra' },
  { id: '11111111-1111-1111-1111-111111111106', name: 'Klinik Sehat Cadasari' },
];
const DEFAULT_DEPOT_ID = process.env.NEXT_PUBLIC_DEFAULT_DEPOT_ID || '22222222-2222-2222-2222-222222222201';
const MUTATION_LABELS: Record<string, { label: string; badge: string }> = {
  topup: { label: 'Top-Up Paket', badge: 'bg-emerald-100 text-emerald-800' },
  order_usage: { label: 'Pemakaian Order', badge: 'bg-amber-100 text-amber-800' },
  order_refund: { label: 'Pengembalian Batal', badge: 'bg-sky-100 text-sky-800' },
  admin_adjustment: { label: 'Penyesuaian Admin', badge: 'bg-purple-100 text-purple-800' },
};

export default function AdminDashboardPage() {
  const [activeMenu, setActiveMenu] = useState('overview');
  const [districtFilter, setDistrictFilter] = useState('Semua');
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [couriers, setCouriers] = useState<ActiveCourierRecord[]>([]);
  const [assigningOrderId, setAssigningOrderId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [rev, setRev] = useState<DailyRevenueSummary | null>(null);
  const [settlements, setSettlements] = useState<CourierCashSettlement[]>([]);
  const [stocks, setStocks] = useState<WarehouseStockItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [reportError, setReportError] = useState<string | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState('-');

  const [selectedCustId, setSelectedCustId] = useState(CUSTOMER_OPTIONS[0].id);
  const [couponBalance, setCouponBalance] = useState(0);
  const [depositLogs, setDepositLogs] = useState<GallonDepositLogItem[]>([]);
  const [mutationFilter, setMutationFilter] = useState('');
  const [submittingTopUp, setSubmittingTopUp] = useState(false);
  const [couponsToAdd, setCouponsToAdd] = useState(10);
  const [packagePrice, setPackagePrice] = useState(175000);
  const [topUpMethod, setTopUpMethod] = useState<'cash' | 'transfer' | 'qris' | 'wallet'>('cash');
  const [topUpNotes, setTopUpNotes] = useState('Pembelian paket kupon galon di kasir');

  const loadDeposits = useCallback(async () => {
    try {
      const [bal, logs] = await Promise.all([
        fetchGallonDepositBalance({ user_id: selectedCustId, depot_id: DEFAULT_DEPOT_ID }),
        fetchGallonDepositLogs({ user_id: selectedCustId, depot_id: DEFAULT_DEPOT_ID, mutation_type: mutationFilter || undefined, limit: 15 }),
      ]);
      setCouponBalance(Number(bal.data?.gallon_balance ?? 0));
      setDepositLogs(logs.data || []);
    } catch (e) { console.error(e); }
  }, [selectedCustId, mutationFilter]);

  const refreshAll = useCallback(async () => {
    setLoading(true);
    setReportError(null);
    try {
      const [repRes, ordRes, courRes] = await Promise.all([
        fetchDailyReport({ depot_id: DEFAULT_DEPOT_ID || undefined }),
        fetchOrders({ depot_id: DEFAULT_DEPOT_ID || undefined }),
        fetchActiveCouriers({ depot_id: DEFAULT_DEPOT_ID || undefined }),
      ]);
      setRev(repRes.data.revenue_summary);
      setSettlements(repRes.data.courier_cash_settlements);
      setStocks(repRes.data.warehouse_stock);
      setOrders(ordRes.data || []);
      setCouriers(courRes.data || []);
      setLastSyncedAt(`${new Date().toLocaleTimeString('id-ID', { timeZone: 'Asia/Jakarta' })} WIB`);
    } catch (err: any) {
      setReportError(err?.message || 'Gagal terhubung ke Backend API.');
    } finally {
      setLoading(false);
    }
    await loadDeposits();
  }, [loadDeposits]);

  useEffect(() => { refreshAll(); }, [refreshAll]);

  const handleTopUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingTopUp(true);
    setToast(null);
    try {
      const res = await topUpGallonDeposit(
        { user_id: selectedCustId, depot_id: DEFAULT_DEPOT_ID, coupons_to_add: Number(couponsToAdd), package_price: Number(packagePrice), payment_method: topUpMethod, notes: topUpNotes },
        `topup-${selectedCustId.slice(-4)}-${Date.now()}`
      );
      setToast({ type: 'success', text: res.message });
      await loadDeposits();
    } catch (err: any) {
      setToast({ type: 'error', text: err?.message || 'Gagal top-up kupon.' });
    } finally { setSubmittingTopUp(false); }
  };

  const handleAssignCourier = async (orderId: string, courierId: string) => {
    if (!courierId) return;
    setAssigningOrderId(orderId);
    setToast(null);
    try {
      const res = await assignOrderCourier(orderId, courierId);
      const name = res.data?.courier?.full_name || couriers.find((c) => c.id === courierId)?.full_name || 'Kurir';
      setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, courier_id: courierId, courier_name: name } : o)));
      setToast({ type: 'success', text: res.message });
      const courRes = await fetchActiveCouriers({ depot_id: DEFAULT_DEPOT_ID || undefined });
      setCouriers(courRes.data || []);
    } catch (err: any) {
      setToast({ type: 'error', text: err?.message || 'Gagal menugaskan kurir.' });
    } finally { setAssigningOrderId(null); }
  };

  const filteredOrders = districtFilter === 'Semua' ? orders : orders.filter((o) => (o.district || '').toLowerCase() === districtFilter.toLowerCase());
  const refillItem = stocks.find((s) => s.sku === 'APEET-GAL-REFILL-19L');
  const refillStock = refillItem ? refillItem.stock_quantity : 0;
  const emptyStock = stocks.reduce((sum, s) => sum + Number(s.empty_gallon_stock || 0), 0);

  return (
    <div className="flex min-h-screen bg-apeet-ice">
      <Sidebar activeMenu={activeMenu} onSelectMenu={setActiveMenu} />
      <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
        <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <h2 className="text-2xl font-bold text-apeet-navy">Dashboard Operasional Agen Apeet Pandeglang</h2>
            <p className="text-sm text-slate-500 mt-1">Sinkronisasi real-time database PostgreSQL ({lastSyncedAt})</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={refreshAll} disabled={loading} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-apeet-skySoft text-apeet-navy border border-slate-200 text-sm font-semibold">
              <RotateCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} /> {loading ? 'Memuat...' : 'Segarkan'}
            </button>
            <a href={getDailyReportCsvExportUrl({ depot_id: DEFAULT_DEPOT_ID || undefined })} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-apeet-navy hover:bg-apeet-navyLight text-white text-sm font-medium shadow-sm">
              <Download className="w-4 h-4 text-apeet-sky" /> Ekspor CSV Harian
            </a>
          </div>
        </header>

        {reportError && <div className="mt-4 p-4 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-sm">{reportError}</div>}
        {toast && (
          <div className={`mt-4 p-3.5 rounded-xl border text-sm font-medium flex justify-between ${toast.type === 'success' ? 'bg-emerald-50 border-apeet-emerald text-emerald-900' : 'bg-red-50 border-apeet-coral text-red-900'}`}>
            <span>{toast.text}</span>
            <button onClick={() => setToast(null)} className="text-xs font-bold underline">Tutup</button>
          </div>
        )}

        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mt-6">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex justify-between"><span className="text-xs font-semibold uppercase text-slate-400">Pesanan Hari Ini</span><ShoppingBag className="w-5 h-5 text-apeet-navy" /></div>
            <p className="text-3xl font-bold text-apeet-navy mt-3">{rev?.total_orders ?? 0} Order</p>
            <p className="text-xs text-apeet-emerald mt-1">{rev?.completed_orders ?? 0} Selesai • {rev?.active_orders ?? 0} Aktif</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex justify-between"><span className="text-xs font-semibold uppercase text-slate-400">Stok Galon Isi</span><Droplet className="w-5 h-5 text-apeet-coral" /></div>
            <p className={`text-3xl font-bold mt-3 ${refillStock <= 30 ? 'text-apeet-coral' : 'text-apeet-navy'}`}>{refillStock} Galon</p>
            <p className="text-xs mt-1">{refillStock <= 30 ? <span className="text-apeet-coral flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5" /> Perlu Restock</span> : <span className="text-apeet-emerald flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> Stok Aman</span>}</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex justify-between"><span className="text-xs font-semibold uppercase text-slate-400">Galon Kosong</span><RefreshCw className="w-5 h-5 text-apeet-navy" /></div>
            <p className="text-3xl font-bold text-apeet-navy mt-3">{emptyStock} Cangkang</p>
            <p className="text-xs text-slate-500 mt-1">Siap tukar ke pabrik</p>
          </div>
          <div className="bg-apeet-navy text-white p-5 rounded-2xl shadow-sm">
            <div className="flex justify-between"><span className="text-xs font-semibold uppercase text-apeet-sky">Omzet Selesai</span><Banknote className="w-5 h-5 text-apeet-sky" /></div>
            <p className="text-3xl font-bold mt-3">Rp {Number(rev?.gross_revenue ?? 0).toLocaleString('id-ID')}</p>
            <p className="text-xs text-slate-300 mt-1">COD: Rp {Number(rev?.cash_revenue ?? 0).toLocaleString('id-ID')}</p>
          </div>
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 mt-8">
          <div className="xl:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <div className="flex justify-between pb-4 border-b border-slate-100">
              <h3 className="text-lg font-bold text-apeet-navy flex items-center gap-2"><Ticket className="w-5 h-5 text-apeet-sky" /> Top-Up Kupon Galon</h3>
              <div className="text-right"><span className="block text-[11px] text-slate-400">Saldo Kupon</span><span className="text-xl font-bold text-apeet-emerald">{couponBalance} Kupon</span></div>
            </div>
            <form onSubmit={handleTopUp} className="mt-4 space-y-3 text-sm">
              <select value={selectedCustId} onChange={(e) => setSelectedCustId(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold text-apeet-navy">
                {CUSTOMER_OPTIONS.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              <div className="grid grid-cols-2 gap-3">
                <input type="number" min={1} value={couponsToAdd} onChange={(e) => setCouponsToAdd(Number(e.target.value))} placeholder="Jumlah Kupon" className="px-3 py-2 rounded-xl border border-slate-300 font-semibold" />
                <input type="number" min={0} value={packagePrice} onChange={(e) => setPackagePrice(Number(e.target.value))} placeholder="Harga Paket (Rp)" className="px-3 py-2 rounded-xl border border-slate-300 font-semibold" />
              </div>
              <select value={topUpMethod} onChange={(e) => setTopUpMethod(e.target.value as any)} className="w-full px-3 py-2 rounded-xl border border-slate-300">
                <option value="cash">Tunai (Kasir)</option><option value="transfer">Transfer Bank</option><option value="qris">QRIS</option><option value="wallet">Potong Wallet</option>
              </select>
              <input type="text" value={topUpNotes} onChange={(e) => setTopUpNotes(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-300" />
              <button type="submit" disabled={submittingTopUp} className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-apeet-navy text-white font-semibold">
                <PlusCircle className="w-4 h-4 text-apeet-sky" /> {submittingTopUp ? 'Memproses...' : `Tambah ${couponsToAdd} Kupon`}
              </button>
            </form>
          </div>

          <div className="xl:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex justify-between items-center bg-apeet-skySoft/40">
              <h3 className="text-lg font-bold text-apeet-navy flex items-center gap-2"><History className="w-5 h-5" /> Histori Mutasi Kupon</h3>
              <select value={mutationFilter} onChange={(e) => setMutationFilter(e.target.value)} className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold">
                <option value="">Semua Mutasi</option><option value="topup">Top-Up</option><option value="order_usage">Pemakaian</option><option value="order_refund">Refund Batal</option>
              </select>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead><tr className="bg-slate-50 border-b"><th className="py-3 px-4">Waktu</th><th className="py-3 px-4">Keterangan</th><th className="py-3 px-4">Delta</th><th className="py-3 px-4">Saldo</th></tr></thead>
                <tbody className="divide-y">
                  {depositLogs.length === 0 ? <tr><td colSpan={4} className="py-5 px-4 text-center text-slate-400">Belum ada mutasi kupon.</td></tr> : depositLogs.map((l) => {
                    const m = MUTATION_LABELS[l.mutation_type] || { label: l.mutation_type, badge: 'bg-slate-100' };
                    return (
                      <tr key={l.id}>
                        <td className="py-3 px-4 font-mono">{l.created_at_wib}</td>
                        <td className="py-3 px-4"><span className={`px-2 py-0.5 rounded font-semibold ${m.badge}`}>{m.label}</span><p className="mt-1 text-slate-600">{l.notes}</p></td>
                        <td className={`py-3 px-4 font-bold ${l.coupon_delta > 0 ? 'text-apeet-emerald' : 'text-apeet-coral'}`}>{l.coupon_delta > 0 ? `+${l.coupon_delta}` : l.coupon_delta}</td>
                        <td className="py-3 px-4">{l.balance_before} → <strong>{l.balance_after}</strong></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm mt-8 p-5">
          <h3 className="text-lg font-bold text-apeet-navy mb-3 flex items-center gap-2"><Truck className="w-5 h-5 text-apeet-sky" /> Beban Kurir Aktif</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {couriers.map((c) => (
              <div key={c.id} className="p-4 rounded-xl border bg-apeet-ice flex justify-between items-center">
                <div><div className="font-bold text-sm text-apeet-navy">{c.full_name}</div><div className="text-xs text-slate-500">Antre: {c.pending_orders_count} • Kirim: {c.on_delivery_orders_count}</div></div>
                <span className="px-3 py-1 rounded-full bg-apeet-skySoft text-apeet-navy text-xs font-bold">{c.active_orders_count} Aktif</span>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm mt-8 overflow-hidden">
          <div className="p-5 border-b flex justify-between items-center bg-apeet-skySoft/40">
            <h3 className="text-lg font-bold text-apeet-navy">Antrean Pengantaran & Penugasan Kurir</h3>
            <div className="flex gap-2">
              {['Semua', 'Pandeglang', 'Majasari', 'Cadasari'].map((k) => (
                <button key={k} onClick={() => setDistrictFilter(k)} className={`px-3 py-1 rounded-lg text-xs font-semibold ${districtFilter === k ? 'bg-apeet-navy text-white' : 'bg-white border'}`}>{k}</button>
              ))}
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead><tr className="bg-slate-50 border-b text-xs uppercase text-slate-500"><th className="py-3 px-4">Order</th><th className="py-3 px-4">Pelanggan</th><th className="py-3 px-4">Item</th><th className="py-3 px-4">Tagihan</th><th className="py-3 px-4">Kurir</th></tr></thead>
              <tbody className="divide-y">
                {filteredOrders.map((o) => (
                  <tr key={o.id}>
                    <td className="py-3 px-4 font-semibold text-apeet-navy">{o.order_number}<span className="block text-xs text-slate-400">{o.status}</span></td>
                    <td className="py-3 px-4"><div className="font-semibold">{o.customer_name}</div><div className="text-xs text-slate-500 flex items-center gap-1"><MapPin className="w-3 h-3" /> {o.district}</div></td>
                    <td className="py-3 px-4">{(o.items || []).map((i) => `${i.quantity}x ${i.product_name}`).join(', ')}</td>
                    <td className="py-3 px-4 font-bold">Rp {Number(o.total_amount).toLocaleString('id-ID')}</td>
                    <td className="py-3 px-4">
                      <select value={o.courier_id || ''} disabled={assigningOrderId === o.id || ['completed', 'cancelled'].includes(o.status)} onChange={(e) => handleAssignCourier(o.id, e.target.value)} className="px-2.5 py-1.5 rounded-lg border text-xs font-semibold">
                        <option value="">-- Pilih Kurir --</option>
                        {couriers.map((c) => <option key={c.id} value={c.id}>{c.full_name} ({c.active_orders_count} aktif)</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm mt-8 overflow-hidden">
          <div className="p-5 border-b bg-apeet-skySoft/40"><h3 className="text-lg font-bold text-apeet-navy">Setoran Tunai (COD) Kurir Hari Ini</h3></div>
          <table className="w-full text-left text-sm">
            <thead><tr className="bg-slate-50 border-b text-xs uppercase text-slate-500"><th className="py-3 px-4">Kurir</th><th className="py-3 px-4">Order Tunai</th><th className="py-3 px-4">Galon Kosong</th><th className="py-3 px-4">Wajib Setor</th></tr></thead>
            <tbody className="divide-y">
              {settlements.map((s) => (
                <tr key={s.courier_id}><td className="py-3 px-4 font-semibold">{s.courier_name}</td><td className="py-3 px-4">{s.completed_cash_orders}</td><td className="py-3 px-4 text-apeet-emerald font-semibold">{s.empty_gallons_collected}</td><td className="py-3 px-4 font-bold">Rp {Number(s.cash_to_deposit).toLocaleString('id-ID')}</td></tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}
