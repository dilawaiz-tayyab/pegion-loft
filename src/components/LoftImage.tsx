import { useState } from 'react';
import { Feather } from 'lucide-react';

interface LoftImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function LoftImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'lazy',
}: LoftImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#292826] via-[#3A352F] to-[#5E4A38] text-white/90 p-6 text-center ${className}`}
      >
        <Feather className="w-8 h-8 mb-3 opacity-80 stroke-[1.5]" aria-hidden="true" />
        <span className="font-display text-lg tracking-tight">{fallbackLabel ?? alt}</span>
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
