import { LocalizedText } from './site';
import { SiteImageKey } from '../data/assets';

export type CatalogueCategoryId =
  | 'standard-ppr'
  | 'threaded-fittings'
  | 'valves-components'
  | 'tools-equipment'
  | 'uv-resistant'
  | 'custom-manifolds';

export type CatalogueFilterCategoryId = 'all' | CatalogueCategoryId;

export type ProductRange = 'standard' | 'uv-resistant' | 'custom';

export type PriceUnit = 'MT' | null;

export type CatalogueSortOption = 'default' | 'name-asc' | 'name-desc' | 'price-asc' | 'price-desc';

export type CatalogueViewMode = 'cards' | 'table';

export interface CurrencyConfig {
  code: string;
  symbol: string;
  label: LocalizedText;
  confirmed: boolean;
}

export interface CatalogueItem {
  id: string;
  code: string;
  familyKey: string;
  familyName: LocalizedText;
  name: LocalizedText;
  categoryId: CatalogueCategoryId;
  size: string;
  price: number;
  priceUnit: PriceUnit;
  productRange: ProductRange;
  sourcePage: number;
  imageKey: SiteImageKey;
  sourceNote?: LocalizedText;
}

export interface CatalogueCategoryMeta {
  id: CatalogueCategoryId;
  code: string;
  label: LocalizedText;
  shortLabel: LocalizedText;
  description: LocalizedText;
  productRange: ProductRange;
  sourcePages: number[];
  imageKey: SiteImageKey;
}

export interface QuoteCartEntry {
  item: CatalogueItem;
  quantity: number;
}

export interface CatalogueCredentialItem {
  id: string;
  code: string;
  label: LocalizedText;
  description: LocalizedText;
}
