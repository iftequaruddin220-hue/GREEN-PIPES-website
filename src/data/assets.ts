export const SITE_IMAGES = {
  hero: '/src/assets/images/hero_green_pipes_factory_1798453797739.jpg',
  factory: '/src/assets/images/factory_alkharj_exterior_1798453799201.jpg',
  pprc: '/src/assets/images/product_pprc_pipes_1798453801177.jpg',
  hdpe: '/src/assets/images/product_hdpe_pipes_1798453798686.jpg',
  lab: '/src/assets/images/quality_pressure_lab_1798453801865.jpg',
  infrastructure: '/src/assets/images/application_infrastructure_1798453799593.jpg',
} as const;

export type SiteImageKey = keyof typeof SITE_IMAGES;
