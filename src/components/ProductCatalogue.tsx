import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  FilePlus2,
  Info,
  PackageSearch,
  ShoppingBag,
  SlidersHorizontal,
  Trash2,
  X,
} from 'lucide-react';
import {
  CATALOGUE_CATEGORIES,
  CATALOGUE_ITEMS,
  getCatalogueCategoryMeta,
} from '../data/productCatalogue';
import { t } from '../data/content';
import {
  CatalogueFilterCategoryId,
  CatalogueItem,
  CatalogueSortOption,
  CatalogueViewMode,
  FilteredProductFamily,
  QuoteCartEntry,
} from '../types/catalogue';
import { Language, RouteState } from '../types/site';
import {
  filterAndSortProductFamilies,
  formatSizeSpan,
  getAvailableSizes,
  getCategoryCounts,
  getCategoryFamilyCounts,
  groupCatalogueByFamily,
} from '../utils/catalogue';
import { CustomManifoldsSection } from './CustomManifoldsSection';
import { ProductCatalogueSearch } from './ProductCatalogueSearch';
import { ProductCategoryFilter } from './ProductCategoryFilter';
import { ProductFamilyCard } from './ProductFamilyCard';
import { ProductFamilyModal } from './ProductFamilyModal';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

const FAMILY_PAGE_SIZE = 12;

interface ProductCatalogueProps {
  lang: Language;
  quoteItems: QuoteCartEntry[];
  onAddToQuote: (item: CatalogueItem, quantity?: number) => void;
  onClearQuoteCart: () => void;
  onNavigate: (route: RouteState) => void;
}

