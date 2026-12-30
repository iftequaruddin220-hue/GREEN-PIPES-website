export type Language = 'en' | 'ar';

export type PageId =
  | 'home'
  | 'about'
  | 'products'
  | 'product-detail'
  | 'manufacturing'
  | 'quality'
  | 'projects'
  | 'contact';

export type ProductSlug = 'pprc' | 'hdpe' | 'valves-fittings';

export interface RouteState {
  page: PageId;
  productSlug?: ProductSlug;
}

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface ProductSpecRow {
  label: LocalizedText;
  value: LocalizedText;
}

export interface ProductSystem {
  slug: ProductSlug;
  categoryKey: 'pprc' | 'hdpe' | 'components';
  code: string;
  name: LocalizedText;
  shortName: LocalizedText;
  tagline: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText[];
  imageKey: 'pprc' | 'hdpe' | 'infrastructure';
  pressureSummary: LocalizedText;
  standards: string[];
  applications: LocalizedText[];
  features: LocalizedText[];
  specRows: ProductSpecRow[];
  submittalNote: LocalizedText;
}

export interface CertificationItem {
  id: string;
  category: 'management' | 'conformity' | 'origin';
  code: string;
  title: LocalizedText;
  issuingBody: LocalizedText;
  summary: LocalizedText;
  scope: LocalizedText;
}

export interface PressureTestStage {
  stage: number;
  label: LocalizedText;
  title: LocalizedText;
  timing: LocalizedText;
  description: LocalizedText;
  outcome: LocalizedText;
}

export interface ApplicationSector {
  id: string;
  code: string;
  title: LocalizedText;
  summary: LocalizedText;
  systems: LocalizedText;
  description: LocalizedText;
  imageKey: 'infrastructure' | 'pprc' | 'hdpe' | 'factory' | 'lab' | 'hero';
  highlights: LocalizedText[];
}

export interface InquiryFormData {
  fullName: string;
  email: string;
  phone: string;
  message: string;
}

export interface InquiryFormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  message?: string;
}
