import React, { useState } from 'react';
import { Droplets } from 'lucide-react';
import { VisualVariant } from '../data/products';

interface ProductVisualProps {
  variant: VisualVariant;
  imageUrl: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
}

const VARIANT_LABELS: Record<VisualVariant, string> = {
  'galon-refill': 'APEET Galon 19L Isi Ulang',
  'galon-new': 'APEET Galon 19L Perdana',
  'botol-600': 'APEET Botol 600 ml',
  'botol-330': 'APEET Botol 330 ml',
  'botol-1500': 'APEET Botol 1500 ml',
  'gelas-240': 'APEET Gelas 240 ml',
};

export const ProductVisual: React.FC<ProductVisualProps> = ({
  variant,
  imageUrl,
  alt,
  className = '',
  imageClassName = '',
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-slate-100 select-none ${className}`}
    >
      {!hasError ? (
        <img
          src={imageUrl}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.04] ${imageClassName}`}
        />
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-sky-50 via-slate-100 to-sky-100 p-6 text-center"
          role="img"
          aria-label={alt}
        >
          <Droplets className="h-9 w-9 text-sky-700/70" aria-hidden="true" />
          <span className="mt-2 font-display text-sm font-semibold text-sky-900">
            {VARIANT_LABELS[variant]}
          </span>
        </div>
      )}
    </div>
  );
};
