import React, { useState } from 'react';
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  AGENT_CONTACT,
  DELIVERY_ZONES,
  formatRupiah,
  Product,
} from '../data/products';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [zoneId, setZoneId] = useState(DELIVERY_ZONES[0].id);
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'QRIS Kurir' | 'Transfer Bank'>('COD');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedOrderCode, setConfirmedOrderCode] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  if (!isOpen) return null;

  const activeZone =
    DELIVERY_ZONES.find((z) => z.id === zoneId) || DELIVERY_ZONES[0];

  const totalUnits = items.reduce((acc, item) => acc + item.quantity, 0);

  const freeShippingThreshold =
    activeZone.id === 'pandeglang-kota'
      ? 2
      : activeZone.id === 'karangtanjung-kaduhejo'
      ? 3
      : activeZone.id === 'cadasari-koroncong'
      ? 4
      : activeZone.id === 'labuan-menes'
      ? 10
      : 5;

  const unitsNeededForFree = Math.max(0, freeShippingThreshold - totalUnits);
  const progressPercent = Math.min(100, (totalUnits / freeShippingThreshold) * 100);

  const subtotal = items.reduce((acc, item) => {
    const unitPrice =
      item.quantity >= item.product.wholesaleMinQty
        ? item.product.wholesalePrice
        : item.product.retailPrice;
    return acc + unitPrice * item.quantity;
  }, 0);

  const isFreeShipping = items.length > 0 && unitsNeededForFree === 0;
  const deliveryFee = items.length === 0 || isFreeShipping ? 0 : activeZone.baseFee;
  const grandTotal = subtotal + deliveryFee;

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (items.length === 0) return;

    if (customerName.trim().length < 2) {
      setErrorMsg('Mohon isi nama penerima.');
      return;
    }
    const cleanedPhone = phone.replace(/\s+/g, '');
    if (!/^(\+62|62|0)[0-9]{8,13}$/.test(cleanedPhone)) {
      setErrorMsg('Mohon masukkan nomor HP/WhatsApp yang valid.');
      return;
    }
    if (address.trim().length < 8) {
      setErrorMsg('Mohon lengkapi alamat pengiriman Anda.');
      return;
    }

    const code = `APEET-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedOrderCode(code);
  };

  const handleCopyCode = async () => {
    if (!confirmedOrderCode) return;
    try {
      await navigator.clipboard.writeText(confirmedOrderCode);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  const buildWhatsAppSummary = () => {
    const lines = items.map((item) => {
      const price =
        item.quantity >= item.product.wholesaleMinQty
          ? item.product.wholesalePrice
          : item.product.retailPrice;
      return `- ${item.product.name} (${item.quantity} ${item.product.unitLabel}) = ${formatRupiah(price * item.quantity)}`;
    });

    const message = [
      `Halo Agen APEET Pandeglang, berikut detail pesanan saya:`,
      confirmedOrderCode ? `Kode Pesanan: ${confirmedOrderCode}` : '',
      `Nama: ${customerName || '-'}`,
      `No. HP: ${phone || '-'}`,
      `Wilayah: ${activeZone.name}`,
      `Alamat: ${address || '-'}`,
      `Pembayaran: ${paymentMethod}`,
      ``,
      `Rincian Item:`,
      ...lines,
      `Ongkos Kirim: ${deliveryFee === 0 ? 'Gratis' : formatRupiah(deliveryFee)}`,
      `Total Bayar: ${formatRupiah(grandTotal)}`,
    ]
      .filter((l) => l !== '')
      .join('\n');

    return `https://wa.me/${AGENT_CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  const handleCloseAndReset = () => {
    if (confirmedOrderCode) {
      onClearCart();
      setConfirmedOrderCode(null);
      setCustomerName('');
      setPhone('');
      setAddress('');
      setCopiedCode(false);
    }
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Keranjang Pesanan Agen APEET Pandeglang"
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs"
      onClick={handleCloseAndReset}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-sky-700" aria-hidden="true" />
            <h2 className="font-display text-base font-bold text-slate-900">
              Keranjang Pesanan
            </h2>
            <span className="font-mono text-xs font-semibold tabular-nums text-slate-500">
              ({totalUnits} item)
            </span>
          </div>

          <button
            type="button"
            onClick={handleCloseAndReset}
            aria-label="Tutup keranjang"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {confirmedOrderCode ? (
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-start justify-between gap-3 border-b border-dashed border-slate-300 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-700 text-white shrink-0">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-sky-800">
                      Nota Pesanan Siap Diproses
                    </p>
                    <p className="font-mono text-base font-bold tabular-nums text-slate-900">
                      {confirmedOrderCode}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  aria-label="Salin kode pesanan"
                  className="inline-flex min-h-[32px] items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 cursor-pointer shrink-0"
                >
                  {copiedCode ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Salin</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-4 space-y-1 text-xs text-slate-600">
                <p>
                  Penerima: <span className="font-semibold text-slate-900">{customerName}</span> ({phone})
                </p>
                <p>
                  Wilayah: <span className="font-semibold text-slate-900">{activeZone.name}</span> · Estimasi {activeZone.etaMinutes}
                </p>
                <p>Alamat: {address}</p>
              </div>

              <div className="mt-4 space-y-2 border-t border-dashed border-slate-300 pt-4 text-xs text-slate-600">
                {items.map((item) => {
                  const unitPrice =
                    item.quantity >= item.product.wholesaleMinQty
                      ? item.product.wholesalePrice
                      : item.product.retailPrice;
                  return (
                    <div key={item.product.id} className="flex justify-between gap-2">
                      <span>
                        {item.product.name} × {item.quantity}
                      </span>
                      <span className="font-mono font-medium tabular-nums text-slate-900">
                        {formatRupiah(unitPrice * item.quantity)}
                      </span>
                    </div>
                  );
                })}
                <div className="flex justify-between gap-2">
                  <span>Ongkos Kirim</span>
                  <span className="font-mono font-medium tabular-nums text-slate-900">
                    {deliveryFee === 0 ? 'Gratis' : formatRupiah(deliveryFee)}
                  </span>
                </div>
                <div className="flex justify-between gap-2 border-t border-slate-200 pt-2 text-sm font-bold text-slate-900">
                  <span>Total ({paymentMethod})</span>
                  <span className="font-mono tabular-nums text-sky-800">
                    {formatRupiah(grandTotal)}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-2">
                <a
                  href={buildWhatsAppSummary()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-sky-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-800"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Kirim Rincian via WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleCloseAndReset}
                  className="inline-flex min-h-[40px] w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Selesai
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-64 flex-col items-center justify-center text-center">
              <ShoppingBag className="h-10 w-10 text-slate-300" aria-hidden="true" />
              <p className="mt-3 font-display text-base font-semibold text-slate-900">
                Keranjang masih kosong
              </p>
              <p className="mt-1 max-w-xs text-sm text-slate-500">
                Pilih kemasan gelas, botol, atau galon APEET dari katalog untuk mulai
                memesan.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-4 inline-flex min-h-[40px] items-center rounded-lg bg-sky-700 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-800 cursor-pointer"
              >
                Lihat Katalog Produk
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Free Delivery Progress Bar */}
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-slate-800">
                    {isFreeShipping
                      ? `Gratis Ongkir aktif ke ${activeZone.name}`
                      : `Tambah ${unitsNeededForFree} item lagi untuk Gratis Ongkir`}
                  </span>
                  <span className="font-mono font-semibold tabular-nums text-sky-800">
                    {Math.min(totalUnits, freeShippingThreshold)}/{freeShippingThreshold}
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-sky-700 transition-[width] duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Itemized List with real product thumbnails */}
              <ul className="divide-y divide-slate-200 border-b border-slate-200">
                {items.map((item) => {
                  const isWholesale = item.quantity >= item.product.wholesaleMinQty;
                  const unitPrice = isWholesale
                    ? item.product.wholesalePrice
                    : item.product.retailPrice;

                  return (
                    <li key={item.product.id} className="flex gap-3.5 py-4 first:pt-0">
                      <img
                        src={item.product.imageUrl}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="h-16 w-20 rounded-lg border border-slate-200 object-cover object-center shrink-0 bg-slate-100"
                      />

                      <div className="flex flex-1 flex-col min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="font-display text-sm font-semibold text-slate-900 truncate">
                              {item.product.name}
                            </p>
                            <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                              {formatRupiah(unitPrice)} / {item.product.unitLabel}
                              {isWholesale && ' · Harga Grosir'}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.product.id)}
                            aria-label={`Hapus ${item.product.name}`}
                            className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer shrink-0"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="mt-2.5 flex items-center justify-between">
                          <div className="inline-flex h-8 items-center rounded-md border border-slate-200 bg-slate-50">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQty(item.product.id, item.quantity - 1)
                              }
                              aria-label="Kurangi jumlah"
                              className="flex h-full w-8 items-center justify-center text-slate-700 hover:bg-slate-200/70 cursor-pointer"
                            >
                              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <span className="w-8 text-center font-mono text-xs font-semibold tabular-nums text-slate-900">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQty(item.product.id, item.quantity + 1)
                              }
                              aria-label="Tambah jumlah"
                              className="flex h-full w-8 items-center justify-center text-slate-700 hover:bg-slate-200/70 cursor-pointer"
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>

                          <span className="font-mono text-sm font-semibold tabular-nums text-slate-900">
                            {formatRupiah(unitPrice * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Delivery Form inside Drawer */}
              <form id="cart-checkout-form" onSubmit={handleConfirmOrder} className="space-y-3.5" noValidate>
                <p className="font-display text-sm font-bold text-slate-900">
                  Data Pengiriman Pandeglang
                </p>

                {errorMsg && (
                  <div
                    role="alert"
                    className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-800"
                  >
                    {errorMsg}
                  </div>
                )}

                <div>
                  <label htmlFor="cart-name" className="block text-xs font-medium text-slate-700">
                    Nama Penerima
                  </label>
                  <input
                    id="cart-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Nama lengkap / nama warung"
                    className="mt-1 h-9 w-full rounded-lg border border-slate-300 px-3 text-sm text-slate-900 focus:border-sky-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="cart-phone" className="block text-xs font-medium text-slate-700">
                    Nomor HP / WhatsApp
                  </label>
                  <input
                    id="cart-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0812xxxxxxxx"
                    className="mt-1 h-9 w-full rounded-lg border border-slate-300 px-3 font-mono text-sm text-slate-900 placeholder:font-sans focus:border-sky-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="cart-zone" className="block text-xs font-medium text-slate-700">
                    Kecamatan Tujuan
                  </label>
                  <select
                    id="cart-zone"
                    value={zoneId}
                    onChange={(e) => setZoneId(e.target.value)}
                    className="mt-1 h-9 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-sky-700 focus:outline-none"
                  >
                    {DELIVERY_ZONES.map((z) => (
                      <option key={z.id} value={z.id}>
                        {z.name} ({z.etaMinutes})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="cart-address" className="block text-xs font-medium text-slate-700">
                    Alamat Lengkap
                  </label>
                  <textarea
                    id="cart-address"
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Jalan, RT/RW, patokan rumah atau toko"
                    className="mt-1 w-full rounded-lg border border-slate-300 p-2.5 text-sm text-slate-900 focus:border-sky-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="cart-payment" className="block text-xs font-medium text-slate-700">
                    Metode Pembayaran
                  </label>
                  <select
                    id="cart-payment"
                    value={paymentMethod}
                    onChange={(e) =>
                      setPaymentMethod(
                        e.target.value as 'COD' | 'QRIS Kurir' | 'Transfer Bank'
                      )
                    }
                    className="mt-1 h-9 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-sky-700 focus:outline-none"
                  >
                    <option value="COD">COD (Bayar di Tempat)</option>
                    <option value="QRIS Kurir">QRIS Kurir</option>
                    <option value="Transfer Bank">Transfer Bank</option>
                  </select>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Drawer Footer Totals */}
        {items.length > 0 && !confirmedOrderCode && (
          <div className="border-t border-slate-200 bg-slate-50 px-5 py-4">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal Produk</span>
                <span className="font-mono font-medium tabular-nums text-slate-900">
                  {formatRupiah(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Ongkos Kirim ({activeZone.name})</span>
                <span className="font-mono font-medium tabular-nums text-slate-900">
                  {deliveryFee === 0 ? 'Gratis' : formatRupiah(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2 text-sm font-bold text-slate-900">
                <span>Total Pembayaran</span>
                <span className="font-mono text-base tabular-nums text-sky-800">
                  {formatRupiah(grandTotal)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              form="cart-checkout-form"
              className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-sky-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-800 cursor-pointer"
            >
              Konfirmasi Pesanan Antar
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export type CartEntry = CartItem;
