import { useState } from 'react';
import { SITE_IMAGES, SiteImageKey } from '../data/assets';

interface SafeImageProps {
  imageKey: SiteImageKey;
  alt: string;
  className?: string;
  containerClassName?: string;
  priority?: boolean;
}

export function SafeImage({
  imageKey,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = 'relative overflow-hidden bg-[#101814]',
  priority = false,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={containerClassName}>
      {!failed ? (
        <img
          src={SITE_IMAGES[imageKey]}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setFailed(true)}
          className={className}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="w-full h-full min-h-[200px] flex flex-col items-center justify-center bg-gradient-to-br from-[#064E3B] via-[#101814] to-[#0B110E] text-white/75 p-6 text-center"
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
