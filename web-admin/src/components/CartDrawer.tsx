import React from 'react';
import { Minus, Plus, Trash2, X, MessageCircle } from 'lucide-react';
import { AGENT_CONTACT, ProductItem } from '../data/products';

export interface CartEntry {
  product: ProductItem;
  qty: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartEntry[];
  onClose: () => void;
  onChangeQty: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
  onClear: () => void;
}

const formatRupiah = (amount: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, items, onClose, onChangeQty, onRemove, onClear }) => {
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, entry) => sum + entry.product.price * entry.qty, 0);
  const waText = encodeURIComponent(
    `Halo Agen APEET Pandeglang (Agus), saya ingin memesan:\n` +
      items.map((e) => `- ${e.qty}x ${e.product.name} (${formatRupiah(e.product.price * e.qty)})`).join('\n') +
      `\nTotal sementara: ${formatRupiah(subtotal)}`
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/50">
      <div className="flex h-full w-full max-w-md flex-col bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h2 className="font-display text-lg font-extrabold text-slate-900">Keranjang Pesanan</h2>
          <button type="button" onClick={onClose} className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 ? (
            <p className="py-12 text-center text-sm text-slate-500">Keranjang masih kosong. Pilih produk APEET di katalog terlebih dahulu.</p>
          ) : (
            items.map((entry) => (
              <div key={entry.product.id} className="rounded-lg border border-slate-200 p-3.5 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-slate-900">{entry.product.name}</p>
                    <p className="font-mono text-xs text-sky-800">{formatRupiah(entry.product.price)} / {entry.product.unitLabel.replace('per ', '')}</p>
                  </div>
                  <button type="button" onClick={() => onRemove(entry.product.id)} className="text-slate-400 hover:text-rose-600" aria-label="Hapus item">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-2 py-1">
                    <button type="button" onClick={() => onChangeQty(entry.product.id, -1)} className="p-0.5 text-slate-700 hover:text-sky-800">
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="font-mono text-xs font-bold px-1">{entry.qty}</span>
                    <button type="button" onClick={() => onChangeQty(entry.product.id, 1)} className="p-0.5 text-slate-700 hover:text-sky-800">
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <span className="font-mono text-xs font-bold text-slate-900">{formatRupiah(entry.product.price * entry.qty)}</span>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-slate-200 p-5 space-y-3 bg-slate-50">
            <div className="flex items-center justify-between text-sm font-bold text-slate-900">
              <span>Subtotal</span>
              <span className="font-mono text-base text-sky-900">{formatRupiah(subtotal)}</span>
            </div>
            <a
              href={`https://wa.me/${AGENT_CONTACT.waNumber}?text=${waText}`}
              target="_blank"
              rel="noreferrer"
              className="flex w-full min-h-[44px] items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Pesan via WhatsApp ({AGENT_CONTACT.phoneDisplay})</span>
            </a>
            <button type="button" onClick={onClear} className="w-full text-xs font-semibold text-slate-500 hover:text-slate-800 py-1">
              Kosongkan Keranjang
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
