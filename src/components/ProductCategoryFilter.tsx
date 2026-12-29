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
    <div
      role="tablist"
      aria-label={isAr ? 'أقسام المنتجات' : 'Product Categories'}
      className="flex flex-wrap items-center gap-2"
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
        className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-[13px] font-semibold border transition-colors whitespace-nowrap ${
          selectedCategory === 'all'
            ? 'bg-[#064E3B] text-white border-[#064E3B]'
            : 'bg-[#F7F8F5] text-[#435048] border-[#101814]/15 hover:border-[#064E3B] hover:text-[#101814]'
        }`}
      >
        <span>{isAr ? 'جميع المنتجات' : 'All Products'}</span>
        <span
          className={`text-[11px] font-mono font-tabular px-1.5 py-0.5 ${
            selectedCategory === 'all'
              ? 'bg-white/15 text-white'
              : 'bg-[#101814]/8 text-[#5D6A62]'
          }`}
        >
          {totalCount}
        </span>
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
            className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-[13px] font-semibold border transition-colors whitespace-nowrap ${
              active
                ? isUv
                  ? 'bg-[#101814] text-white border-[#101814]'
                  : 'bg-[#064E3B] text-white border-[#064E3B]'
                : isUv
                ? 'bg-[#101814]/5 text-[#101814] border-[#101814]/25 hover:bg-[#101814]/10'
                : 'bg-[#F7F8F5] text-[#435048] border-[#101814]/15 hover:border-[#064E3B] hover:text-[#101814]'
            }`}
          >
            {isUv && (
              <span
                aria-hidden="true"
                className={`w-2 h-2 shrink-0 ${active ? 'bg-[#34D399]' : 'bg-[#101814]'}`}
              />
            )}
            <span>{t(category.shortLabel, lang)}</span>
            {!isCustom && (
              <span
                className={`text-[11px] font-mono font-tabular px-1.5 py-0.5 ${
                  active ? 'bg-white/15 text-white' : 'bg-[#101814]/8 text-[#5D6A62]'
                }`}
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