export function ProductCatalogue({
  lang,
  quoteItems,
  onAddToQuote,
  onClearQuoteCart,
  onNavigate,
}: ProductCatalogueProps) {
  const isAr = lang === 'ar';

  const [selectedCategory, setSelectedCategory] = useState<CatalogueFilterCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sizeFilter, setSizeFilter] = useState('');
  const [sortBy, setSortBy] = useState<CatalogueSortOption>('default');
  const [viewMode, setViewMode] = useState<CatalogueViewMode>('cards');
  const [visibleCount, setVisibleCount] = useState(FAMILY_PAGE_SIZE);
  const [selectedFamilyId, setSelectedFamilyId] = useState<string | null>(null);

  const allFamilies = useMemo(() => groupCatalogueByFamily(CATALOGUE_ITEMS), []);
  const familyCounts = useMemo(() => getCategoryFamilyCounts(allFamilies), [allFamilies]);
  const skuCounts = useMemo(() => getCategoryCounts(CATALOGUE_ITEMS), []);
  const standardLineCount = useMemo(
    () => CATALOGUE_CATEGORIES.filter((c) => c.id !== 'custom-manifolds').length,
    []
  );

  const quoteQtyById = useMemo(() => {
    const map = new Map<string, number>();
    for (const entry of quoteItems) {
      map.set(entry.item.id, entry.quantity);
    }
    return map;
  }, [quoteItems]);

  const availableSizes = useMemo(
    () => getAvailableSizes(CATALOGUE_ITEMS, selectedCategory),
    [selectedCategory]
  );

  const filteredFamilies = useMemo(
    () =>
      filterAndSortProductFamilies(allFamilies, {
        categoryId: selectedCategory,
        searchQuery,
        sizeFilter,
        sortBy,
        lang,
      }),
    [allFamilies, selectedCategory, searchQuery, sizeFilter, sortBy, lang]
  );

  const totalMatchingVariants = useMemo(
    () => filteredFamilies.reduce((sum, entry) => sum + entry.matchingVariantIds.size, 0),
    [filteredFamilies]
  );

  // Keep the open modal synchronized with current filter highlights even if user changes state.
  const activeModalEntry: FilteredProductFamily | null = useMemo(() => {
    if (!selectedFamilyId) return null;
    const fromFiltered = filteredFamilies.find((e) => e.family.id === selectedFamilyId);
    if (fromFiltered) return fromFiltered;
    const rawFamily = allFamilies.find((f) => f.id === selectedFamilyId);
    if (!rawFamily) return null;
    return {
      family: rawFamily,
      matchingVariantIds: new Set(rawFamily.variants.map((v) => v.id)),
      matchedByVariantFilter: false,
    };
  }, [selectedFamilyId, filteredFamilies, allFamilies]);

  const shownFamilies = filteredFamilies.slice(0, visibleCount);
  const hasMore = visibleCount < filteredFamilies.length;
  const hasActiveFilters =
    selectedCategory !== 'all' ||
    searchQuery.trim() !== '' ||
    sizeFilter !== '' ||
    sortBy !== 'default';

  const handleSelectCategory = (cat: CatalogueFilterCategoryId) => {
    setSelectedCategory(cat);
    setSizeFilter('');
    setVisibleCount(FAMILY_PAGE_SIZE);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setVisibleCount(FAMILY_PAGE_SIZE);
  };

  const handleSizeChange = (value: string) => {
    setSizeFilter(value);
    setVisibleCount(FAMILY_PAGE_SIZE);
  };

  const handleClearFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setSizeFilter('');
    setSortBy('default');
    setVisibleCount(FAMILY_PAGE_SIZE);
  };

  const handleOpenQuotationForm = () => {
    setSelectedFamilyId(null);
    onNavigate({
      page: 'contact',
      inquiryMode: 'quote',
      preselectedProduct: 'catalogue-rfq',
    });
  };

  const isCustomOnly = selectedCategory === 'custom-manifolds';
  const selectedCategoryMeta =
    selectedCategory !== 'all' ? getCatalogueCategoryMeta(selectedCategory) : null;

  return (
    <section
      id="complete-catalogue"
      className="bg-[#F7F8F5] pt-12 pb-16 lg:pt-16 lg:pb-24 scroll-mt-[72px]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Unified Products Hero + Architectural Stats Strip */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 mb-8 border-b border-[#101814]/10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wider text-[#064E3B] mb-3">
              {isAr ? 'المنتجات والأنظمة الفنية' : 'Technical Product Portfolio'}
            </p>
            <h1 className="text-[clamp(2.15rem,4.1vw,3.45rem)] font-bold leading-[1.06] tracking-tight text-[#101814]">
              {isAr
                ? 'أنظمة أنابيب ووصلات معتمدة لمشاريع المياه والبنية التحتية.'
                : 'Engineered Thermoplastic Piping Systems.'}
            </h1>
            <p className="mt-4 text-[15.5px] sm:text-base text-[#435048] leading-relaxed max-w-2xl">
              {isAr
                ? 'مصنّعة في منشأة الخرج وفق معايير SASO وWRAS وISO، ومُنظّمة حسب مجموعات المنتجات لتسهيل مراجعة المقاسات ورموز الأصناف وإعداد طلب التسعير.'
                : 'Manufactured at our Al-Kharj facility to SASO, WRAS, and European standards — organized by product family for faster engineering review and project quotation requests.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-3 shrink-0">
            {/* Compact KPI Strip derived dynamically from real data */}
            <dl className="grid grid-cols-3 bg-white border border-[#101814]/12 divide-x rtl:divide-x-reverse divide-[#101814]/10 shadow-[0_10px_28px_-20px_rgba(16,24,20,0.22)]">
              <div className="px-4 py-3 text-center">
                <dt className="text-[10.5px] font-medium text-[#5D6A62] whitespace-nowrap">
                  {isAr ? 'المجموعات' : 'Families'}
                </dt>
                <dd className="mt-0.5 text-lg font-bold text-[#064E3B] font-tabular">
                  {allFamilies.length}
                </dd>
              </div>
              <div className="px-4 py-3 text-center">
                <dt className="text-[10.5px] font-medium text-[#5D6A62] whitespace-nowrap">
                  {isAr ? 'الأصناف' : 'SKUs'}
                </dt>
                <dd className="mt-0.5 text-lg font-bold text-[#101814] font-tabular">
                  {CATALOGUE_ITEMS.length}
                </dd>
              </div>
              <div className="px-4 py-3 text-center">
                <dt className="text-[10.5px] font-medium text-[#5D6A62] whitespace-nowrap">
                  {isAr ? 'الأقسام' : 'Lines'}
                </dt>
                <dd className="mt-0.5 text-lg font-bold text-[#101814] font-tabular">
                  {standardLineCount}
                </dd>
              </div>
            </dl>

            {quoteItems.length > 0 && (
              <button
                type="button"
                onClick={handleOpenQuotationForm}
                className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#0A5F49] transition-colors whitespace-nowrap"
              >
                <ShoppingBag className="w-4 h-4 text-[#34D399]" />
                <span>
                  {isAr
                    ? `متابعة التسعير (${quoteItems.length})`
                    : `Review Quote (${quoteItems.length})`}
                </span>
                <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
              </button>
            )}
          </div>
        </Reveal>

        {/* B. Category Navigation (Family Counts) */}
        <div className="mb-6">
          <ProductCategoryFilter
            selectedCategory={selectedCategory}
            onSelectCategory={handleSelectCategory}
            counts={familyCounts}
            totalCount={allFamilies.length}
            skuCounts={skuCounts}
            totalSkuCount={CATALOGUE_ITEMS.length}
            lang={lang}
          />
        </div>

        {/* Category Context Summary */}
        {selectedCategoryMeta && !isCustomOnly && (
          <div className="mb-6 px-5 py-3.5 bg-white border border-[#101814]/10 border-s-[3px] border-s-[#064E3B] text-xs sm:text-[13.5px]">
            <p className="text-[#435048] leading-relaxed">
              {t(selectedCategoryMeta.description, lang)}
            </p>
          </div>
        )}

        {isCustomOnly ? (
          <div className="mt-6">
            <CustomManifoldsSection lang={lang} onNavigate={onNavigate} />
          </div>
        ) : (
          <>
            {/* C. Search, Size Filter, Sort & View Controls */}
            <div className="mb-4 p-3 sm:p-4 bg-white border border-[#101814]/12">
              <ProductCatalogueSearch
                searchQuery={searchQuery}
                onSearchChange={handleSearchChange}
                sizeFilter={sizeFilter}
                onSizeChange={handleSizeChange}
                availableSizes={availableSizes}
                sortBy={sortBy}
                onSortChange={setSortBy}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                hasActiveFilters={hasActiveFilters}
                onClearFilters={handleClearFilters}
                lang={lang}
              />
            </div>

            {/* Matching Families Summary Bar + Active Filter Chips */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-[13px] text-[#5D6A62]">
              <p className="font-tabular">
                {isAr ? (
                  <>
                    عرض <strong className="text-[#101814]">{shownFamilies.length}</strong> من أصل{' '}
                    <strong className="text-[#101814]">{filteredFamilies.length}</strong> مجموعة
                    مطابقة{' '}
                    <span className="text-[#5D6A62]">
                      ({totalMatchingVariants} صنف مطابق من أصل {CATALOGUE_ITEMS.length})
                    </span>
                  </>
                ) : (
                  <>
                    Showing <strong className="text-[#101814]">{shownFamilies.length}</strong> of{' '}
                    <strong className="text-[#101814]">{filteredFamilies.length}</strong> matching
                    product families{' '}
                    <span className="text-[#5D6A62]">
                      ({totalMatchingVariants} matching SKUs across {CATALOGUE_ITEMS.length} total)
                    </span>
                  </>
                )}
              </p>

              {hasActiveFilters && (
                <div className="flex flex-wrap items-center gap-2">
                  {selectedCategoryMeta && (
                    <button
                      type="button"
                      onClick={() => handleSelectCategory('all')}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-[#101814]/15 text-[11px] font-semibold text-[#101814] hover:border-[#064E3B]"
                    >
                      <span>{t(selectedCategoryMeta.shortLabel, lang)}</span>
                      <X className="w-3 h-3 text-[#5D6A62]" />
                    </button>
                  )}
                  {sizeFilter && (
                    <button
                      type="button"
                      onClick={() => handleSizeChange('')}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-[#101814]/15 text-[11px] font-semibold text-[#101814] hover:border-[#064E3B]"
                    >
                      <span dir="ltr">{sizeFilter === '-' ? (isAr ? 'مقاس واحد' : 'Standard') : sizeFilter}</span>
                      <X className="w-3 h-3 text-[#5D6A62]" />
                    </button>
                  )}
                  {searchQuery.trim() && (
                    <button
                      type="button"
                      onClick={() => handleSearchChange('')}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-[#101814]/15 text-[11px] font-semibold text-[#101814] hover:border-[#064E3B]"
                    >
                      <span>“{searchQuery.trim()}”</span>
                      <X className="w-3 h-3 text-[#5D6A62]" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleClearFilters}
                    className="text-xs font-semibold text-[#064E3B] hover:underline ms-1"
                  >
                    {isAr ? 'مسح الكل' : 'Clear all'}
                  </button>
                </div>
              )}
            </div>

            {/* D. Product Families Listing (Empty / Family Cards Grid / Compact Family Table) */}
            {filteredFamilies.length === 0 ? (
              <div className="py-16 px-6 bg-white border border-[#101814]/12 text-center space-y-4">
                <PackageSearch className="w-10 h-10 text-[#5D6A62] mx-auto opacity-70" />
                <div>
                  <h3 className="text-lg font-bold text-[#101814]">
                    {isAr ? 'لا توجد مجموعات منتجات مطابقة' : 'No matching product families found'}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#5D6A62] max-w-md mx-auto">
                    {isAr
                      ? 'جرّب البحث باسم آخر أو رمز منتج أو مقاس، أو قم بإعادة ضبط الفلاتر.'
                      : 'Try searching by a different name, product code, or size, or reset your active filters.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#064E3B] text-white text-xs font-semibold hover:bg-[#0A5F49] transition-colors"
                >
                  {isAr ? 'مسح جميع الفلاتر' : 'Clear Filters'}
                </button>
              </div>
            ) : viewMode === 'cards' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {shownFamilies.map((entry) => (
                  <ProductFamilyCard
                    key={entry.family.id}
                    entry={entry}
                    lang={lang}
                    quoteQtyById={quoteQtyById}
                    onViewSpecifications={(selected) => setSelectedFamilyId(selected.family.id)}
                    onAddToQuote={onAddToQuote}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white border border-[#101814]/12 overflow-x-auto">
                <table className="w-full text-start border-collapse min-w-[740px]">
                  <thead>
                    <tr className="border-b border-[#101814]/15 bg-[#EEEFE9]/80 text-[11.5px] font-semibold text-[#435048]">
                      <th className="py-3.5 px-4 text-start">
                        {isAr ? 'مجموعة المنتجات' : 'Product Family'}
                      </th>
                      <th className="py-3.5 px-4 text-start">
                        {isAr ? 'القسم / الفئة' : 'Category / Range'}
                      </th>
                      <th className="py-3.5 px-4 text-center">
                        {isAr ? 'الأصناف' : 'Variants'}
                      </th>
                      <th className="py-3.5 px-4 text-start">
                        {isAr ? 'نطاق المقاسات' : 'Size Range'}
                      </th>
                      <th className="py-3.5 px-4 text-start">
                        {isAr ? 'رموز المنتجات' : 'Code Range'}
                      </th>
                      <th className="py-3.5 px-4 text-end">
                        {isAr ? 'الإجراءات' : 'Actions'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#101814]/10 text-sm">
                    {shownFamilies.map((entry) => {
                      const { family, matchingVariantIds, matchedByVariantFilter } = entry;
                      const isUv = family.productRange === 'uv-resistant';
                      const catMeta = getCatalogueCategoryMeta(family.categoryId);
                      const isSingle = family.variants.length === 1;
                      const singleItem = isSingle ? family.variants[0] : null;
                      const singleQty = singleItem ? quoteQtyById.get(singleItem.id) ?? 0 : 0;
                      const firstCode = family.variants[0]?.code ?? '—';
                      const lastCode =
                        family.variants[family.variants.length - 1]?.code ?? firstCode;
                      const codeRange = isSingle ? firstCode : `${firstCode} – ${lastCode}`;

                      return (
                        <tr
                          key={family.id}
                          className="hover:bg-[#F7F8F5] transition-colors"
                        >
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3.5">
                              <button
                                type="button"
                                onClick={() => setSelectedFamilyId(family.id)}
                                aria-label={
                                  isAr
                                    ? `معاينة ${family.familyName.ar}`
                                    : `View ${family.familyName.en} specifications`
                                }
                                className="w-12 h-12 shrink-0 bg-white border border-[#101814]/12 p-1 hover:border-[#064E3B] transition-colors flex items-center justify-center"
                              >
                                <SafeImage
                                  src={family.imageSrc}
                                  alt={t(family.familyName, lang)}
                                  containerClassName="w-full h-full bg-white flex items-center justify-center"
                                  className="w-full h-full object-contain"
                                />
                              </button>
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5">
                                  <p className="font-semibold text-[#101814] leading-snug">
                                    {isAr ? family.familyName.ar : family.familyName.en}
                                  </p>
                                  {family.hasSourceNotes && (
                                    <Info
                                      className="w-3.5 h-3.5 text-amber-700 shrink-0"
                                      aria-label={isAr ? 'يتضمن ملاحظة' : 'Includes note'}
                                    />
                                  )}
                                </div>
                                <p className="text-xs text-[#5D6A62]">
                                  {isAr ? family.familyName.en : family.familyName.ar}
                                </p>
                                {matchedByVariantFilter && (
                                  <span className="mt-1 inline-block px-1.5 py-0.5 bg-[#10B981]/15 text-[#064E3B] text-[10.5px] font-semibold">
                                    {isAr
                                      ? `مطابق: ${matchingVariantIds.size} من ${family.variants.length}`
                                      : `Matched: ${matchingVariantIds.size} of ${family.variants.length}`}
                                  </span>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex flex-col items-start gap-1">
                              <span
                                className={`inline-block px-2 py-0.5 text-[10.5px] font-semibold whitespace-nowrap ${
                                  isUv
                                    ? 'bg-[#101814] text-[#34D399]'
                                    : 'bg-[#064E3B]/10 text-[#064E3B]'
                                }`}
                              >
                                {isUv
                                  ? isAr
                                    ? 'مقاوم للأشعة'
                                    : 'UV-Resistant'
                                  : isAr
                                  ? 'قياسي'
                                  : 'Standard'}
                              </span>
                              <span className="text-xs text-[#5D6A62]">
                                {t(catMeta.shortLabel, lang)}
                              </span>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-center">
                            <span className="font-mono text-xs font-semibold text-[#101814] font-tabular">
                              {family.variants.length}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <span
                              dir="ltr"
                              className="text-xs font-semibold text-[#101814] font-tabular inline-block"
                            >
                              {formatSizeSpan(family, lang)}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <span
                              dir="ltr"
                              className="font-mono text-xs font-semibold text-[#064E3B] font-tabular inline-block whitespace-nowrap"
                            >
                              {codeRange}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => setSelectedFamilyId(family.id)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#064E3B] text-white text-xs font-semibold hover:bg-[#0A5F49] transition-colors whitespace-nowrap"
                              >
                                <SlidersHorizontal className="w-3.5 h-3.5" />
                                <span>{isAr ? 'المواصفات' : 'View Specs'}</span>
                              </button>
                              {isSingle && singleItem ? (
                                <button
                                  type="button"
                                  onClick={() => onAddToQuote(singleItem, 1)}
                                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold border whitespace-nowrap ${
                                    singleQty > 0
                                      ? 'bg-[#10B981]/20 text-[#064E3B] border-[#10B981]/45'
                                      : 'bg-white text-[#101814] border-[#101814]/20 hover:border-[#064E3B]'
                                  }`}
                                >
                                  {singleQty > 0 ? (
                                    <Check className="w-3.5 h-3.5" />
                                  ) : (
                                    <FilePlus2 className="w-3.5 h-3.5" />
                                  )}
                                  <span>
                                    {singleQty > 0
                                      ? isAr
                                        ? `مضاف (${singleQty})`
                                        : `Added (${singleQty})`
                                      : isAr
                                      ? 'تسعير'
                                      : 'Quote'}
                                  </span>
                                </button>
                              ) : null}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {/* Quotation Note (No prices shown on website) */}
            {filteredFamilies.length > 0 && (
              <p className="mt-5 text-[12px] text-[#5D6A62]">
                {isAr
                  ? 'اطلب عرض سعر رسمي للحصول على أسعار المشاريع والخصومات والاعتمادات الفنية مباشرة من فريق المبيعات.'
                  : 'Request a formal quotation to receive current project pricing, discounts, and technical submittals directly from our sales team.'}
              </p>
            )}

            {/* Progressive Family Pagination */}
            {hasMore && (
              <div className="mt-10 flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + FAMILY_PAGE_SIZE)}
                  className="px-8 py-3.5 bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#0A5F49] transition-colors"
                >
                  {isAr
                    ? `عرض المزيد من المجموعات (${filteredFamilies.length - shownFamilies.length} متبقية)`
                    : `Load More Product Families (${
                        filteredFamilies.length - shownFamilies.length
                      } remaining)`}
                </button>
                <button
                  type="button"
                  onClick={() => setVisibleCount(filteredFamilies.length)}
                  className="text-xs font-medium text-[#5D6A62] hover:text-[#064E3B] transition-colors"
                >
                  {isAr
                    ? `عرض جميع المجموعات (${filteredFamilies.length})`
                    : `Show all ${filteredFamilies.length} matching families`}
                </button>
              </div>
            )}

            {/* Custom Manifolds Showcase Always Accessible Beneath All Products */}
            {selectedCategory === 'all' && !searchQuery.trim() && (
              <div className="mt-16">
                <CustomManifoldsSection lang={lang} onNavigate={onNavigate} />
              </div>
            )}
          </>
        )}
      </div>

      {/* Persistent Quote Selection Bar */}
      {quoteItems.length > 0 && (
        <div className="fixed bottom-4 inset-x-4 z-40 max-w-[920px] mx-auto bg-[#101814] text-white border border-[#10B981]/40 shadow-2xl px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-sm">
            <span className="w-8 h-8 flex items-center justify-center bg-[#064E3B] text-[#34D399] font-mono font-bold text-xs font-tabular">
              {quoteItems.length}
            </span>
            <div>
              <p className="font-semibold leading-tight">
                {isAr
                  ? `${quoteItems.length} ${
                      quoteItems.length === 1 ? 'صنف محدد' : 'أصناف محددة'
                    } لطلب التسعير`
                  : `${quoteItems.length} ${
                      quoteItems.length === 1 ? 'item' : 'items'
                    } selected for quotation`}
              </p>
              <p className="text-[11px] text-white/60">
                {isAr
                  ? 'جاهزة للإرسال للحصول على عرض سعر رسمي'
                  : 'Ready to submit for an official quotation'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClearQuoteCart}
              aria-label={isAr ? 'تفريغ قائمة التسعير' : 'Clear quote list'}
              className="w-9 h-9 flex items-center justify-center border border-white/20 text-white/75 hover:text-white hover:border-white/50 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleOpenQuotationForm}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#10B981] text-[#0B110E] text-xs sm:text-sm font-semibold hover:bg-[#34D399] transition-colors whitespace-nowrap"
            >
              <span>{isAr ? 'طلب عرض السعر' : 'Go to Quotation Form'}</span>
              <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>
      )}

      {/* Family Specifications Modal */}
      <ProductFamilyModal
        entry={activeModalEntry}
        lang={lang}
        quoteQtyById={quoteQtyById}
        totalQuoteItemsCount={quoteItems.length}
        onClose={() => setSelectedFamilyId(null)}
        onAddToQuote={onAddToQuote}
        onGoToQuotationForm={handleOpenQuotationForm}
      />
    </section>
  );
}
