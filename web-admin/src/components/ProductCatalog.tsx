import React, { useMemo, useState } from 'react';
import { Check, Eye, Minus, Plus, Search, X } from 'lucide-react';
import {
  formatRupiah,
  Product,
  ProductCategory,
  PRODUCTS,
} from '../data/products';
import { ProductVisual } from './ProductVisual';

export type PriceTier = 'retail' | 'wholesale';

interface ProductCatalogProps {
  priceTier: PriceTier;
  cartQtyById: Record<string, number>;
  onChangePriceTier: (tier: PriceTier) => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

const CATEGORIES: { id: 'all' | ProductCategory; label: string }[] = [
  { id: 'all', label: 'Semua Kemasan' },
  { id: 'galon', label: 'Kemasan Galon' },
  { id: 'botol', label: 'Kemasan Botol' },
  { id: 'gelas', label: 'Kemasan Gelas' },
];

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  priceTier,
  cartQtyById,
  onChangePriceTier,
  onAddToCart,
}) => {
  const [activeCategory, setActiveCategory] = useState<'all' | ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [modalQty, setModalQty] = useState<number>(1);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === 'all' || product.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.volumeSpec.toLowerCase().includes(q) ||
        product.shortDesc.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const openDetail = (product: Product) => {
    setSelectedProduct(product);
    setModalQty(priceTier === 'wholesale' ? product.wholesaleMinQty : 1);
  };

  const closeDetail = () => {
    setSelectedProduct(null);
  };

  const handleQuickAdd = (product: Product, qty: number) => {
    onAddToCart(product, qty);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((current) => (current === product.id ? null : current));
    }, 1100);
  };

  const getDisplayPrice = (product: Product) =>
    priceTier === 'wholesale' ? product.wholesalePrice : product.retailPrice;

  return (
    <section id="produk" className="border-b border-slate-200 bg-slate-50 py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-sky-800">
              Katalog Produk Resmi APEET
            </p>
            <h2
              className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Pilihan Kemasan Gelas, Botol &amp; Galon
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Foto produk asli kemasan APEET untuk kebutuhan rumah tangga, warung sembako,
              kantor, atau acara keluarga. Aktifkan mode harga grosir untuk stok usaha.
            </p>
          </div>

          {/* Pricing Tier Segmented Switch */}
          <div className="flex flex-col items-start gap-1.5 lg:items-end">
            <span className="text-xs font-medium text-slate-500">Mode Harga Tampil</span>
            <div
              role="group"
              aria-label="Pilih mode harga"
              className="inline-flex rounded-lg border border-slate-200 bg-white p-1 shadow-xs"
            >
              <button
                type="button"
                onClick={() => onChangePriceTier('retail')}
                className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-700 ${
                  priceTier === 'retail'
                    ? 'bg-sky-700 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Harga Eceran
              </button>
              <button
                type="button"
                onClick={() => onChangePriceTier('wholesale')}
                className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-700 ${
                  priceTier === 'wholesale'
                    ? 'bg-sky-700 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Harga Grosir / Warung
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter Bar + Search */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Filter kategori kemasan"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 shadow-xs"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-700 ${
                    isActive
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari kemasan atau ukuran..."
              aria-label="Cari produk APEET"
              className="h-10 w-full rounded-lg border border-slate-200 bg-white pr-3 pl-9 text-sm text-slate-900 shadow-xs placeholder:text-slate-400 focus:border-sky-700 focus:outline-none focus:ring-1 focus:ring-sky-700"
            />
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 rounded-xl border border-slate-200 bg-white px-6 py-12 text-center">
            <p className="font-display text-base font-semibold text-slate-900">
              Produk tidak ditemukan
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Coba hapus kata kunci pencarian atau pilih kategori Semua Kemasan.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="mt-4 inline-flex min-h-[40px] items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product, index) => {
              const displayPrice = getDisplayPrice(product);
              const isWholesale = priceTier === 'wholesale';
              const savings = product.retailPrice - product.wholesalePrice;
              const qtyInCart = cartQtyById[product.id] || 0;
              const isJustAdded = recentlyAddedId === product.id;

              return (
                <article
                  key={product.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-xs transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                >
                  {/* Real Studio Photograph */}
                  <button
                    type="button"
                    onClick={() => openDetail(product)}
                    aria-label={`Lihat detail ${product.name}`}
                    className="relative block aspect-[4/3] w-full overflow-hidden border-b border-slate-100 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-700"
                  >
                    <ProductVisual
                      variant={product.visual}
                      imageUrl={product.imageUrl}
                      alt={`Foto produk ${product.name} — ${product.volumeSpec}`}
                      priority={index < 3}
                      className="h-full w-full"
                    />
                  </button>

                  {/* Uniform Card Content */}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="truncate">
                        {product.categoryLabel} · {product.volumeSpec}
                      </span>
                      {qtyInCart > 0 ? (
                        <span className="shrink-0 font-semibold tabular-nums text-sky-800">
                          {qtyInCart} di keranjang
                        </span>
                      ) : product.tag ? (
                        <span className="shrink-0 font-medium text-sky-800">
                          {product.tag}
                        </span>
                      ) : null}
                    </div>

                    <h3 className="mt-2 font-display text-base font-semibold text-slate-900">
                      <button
                        type="button"
                        onClick={() => openDetail(product)}
                        className="text-left hover:text-sky-800 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-700"
                      >
                        {product.name}
                      </button>
                    </h3>

                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
                      {product.shortDesc}
                    </p>

                    <div className="mt-auto pt-5">
                      <div className="flex items-baseline justify-between border-t border-slate-100 pt-4">
                        <div>
                          <div className="flex items-baseline gap-1.5">
                            <span className="font-mono text-lg font-bold tabular-nums text-slate-900">
                              {formatRupiah(displayPrice)}
                            </span>
                            <span className="text-xs text-slate-500">
                              / {product.unitLabel}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                            {isWholesale
                              ? `Hemat ${formatRupiah(savings)} · min. ${product.wholesaleMinQty} ${product.unitLabel.toLowerCase()}`
                              : `Grosir ${formatRupiah(product.wholesalePrice)} (min. ${product.wholesaleMinQty})`}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            handleQuickAdd(
                              product,
                              isWholesale ? product.wholesaleMinQty : 1
                            )
                          }
                          className={`inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 ${
                            isJustAdded
                              ? 'bg-slate-900 hover:bg-slate-800'
                              : 'bg-sky-700 hover:bg-sky-800'
                          }`}
                        >
                          {isJustAdded ? (
                            <>
                              <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>Ditambahkan</span>
                            </>
                          ) : (
                            <>
                              <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>
                                {isWholesale
                                  ? `Tambah (${product.wholesaleMinQty})`
                                  : 'Tambah ke Keranjang'}
                              </span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => openDetail(product)}
                          aria-label={`Detail produk ${product.name}`}
                          className="inline-flex min-h-[40px] items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-700"
                        >
                          <Eye className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Detail</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Contiguous Product Detail Modal (PDP) */}
      {selectedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pdp-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-xs"
          onClick={closeDetail}
        >
          <div
            className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeDetail}
              aria-label="Tutup detail produk"
              className="absolute top-3 right-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white/95 text-slate-700 shadow-xs hover:bg-slate-100 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-700"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="md:col-span-6 bg-slate-100 flex items-center justify-center border-b md:border-b-0 md:border-r border-slate-200">
              <ProductVisual
                variant={selectedProduct.visual}
                imageUrl={selectedProduct.imageUrl}
                alt={`Foto detail ${selectedProduct.name}`}
                priority
                className="aspect-[4/3] md:aspect-auto md:h-full w-full"
              />
            </div>

            <div className="flex flex-col justify-between p-6 md:col-span-6">
              <div>
                <div className="text-xs text-slate-500">
                  {selectedProduct.categoryLabel} · {selectedProduct.volumeSpec}
                </div>
                <h3
                  id="pdp-title"
                  className="mt-1.5 font-display text-xl font-bold text-slate-900"
                >
                  {selectedProduct.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {selectedProduct.shortDesc}
                </p>

                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
                  {selectedProduct.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-mono text-xs font-semibold text-sky-700 mt-0.5">
                        0{idx + 1}.
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <span className="text-xs text-slate-500 block">
                      {modalQty >= selectedProduct.wholesaleMinQty
                        ? 'Harga Grosir Berlaku'
                        : 'Harga Eceran'}
                    </span>
                    <span className="font-mono text-2xl font-bold tabular-nums text-slate-900">
                      {formatRupiah(
                        modalQty >= selectedProduct.wholesaleMinQty
                          ? selectedProduct.wholesalePrice
                          : selectedProduct.retailPrice
                      )}
                    </span>
                    <span className="ml-1 text-xs text-slate-500">
                      / {selectedProduct.unitLabel}
                    </span>
                  </div>

                  <div className="text-right text-xs text-slate-500 tabular-nums">
                    Grosir {formatRupiah(selectedProduct.wholesalePrice)} min.{' '}
                    {selectedProduct.wholesaleMinQty} {selectedProduct.unitLabel.toLowerCase()}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <div className="inline-flex h-11 items-center rounded-lg border border-slate-300 bg-white">
                    <button
                      type="button"
                      onClick={() => setModalQty((q) => Math.max(1, q - 1))}
                      aria-label="Kurangi jumlah"
                      className="flex h-full w-10 items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span className="w-10 text-center font-mono text-sm font-semibold tabular-nums text-slate-900">
                      {modalQty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setModalQty((q) => q + 1)}
                      aria-label="Tambah jumlah"
                      className="flex h-full w-10 items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      handleQuickAdd(selectedProduct, modalQty);
                      closeDetail();
                    }}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-lg bg-sky-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-800 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
                  >
                    Tambah ·{' '}
                    <span className="ml-1.5 font-mono tabular-nums">
                      {formatRupiah(
                        (modalQty >= selectedProduct.wholesaleMinQty
                          ? selectedProduct.wholesalePrice
                          : selectedProduct.retailPrice) * modalQty
                      )}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
