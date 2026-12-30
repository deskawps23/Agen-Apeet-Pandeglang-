import React, { useState } from "react";
import { VisualVariant } from "../data/products";

interface ProductVisualProps {
  variant: VisualVariant;
  imageUrl?: string;
  alt?: string;
  priority?: boolean;
  className?: string;
}

const VARIANT_CONFIG: Record<VisualVariant, { src: string; label: string; sub: string }> = {
  "galon-refill": { src: "/assets/aistudio/IMG-20261202-WA0024_1__fe86e94a.jpg", label: "APEET 19L Isi Ulang", sub: "Galon dipinjamkan · Rp 16.000" },
  "galon-new": { src: "/assets/aistudio/IMG-20261202-WA0024_1__fe86e94a.jpg", label: "APEET 19L Perdana", sub: "Paket perdana + isi" },
  "botol-600": { src: "/assets/aistudio/IMG-20261202-WA0024_1__fe86e94a.jpg", label: "APEET Botol 600 ml", sub: "Rp 35.000 / dus" },
  "botol-330": { src: "/assets/aistudio/IMG-20261202-WA0024_1__fe86e94a.jpg", label: "APEET Botol 330 ml", sub: "Rp 32.000 / dus" },
  "botol-1500": { src: "/assets/aistudio/IMG-20261202-WA0024_1__fe86e94a.jpg", label: "APEET Botol 1500 ml", sub: "Kemasan botol besar" },
  "gelas-240": { src: "/assets/aistudio/IMG-20261202-WA0024_1__fe86e94a.jpg", label: "APEET Cup Gelas 200 ml", sub: "Rp 17.000 / dus" },
};

export const ProductVisual: React.FC<ProductVisualProps> = ({ variant, imageUrl, alt, priority = false, className = "" }) => {
  const [imgError, setImgError] = useState(false);
  const cfg = VARIANT_CONFIG[variant] || VARIANT_CONFIG["galon-refill"];
  const finalSrc = (imageUrl && imageUrl.trim()) ? imageUrl : cfg.src;
  const finalAlt = (alt && alt.trim()) ? alt : cfg.label;
  return (
    <div className={`relative flex items-center justify-center overflow-hidden bg-slate-100 select-none ${className}`}>
      {!imgError ? (
        <img src={finalSrc} alt={finalAlt} loading={priority ? "eager" : "lazy"} onError={() => setImgError(true)} className="h-full w-full object-cover object-center" />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-sky-50 via-white to-sky-100 px-4 py-6 text-center">
          <span className="font-display text-base font-extrabold text-sky-900">{cfg.label}</span>
          <span className="mt-1 text-xs font-medium text-sky-700">{cfg.sub}</span>
        </div>
      )}
    </div>
  );
};
