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
