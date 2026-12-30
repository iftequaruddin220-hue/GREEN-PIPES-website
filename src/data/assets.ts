export const SITE_IMAGES = {
  hero: '/assets/catalogue/cover-products.jpg',
  factory: '/assets/catalogue/cover-products.jpg',
  pprc: '/assets/catalogue/pipes-pn20.jpg',
  hdpe: '/assets/catalogue/uv-pipes.jpg',
  lab: '/assets/catalogue/pressure-test-machine.jpg',
  infrastructure: '/assets/catalogue/manifolds-banner.jpg',
} as const;

export type SiteImageKey = keyof typeof SITE_IMAGES;

export const CATALOGUE_BADGES = {
  saso: '/assets/catalogue/badge-saso.png',
  warranty15: '/assets/catalogue/badge-warranty-15.png',
  wras: '/assets/catalogue/badge-wras.png',
  iso: '/assets/catalogue/badge-iso.png',
  saudiMade: '/assets/catalogue/badge-saudi-made.png',
} as const;

export const MANIFOLD_IMAGES = {
  banner: '/assets/catalogue/manifolds-banner.jpg',
  compactBlack: '/assets/catalogue/manifold-1.jpg',
  multiPortBlack: '/assets/catalogue/manifold-2.jpg',
  greenPpr: '/assets/catalogue/manifold-3.jpg',
} as const;

export function getCatalogueFamilyImage(familyKey: string): string {
  return `/assets/catalogue/${familyKey}.jpg`;
}

export interface OptimizedImageSet {
  src: string;
  srcSet: string;
  thumbnailSrc: string;
  lightboxSrc: string;
  lightboxSrcSet: string;
  width: number;
  height: number;
}

export const OPTIMIZED_IMAGES = {
  factoryExterior: {
    src: '/assets/optimized/factory-exterior-960.webp',
    srcSet:
      '/assets/optimized/factory-exterior-480.webp 480w, /assets/optimized/factory-exterior-960.webp 960w, /assets/optimized/factory-exterior-1600.webp 1600w, /assets/optimized/factory-exterior-1920.webp 1920w',
    thumbnailSrc: '/assets/optimized/factory-exterior-480.webp',
    lightboxSrc: '/assets/optimized/factory-exterior-1920.webp',
    lightboxSrcSet:
      '/assets/optimized/factory-exterior-960.webp 960w, /assets/optimized/factory-exterior-1600.webp 1600w, /assets/optimized/factory-exterior-1920.webp 1920w',
    width: 1920,
    height: 1441,
  },
  factoryHallPpr: {
    src: '/assets/optimized/factory-hall-ppr-960.webp',
    srcSet:
      '/assets/optimized/factory-hall-ppr-480.webp 480w, /assets/optimized/factory-hall-ppr-960.webp 960w, /assets/optimized/factory-hall-ppr-1600.webp 1600w, /assets/optimized/factory-hall-ppr-1920.webp 1920w',
    thumbnailSrc: '/assets/optimized/factory-hall-ppr-480.webp',
    lightboxSrc: '/assets/optimized/factory-hall-ppr-1920.webp',
    lightboxSrcSet:
      '/assets/optimized/factory-hall-ppr-960.webp 960w, /assets/optimized/factory-hall-ppr-1600.webp 1600w, /assets/optimized/factory-hall-ppr-1920.webp 1920w',
    width: 1920,
    height: 909,
  },
  factoryHdpeMaterials: {
    src: '/assets/optimized/factory-hdpe-materials-960.webp',
    srcSet:
      '/assets/optimized/factory-hdpe-materials-480.webp 480w, /assets/optimized/factory-hdpe-materials-960.webp 960w, /assets/optimized/factory-hdpe-materials-1600.webp 1600w, /assets/optimized/factory-hdpe-materials-1920.webp 1920w',
    thumbnailSrc: '/assets/optimized/factory-hdpe-materials-480.webp',
    lightboxSrc: '/assets/optimized/factory-hdpe-materials-1920.webp',
    lightboxSrcSet:
      '/assets/optimized/factory-hdpe-materials-960.webp 960w, /assets/optimized/factory-hdpe-materials-1600.webp 1600w, /assets/optimized/factory-hdpe-materials-1920.webp 1920w',
    width: 1920,
    height: 909,
  },
  factoryExtrusionBundles: {
    src: '/assets/optimized/factory-extrusion-bundles-960.webp',
    srcSet:
      '/assets/optimized/factory-extrusion-bundles-480.webp 480w, /assets/optimized/factory-extrusion-bundles-960.webp 960w, /assets/optimized/factory-extrusion-bundles-1600.webp 1600w',
    thumbnailSrc: '/assets/optimized/factory-extrusion-bundles-480.webp',
    lightboxSrc: '/assets/optimized/factory-extrusion-bundles-1600.webp',
    lightboxSrcSet:
      '/assets/optimized/factory-extrusion-bundles-960.webp 960w, /assets/optimized/factory-extrusion-bundles-1600.webp 1600w',
    width: 1600,
    height: 3381,
  },
  founderPortrait: {
    src: '/assets/optimized/founder-portrait-960.webp',
    srcSet:
      '/assets/optimized/founder-portrait-480.webp 480w, /assets/optimized/founder-portrait-960.webp 960w, /assets/optimized/founder-portrait-1105.webp 1105w',
    thumbnailSrc: '/assets/optimized/founder-portrait-480.webp',
    lightboxSrc: '/assets/optimized/founder-portrait-1105.webp',
    lightboxSrcSet:
      '/assets/optimized/founder-portrait-960.webp 960w, /assets/optimized/founder-portrait-1105.webp 1105w',
    width: 1105,
    height: 1423,
  },
} as const satisfies Record<string, OptimizedImageSet>;
