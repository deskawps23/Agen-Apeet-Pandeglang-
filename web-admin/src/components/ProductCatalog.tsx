import React from 'react';
import { Plus } from 'lucide-react';
import { APEET_PRODUCTS, ProductItem } from '../data/products';
import { ProductVisual } from './ProductVisual';

const rp = (n: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);

export const ProductCatalog: React.FC<{ onAddToCart: (item: ProductItem) => void }> = ({ onAddToCart }) => (
  <section className="py-10 bg-slate-50">
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-wider text-sky-700">Katalog Resmi</p>
      <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-900">Produk AMDK APEET</h2>
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {APEET_PRODUCTS.map((item) => (
          <article key={item.id} className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div>
              <ProductVisual variant={item.variant} className="h-40 w-full" />
              <div className="p-4">
                <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-semibold text-sky-800">{item.category}</span>
                <h3 className="mt-2 font-display text-base font-bold text-slate-900">{item.name}</h3>
                <p className="mt-1 text-xs text-slate-600">{item.description}</p>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-slate-100 p-4">
              <div>
                <p className="font-mono text-sm font-bold text-sky-900">{rp(item.price)}</p>
                <p className="text-[11px] text-slate-500">{item.unitLabel}</p>
              </div>
              <button type="button" onClick={() => onAddToCart(item)} className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-sky-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-800">
                <Plus className="h-4 w-4" /><span>Tambah</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
