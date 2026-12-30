import React from "react";

export type VisualVariant =
  | "galon-refill"
  | "galon-new"
  | "bottle-600"
  | "bottle-330"
  | "bottle-1500"
  | "cup-240";

interface ProductVisualProps {
  variant: VisualVariant;
  className?: string;
}

const VARIANT_META: Record<VisualVariant, { label: string; sub: string; badge: string }> = {
  "galon-refill": { label: "APEET 19L", sub: "Galon Dipinjamkan · Isi Ulang", badge: "19L" },
  "galon-new": { label: "APEET 19L", sub: "Paket Perdana + Galon Baru", badge: "19L+GALON" },
  "bottle-600": { label: "APEET 600 ML", sub: "1 Dus · 24 Botol", badge: "24×600ML" },
  "bottle-330": { label: "APEET 330 ML", sub: "1 Dus · 24 Botol", badge: "24×330ML" },
  "bottle-1500": { label: "APEET 1500 ML", sub: "1 Dus · 12 Botol", badge: "12×1500ML" },
  "cup-240": { label: "APEET GELAS", sub: "1 Dus · 48 Cup", badge: "48 CUP" },
};

export const ProductVisual: React.FC<ProductVisualProps> = ({ variant, className = "" }) => {
  const meta = VARIANT_META[variant] || VARIANT_META["galon-refill"];
  return (
    <div className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-sky-50 via-white to-sky-100 px-4 py-5 select-none ${className}`} aria-hidden="true">
      <span className="rounded-full border border-sky-200 bg-white/90 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-sky-800 shadow-2xs">{meta.badge}</span>
      <div className="mt-3 flex h-20 w-20 items-center justify-center rounded-2xl border border-sky-200/80 bg-white shadow-xs">
        <svg viewBox="0 0 64 64" className="h-12 w-12 text-sky-700" fill="none">
          <path d="M32 8C32 8 14 28.5 14 40.5C14 50.44 22.06 58.5 32 58.5C41.94 58.5 50 50.44 50 40.5C50 28.5 32 8 32 8Z" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="2.5" />
          <path d="M23 41.5C23 46.47 27.03 50.5 32 50.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>
      <div className="mt-3 text-center">
        <div className="font-display text-sm font-extrabold tracking-tight text-slate-900">{meta.label}</div>
        <div className="mt-0.5 text-xs font-medium text-sky-800">{meta.sub}</div>
      </div>
    </div>
  );
};
