import React from 'react';
import { VisualVariant } from '../data/products';

export const ProductVisual: React.FC<{ variant: VisualVariant; className?: string }> = ({ variant, className = '' }) => (
  <div className={`relative flex items-center justify-center overflow-hidden bg-slate-100 select-none ${className}`} aria-hidden="true">
    <div className="absolute inset-0 opacity-60 bg-gradient-to-br from-sky-100/85 via-slate-100 to-sky-200/45" />
    <svg viewBox="0 0 240 200" className="relative z-10 h-40 w-40 drop-shadow-sm">
      <rect x="106" y="22" width="28" height="14" rx="3" fill="#0284c7" />
      <path d="M104 44 C82 50 70 64 70 80 L70 166 C70 175 77 180 86 180 L154 180 C163 180 170 175 170 166 L170 80 C170 64 158 50 136 44 Z" fill="#0369a1" />
      <rect x="83" y="102" width="74" height="44" rx="4" fill="#ffffff" />
      <text x="120" y="124" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fontSize="15" fill="#0369a1">APEET</text>
      <text x="120" y="137" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="600" fontSize="6.5" fill="#0284c7">{variant.toUpperCase()}</text>
    </svg>
  </div>
);
