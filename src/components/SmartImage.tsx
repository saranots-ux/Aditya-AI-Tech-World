import { ImageOff } from 'lucide-react';
import { useState } from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
}

export function SmartImage({
  src,
  alt,
  className = 'h-full w-full object-cover',
  wrapperClassName = '',
  loading = 'lazy',
  fallbackLabel,
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-navy-900 to-navy-800 text-slate-300 ${wrapperClassName}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="h-6 w-6 text-slate-400" aria-hidden="true" />
        {fallbackLabel && (
          <span className="px-4 text-center text-[12px] font-medium text-slate-300">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-navy-900/10 ${wrapperClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
    </div>
  );
}
