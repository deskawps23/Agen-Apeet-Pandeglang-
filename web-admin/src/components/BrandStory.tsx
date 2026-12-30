import React from 'react';
import { PRODUCTS, TESTIMONIALS } from '../data/products';

const PHILOSOPHY = [
  {
    number: '01.',
    title: 'Seger',
    subtitle: 'Kesegaran Mineral Alami',
    description:
      'Diproses melalui sistem filtrasi multi-tahap, sterilisasi UV, dan ozonisasi modern sehingga menghasilkan rasa air yang ringan, jernih, dan menyegarkan di tenggorokan.',
    imageUrl: PRODUCTS.find((p) => p.id === 'apeet-botol-600')?.imageUrl || '',
    imageAlt: 'Botol APEET 600ml segar berembun',
  },
  {
    number: '02.',
    title: 'Cageur',
    subtitle: 'Menjaga Kebugaran Harian',
    description:
      'Setiap kemasan gelas, botol, dan galon APEET melewati uji kualitas laboratorium harian dengan kadar pH seimbang serta segel tutup higienis langsung dari pabrik.',
    imageUrl: PRODUCTS.find((p) => p.id === 'apeet-galon-refill')?.imageUrl || '',
    imageAlt: 'Galon APEET 19 liter tersegel higienis',
  },
  {
    number: '03.',
    title: 'Bageur',
    subtitle: 'Layanan Ramah & Amanah',
    description:
      'Tim pengantar Agen APEET Pandeglang mengutamakan ketepatan waktu, kesopanan saat bongkar muat di rumah atau warung, serta transparansi harga eceran dan grosir.',
    imageUrl: PRODUCTS.find((p) => p.id === 'apeet-gelas-240')?.imageUrl || '',
    imageAlt: 'Kemasan gelas APEET 220ml siap antar untuk acara',
  },
];

export const BrandStory: React.FC = () => {
  return (
    <section id="tentang" className="border-b border-slate-200 bg-slate-50 py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Brand Philosophy Header */}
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

        {/* 3-Column Editorial Value Blocks with real product photography */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PHILOSOPHY.map((item) => (
            <div
              key={item.title}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs"
            >
              <div className="aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-100">
                <img
                  src={item.imageUrl}
                  alt={item.imageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </div>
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
          ))}
        </div>

        {/* Adjacent Customer Proof / Testimonials */}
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
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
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
