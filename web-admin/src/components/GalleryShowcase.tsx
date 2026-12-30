import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Expand, Plus, X } from 'lucide-react';
import { formatRupiah, Product, SIQAYA_PRODUCT } from '../data/products';

interface GalleryItem {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  objectPosition?: string;
  actionType: 'scroll-products' | 'scroll-zones' | 'add-siqaya';
  actionLabel: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'promo-apeet-dus',
    eyebrow: 'Promo Grosir · Kemasan Gelas',
    title: 'Segar, Sehat, Setiap Saat',
    description:
      'Stok dus karton APEET 24 × 220 ml dan 48 × 220 ml siap melayani pesanan eceran rumah tangga, hajatan, hingga pasokan rutin toko di Pandeglang.',
    imageUrl: '/assets/aistudio/Screenshot_20261230-072243_2_56a620ac.jpg',
    imageAlt:
      'Poster promosi tumpukan dus Air Minum Dalam Kemasan APEET 24 x 220 ml dengan slogan Segar, Sehat, Setiap Saat',
    objectPosition: 'object-center',
    actionType: 'scroll-products',
    actionLabel: 'Lihat Harga Dus',
  },
  {
    id: 'stok-gudang-nyata',
    eyebrow: 'Stok Nyata · Gudang Pandeglang',
    title: 'SNI, Halal & Siap Kirim Harian',
    description:
      'Foto asli persediaan gudang Agen APEET Pandeglang: tumpukan dus APEET 48 × 220 ml, SIQAYA 330 ml, serta puluhan galon 19L tersegel rapi.',
    imageUrl: '/assets/aistudio/Screenshot_20261230-072305_2_8808929d.jpg',
    imageAlt:
      'Foto asli stok gudang Agen APEET Pandeglang berisi tumpukan dus APEET 48 x 220 ml, dus SIQAYA 330 ml, dan puluhan galon 19 liter tersegel',
    objectPosition: 'object-center',
    actionType: 'scroll-zones',
    actionLabel: 'Cek Area Antar',
  },
  {
    id: 'mitra-siqaya-600',
    eyebrow: 'Tersedia Juga · SIQAYA',
    title: 'SIQAYA Botol 600 ml',
    description:
      'Selain APEET, kami juga menyediakan air mineral SIQAYA 600 ml dan 330 ml. Praktis digabung dalam satu pengiriman Call & Delivery.',
    imageUrl: '/assets/aistudio/IMG-20261202-WA0024_1__fe86e94a.jpg',
    imageAlt:
      'Pelanggan tersenyum memegang botol air mineral SIQAYA 600 ml yang juga tersedia di Agen APEET Pandeglang',
    objectPosition: 'object-top',
    actionType: 'add-siqaya',
    actionLabel: `Tambah SIQAYA · ${formatRupiah(SIQAYA_PRODUCT.retailPrice)}`,
  },
];

interface GalleryShowcaseProps {
  siqayaQtyInCart: number;
  onAddProduct: (product: Product, quantity: number) => void;
}

export const GalleryShowcase: React.FC<GalleryShowcaseProps> = ({
  siqayaQtyInCart,
  onAddProduct,
}) => {
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [siqayaJustAdded, setSiqayaJustAdded] = useState(false);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  const handleAddSiqaya = () => {
    onAddProduct(SIQAYA_PRODUCT, 1);
    setSiqayaJustAdded(true);
    window.setTimeout(() => setSiqayaJustAdded(false), 1200);
  };

  return (
    <section
      id="galeri"
      className="border-b border-slate-200 bg-gradient-to-b from-white via-sky-50/35 to-white py-14 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-sky-800">
              Dokumentasi Asli · Stok &amp; Mitra Produk
            </p>
            <h2
              className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Galeri Resmi &amp; Persediaan Gudang Pandeglang
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Bukti stok nyata dus APEET, deretan galon 19L tersegel, serta pilihan produk
              pendamping SIQAYA yang siap diantar langsung dari gudang kami.
            </p>
          </div>

          <p className="text-xs text-slate-500 shrink-0">
            Klik foto untuk memperbesar tampilan
          </p>
        </div>

        {/* 3-Column Balanced Portrait Showcase */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3 items-stretch">
          {GALLERY_ITEMS.map((item) => {
            const isSiqaya = item.actionType === 'add-siqaya';

            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-lg"
              >
                {/* Portrait Frame matched closely to real uploaded ratios (3:4 & 1:1) */}
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  aria-label={`Perbesar foto ${item.title}`}
                  className="relative block aspect-[3/4] w-full overflow-hidden border-b border-slate-100 bg-slate-100 cursor-zoom-in focus-visible:outline-2 focus-visible:outline-sky-700"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
                      item.objectPosition || 'object-center'
                    }`}
                  />

                  {/* Subtle bottom scrim strictly on hover/focus for zoom affordance */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-end bg-gradient-to-t from-slate-950/55 via-slate-950/15 to-transparent p-3.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white">
                      <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Lihat Penuh</span>
                    </span>
                  </div>
                </button>

                {/* Clean Editorial Caption & Action */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-xs text-sky-800">
                    <span className="font-medium truncate">{item.eyebrow}</span>
                    {isSiqaya && siqayaQtyInCart > 0 && (
                      <span className="shrink-0 font-mono font-semibold tabular-nums text-sky-800">
                        {siqayaQtyInCart} di keranjang
                      </span>
                    )}
                  </div>

                  <h3 className="mt-1.5 font-display text-lg font-bold tracking-tight text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>

                  {isSiqaya && (
                    <p className="mt-3 text-xs text-slate-500 tabular-nums">
                      24 botol × 600 ml · Grosir {formatRupiah(SIQAYA_PRODUCT.wholesalePrice)} (min. 5 dus)
                    </p>
                  )}

                  <div className="mt-auto pt-5">
                    {item.actionType === 'add-siqaya' ? (
                      <button
                        type="button"
                        onClick={handleAddSiqaya}
                        className={`inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 ${
                          siqayaJustAdded
                            ? 'bg-slate-900 hover:bg-slate-800'
                            : 'bg-sky-700 hover:bg-sky-800'
                        }`}
                      >
                        {siqayaJustAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>SIQAYA Ditambahkan</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span className="tabular-nums">{item.actionLabel}</span>
                          </>
                        )}
                      </button>
                    ) : (
                      <a
                        href={
                          item.actionType === 'scroll-products' ? '#produk' : '#area-antar'
                        }
                        className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors duration-150 hover:border-sky-700 hover:text-sky-800 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
                      >
                        <span>{item.actionLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Full-View Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-xs"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Tutup pratinjau foto"
              className="absolute top-3 right-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white/95 text-slate-800 shadow-xs hover:bg-slate-100 cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="flex flex-1 items-center justify-center overflow-hidden bg-slate-950">
              <img
                src={lightboxItem.imageUrl}
                alt={lightboxItem.imageAlt}
                referrerPolicy="no-referrer"
                className="max-h-[68vh] w-full object-contain"
              />
            </div>

            <div className="flex flex-col gap-3 border-t border-slate-200 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="text-xs font-medium text-sky-800">{lightboxItem.eyebrow}</p>
                <h3
                  id="lightbox-title"
                  className="font-display text-base font-bold text-slate-900"
                >
                  {lightboxItem.title}
                </h3>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                  {lightboxItem.description}
                </p>
              </div>

              {lightboxItem.actionType === 'add-siqaya' && (
                <button
                  type="button"
                  onClick={() => {
                    handleAddSiqaya();
                    setLightboxItem(null);
                  }}
                  className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-sky-700 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-800 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="tabular-nums">Tambah SIQAYA</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
