import { useState } from 'react';
import { FlaskConical } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  iconOnly?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  iconOnly = false,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#f8f9fa] text-[#1a0dab] ${className}`}
      >
        <FlaskConical className={iconOnly ? 'h-4 w-4' : 'h-7 w-7 mb-2 opacity-80'} strokeWidth={1.75} />
        {!iconOnly && fallbackLabel && (
          <span className="px-4 text-center text-xs font-medium text-[#5f6368]">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
