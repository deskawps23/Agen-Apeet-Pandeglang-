import React, { useState } from 'react';
import { ArrowDown, Droplets, PhoneCall } from 'lucide-react';
import { AGENT_CONTACT } from '../data/products';

export const Hero: React.FC<{ onQuickOrderClick: () => void }> = ({ onQuickOrderClick }) => {
  const [imgErr, setImgErr] = useState(false);
  return (
    <section id="top" className="border-b border-slate-200 bg-white py-10 lg:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="text-xs font-medium text-sky-800">Agen Resmi AMDK Pandeglang · Seger, Cageur, Bageur</p>
          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">Air Minum APEET Segar Siap Antar ke Pintu Anda</h1>
          <p className="mt-4 text-sm sm:text-base text-slate-600">Distribusi resmi AMDK APEET untuk keluarga, warung, kantor, dan acara di Kabupaten Pandeglang.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#produk" onClick={onQuickOrderClick} className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-sky-700 px-6 py-3 text-sm font-semibold text-white hover:bg-sky-800">
              <span>Lihat Katalog &amp; Pesan</span><ArrowDown className="h-4 w-4" />
            </a>
            <a href={AGENT_CONTACT.phoneHref} className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:border-sky-700 hover:text-sky-800">
              <PhoneCall className="h-4 w-4 text-sky-700" /><span className="tabular-nums">Call {AGENT_CONTACT.phoneDisplay}</span>
            </a>
          </div>
        </div>
        <div className="lg:col-span-6 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
          {!imgErr ? (
            <img src="/assets/aistudio/image_e2f6b157.png" alt="Banner resmi AMDK APEET Pandeglang" onError={() => setImgErr(true)} className="aspect-[16/9] w-full object-cover" />
          ) : (
            <div className="flex aspect-[16/9] w-full flex-col items-center justify-center bg-gradient-to-br from-sky-900 via-sky-800 to-cyan-700 p-8 text-center text-white">
              <Droplets className="h-10 w-10 text-sky-200" />
              <p className="mt-3 font-display text-2xl font-extrabold">APEET AMDK Pandeglang</p>
              <p className="mt-1 text-sm text-sky-100">Seger · Cageur · Bageur — Gelas, Botol &amp; Galon</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
