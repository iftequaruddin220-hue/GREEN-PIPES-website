import { LayoutGrid, List, RotateCcw, Search, X } from 'lucide-react';
import { CatalogueSortOption, CatalogueViewMode } from '../types/catalogue';
import { Language } from '../types/site';

interface ProductCatalogueSearchProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  sizeFilter: string;
  onSizeChange: (value: string) => void;
  availableSizes: string[];
  sortBy: CatalogueSortOption;
  onSortChange: (value: CatalogueSortOption) => void;
  viewMode: CatalogueViewMode;
  onViewModeChange: (mode: CatalogueViewMode) => void;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
  lang: Language;
}

export function ProductCatalogueSearch({
  searchQuery,
  onSearchChange,
  sizeFilter,
  onSizeChange,
  availableSizes,
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange,
  hasActiveFilters,
  onClearFilters,
  lang,
}: ProductCatalogueSearchProps) {
  const isAr = lang === 'ar';

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
      {/* Search Field */}
      <div className="md:col-span-5 relative">
        <label htmlFor="catalogue-search" className="sr-only">
          {isAr
            ? 'ابحث بالاسم أو الاسم العربي أو رمز المنتج أو المقاس'
            : 'Search by product name, Arabic name, code, SKU, or size'}
        </label>
        <Search
          className={`w-4 h-4 text-[#5D6A62] absolute top-1/2 -translate-y-1/2 pointer-events-none ${
            isAr ? 'right-3.5' : 'left-3.5'
          }`}
        />
        <input
          id="catalogue-search"
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={
            isAr
              ? 'ابحث بالاسم، رمز الصنف (SKU)، أو المقاس...'
              : 'Search by name, Arabic name, code / SKU, or size...'
          }
          className={`w-full h-11 bg-[#F7F8F5] border border-[#101814]/20 text-sm text-[#101814] placeholder:text-[#5D6A62]/75 focus:border-[#064E3B] ${
            isAr ? 'pr-10 pl-9' : 'pl-10 pr-9'
          }`}
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            aria-label={isAr ? 'مسح البحث' : 'Clear search query'}
            className={`absolute top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center text-[#5D6A62] hover:text-[#101814] ${
              isAr ? 'left-2' : 'right-2'
            }`}
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Size Filter */}
      <div className="md:col-span-2">
        <label htmlFor="catalogue-size" className="sr-only">
          {isAr ? 'تصفية حسب المقاس' : 'Filter by size'}
        </label>
        <select
          id="catalogue-size"
          value={sizeFilter}
          onChange={(e) => onSizeChange(e.target.value)}
          className="w-full h-11 px-3 bg-[#F7F8F5] border border-[#101814]/20 text-sm text-[#101814]"
        >
          <option value="">{isAr ? 'جميع المقاسات' : 'All Sizes'}</option>
          {availableSizes.map((size) => (
            <option key={size} value={size} dir="ltr">
              {size === '-' ? (isAr ? 'مقاس واحد / غير محدد' : 'Standard / Unspecified') : size}
            </option>
          ))}
        </select>
      </div>

      {/* Sort Selector */}
      <div className="md:col-span-3">
        <label htmlFor="catalogue-sort" className="sr-only">
          {isAr ? 'ترتيب المنتجات' : 'Sort products'}
        </label>
        <select
          id="catalogue-sort"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as CatalogueSortOption)}
          className="w-full h-11 px-3 bg-[#F7F8F5] border border-[#101814]/20 text-sm text-[#101814]"
        >
          <option value="default">{isAr ? 'الترتيب الأصلي للكتالوج' : 'Sort: Catalogue Order'}</option>
          <option value="name-asc">{isAr ? 'الاسم: أ – ي' : 'Name: A to Z'}</option>
          <option value="name-desc">{isAr ? 'الاسم: ي – أ' : 'Name: Z to A'}</option>
          <option value="price-asc">{isAr ? 'السعر: من الأقل إلى الأعلى' : 'Price: Low to High'}</option>
          <option value="price-desc">{isAr ? 'السعر: من الأعلى إلى الأقل' : 'Price: High to Low'}</option>
        </select>
      </div>

      {/* View Toggle & Clear */}
      <div className="md:col-span-2 flex items-center gap-2 justify-end">
        <div
          className="inline-flex border border-[#101814]/20 bg-[#F7F8F5] h-11"
          role="group"
          aria-label={isAr ? 'طريقة العرض' : 'View mode'}
        >
          <button
            type="button"
            onClick={() => onViewModeChange('cards')}
            aria-label={isAr ? 'عرض البطاقات' : 'Card view'}
            aria-pressed={viewMode === 'cards'}
            className={`w-11 h-full flex items-center justify-center transition-colors ${
              viewMode === 'cards'
                ? 'bg-[#064E3B] text-white'
                : 'text-[#435048] hover:text-[#101814]'
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange('table')}
            aria-label={isAr ? 'عرض الجدول' : 'Table view'}
            aria-pressed={viewMode === 'table'}
            className={`w-11 h-full flex items-center justify-center border-s border-[#101814]/15 transition-colors ${
              viewMode === 'table'
                ? 'bg-[#064E3B] text-white'
                : 'text-[#435048] hover:text-[#101814]'
            }`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            aria-label={isAr ? 'مسح جميع الفلاتر' : 'Clear all filters'}
            title={isAr ? 'مسح الفلاتر' : 'Clear filters'}
            className="h-11 px-3 border border-[#101814]/20 bg-[#F7F8F5] text-[#435048] hover:border-[#064E3B] hover:text-[#064E3B] transition-colors inline-flex items-center justify-center"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
