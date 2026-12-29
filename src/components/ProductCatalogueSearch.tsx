import { ChevronDown, LayoutGrid, List, RotateCcw, Search, X } from 'lucide-react';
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
    <div className="flex flex-col md:flex-row md:items-center bg-white border border-[#101814]/12 divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-[#101814]/10 shadow-[0_6px_24px_-18px_rgba(16,24,20,0.18)]">
      {/* Search Field */}
      <div className="flex-1 min-w-0 relative">
        <label htmlFor="catalogue-search" className="sr-only">
          {isAr
            ? 'ابحث بالاسم أو الاسم العربي أو رمز المنتج أو المقاس'
            : 'Search by product name, Arabic name, code, SKU, or size'}
        </label>
        <Search
          className={`w-4 h-4 text-[#5D6A62] absolute top-1/2 -translate-y-1/2 pointer-events-none ${
            isAr ? 'right-4' : 'left-4'
          }`}
        />
        <input
          id="catalogue-search"
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={
            isAr
              ? 'ابحث باسم المنتج أو الرمز أو المقاس...'
              : 'Search family name, Arabic name, code, or size...'
          }
          className={`w-full h-12 bg-transparent text-sm text-[#101814] placeholder:text-[#5D6A62]/70 focus:outline-none focus:bg-[#F7F8F5]/60 transition-colors ${
            isAr ? 'pr-11 pl-9' : 'pl-11 pr-9'
          }`}
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            aria-label={isAr ? 'مسح البحث' : 'Clear search query'}
            className={`absolute top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center text-[#5D6A62] hover:text-[#101814] ${
              isAr ? 'left-2.5' : 'right-2.5'
            }`}
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Size Filter */}
      <div className="relative md:w-[190px] shrink-0">
        <label htmlFor="catalogue-size" className="sr-only">
          {isAr ? 'تصفية حسب المقاس' : 'Filter by size'}
        </label>
        <select
          id="catalogue-size"
          value={sizeFilter}
          onChange={(e) => onSizeChange(e.target.value)}
          className={`w-full h-12 appearance-none bg-transparent text-sm font-medium text-[#101814] cursor-pointer focus:outline-none focus:bg-[#F7F8F5]/60 transition-colors ${
            isAr ? 'pr-4 pl-9' : 'pl-4 pr-9'
          }`}
        >
          <option value="">{isAr ? 'جميع المقاسات' : 'All Sizes'}</option>
          {availableSizes.map((size) => (
            <option key={size} value={size} dir="ltr">
              {size === '-' ? (isAr ? 'مقاس واحد' : 'Standard') : size}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className={`w-4 h-4 text-[#5D6A62] absolute top-1/2 -translate-y-1/2 pointer-events-none ${
            isAr ? 'left-3' : 'right-3'
          }`}
        />
      </div>

      {/* Sort Selector */}
      <div className="relative md:w-[195px] shrink-0">
        <label htmlFor="catalogue-sort" className="sr-only">
          {isAr ? 'ترتيب المنتجات' : 'Sort products'}
        </label>
        <select
          id="catalogue-sort"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as CatalogueSortOption)}
          className={`w-full h-12 appearance-none bg-transparent text-sm font-medium text-[#101814] cursor-pointer focus:outline-none focus:bg-[#F7F8F5]/60 transition-colors ${
            isAr ? 'pr-4 pl-9' : 'pl-4 pr-9'
          }`}
        >
          <option value="default">{isAr ? 'الترتيب الافتراضي' : 'Default Order'}</option>
          <option value="name-asc">{isAr ? 'الاسم: أ – ي' : 'Name: A to Z'}</option>
          <option value="name-desc">{isAr ? 'الاسم: ي – أ' : 'Name: Z to A'}</option>
        </select>
        <ChevronDown
          aria-hidden="true"
          className={`w-4 h-4 text-[#5D6A62] absolute top-1/2 -translate-y-1/2 pointer-events-none ${
            isAr ? 'left-3' : 'right-3'
          }`}
        />
      </div>

      {/* View Toggle & Reset */}
      <div className="flex items-center justify-between md:justify-end h-12 px-2 gap-1.5 shrink-0 bg-[#F7F8F5]/55">
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            aria-label={isAr ? 'مسح جميع الفلاتر' : 'Clear all filters'}
            title={isAr ? 'مسح الفلاتر' : 'Clear filters'}
            className="h-8 px-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#5D6A62] hover:text-[#064E3B] transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="md:hidden">{isAr ? 'إعادة ضبط' : 'Reset'}</span>
          </button>
        )}

        <div
          className="inline-flex items-center p-1 bg-[#EEEFE9]"
          role="group"
          aria-label={isAr ? 'طريقة العرض' : 'View mode'}
        >
          <button
            type="button"
            onClick={() => onViewModeChange('cards')}
            aria-label={isAr ? 'عرض بطاقات المجموعات' : 'Family card view'}
            aria-pressed={viewMode === 'cards'}
            className={`w-8 h-7 flex items-center justify-center transition-all ${
              viewMode === 'cards'
                ? 'bg-white text-[#064E3B] shadow-sm'
                : 'text-[#5D6A62] hover:text-[#101814]'
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange('table')}
            aria-label={isAr ? 'عرض جدول المجموعات' : 'Family table view'}
            aria-pressed={viewMode === 'table'}
            className={`w-8 h-7 flex items-center justify-center transition-all ${
              viewMode === 'table'
                ? 'bg-white text-[#064E3B] shadow-sm'
                : 'text-[#5D6A62] hover:text-[#101814]'
            }`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
