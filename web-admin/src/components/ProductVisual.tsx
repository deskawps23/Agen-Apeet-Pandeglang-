import React, { useState } from 'react';
import { VisualVariant } from '../data/products';

interface ProductVisualProps {
  variant: VisualVariant;
  className?: string;
}

const VARIANT_IMAGE_MAP: Record<VisualVariant, string> = {
  'galon-refill': '/assets/aistudio/IMG-20261202-WA0024_1__fe86e94a.jpg',
  'galon-new': '/assets/aistudio/image_e2f6b157.png',
  'botol-600': '/assets/aistudio/IMG-20261202-WA0024_1__fe86e94a.jpg',
  'botol-330': '/assets/aistudio/Screenshot_20261230-072243_2_56a620ac.jpg',
  'botol-1500': '/assets/aistudio/image_e2f6b157.png',
  'gelas-240': '/assets/aistudio/Screenshot_20261230-072305_2_8808929d.jpg',
};

const renderFallbackSvg = (variant: VisualVariant) => {
  switch (variant) {
    case 'galon-refill':
      return (
        <svg viewBox="0 0 240 200" className="relative z-10 h-44 w-44 drop-shadow-sm">
          <rect x="106" y="20" width="28" height="14" rx="3" fill="#0ea5e9" />
          <path
            d="M104 44 C82 50 70 64 70 80 L70 166 C70 175 77 180 86 180 L154 180 C163 180 170 175 170 166 L170 80 C170 64 158 50 136 44 Z"
            fill="#0284c7"
          />
          <rect x="83" y="102" width="74" height="44" rx="4" fill="#ffffff" />
          <text x="120" y="129" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fontSize="15" fill="#0369a1">
            APEET
          </text>
        </svg>
      );
    case 'galon-new':
      return (
        <svg viewBox="0 0 240 200" className="relative z-10 h-44 w-44 drop-shadow-sm">
          <rect x="106" y="20" width="28" height="14" rx="3" fill="#38bdf8" />
          <path
            d="M104 44 C82 50 70 64 70 80 L70 166 C70 175 77 180 86 180 L154 180 C163 180 170 175 170 166 L170 80 C170 64 158 50 136 44 Z"
            fill="#0369a1"
          />
          <rect x="83" y="102" width="74" height="44" rx="4" fill="#ffffff" />
          <text x="120" y="129" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fontSize="14" fill="#0369a1">
            PERDANA
          </text>
        </svg>
      );
    case 'botol-600':
    case 'botol-330':
    case 'botol-1500':
      return (
        <svg viewBox="0 0 240 200" className="relative z-10 h-44 w-44 drop-shadow-sm">
          <rect x="107" y="16" width="26" height="12" rx="3" fill="#0284c7" />
          <path
            d="M108 32 L100 48 C91 56 89 64 89 76 L89 166 C89 175 95 180 104 180 L136 180 C145 180 151 175 151 166 L151 76 C151 64 149 56 140 48 L132 32 Z"
            fill="#e0f2fe"
            stroke="#0284c7"
            strokeWidth="2"
          />
          <rect x="89" y="98" width="62" height="34" fill="#ffffff" />
          <text x="120" y="119" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fontSize="13" fill="#0369a1">
            APEET
          </text>
        </svg>
      );
    case 'gelas-240':
    default:
      return (
        <svg viewBox="0 0 240 200" className="relative z-10 h-44 w-44 drop-shadow-sm">
          <path
            d="M90 66 L150 66 L142 152 C141 158 136 162 130 162 L110 162 C104 162 99 158 98 152 Z"
            fill="#ffffff"
            stroke="#0284c7"
            strokeWidth="2"
          />
          <ellipse cx="120" cy="66" rx="34" ry="11" fill="#0284c7" />
          <text x="120" y="118" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fontSize="13" fill="#0369a1">
            APEET
          </text>
        </svg>
      );
  }
};

export const ProductVisual: React.FC<ProductVisualProps> = ({ variant, className = '' }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const imgSrc = VARIANT_IMAGE_MAP[variant];

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-slate-100 select-none ${className}`}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(135deg, rgba(224,242,254,0.85) 0%, rgba(241,245,249,0.95) 55%, rgba(186,230,253,0.45) 100%)',
        }}
      />
      {!imgFailed && imgSrc ? (
        <img
          src={imgSrc}
          alt=""
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="relative z-10 h-full w-full object-cover"
        />
      ) : (
        renderFallbackSvg(variant)
      )}
    </div>
  );
};
