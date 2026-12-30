import React, { useState } from 'react';
import { Check, MapPin, MessageCircle, PhoneCall } from 'lucide-react';
import {
  AGENT_CONTACT,
  DELIVERY_ZONES,
  formatRupiah,
  PRODUCTS,
  SIQAYA_PRODUCT,
} from '../data/products';

const AVAILABLE_PRODUCTS = [...PRODUCTS, SIQAYA_PRODUCT];

interface QuickOrderResult {
  orderCode: string;
  customerName: string;
  phone: string;
  zoneName: string;
  address: string;
  productName: string;
  quantity: number;
  unitLabel: string;
  paymentMethod: string;
  estimatedTotal: number;
  deliveryFee: number;
}

export const DeliverySection: React.FC = () => {
  const [selectedZoneId, setSelectedZoneId] = useState<string>(DELIVERY_ZONES[0].id);

  // Quick Call & Delivery Form State
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedProductId, setSelectedProductId] = useState(PRODUCTS[0].id);
  const [quantity, setQuantity] = useState<number>(2);
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'Transfer Bank' | 'QRIS Kurir'>('COD');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedOrder, setSubmittedOrder] = useState<QuickOrderResult | null>(null);

  const activeZone =
    DELIVERY_ZONES.find((z) => z.id === selectedZoneId) || DELIVERY_ZONES[0];
  const selectedProduct =
    AVAILABLE_PRODUCTS.find((p) => p.id === selectedProductId) || AVAILABLE_PRODUCTS[0];

  const unitPrice =
    quantity >= selectedProduct.wholesaleMinQty
      ? selectedProduct.wholesalePrice
      : selectedProduct.retailPrice;
  const subtotal = unitPrice * quantity;
  const isFreeDelivery = quantity >= 2 && activeZone.id === 'pandeglang-kota'
    ? true
    : quantity >= 3 && activeZone.id === 'karangtanjung-kaduhejo'
    ? true
    : quantity >= 5;
  const deliveryFee = isFreeDelivery ? 0 : activeZone.baseFee;
  const estimatedTotal = subtotal + deliveryFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const trimmedName = customerName.trim();
    const cleanedPhone = phone.replace(/\s+/g, '');
    const trimmedAddress = address.trim();

    if (trimmedName.length < 2) {
      setFormError('Mohon masukkan nama penerima yang valid.');
      return;
    }
    if (!/^(\+62|62|0)[0-9]{8,13}$/.test(cleanedPhone)) {
      setFormError('Nomor WhatsApp/HP harus berupa angka valid (contoh: 081234567890).');
      return;
    }
    if (trimmedAddress.length < 8) {
      setFormError('Mohon isi alamat lengkap beserta patokan pengiriman.');
      return;
    }

    const orderCode = `APEET-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedOrder({
      orderCode,
      customerName: trimmedName,
      phone: cleanedPhone,
      zoneName: activeZone.name,
      address: trimmedAddress,
      productName: selectedProduct.name,
      quantity,
      unitLabel: selectedProduct.unitLabel,
      paymentMethod,
      estimatedTotal,
      deliveryFee,
    });
  };

  const buildWhatsAppLink = (order: QuickOrderResult) => {
    const text = [
      `Halo Agen APEET Pandeglang, saya ingin pesan antar:`,
      `No. Pesanan: ${order.orderCode}`,
      `Nama: ${order.customerName}`,
      `No. HP: ${order.phone}`,
      `Produk: ${order.productName} (${order.quantity} ${order.unitLabel})`,
      `Area: ${order.zoneName}`,
      `Alamat: ${order.address}`,
      `Pembayaran: ${order.paymentMethod}`,
      `Total Estimasi: ${formatRupiah(order.estimatedTotal)}`,
      notes.trim() ? `Catatan: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${AGENT_CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="pengiriman" className="border-b border-slate-200 bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Area Pandeglang Zone Coverage */}
          <div id="area-antar" className="lg:col-span-6">
            <p className="text-xs font-medium tracking-wide text-sky-800">
              Jangkauan Armada Pandeglang
            </p>
            <h2
              className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Cek Estimasi Pengiriman Kecamatan Anda
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Pilih kecamatan tujuan di Kabupaten Pandeglang untuk melihat estimasi waktu
              tiba armada pengantar dan ketentuan gratis ongkos kirim.
            </p>

            {/* Zone selector list */}
            <div className="mt-6 space-y-2.5" role="radiogroup" aria-label="Pilih wilayah pengiriman Pandeglang">
              {DELIVERY_ZONES.map((zone) => {
                const isSelected = zone.id === selectedZoneId;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedZoneId(zone.id)}
                    className={`w-full rounded-xl border p-4 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-700 ${
                      isSelected
                        ? 'border-sky-700 bg-sky-50/70'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-sm font-semibold text-slate-900">
                        {zone.name}
                      </span>
                      <span className="font-mono text-xs font-semibold tabular-nums text-sky-800">
                        {zone.etaMinutes}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {zone.coverageDetail}
                    </p>
                    <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                      <span>{zone.minFreeOrder} (Gratis Ongkir)</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {zone.baseFee === 0
                          ? 'Ongkir Reguler Rp 0'
                          : `Ongkir Reguler ${formatRupiah(zone.baseFee)}`}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Direct Call Info Box */}
            <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Butuh pengiriman darurat atau jumlah besar?
                </p>
                <p className="mt-0.5 font-display text-base font-semibold text-slate-900">
                  Hubungi Langsung Agen Pandeglang
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-600">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-sky-700" aria-hidden="true" />
                  <span>{AGENT_CONTACT.address}</span>
                </p>
              </div>
              <a
                href={AGENT_CONTACT.phoneHref}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-900 transition-colors hover:border-sky-700 hover:text-sky-800 whitespace-nowrap shrink-0"
              >
                <PhoneCall className="h-4 w-4 text-sky-700" aria-hidden="true" />
                <span className="tabular-nums">{AGENT_CONTACT.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Instant Call & Delivery Order Form */}
          <div className="lg:col-span-6">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-7">
              <p className="text-xs font-medium tracking-wide text-sky-800">
                Formulir Pesan Antar Cepat
              </p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900">
                Pesan Satu Varian Langsung Antar
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Untuk pesan lebih dari satu jenis kemasan sekaligus, gunakan tombol Tambah
                di Katalog Produk agar masuk ke Keranjang.
              </p>

              {submittedOrder ? (
                <div className="mt-6 rounded-xl border border-sky-200 bg-white p-5">
                  <div className="flex items-center gap-2.5 text-sky-800">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-100">
                      <Check className="h-4 w-4 text-sky-800" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        Pesanan Terverifikasi Sistem
                      </p>
                      <p className="font-mono text-sm font-bold tabular-nums text-slate-900">
                        {submittedOrder.orderCode}
                      </p>
                    </div>
                  </div>

                  <dl className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-500">Penerima</dt>
                      <dd className="font-medium text-slate-900 text-right">
                        {submittedOrder.customerName} ({submittedOrder.phone})
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-500">Item</dt>
                      <dd className="font-medium text-slate-900 text-right tabular-nums">
                        {submittedOrder.productName} × {submittedOrder.quantity}{' '}
                        {submittedOrder.unitLabel}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-500">Wilayah</dt>
                      <dd className="font-medium text-slate-900 text-right">
                        {submittedOrder.zoneName}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-500">Ongkos Kirim</dt>
                      <dd className="font-mono font-medium tabular-nums text-slate-900">
                        {submittedOrder.deliveryFee === 0
                          ? 'Gratis'
                          : formatRupiah(submittedOrder.deliveryFee)}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 border-t border-slate-100 pt-2">
                      <dt className="font-semibold text-slate-900">
                        Total ({submittedOrder.paymentMethod})
                      </dt>
                      <dd className="font-mono text-base font-bold tabular-nums text-sky-800">
                        {formatRupiah(submittedOrder.estimatedTotal)}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                    <a
                      href={buildWhatsAppLink(submittedOrder)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-sky-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-800 whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Konfirmasi ke WhatsApp Agen</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedOrder(null)}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                    >
                      Buat Pesanan Baru
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                  {formError && (
                    <div
                      role="alert"
                      className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-800"
                    >
                      {formError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="quick-name"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Nama Penerima
                      </label>
                      <input
                        id="quick-name"
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Contoh: Budi Santoso"
                        className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none focus:ring-1 focus:ring-sky-700"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="quick-phone"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Nomor HP / WhatsApp
                      </label>
                      <input
                        id="quick-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="0812xxxxxxxx"
                        className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 font-mono text-sm text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:border-sky-700 focus:outline-none focus:ring-1 focus:ring-sky-700"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="quick-product"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Pilih Kemasan APEET
                      </label>
                      <select
                        id="quick-product"
                        value={selectedProductId}
                        onChange={(e) => setSelectedProductId(e.target.value)}
                        className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-sky-700 focus:outline-none focus:ring-1 focus:ring-sky-700"
                      >
                        {AVAILABLE_PRODUCTS.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name} ({formatRupiah(p.retailPrice)})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="quick-qty"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Jumlah ({selectedProduct.unitLabel})
                      </label>
                      <input
                        id="quick-qty"
                        type="number"
                        min={1}
                        max={200}
                        value={quantity}
                        onChange={(e) =>
                          setQuantity(Math.max(1, parseInt(e.target.value || '1', 10)))
                        }
                        className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 font-mono text-sm tabular-nums text-slate-900 focus:border-sky-700 focus:outline-none focus:ring-1 focus:ring-sky-700"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="quick-address"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Alamat Lengkap ({activeZone.name})
                    </label>
                    <textarea
                      id="quick-address"
                      rows={2}
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Nama jalan, nomor rumah/warung, RT/RW, dan patokan terdekat..."
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none focus:ring-1 focus:ring-sky-700"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="quick-payment"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Metode Pembayaran
                      </label>
                      <select
                        id="quick-payment"
                        value={paymentMethod}
                        onChange={(e) =>
                          setPaymentMethod(
                            e.target.value as 'COD' | 'Transfer Bank' | 'QRIS Kurir'
                          )
                        }
                        className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-sky-700 focus:outline-none focus:ring-1 focus:ring-sky-700"
                      >
                        <option value="COD">COD (Bayar Tunai di Tempat)</option>
                        <option value="QRIS Kurir">QRIS saat Kurir Tiba</option>
                        <option value="Transfer Bank">Transfer Bank BCA / BRI</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="quick-notes"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Catatan Tambahan (Opsional)
                      </label>
                      <input
                        id="quick-notes"
                        type="text"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Misal: antar sore jam 16.00"
                        className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none focus:ring-1 focus:ring-sky-700"
                      />
                    </div>
                  </div>

                  {/* Summary Strip */}
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-xs">
                    <div className="text-slate-600">
                      <span>Ongkir: </span>
                      <span className="font-semibold text-slate-900 tabular-nums">
                        {deliveryFee === 0 ? 'Gratis' : formatRupiah(deliveryFee)}
                      </span>
                      {quantity >= selectedProduct.wholesaleMinQty && (
                        <span className="ml-2 font-medium text-sky-800">
                          · Harga Grosir Aktif
                        </span>
                      )}
                    </div>
                    <div className="text-right">
                      <span className="text-slate-500">Estimasi Total: </span>
                      <span className="font-mono text-base font-bold tabular-nums text-sky-800">
                        {formatRupiah(estimatedTotal)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-sky-700 px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-sky-800 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
                  >
                    Proses Pesanan Call &amp; Delivery
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
