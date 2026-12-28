import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Eye,
  FilePlus2,
  Info,
  PackageSearch,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { getCatalogueFamilyImage } from '../data/assets';
import {
  CATALOGUE_ITEMS,
  CATALOGUE_PRICING_NOTICE,
  getCatalogueCategoryMeta,
} from '../data/productCatalogue';
import { t } from '../data/content';
import {
  CatalogueFilterCategoryId,
  CatalogueItem,
  CatalogueSortOption,
  CatalogueViewMode,
  QuoteCartEntry,
} from '../types/catalogue';
import { Language, RouteState } from '../types/site';
import {
  filterAndSortCatalogue,
  formatCataloguePrice,
  getAvailableSizes,
  getCategoryCounts,
} from '../utils/catalogue';
import { CatalogueDetailModal } from './CatalogueDetailModal';
import { CatalogueProductCard } from './CatalogueProductCard';
import { CustomManifoldsSection } from './CustomManifoldsSection';
import { ProductCatalogueSearch } from './ProductCatalogueSearch';
import { ProductCategoryFilter } from './ProductCategoryFilter';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

const PAGE_SIZE = 24;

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
  const [viewMode, setViewMode] = useState<CatalogueViewMode>('table');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [detailItem, setDetailItem] = useState<CatalogueItem | null>(null);

  const counts = useMemo(() => getCategoryCounts(CATALOGUE_ITEMS), []);
  const quoteIds = useMemo(
    () => new Set(quoteItems.map((entry) => entry.item.id)),
    [quoteItems]
  );

  const availableSizes = useMemo(
    () => getAvailableSizes(CATALOGUE_ITEMS, selectedCategory),
    [selectedCategory]
  );

  const filteredItems = useMemo(
    () =>
      filterAndSortCatalogue(CATALOGUE_ITEMS, {
        categoryId: selectedCategory,
        searchQuery,
        sizeFilter,
        sortBy,
        lang,
      }),
    [selectedCategory, searchQuery, sizeFilter, sortBy, lang]
  );

  const shownItems = filteredItems.slice(0, visibleCount);
  const hasMore = visibleCount < filteredItems.length;
  const hasActiveFilters =
    selectedCategory !== 'all' || searchQuery.trim() !== '' || sizeFilter !== '' || sortBy !== 'default';

  const handleSelectCategory = (cat: CatalogueFilterCategoryId) => {
    setSelectedCategory(cat);
    setSizeFilter('');
    setVisibleCount(PAGE_SIZE);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setVisibleCount(PAGE_SIZE);
  };

  const handleSizeChange = (value: string) => {
    setSizeFilter(value);
    setVisibleCount(PAGE_SIZE);
  };

  const handleClearFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setSizeFilter('');
    setSortBy('default');
    setVisibleCount(PAGE_SIZE);
  };

  const handleGoToQuote = (item: CatalogueItem, quantity = 1) => {
    onAddToQuote(item, quantity);
    onNavigate({
      page: 'contact',
      inquiryMode: 'quote',
      preselectedProduct: item.code,
    });
  };

  const isCustomOnly = selectedCategory === 'custom-manifolds';
  const selectedCategoryMeta =
    selectedCategory !== 'all' ? getCatalogueCategoryMeta(selectedCategory) : null;

  return (
    <section
      id="complete-catalogue"
      className="bg-[#EEEFE9]/65 border-t border-[#101814]/12 py-16 lg:py-24 scroll-mt-[72px]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* A. Catalogue Introduction */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wider text-[#064E3B] mb-3">
              {isAr
                ? `الكتالوج الرقمي الشامل · ${CATALOGUE_ITEMS.length} صنفاً`
                : `Digital Product Catalogue · ${CATALOGUE_ITEMS.length} Listed SKUs`}
            </p>
            <h2 className="text-[clamp(1.95rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-tight text-[#101814]">
              {isAr
                ? 'استكشف مجموعة منتجاتنا الكاملة.'
                : 'Explore Our Complete Product Range.'}
            </h2>
            <p className="mt-3 text-[15.5px] text-[#435048] leading-relaxed max-w-2xl">
              {isAr
                ? 'تعرّف على أنظمة الأنابيب والوصلات والصمامات ومعدات التركيب الاحترافية من الأنابيب الخضراء.'
                : 'Discover Green Pipes piping systems, fittings, valves and professional installation equipment.'}
            </p>
          </div>

          {quoteItems.length > 0 && (
            <button
              type="button"
              onClick={() =>
                onNavigate({
                  page: 'contact',
                  inquiryMode: 'quote',
                  preselectedProduct: 'catalogue-rfq',
                })
              }
              className="inline-flex items-center justify-center gap-2.5 px-5 py-3 bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#0A5F49] transition-colors whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-4 h-4 text-[#34D399]" />
              <span>
                {isAr
                  ? `متابعة طلب التسعير (${quoteItems.length})`
                  : `Review Quote List (${quoteItems.length})`}
              </span>
              <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
            </button>
          )}
        </Reveal>

        {/* Pricing Notice Banner */}
        <div className="mb-8 p-4 sm:px-5 bg-[#F7F8F5] border border-[#064E3B]/25 flex items-start gap-3 text-xs sm:text-[13px] text-[#435048] leading-relaxed">
          <Info className="w-4 h-4 text-[#064E3B] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-medium text-[#101814]">{t(CATALOGUE_PRICING_NOTICE, lang)}</p>
            <p className="text-[11.5px] text-[#5D6A62]">
              {isAr
                ? 'ملاحظة: لا يحدد الكتالوج الأصلي رمز العملة بشكل صريح؛ تُعرض الأرقام العشرية تماماً كما وردت في المصدر حتى تأكيد العملة رسمياً من الشركة. كما يُوضَّح خيار (متر / MT) فقط عند ذكره صراحةً.'
                : 'Note: The source PDF does not explicitly state a currency code or symbol. Exact decimal values are shown pending official confirmation by Green Pipes. Per-metre (MT) pricing is indicated only where explicitly stated.'}
            </p>
          </div>
        </div>

        {/* B. Category Navigation */}
        <div className="mb-6">
          <ProductCategoryFilter
            selectedCategory={selectedCategory}
            onSelectCategory={handleSelectCategory}
            counts={counts}
            totalCount={CATALOGUE_ITEMS.length}
            lang={lang}
          />
        </div>

        {/* Category Context Summary */}
        {selectedCategoryMeta && !isCustomOnly && (
          <div className="mb-6 px-5 py-3.5 bg-[#F7F8F5] border-s-2 border-[#064E3B] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-[13px]">
            <p className="text-[#435048]">{t(selectedCategoryMeta.description, lang)}</p>
            <span className="font-mono text-[11px] text-[#5D6A62] whitespace-nowrap shrink-0">
              {isAr
                ? `مرجع الكتالوج: صفحة ${selectedCategoryMeta.sourcePages.join('، ')}`
                : `PDF ref: p. ${selectedCategoryMeta.sourcePages.join(', ')}`}
            </span>
          </div>
        )}

        {isCustomOnly ? (
          <div className="mt-6">
            <CustomManifoldsSection lang={lang} onNavigate={onNavigate} />
          </div>
        ) : (
          <>
            {/* C & F. Search, Filter, Sort & View Controls */}
            <div className="mb-6">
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

            {/* Matching Count Bar */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-[13px] text-[#5D6A62]">
              <p className="font-tabular">
                {isAr ? (
                  <>
                    عرض <strong className="text-[#101814]">{shownItems.length}</strong> من أصل{' '}
                    <strong className="text-[#101814]">{filteredItems.length}</strong> صنف مطابق
                  </>
                ) : (
                  <>
                    Showing <strong className="text-[#101814]">{shownItems.length}</strong> of{' '}
                    <strong className="text-[#101814]">{filteredItems.length}</strong> matching products
                  </>
                )}
              </p>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="text-xs font-semibold text-[#064E3B] hover:underline"
                >
                  {isAr ? 'إعادة ضبط الفلاتر' : 'Clear all filters'}
                </button>
              )}
            </div>

            {/* D. Product Listing (Empty / Cards / Table) */}
            {filteredItems.length === 0 ? (
              <div className="py-16 px-6 bg-[#F7F8F5] border border-[#101814]/12 text-center space-y-4">
                <PackageSearch className="w-10 h-10 text-[#5D6A62] mx-auto opacity-70" />
                <div>
                  <h3 className="text-lg font-bold text-[#101814]">
                    {isAr ? 'لا توجد منتجات مطابقة' : 'No matching products found'}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#5D6A62] max-w-md mx-auto">
                    {isAr
                      ? 'جرّب البحث برمز صنف آخر أو إزالة فلتر المقاس أو القسم.'
                      : 'Try searching by a different name, SKU code, or size, or reset your active filters.'}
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
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {shownItems.map((item) => (
                  <CatalogueProductCard
                    key={item.id}
                    item={item}
                    lang={lang}
                    isInQuote={quoteIds.has(item.id)}
                    onViewDetails={setDetailItem}
                    onRequestQuote={(it) => onAddToQuote(it, 1)}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-[#F7F8F5] border border-[#101814]/12 overflow-x-auto">
                <table className="w-full text-start border-collapse min-w-[780px]">
                  <thead>
                    <tr className="border-b border-[#101814]/15 bg-[#EEEFE9]/80 text-[11.5px] font-semibold text-[#435048]">
                      <th className="py-3.5 px-4 text-start">{isAr ? 'الرمز (SKU)' : 'Code'}</th>
                      <th className="py-3.5 px-4 text-start">{isAr ? 'المنتج' : 'Product'}</th>
                      <th className="py-3.5 px-4 text-start">{isAr ? 'الفئة' : 'Range'}</th>
                      <th className="py-3.5 px-4 text-start">{isAr ? 'المقاس' : 'Size'}</th>
                      <th className="py-3.5 px-4 text-end">{isAr ? 'السعر الأساسي' : 'Base Price'}</th>
                      <th className="py-3.5 px-4 text-end">{isAr ? 'الإجراءات' : 'Actions'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#101814]/10 text-sm">
                    {shownItems.map((item) => {
                      const isUv = item.productRange === 'uv-resistant';
                      const inQuote = quoteIds.has(item.id);
                      return (
                        <tr
                          key={item.id}
                          className="hover:bg-[#EEEFE9]/45 transition-colors"
                        >
                          <td className="py-3 px-4">
                            <span
                              dir="ltr"
                              className="font-mono text-xs font-semibold text-[#101814] font-tabular inline-block"
                            >
                              {item.code}
                            </span>
                          </td>
                          <td className="py-2.5 px-4">
                            <div className="flex items-center gap-3.5">
                              <button
                                type="button"
                                onClick={() => setDetailItem(item)}
                                aria-label={isAr ? `معاينة ${item.name.ar}` : `Preview ${item.name.en}`}
                                className="w-12 h-12 shrink-0 bg-white border border-[#101814]/12 p-1 hover:border-[#064E3B] transition-colors flex items-center justify-center"
                              >
                                <SafeImage
                                  src={getCatalogueFamilyImage(item.familyKey)}
                                  alt={t(item.name, lang)}
                                  containerClassName="w-full h-full bg-white flex items-center justify-center"
                                  className="w-full h-full object-contain"
                                />
                              </button>
                              <div className="min-w-0">
                                <p className="font-semibold text-[#101814] leading-snug">
                                  {isAr ? item.name.ar : item.name.en}
                                </p>
                                <p className="text-xs text-[#5D6A62]">
                                  {isAr ? item.name.en : item.name.ar}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <span
                              className={`inline-block px-2 py-0.5 text-[10.5px] font-semibold whitespace-nowrap ${
                                isUv ? 'bg-[#101814] text-[#34D399]' : 'bg-[#064E3B]/10 text-[#064E3B]'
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
                          </td>
                          <td className="py-3 px-4">
                            <span dir="ltr" className="text-xs font-semibold font-tabular inline-block">
                              {item.size === '-' ? '—' : item.size}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-end">
                            <span
                              dir={isAr && item.priceUnit === 'MT' ? 'rtl' : 'ltr'}
                              className="font-bold text-[#064E3B] font-tabular inline-block whitespace-nowrap"
                            >
                              {formatCataloguePrice(item.price, item.priceUnit, lang)}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => setDetailItem(item)}
                                aria-label={
                                  isAr ? `عرض تفاصيل ${item.code}` : `View details for ${item.code}`
                                }
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#101814]/20 text-xs font-medium text-[#101814] hover:border-[#064E3B]"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                <span>{isAr ? 'تفاصيل' : 'Details'}</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => onAddToQuote(item, 1)}
                                className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap ${
                                  inQuote
                                    ? 'bg-[#10B981]/20 text-[#064E3B] border border-[#10B981]/40'
                                    : 'bg-[#064E3B] text-white hover:bg-[#0A5F49]'
                                }`}
                              >
                                {inQuote ? (
                                  <Check className="w-3.5 h-3.5" />
                                ) : (
                                  <FilePlus2 className="w-3.5 h-3.5" />
                                )}
                                <span>{inQuote ? (isAr ? 'مضاف' : 'Added') : isAr ? 'تسعير' : 'Quote'}</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {/* Progressive Load More */}
            {hasMore && (
              <div className="mt-10 flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  className="px-8 py-3.5 bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#0A5F49] transition-colors"
                >
                  {isAr
                    ? `تحميل المزيد (${filteredItems.length - shownItems.length} متبقي)`
                    : `Load More Products (${filteredItems.length - shownItems.length} remaining)`}
                </button>
                <button
                  type="button"
                  onClick={() => setVisibleCount(filteredItems.length)}
                  className="text-xs font-medium text-[#5D6A62] hover:text-[#064E3B] transition-colors"
                >
                  {isAr
                    ? `عرض الكل (${filteredItems.length})`
                    : `Show all ${filteredItems.length} matching products`}
                </button>
              </div>
            )}

            {/* F. Custom Manifolds Showcase Always Accessible Beneath All Products */}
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
                  ? `${quoteItems.length} ${quoteItems.length === 1 ? 'صنف محدد' : 'أصناف محددة'} لطلب التسعير`
                  : `${quoteItems.length} ${quoteItems.length === 1 ? 'item' : 'items'} selected for quotation`}
              </p>
              <p className="text-[11px] text-white/60">
                {isAr ? 'الأسعار الأساسية قبل الضريبة والخصم' : 'Base prices before discount & 15% VAT'}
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
              onClick={() =>
                onNavigate({
                  page: 'contact',
                  inquiryMode: 'quote',
                  preselectedProduct: 'catalogue-rfq',
                })
              }
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#10B981] text-[#0B110E] text-xs sm:text-sm font-semibold hover:bg-[#34D399] transition-colors whitespace-nowrap"
            >
              <span>{isAr ? 'طلب عرض السعر' : 'Go to Quotation Form'}</span>
              <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>
      )}

      {/* Detail Quick-View Drawer */}
      <CatalogueDetailModal
        item={detailItem}
        lang={lang}
        isInQuote={detailItem ? quoteIds.has(detailItem.id) : false}
        onClose={() => setDetailItem(null)}
        onAddToQuote={onAddToQuote}
        onGoToQuote={handleGoToQuote}
      />
    </section>
  );
}
