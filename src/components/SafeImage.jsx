import { useState } from 'react';
import { Package } from 'lucide-react';

export default function SafeImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  fallbackTitle = 'SOJWORLD LOGISTICS',
  loading = 'lazy',
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#001A38] via-[#09264A] to-[#0879D1] text-white p-6 text-center ${containerClassName || className}`}
        role="img"
        aria-label={alt}
      >
        <Package className="w-10 h-10 text-[#FFD329] mb-3" strokeWidth={1.75} />
        <span className="font-display text-lg tracking-wide uppercase">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
