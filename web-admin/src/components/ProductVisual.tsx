import React from 'react';
import { VisualVariant } from '../data/products';

interface ProductVisualProps {
  variant: VisualVariant;
  className?: string;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({ variant, className = '' }) => {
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
      <div className="absolute -bottom-10 left-1/2 h-16 w-44 -translate-x-1/2 rounded-full bg-sky-900/10 blur-xl" />

      {variant === 'galon-refill' && (
        <svg viewBox="0 0 240 200" className="relative z-10 h-44 w-44 drop-shadow-sm">
          <defs>
            <linearGradient id="galonBodyRefill" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0284c7" stopOpacity="0.88" />
              <stop offset="55%" stopColor="#0369a1" stopOpacity="0.94" />
              <stop offset="100%" stopColor="#0c4a6e" stopOpacity="0.98" />
            </linearGradient>
            <linearGradient id="galonHighlight" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.06" />
            </linearGradient>
          </defs>
          <rect x="106" y="20" width="28" height="14" rx="3" fill="#0ea5e9" />
          <rect x="109" y="16" width="22" height="6" rx="2" fill="#38bdf8" />
          <rect x="104" y="34" width="32" height="10" rx="2" fill="#0369a1" />
          <path
            d="M104 44 C82 50 70 64 70 80 L70 166 C70 175 77 180 86 180 L154 180 C163 180 170 175 170 166 L170 80 C170 64 158 50 136 44 Z"
            fill="url(#galonBodyRefill)"
          />
          <line x1="72" y1="90" x2="168" y2="90" stroke="#7dd3fc" strokeOpacity="0.35" strokeWidth="2.5" />
          <line x1="72" y1="158" x2="168" y2="158" stroke="#7dd3fc" strokeOpacity="0.35" strokeWidth="2.5" />
          <path
            d="M84 62 C78 68 77 78 77 88 L77 166 C77 170 80 173 84 173 L92 173 L92 62 Z"
            fill="url(#galonHighlight)"
          />
          <rect x="83" y="102" width="74" height="44" rx="4" fill="#ffffff" />
          <rect x="83" y="102" width="74" height="12" rx="4" fill="#0284c7" />
          <text
            x="120"
            y="130"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="800"
            fontSize="16"
            fill="#0369a1"
            letterSpacing="0.5"
          >
            APEET
          </text>
          <text
            x="120"
            y="141"
            textAnchor="middle"
            fontFamily="DM Sans, sans-serif"
            fontWeight="600"
            fontSize="6.5"
            fill="#475569"
          >
            AIR MINERAL 19 LITER
          </text>
        </svg>
      )}

      {variant === 'galon-new' && (
        <svg viewBox="0 0 240 200" className="relative z-10 h-44 w-44 drop-shadow-sm">
          <defs>
            <linearGradient id="galonBodyNew" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.82" />
              <stop offset="50%" stopColor="#0284c7" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#075985" stopOpacity="0.96" />
            </linearGradient>
          </defs>
          <g transform="translate(26, 6) scale(0.86)" opacity="0.55">
            <rect x="106" y="20" width="28" height="14" rx="3" fill="#0ea5e9" />
            <path
              d="M104 44 C82 50 70 64 70 80 L70 166 C70 175 77 180 86 180 L154 180 C163 180 170 175 170 166 L170 80 C170 64 158 50 136 44 Z"
              fill="#0369a1"
            />
          </g>
          <g transform="translate(-14, 0)">
            <rect x="106" y="20" width="28" height="14" rx="3" fill="#0ea5e9" />
            <rect x="109" y="16" width="22" height="6" rx="2" fill="#7dd3fc" />
            <rect x="104" y="34" width="32" height="10" rx="2" fill="#0284c7" />
            <path
              d="M104 44 C82 50 70 64 70 80 L70 166 C70 175 77 180 86 180 L154 180 C163 180 170 175 170 166 L170 80 C170 64 158 50 136 44 Z"
              fill="url(#galonBodyNew)"
            />
            <line x1="72" y1="90" x2="168" y2="90" stroke="#bae6fd" strokeOpacity="0.45" strokeWidth="2.5" />
            <line x1="72" y1="158" x2="168" y2="158" stroke="#bae6fd" strokeOpacity="0.45" strokeWidth="2.5" />
            <rect x="83" y="102" width="74" height="44" rx="4" fill="#ffffff" />
            <rect x="83" y="102" width="74" height="12" rx="4" fill="#0369a1" />
            <text
              x="120"
              y="130"
              textAnchor="middle"
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontWeight="800"
              fontSize="16"
              fill="#0369a1"
            >
              APEET
            </text>
            <text
              x="120"
              y="141"
              textAnchor="middle"
              fontFamily="DM Sans, sans-serif"
              fontWeight="600"
              fontSize="6.5"
              fill="#475569"
            >
              GALON PERDANA + ISI
            </text>
          </g>
        </svg>
      )}

      {variant === 'botol-600' && (
        <svg viewBox="0 0 240 200" className="relative z-10 h-44 w-44 drop-shadow-sm">
          <defs>
            <linearGradient id="petBottle600" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#e0f2fe" />
              <stop offset="35%" stopColor="#ffffff" />
              <stop offset="75%" stopColor="#bae6fd" />
              <stop offset="100%" stopColor="#7dd3fc" />
            </linearGradient>
          </defs>
          <g transform="translate(36, 10) scale(0.9)" opacity="0.72">
            <rect x="108" y="18" width="24" height="12" rx="2" fill="#0369a1" />
            <path
              d="M108 30 L102 44 C94 52 92 60 92 72 L92 166 C92 174 98 178 106 178 L134 178 C142 178 148 174 148 166 L148 72 C148 60 146 52 138 44 L132 30 Z"
              fill="url(#petBottle600)"
              stroke="#7dd3fc"
              strokeWidth="1.5"
            />
          </g>
          <g transform="translate(-14, 0)">
            <rect x="107" y="16" width="26" height="12" rx="3" fill="#0284c7" />
            <rect x="105" y="28" width="30" height="4" rx="1.5" fill="#0369a1" />
            <path
              d="M108 32 L100 48 C91 56 89 64 89 76 L89 166 C89 175 95 180 104 180 L136 180 C145 180 151 175 151 166 L151 76 C151 64 149 56 140 48 L132 32 Z"
              fill="url(#petBottle600)"
              stroke="#38bdf8"
              strokeWidth="1.5"
            />
            <line x1="90" y1="84" x2="150" y2="84" stroke="#7dd3fc" strokeWidth="1.5" strokeOpacity="0.6" />
            <line x1="90" y1="154" x2="150" y2="154" stroke="#7dd3fc" strokeWidth="1.5" strokeOpacity="0.6" />
            <rect x="89" y="96" width="62" height="40" fill="#0284c7" />
            <rect x="89" y="102" width="62" height="28" fill="#ffffff" fillOpacity="0.94" />
            <text
              x="120"
              y="120"
              textAnchor="middle"
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontWeight="800"
              fontSize="14"
              fill="#0369a1"
            >
              APEET
            </text>
            <text
              x="120"
              y="128"
              textAnchor="middle"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="600"
              fontSize="6.5"
              fill="#0284c7"
            >
              600 ML · 24 PCS
            </text>
          </g>
        </svg>
      )}

      {variant === 'botol-330' && (
        <svg viewBox="0 0 240 200" className="relative z-10 h-44 w-44 drop-shadow-sm">
          <defs>
            <linearGradient id="petBottle330" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#e0f2fe" />
              <stop offset="40%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#7dd3fc" />
            </linearGradient>
          </defs>
          {[-24, 24].map((offset, idx) => (
            <g key={offset} transform={`translate(${offset}, ${idx === 0 ? 12 : 6})`}>
              <rect x="108" y="36" width="24" height="10" rx="2.5" fill="#0284c7" />
              <path
                d="M109 46 L102 58 C95 65 93 72 93 82 L93 166 C93 174 99 178 106 178 L134 178 C141 178 147 174 147 166 L147 82 C147 72 145 65 138 58 L131 46 Z"
                fill="url(#petBottle330)"
                stroke="#38bdf8"
                strokeWidth="1.5"
              />
              <rect x="93" y="96" width="54" height="34" fill="#0284c7" />
              <rect x="93" y="101" width="54" height="24" fill="#ffffff" />
              <text
                x="120"
                y="116"
                textAnchor="middle"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontWeight="800"
                fontSize="12"
                fill="#0369a1"
              >
                APEET
              </text>
              <text
                x="120"
                y="123"
                textAnchor="middle"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="600"
                fontSize="6"
                fill="#0284c7"
              >
                330 ML
              </text>
            </g>
          ))}
        </svg>
      )}

      {variant === 'botol-1500' && (
        <svg viewBox="0 0 240 200" className="relative z-10 h-44 w-44 drop-shadow-sm">
          <defs>
            <linearGradient id="petBottle1500" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#bae6fd" />
              <stop offset="35%" stopColor="#ffffff" />
              <stop offset="75%" stopColor="#e0f2fe" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
          </defs>
          <rect x="106" y="10" width="28" height="12" rx="3" fill="#0369a1" />
          <rect x="103" y="22" width="34" height="4" rx="1.5" fill="#0284c7" />
          <path
            d="M107 26 L98 44 C87 54 84 64 84 78 L84 170 C84 179 91 184 101 184 L139 184 C149 184 156 179 156 170 L156 78 C156 64 153 54 142 44 L133 26 Z"
            fill="url(#petBottle1500)"
            stroke="#0284c7"
            strokeWidth="1.5"
          />
          <line x1="86" y1="74" x2="154" y2="74" stroke="#7dd3fc" strokeWidth="1.5" />
          <line x1="86" y1="158" x2="154" y2="158" stroke="#7dd3fc" strokeWidth="1.5" />
          <rect x="84" y="92" width="72" height="46" fill="#0369a1" />
          <rect x="84" y="98" width="72" height="34" fill="#ffffff" />
          <text
            x="120"
            y="117"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="800"
            fontSize="16"
            fill="#0369a1"
          >
            APEET
          </text>
          <text
            x="120"
            y="128"
            textAnchor="middle"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="600"
            fontSize="7"
            fill="#0284c7"
          >
            1500 ML · JUMBO
          </text>
        </svg>
      )}

      {variant === 'gelas-240' && (
        <svg viewBox="0 0 240 200" className="relative z-10 h-44 w-44 drop-shadow-sm">
          <defs>
            <linearGradient id="cupBody" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#e0f2fe" />
              <stop offset="45%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#bae6fd" />
            </linearGradient>
          </defs>
          <g transform="translate(22, -6)">
            <path
              d="M90 66 L150 66 L142 152 C141 158 136 162 130 162 L110 162 C104 162 99 158 98 152 Z"
              fill="url(#cupBody)"
              stroke="#7dd3fc"
              strokeWidth="1.5"
            />
            <ellipse cx="120" cy="66" rx="34" ry="11" fill="#0284c7" stroke="#e0f2fe" strokeWidth="2.5" />
            <ellipse cx="120" cy="66" rx="25" ry="7" fill="#38bdf8" />
            <text
              x="120"
              y="69"
              textAnchor="middle"
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontWeight="800"
              fontSize="9"
              fill="#ffffff"
            >
              APEET
            </text>
          </g>
          <g transform="translate(-32, 34)">
            <path
              d="M78 72 L124 72 L118 132 C117 137 113 140 108 140 L94 140 C89 140 85 137 84 132 Z"
              fill="url(#cupBody)"
              stroke="#7dd3fc"
              strokeWidth="1.5"
            />
            <ellipse cx="101" cy="72" rx="27" ry="9" fill="#0369a1" stroke="#ffffff" strokeWidth="2" />
            <text
              x="101"
              y="75"
              textAnchor="middle"
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontWeight="800"
              fontSize="8"
              fill="#ffffff"
            >
              APEET
            </text>
            <text
              x="101"
              y="114"
              textAnchor="middle"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="600"
              fontSize="7"
              fill="#0369a1"
            >
              240 ML
            </text>
          </g>
        </svg>
      )}
    </div>
  );
};
