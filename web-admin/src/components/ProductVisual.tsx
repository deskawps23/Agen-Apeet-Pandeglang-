import React from "react";
import { VisualVariant } from "../data/products";

interface ProductVisualProps {
  variant: VisualVariant;
  className?: string;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({ variant, className = "" }) => {
  return (
    <div className={`relative flex items-center justify-center overflow-hidden bg-sky-50 select-none ${className}`} aria-hidden="true">
      {variant === "galon-refill" && (
        <svg viewBox="0 0 240 200" className="h-44 w-44">
          <rect x="106" y="18" width="28" height="16" rx="3" fill="#0284c7" />
          <path d="M104 42 C82 48 70 62 70 78 L70 166 C70 175 77 180 86 180 L154 180 C163 180 170 175 170 166 L170 78 C170 62 158 48 136 42 Z" fill="#0369a1" />
          <rect x="83" y="100" width="74" height="44" rx="4" fill="#ffffff" />
          <text x="120" y="128" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fontSize="16" fill="#0369a1">APEET</text>
          <text x="120" y="139" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontWeight="600" fontSize="6.5" fill="#475569">ISI ULANG 19L</text>
        </svg>
      )}
      {variant === "galon-new" && (
        <svg viewBox="0 0 240 200" className="h-44 w-44">
          <rect x="106" y="18" width="28" height="16" rx="3" fill="#0ea5e9" />
          <path d="M104 42 C82 48 70 62 70 78 L70 166 C70 175 77 180 86 180 L154 180 C163 180 170 175 170 166 L170 78 C170 62 158 48 136 42 Z" fill="#0284c7" />
          <rect x="83" y="100" width="74" height="44" rx="4" fill="#ffffff" />
          <text x="120" y="128" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fontSize="16" fill="#0369a1">APEET</text>
          <text x="120" y="139" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontWeight="600" fontSize="6.5" fill="#475569">PERDANA + ISI</text>
        </svg>
      )}
      {variant === "botol-600" && (
        <svg viewBox="0 0 240 200" className="h-44 w-44">
          <rect x="107" y="16" width="26" height="14" rx="3" fill="#0284c7" />
          <path d="M108 30 L100 48 C91 56 89 64 89 76 L89 166 C89 175 95 180 104 180 L136 180 C145 180 151 175 151 166 L151 76 C151 64 149 56 140 48 L132 30 Z" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
          <rect x="89" y="100" width="62" height="32" fill="#ffffff" />
          <text x="120" y="119" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fontSize="14" fill="#0369a1">APEET</text>
          <text x="120" y="128" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="600" fontSize="6.5" fill="#0284c7">600 ML</text>
        </svg>
      )}
      {variant === "botol-330" && (
        <svg viewBox="0 0 240 200" className="h-44 w-44">
          <rect x="108" y="34" width="24" height="12" rx="2.5" fill="#0284c7" />
          <path d="M109 46 L102 58 C95 65 93 72 93 82 L93 166 C93 174 99 178 106 178 L134 178 C141 178 147 174 147 166 L147 82 C147 72 145 65 138 58 L131 46 Z" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
          <rect x="93" y="100" width="54" height="28" fill="#ffffff" />
          <text x="120" y="117" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fontSize="12" fill="#0369a1">APEET</text>
          <text x="120" y="125" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="600" fontSize="6" fill="#0284c7">330 ML</text>
        </svg>
      )}
      {variant === "botol-1500" && (
        <svg viewBox="0 0 240 200" className="h-44 w-44">
          <rect x="106" y="12" width="28" height="14" rx="3" fill="#0369a1" />
          <path d="M107 26 L98 44 C87 54 84 64 84 78 L84 170 C84 179 91 184 101 184 L139 184 C149 184 156 179 156 170 L156 78 C156 64 153 54 142 44 L133 26 Z" fill="#bae6fd" stroke="#0369a1" strokeWidth="2" />
          <rect x="84" y="96" width="72" height="36" fill="#ffffff" />
          <text x="120" y="117" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fontSize="16" fill="#0369a1">APEET</text>
          <text x="120" y="128" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="600" fontSize="7" fill="#0284c7">1500 ML</text>
        </svg>
      )}
      {variant === "gelas-240" && (
        <svg viewBox="0 0 240 200" className="h-44 w-44">
          <path d="M88 64 L152 64 L143 154 C142 160 137 164 131 164 L109 164 C103 164 98 160 97 154 Z" fill="#ffffff" stroke="#0284c7" strokeWidth="2" />
          <ellipse cx="120" cy="64" rx="35" ry="11" fill="#0284c7" />
          <text x="120" y="116" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fontSize="14" fill="#0369a1">APEET</text>
          <text x="120" y="127" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="600" fontSize="6.5" fill="#0284c7">220/240 ML</text>
        </svg>
      )}
    </div>
  );
};
