import { useEffect, useState } from 'react';
import { SITE_IMAGES, SiteImageKey } from '../data/assets';

interface SafeImageProps {
  imageKey?: SiteImageKey;
  src?: string;
  srcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
  alt: string;
  className?: string;
  containerClassName?: string;
  priority?: boolean;
  decoding?: 'async' | 'sync' | 'auto';
}

export function SafeImage({
  imageKey,
  src,
  srcSet,
  sizes,
  width,
  height,
  alt,
  className = 'w-full h-full object-contain',
  containerClassName = 'relative overflow-hidden bg-white',
  priority = false,
  decoding = 'async',
}: SafeImageProps) {
  const resolvedSrc = src ?? (imageKey ? SITE_IMAGES[imageKey] : '');
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [resolvedSrc]);

  return (
    <div className={containerClassName}>
      {resolvedSrc && !failed ? (
        <img
          src={resolvedSrc}
          srcSet={srcSet}
          sizes={sizes}
          width={width}
          height={height}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding={decoding}
          fetchPriority={priority ? 'high' : undefined}
          onError={() => setFailed(true)}
          className={className}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="w-full h-full min-h-[160px] flex flex-col items-center justify-center bg-gradient-to-br from-[#F7F8F5] via-[#EEEFE9] to-[#E2E6DF] text-[#064E3B] p-6 text-center"
        >
          <svg
            viewBox="0 0 48 48"
            fill="none"
            className="w-10 h-10 mb-3 opacity-80"
            aria-hidden="true"
          >
            <circle cx="24" cy="24" r="16" stroke="currentColor" strokeWidth="3" />
            <circle cx="24" cy="24" r="8" stroke="#10B981" strokeWidth="2.5" />
          </svg>
          <span className="text-xs tracking-wide opacity-80 max-w-xs">{alt}</span>
        </div>
      )}
    </div>
  );
}
