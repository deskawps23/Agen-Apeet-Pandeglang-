import React, { useState } from 'react';
import { ArrowDown, Droplets, PhoneCall } from 'lucide-react';
import { AGENT_CONTACT } from '../data/products';

interface HeroProps {
  onQuickOrderClick: () => void;
}

const SERVICE_STRIP = [
  {
    index: '01.',
    title: 'Pengiriman Cepat',
    detail: 'Estimasi tiba 25–60 menit untuk wilayah Pandeglang & sekitarnya.',
  },
  {
    index: '02.',
    title: 'Gratis Ongkos Kirim',
    detail: 'Minimal pemesanan 2 galon atau 2 dus khusus area Pandeglang kota.',
  },
  {
    index: '03.',
    title: 'Harga Agen Resmi',
    detail: 'Tersedia harga eceran rumah tangga dan harga grosir warung/toko.',
  },
  {
    index: '04.',
    title: 'Sistem Call & Delivery',
    detail: 'Pesan lewat web, WhatsApp, atau telepon. Bayar COD di tempat.',
  },
];

export const Hero: React.FC<HeroProps> = ({ onQuickOrderClick }) => {
  const [bannerError, setBannerError] = useState(false);

  return (
    <section
      id="top"
      className="border-b border-slate-200 bg-gradient-to-b from-sky-50/60 via-white to-white"
    >
      <div className="mx-auto max-w-6xl px-4 pt-8 pb-10 sm:px-6 lg:pt-12 lg:pb-14">
        {/* 2-Column Editorial Hero Split */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-sky-800">
              Agen Resmi AMDK Pandeglang · Seger, Cageur, Bageur
            </p>

            <h1
              className="mt-3 font-display font-extrabold tracking-tight text-slate-900"
              style={{
                fontSize: 'clamp(2.1rem, 3.4vw, 3.15rem)',
                lineHeight: 1.12,
                textWrap: 'balance',
              }}
            >
              Air Minum APEET Segar Siap Antar ke Pintu Anda
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
              Distribusi resmi Air Minum Dalam Kemasan (AMDK) APEET untuk keluarga, warung,
              kantor, hingga kebutuhan acara di Kabupaten Pandeglang. Tersedia lengkap kemasan
              gelas, botol, dan galon dengan layanan Call &amp; Delivery setiap hari.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#produk"
                onClick={onQuickOrderClick}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-sky-700 px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors duration-150 hover:bg-sky-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
              >
                <span>Lihat Katalog &amp; Pesan</span>
                <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={AGENT_CONTACT.phoneHref}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-xs transition-colors duration-150 hover:border-sky-700 hover:text-sky-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
              >
                <PhoneCall className="h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
                <span className="tabular-nums">Call {AGENT_CONTACT.phoneDisplay}</span>
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
              <span>{AGENT_CONTACT.hours}</span>
              <span aria-hidden="true">·</span>
              <span>Stok Pabrik Tersegel</span>
              <span aria-hidden="true">·</span>
              <span>COD &amp; Transfer</span>
            </div>
          </div>

          {/* Right Featured Banner Media Column */}
          <div className="lg:col-span-7 flex">
            <div className="relative flex w-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-lg shadow-sky-900/8">
              <div className="relative aspect-[16/9] w-full flex-1 bg-sky-950">
                {!bannerError ? (
                  <img
                    src="/assets/aistudio/image_e2f6b157.png"
                    alt="Banner resmi AMDK APEET — Seger, Cageur, Bageur, siap melayani dengan sistem call dan delivery untuk Kemasan Gelas, Kemasan Botol, dan Kemasan Galon"
                    referrerPolicy="no-referrer"
                    onError={() => setBannerError(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-sky-900 via-sky-800 to-cyan-700 p-8 text-center text-white">
                    <Droplets className="h-10 w-10 text-sky-200" aria-hidden="true" />
                    <p className="mt-3 font-display text-2xl font-extrabold tracking-tight">
                      APEET AMDK Pandeglang
                    </p>
                    <p className="mt-1 text-sm text-sky-100">
                      Seger · Cageur · Bageur — Kemasan Gelas, Botol &amp; Galon
                    </p>
                  </div>
                )}
              </div>

              {/* Clean structural caption bar underneath media */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 bg-white px-4 py-3 text-xs text-slate-600">
                <span className="font-medium text-slate-800">
                  Varian Resmi: Gelas 220ml · Botol 330–1500ml · Galon 19L · SIQAYA
                </span>
                <span className="font-mono tabular-nums font-medium text-sky-800">
                  Melayani Seluruh Pandeglang
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Service Strip */}
        <div className="mt-10 grid grid-cols-1 gap-6 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICE_STRIP.map((item) => (
            <div key={item.index} className="flex flex-col">
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-xs font-semibold tabular-nums text-sky-700">
                  {item.index}
                </span>
                <h2 className="font-display text-sm font-semibold text-slate-900">
                  {item.title}
                </h2>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
