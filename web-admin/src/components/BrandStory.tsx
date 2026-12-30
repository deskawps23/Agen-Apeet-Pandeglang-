import React, { useState } from 'react';
import { TESTIMONIALS } from '../data/products';

const PHILOSOPHY = [
  {
    id: 'seger',
    number: '01.',
    title: 'Seger',
    subtitle: 'Kesegaran Mineral Alami',
    image: '/assets/aistudio/IMG-20261202-WA0024_1__fe86e94a.jpg',
    alt: 'Botol APEET segar berembun',
    description:
      'Diproses melalui sistem filtrasi multi-tahap, sterilisasi UV, dan ozonisasi modern sehingga menghasilkan rasa air yang ringan, jernih, dan menyegarkan di tenggorokan.',
  },
  {
    id: 'cageur',
    number: '02.',
    title: 'Cageur',
    subtitle: 'Menjaga Kebugaran Harian',
    image: '/assets/aistudio/image_e2f6b157.png',
    alt: 'Kemasan APEET tersegel higienis',
    description:
      'Setiap kemasan gelas, botol, dan galon APEET melewati uji kualitas laboratorium harian dengan kadar pH seimbang serta segel tutup higienis langsung dari pabrik.',
  },
  {
    id: 'bageur',
    number: '03.',
    title: 'Bageur',
    subtitle: 'Layanan Ramah & Amanah',
    image: '/assets/aistudio/Screenshot_20261230-072305_2_8808929d.jpg',
    alt: 'Kemasan APEET siap antar untuk acara',
    description:
      'Tim pengantar Agen APEET Pandeglang mengutamakan ketepatan waktu, kesopanan saat bongkar muat di rumah atau warung, serta transparansi harga eceran dan grosir.',
  },
];

export const BrandStory: React.FC = () => {
  const [hiddenImages, setHiddenImages] = useState<Record<string, boolean>>({});

  return (
    <section id="tentang" className="border-b border-slate-200 bg-slate-50 py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-sky-800">
            Nilai Kami di Pandeglang
          </p>
          <h2
            className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            style={{ textWrap: 'balance' }}
          >
            Seger, Cageur, Bageur dalam Setiap Tetes
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            Bukan sekadar slogan—tiga prinsip ini menjadi standar mutu produk dan
            pelayanan harian kami untuk masyarakat Kabupaten Pandeglang.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PHILOSOPHY.map((item) => {
            const showImg = item.image && !hiddenImages[item.id];
            return (
              <div
                key={item.title}
                className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                {showImg && (
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-100">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      onError={() =>
                        setHiddenImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs font-semibold tabular-nums text-sky-700">
                      {item.number}
                    </span>
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-1 text-xs font-medium text-sky-800">{item.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-14 border-t border-slate-200 pt-12">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-wide text-sky-800">
                Kepercayaan Pelanggan Lokal
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-slate-900 sm:text-2xl">
                Dipercaya Warung, Kantor &amp; Keluarga di Pandeglang
              </h3>
            </div>
            <p className="text-xs text-slate-500">
              Pelanggan rutin mingguan &amp; pesanan acara
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
              >
                <blockquote className="text-sm leading-relaxed text-slate-700">
                  “{item.quote}”
                </blockquote>

                <figcaption className="mt-5 border-t border-slate-100 pt-4">
                  <p className="font-display text-sm font-semibold text-slate-900">
                    {item.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    {item.role} · {item.location}
                  </p>
                  <p className="mt-1.5 font-mono text-xs font-medium tabular-nums text-sky-800">
                    {item.metric}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
