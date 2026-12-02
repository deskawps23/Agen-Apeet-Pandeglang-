import React from 'react';
import { Plus } from 'lucide-react';
import { APEET_PRODUCTS, DELIVERY_AREAS, ProductItem } from '../data/products';
import { ProductVisual } from './ProductVisual';

interface ProductCatalogProps {
  onAddToCart: (item: ProductItem) => void;
}

const formatRupiah = (amount: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);

export const ProductCatalog: React.FC<ProductCatalogProps> = ({ onAddToCart }) => (
  <section className="py-12">
    <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-12">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-700">Katalog Resmi</p>
        <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-slate-900">Produk AMDK APEET</h2>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {APEET_PRODUCTS.map((item) => (
            <article key={item.id} className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
              <div>
                <ProductVisual variant={item.variant} className="h-44 w-full" />
                <div className="p-4">
                  <span className="inline-block rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-semibold text-sky-800">{item.category}</span>
                  <h3 className="mt-2 font-display text-base font-bold text-slate-900">{item.name}</h3>
                  <p className="mt-1 text-xs text-slate-600">{item.description}</p>
                </div>
              </div>
              <div className="border-t border-slate-100 p-4 flex items-center justify-between gap-2">
                <div>
                  <p className="font-mono text-sm font-bold text-sky-900">{formatRupiah(item.price)}</p>
                  <p className="text-[11px] text-slate-500">{item.unitLabel}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onAddToCart(item)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-sky-700 px-3 py-2 text-xs font-semibold text-white hover:bg-sky-800"
                >
                  <Plus className="h-4 w-4" />
                  <span>Tambah</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div id="area-antar" className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="font-display text-xl font-extrabold text-slate-900">Area Antar Kabupaten Pandeglang</h2>
        <p className="mt-1 text-sm text-slate-600">Layanan pengiriman langsung dari agen untuk kebutuhan rumah tangga, warung, kantor, dan acara.</p>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {DELIVERY_AREAS.map((area) => (
            <div key={area.kecamatan} className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-sm">
              <p className="font-bold text-sky-900">Kec. {area.kecamatan}</p>
              <p className="mt-1 text-xs text-slate-600">{area.kelurahan}</p>
              <p className="mt-2 text-xs font-semibold text-sky-700">{area.ongkir}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
