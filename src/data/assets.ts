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
  wras: '/assets/catalogue/badge-wras.webp',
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

export type OfficialCertificateCategory = 'management' | 'approvals' | 'registration';

export interface OfficialCertificateAsset {
  id: string;
  category: OfficialCertificateCategory;
  src: string;
  srcSet: string;
  lightboxSrc: string;
  lightboxSrcSet: string;
  width: number;
  height: number;
  alt: {
    en: string;
    ar: string;
  };
}

export const OFFICIAL_CERTIFICATES: readonly OfficialCertificateAsset[] = [
  {
    id: 'iso-9001-2015',
    category: 'management',
    src: '/assets/certificates/iso-9001-2015-840.webp',
    srcSet:
      '/assets/certificates/iso-9001-2015-480.webp 480w, /assets/certificates/iso-9001-2015-840.webp 840w',
    lightboxSrc: '/assets/certificates/iso-9001-2015-1600.webp',
    lightboxSrcSet:
      '/assets/certificates/iso-9001-2015-840.webp 840w, /assets/certificates/iso-9001-2015-1600.webp 1600w',
    width: 840,
    height: 1188,
    alt: {
      en: 'Bureau Veritas ISO 9001:2015 Certificate SA004627 for Green Pipes Manufacturing Company',
      ar: 'شهادة Bureau Veritas لمعيار ISO 9001:2015 رقم SA004627 لشركة مصنع الأنابيب الخضراء',
    },
  },
  {
    id: 'iso-14001-2015',
    category: 'management',
    src: '/assets/certificates/iso-14001-2015-840.webp',
    srcSet:
      '/assets/certificates/iso-14001-2015-480.webp 480w, /assets/certificates/iso-14001-2015-840.webp 840w',
    lightboxSrc: '/assets/certificates/iso-14001-2015-1600.webp',
    lightboxSrcSet:
      '/assets/certificates/iso-14001-2015-840.webp 840w, /assets/certificates/iso-14001-2015-1600.webp 1600w',
    width: 840,
    height: 1188,
    alt: {
      en: 'Bureau Veritas ISO 14001:2015 Certificate SA004673 for Green Pipes Manufacturing Company',
      ar: 'شهادة Bureau Veritas لمعيار ISO 14001:2015 رقم SA004673 لشركة مصنع الأنابيب الخضراء',
    },
  },
  {
    id: 'iso-45001-2018',
    category: 'management',
    src: '/assets/certificates/iso-45001-2018-840.webp',
    srcSet:
      '/assets/certificates/iso-45001-2018-480.webp 480w, /assets/certificates/iso-45001-2018-840.webp 840w',
    lightboxSrc: '/assets/certificates/iso-45001-2018-1600.webp',
    lightboxSrcSet:
      '/assets/certificates/iso-45001-2018-840.webp 840w, /assets/certificates/iso-45001-2018-1600.webp 1600w',
    width: 840,
    height: 1188,
    alt: {
      en: 'Bureau Veritas ISO 45001:2018 Certificate SA004626 for Green Pipes Manufacturing Company',
      ar: 'شهادة Bureau Veritas لمعيار ISO 45001:2018 رقم SA004626 لشركة مصنع الأنابيب الخضراء',
    },
  },
  {
    id: 'fm-approvals-1613',
    category: 'approvals',
    src: '/assets/certificates/fm-approvals-1613-840.webp',
    srcSet:
      '/assets/certificates/fm-approvals-1613-480.webp 480w, /assets/certificates/fm-approvals-1613-840.webp 840w',
    lightboxSrc: '/assets/certificates/fm-approvals-1613-1600.webp',
    lightboxSrcSet:
      '/assets/certificates/fm-approvals-1613-840.webp 840w, /assets/certificates/fm-approvals-1613-1600.webp 1600w',
    width: 840,
    height: 649,
    alt: {
      en: 'FM Approvals Certificate of Compliance 3059014 (FM 1613) for Polyethylene Pipe and Fittings',
      ar: 'شهادة المطابقة FM Approvals رقم 3059014 (FM 1613) لأنابيب ووصلات البولي إيثيلين',
    },
  },
  {
    id: 'nwc-material-approval',
    category: 'approvals',
    src: '/assets/certificates/nwc-material-approval-840.webp',
    srcSet:
      '/assets/certificates/nwc-material-approval-480.webp 480w, /assets/certificates/nwc-material-approval-840.webp 840w',
    lightboxSrc: '/assets/certificates/nwc-material-approval-1600.webp',
    lightboxSrcSet:
      '/assets/certificates/nwc-material-approval-840.webp 840w, /assets/certificates/nwc-material-approval-1600.webp 1600w',
    width: 840,
    height: 1189,
    alt: {
      en: 'National Water Company (NWC) Material Approval Certificate 2026-22341-02 for Green Pipes Company',
      ar: 'شهادة اعتماد المواد من شركة المياه الوطنية رقم 2026-22341-02 لشركة الأنابيب الخضراء',
    },
  },
  {
    id: 'gs1-saudi-arabia',
    category: 'registration',
    src: '/assets/certificates/gs1-saudi-arabia-840.webp',
    srcSet:
      '/assets/certificates/gs1-saudi-arabia-480.webp 480w, /assets/certificates/gs1-saudi-arabia-840.webp 840w',
    lightboxSrc: '/assets/certificates/gs1-saudi-arabia-1600.webp',
    lightboxSrcSet:
      '/assets/certificates/gs1-saudi-arabia-840.webp 840w, /assets/certificates/gs1-saudi-arabia-1600.webp 1600w',
    width: 840,
    height: 594,
    alt: {
      en: 'GS1 Saudi Arabia Company Prefix Certificate 628704318 for Green Pipes Manufacturing Company',
      ar: 'شهادة مركز الترقيم السعودي GS1 رقم 628704318 لشركة مصنع الأنابيب الخضراء',
    },
  },
];

