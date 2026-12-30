export const OFFICIAL_LOGO_PATH = '/assets/aistudio/Greenpipes-logo-03-03-2_8f418dce.png';

interface BrandLogoProps {
  className?: string;
  tone?: 'light' | 'dark';
  alt?: string;
}

export function BrandLogo({
  className = 'h-9 w-auto',
  tone = 'dark',
  alt = 'Green Pipes — الأنابيب الخضراء',
}: BrandLogoProps) {
  return (
    <img
      src={OFFICIAL_LOGO_PATH}
      alt={alt}
      width={1210}
      height={392}
      decoding="async"
      draggable={false}
      style={
        tone === 'dark'
          ? {
              filter:
                'brightness(0) saturate(100%) invert(21%) sepia(67%) saturate(902%) hue-rotate(128deg) brightness(93%) contrast(97%)',
            }
          : undefined
      }
      className={`${className} object-contain select-none shrink-0 transition-[filter] duration-300`}
    />
  );
}
