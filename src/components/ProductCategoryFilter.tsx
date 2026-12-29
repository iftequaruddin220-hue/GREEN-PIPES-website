import { CATALOGUE_CATEGORIES } from '../data/productCatalogue';
import {
  CatalogueCategoryId,
  CatalogueFilterCategoryId,
} from '../types/catalogue';
import { Language } from '../types/site';
import { t } from '../data/content';

interface ProductCategoryFilterProps {
  selectedCategory: CatalogueFilterCategoryId;
  onSelectCategory: (categoryId: CatalogueFilterCategoryId) => void;
  counts: Record<CatalogueCategoryId, number>;
  totalCount: number;
  skuCounts?: Record<CatalogueCategoryId, number>;
  totalSkuCount?: number;
  lang: Language;
}

export function ProductCategoryFilter({
  selectedCategory,
  onSelectCategory,
  counts,
  totalCount,
  skuCounts,
  totalSkuCount,
  lang,
}: ProductCategoryFilterProps) {
  const isAr = lang === 'ar';

  return (
    <div className="border-b border-[#101814]/12 overflow-x-auto no-scrollbar">
      <div
        role="tablist"
        aria-label={isAr ? 'أقسام المنتجات' : 'Product Categories'}
        className="flex items-center gap-6 sm:gap-7 min-w-max"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === 'all'}
          onClick={() => onSelectCategory('all')}
          title={
            totalSkuCount !== undefined
              ? isAr
                ? `${totalCount} مجموعة منتجات · ${totalSkuCount} صنف`
                : `${totalCount} product families · ${totalSkuCount} SKUs`
              : undefined
          }
          className={`relative pb-3.5 pt-1 inline-flex items-baseline gap-2 text-[13.5px] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#064E3B] focus-visible:ring-offset-2 ${
            selectedCategory === 'all'
              ? 'font-bold text-[#101814]'
              : 'font-medium text-[#5D6A62] hover:text-[#101814]'
          }`}
        >
          <span>{isAr ? 'جميع المنتجات' : 'All Products'}</span>
          <span
            className={`text-[11px] font-mono font-tabular ${
              selectedCategory === 'all' ? 'text-[#064E3B] font-semibold' : 'text-[#5D6A62]/75'
            }`}
          >
            {totalCount}
          </span>
          {selectedCategory === 'all' && (
            <span
              aria-hidden="true"
              className="absolute inset-x-0 -bottom-px h-[2px] bg-[#064E3B]"
            />
          )}
        </button>

        {CATALOGUE_CATEGORIES.map((category) => {
          const active = selectedCategory === category.id;
          const isUv = category.id === 'uv-resistant';
          const isCustom = category.id === 'custom-manifolds';
          const count = counts[category.id];
          const skuCount = skuCounts?.[category.id];

          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectCategory(category.id)}
              title={
                !isCustom && skuCount !== undefined
                  ? isAr
                    ? `${count} مجموعة منتجات · ${skuCount} صنف`
                    : `${count} product families · ${skuCount} SKUs`
                  : undefined
              }
              className={`relative pb-3.5 pt-1 inline-flex items-baseline gap-2 text-[13.5px] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#064E3B] focus-visible:ring-offset-2 ${
                active
                  ? 'font-bold text-[#101814]'
                  : 'font-medium text-[#5D6A62] hover:text-[#101814]'
              }`}
            >
              <span>{t(category.shortLabel, lang)}</span>
              {!isCustom && (
                <span
                  className={`text-[11px] font-mono font-tabular ${
                    active
                      ? isUv
                        ? 'text-[#101814] font-semibold'
                        : 'text-[#064E3B] font-semibold'
                      : 'text-[#5D6A62]/75'
                  }`}
                >
                  {count}
                </span>
              )}
              {active && (
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-px h-[2px] ${
                    isUv ? 'bg-[#101814]' : 'bg-[#064E3B]'
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
