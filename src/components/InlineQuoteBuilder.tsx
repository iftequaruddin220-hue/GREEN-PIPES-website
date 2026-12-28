import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check, FilePlus2, Minus, Plus, Trash2 } from 'lucide-react';
import { getCatalogueFamilyImage } from '../data/assets';
import { t } from '../data/content';
import {
  CATALOGUE_CATEGORIES,
  CATALOGUE_CURRENCY_CONFIG,
  CATALOGUE_ITEMS,
  CATALOGUE_PRICING_NOTICE,
} from '../data/productCatalogue';
import { CatalogueCategoryId, CatalogueItem, QuoteCartEntry } from '../types/catalogue';
import { Language, RouteState } from '../types/site';
import { formatCataloguePrice } from '../utils/catalogue';
import { getDistinctFamiliesInCategory, getQuoteItemCount } from '../utils/productStory';
import { buildHash } from '../utils/router';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

interface InlineQuoteBuilderProps {
  lang: Language;
  quoteItems: QuoteCartEntry[];
  onAddToQuote: (item: CatalogueItem, quantity?: number) => void;
  onUpdateQuoteQty: (itemId: string, quantity: number) => void;
  onRemoveQuoteItem: (itemId: string) => void;
  onNavigate: (route: RouteState) => void;
}

const SELECTABLE_CATEGORIES = CATALOGUE_CATEGORIES.filter(
  (cat) => cat.id !== 'custom-manifolds'
);

export function InlineQuoteBuilder({
  lang,
  quoteItems,
  onAddToQuote,
  onUpdateQuoteQty,
  onRemoveQuoteItem,
  onNavigate,
}: InlineQuoteBuilderProps) {
  const isAr = lang === 'ar';
  const [categoryId, setCategoryId] = useState<CatalogueCategoryId>('standard-ppr');
  const [selectedFamilyKey, setSelectedFamilyKey] = useState<string>('');
  const [selectedItemId, setSelectedItemId] = useState<string>('');
  const [qty, setQty] = useState<number>(10);
  const [justAdded, setJustAdded] = useState(false);

  const families = useMemo(
    () => getDistinctFamiliesInCategory(CATALOGUE_ITEMS, categoryId),
    [categoryId]
  );

  useEffect(() => {
    const first = families[0];
    setSelectedFamilyKey(first?.familyKey ?? '');
  }, [categoryId, families]);

  const activeFamily =
    families.find((f) => f.familyKey === selectedFamilyKey) ?? families[0];

  useEffect(() => {
    const firstItem = activeFamily?.items[0];
    setSelectedItemId(firstItem?.id ?? '');
  }, [activeFamily]);

  const activeItem =
    activeFamily?.items.find((it) => it.id === selectedItemId) ??
    activeFamily?.items[0];

  const totalUnits = getQuoteItemCount(quoteItems);

  const handleAdd = () => {
    if (!activeItem) return;
    onAddToQuote(activeItem, qty);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  const goToContact = (e: React.MouseEvent, preselectedProduct = 'catalogue-rfq') => {
    e.preventDefault();
    onNavigate({
      page: 'contact',
      inquiryMode: 'quote',
      preselectedProduct,
    });
  };

  return (
    <section
      id="ch5"
      aria-label={isAr ? 'الفصل 05 — كوّن طلبك' : 'Chapter 05 — Make It Yours'}
      className="bg-[#101814] text-white py-20 lg:py-28 scroll-mt-[72px] dark-grid-bg"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-medium text-[#34D399] mb-3 font-tabular">
              {isAr ? '05. كوّن طلب التسعير' : '05. Make It Yours'}
            </p>
            <h2 className="text-[clamp(1.9rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-tight text-white">
              {isAr
                ? 'ابنِ قائمة مشروعك مباشرة وأرسلها لفريق المبيعات.'
                : 'Configure Your Quotation List in Seconds.'}
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="max-w-sm text-sm text-white/70 leading-relaxed">
            {isAr
              ? 'اختر القسم، نوع المنتج، المقاس، والكمية لإعداد طلب تسعير منظم يُحفظ تلقائياً عند انتقالك لصفحة التواصل.'
              : 'Select category, product, size, and quantity below. Your list saves automatically and transfers directly into our quotation form.'}
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Configurator Controls */}
          <div className="lg:col-span-7 bg-[#17231D] border border-white/12 p-6 sm:p-8 space-y-6">
            {/* Step 1: Category selector buttons */}
            <div>
              <p className="text-xs font-medium text-white/60 mb-3">
                {isAr ? '1. اختر عائلة المنتج' : '1. Choose Product Family'}
              </p>
              <div className="flex flex-wrap gap-2">
                {SELECTABLE_CATEGORIES.map((cat) => {
                  const active = cat.id === categoryId;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCategoryId(cat.id)}
                      className={`px-3.5 py-2.5 text-xs font-semibold text-center border transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-[#10B981] text-[#0B110E] border-[#10B981]'
                          : 'bg-[#101814]/60 text-white/80 border-white/12 hover:border-[#10B981]/60 hover:text-white'
                      }`}
                    >
                      {t(cat.shortLabel, lang)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2 & 3: Product + Size selectors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="builder-family"
                  className="block text-xs font-medium text-white/60 mb-2"
                >
                  {isAr ? '2. نوع القطعة / الصنف' : '2. Select Product'}
                </label>
                <select
                  id="builder-family"
                  value={selectedFamilyKey}
                  onChange={(e) => setSelectedFamilyKey(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#101814] border border-white/20 text-sm text-white focus:border-[#10B981]"
                >
                  {families.map((fam) => (
                    <option key={fam.familyKey} value={fam.familyKey}>
                      {t(fam.familyName, lang)} ({fam.items.length})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="builder-size"
                  className="block text-xs font-medium text-white/60 mb-2"
                >
                  {isAr ? '3. اختر المقاس' : '3. Select Size / SKU'}
                </label>
                <select
                  id="builder-size"
                  value={selectedItemId}
                  onChange={(e) => setSelectedItemId(e.target.value)}
                  dir="ltr"
                  className="w-full px-3.5 py-2.5 bg-[#101814] border border-white/20 text-sm text-white font-tabular focus:border-[#10B981]"
                >
                  {(activeFamily?.items ?? []).map((it) => (
                    <option key={it.id} value={it.id}>
                      {it.size === '-' ? 'Standard' : it.size} · {it.code} (
                      {formatCataloguePrice(it.price, it.priceUnit, 'en')})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Live Selected Product Preview */}
            {activeItem && (
              <div className="p-4 sm:p-5 bg-[#101814]/80 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="flex items-center gap-4 min-w-0">
                  <SafeImage
                    src={getCatalogueFamilyImage(activeItem.familyKey)}
                    alt={t(activeItem.name, lang)}
                    containerClassName="w-20 h-20 bg-white p-1.5 shrink-0 flex items-center justify-center"
                    className="w-full h-full object-contain"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-[#34D399]" dir="ltr">
                      SKU {activeItem.code} · {activeItem.size === '-' ? 'N/A' : activeItem.size}
                    </p>
                    <h3 className="mt-1 text-base font-bold text-white truncate">
                      {t(activeItem.name, lang)}
                    </h3>
                    <p className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-white/60 font-tabular">
                      <span dir={isAr && activeItem.priceUnit === 'MT' ? 'rtl' : 'ltr'}>
                        {formatCataloguePrice(activeItem.price, activeItem.priceUnit, lang)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{t(CATALOGUE_CURRENCY_CONFIG.label, lang)}</span>
                    </p>
                  </div>
                </div>

                {/* Quantity + Add button */}
                <div className="flex items-center gap-3 shrink-0">
                  <div className="inline-flex items-center border border-white/20 bg-[#17231D]">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label={isAr ? 'تقليل الكمية' : 'Decrease quantity'}
                      className="w-9 h-10 flex items-center justify-center text-white hover:bg-white/10"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <input
                      type="number"
                      min={1}
                      value={qty}
                      onChange={(e) => setQty(Math.max(1, parseInt(e.target.value, 10) || 1))}
                      aria-label={isAr ? 'الكمية' : 'Quantity'}
                      className="w-14 h-10 bg-transparent text-center text-sm font-semibold font-tabular text-white border-x border-white/15"
                    />
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      aria-label={isAr ? 'زيادة الكمية' : 'Increase quantity'}
                      className="w-9 h-10 flex items-center justify-center text-white hover:bg-white/10"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAdd}
                    className="inline-flex items-center gap-2 px-5 h-10 bg-[#10B981] text-[#0B110E] text-xs sm:text-[13px] font-semibold hover:bg-[#34D399] transition-colors whitespace-nowrap"
                  >
                    {justAdded ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>{isAr ? 'أُضيف' : 'Added'}</span>
                      </>
                    ) : (
                      <>
                        <FilePlus2 className="w-4 h-4" />
                        <span>{isAr ? 'إضافة للقائمة' : 'Add to List'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4 text-xs text-white/55 border-t border-white/10">
              <span>{t(CATALOGUE_PRICING_NOTICE, lang)}</span>
              <a
                href={buildHash({
                  page: 'contact',
                  inquiryMode: 'quote',
                  preselectedProduct: 'custom-manifolds',
                })}
                onClick={(e) => goToContact(e, 'custom-manifolds')}
                className="text-[#34D399] hover:text-white font-semibold whitespace-nowrap transition-colors"
              >
                {isAr ? 'تحتاج شبكة مخصصة؟ ←' : 'Need custom manifolds? →'}
              </a>
            </div>
          </div>

          {/* Right: Live Quotation Summary */}
          <div className="lg:col-span-5 bg-[#F7F8F5] text-[#101814] border border-white/15 p-6 sm:p-8 flex flex-col justify-between h-full shadow-[0_24px_60px_-28px_rgba(0,0,0,0.45)]">
            <div>
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#101814]/12">
                <h3 className="text-base font-bold text-[#101814]">
                  {isAr ? 'ملخص طلب التسعير' : 'Quotation Summary'}
                </h3>
                <span className="text-xs font-mono text-[#064E3B] font-tabular font-semibold">
                  {quoteItems.length} {isAr ? 'أصناف' : 'SKUs'} · {totalUnits}{' '}
                  {isAr ? 'وحدة' : 'units'}
                </span>
              </div>

              {quoteItems.length === 0 ? (
                <div className="py-12 text-center space-y-2">
                  <p className="text-sm font-semibold text-[#101814]">
                    {isAr ? 'قائمة التسعير فارغة حالياً' : 'Your quote list is empty'}
                  </p>
                  <p className="text-xs text-[#5D6A62] max-w-xs mx-auto leading-relaxed">
                    {isAr
                      ? 'أضف أي منتج من القائمة المجاورة أو من نقاط الفحص الفني لتظهر الأصناف هنا فوراً.'
                      : 'Add any product from the configurator or the technical hotspots above to build your project RFQ.'}
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-[#101814]/10 max-h-[260px] overflow-y-auto my-2">
                  {quoteItems.map(({ item, quantity }) => (
                    <li
                      key={item.id}
                      className="py-3 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-mono font-semibold text-[#064E3B]" dir="ltr">
                          {item.code} · {item.size === '-' ? 'Standard' : item.size}
                        </p>
                        <p className="text-sm font-medium text-[#101814] truncate">
                          {t(item.name, lang)}
                        </p>
                        <p
                          dir={isAr && item.priceUnit === 'MT' ? 'rtl' : 'ltr'}
                          className="text-[11px] text-[#5D6A62] font-tabular"
                        >
                          {formatCataloguePrice(item.price, item.priceUnit, lang)}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <div className="inline-flex items-center border border-[#101814]/15 bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQuoteQty(item.id, Math.max(1, quantity - 1))}
                            aria-label={isAr ? 'تقليل' : `Decrease quantity for ${item.code}`}
                            className="w-7 h-7 flex items-center justify-center hover:bg-[#EEEFE9]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="min-w-[28px] text-center text-xs font-semibold font-tabular">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuoteQty(item.id, quantity + 1)}
                            aria-label={isAr ? 'زيادة' : `Increase quantity for ${item.code}`}
                            className="w-7 h-7 flex items-center justify-center hover:bg-[#EEEFE9]"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveQuoteItem(item.id)}
                          aria-label={isAr ? `حذف ${item.code}` : `Remove ${item.code}`}
                          className="w-7 h-7 flex items-center justify-center text-[#5D6A62] hover:text-red-700 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="pt-5 border-t border-[#101814]/12 space-y-3">
              <a
                href={buildHash({
                  page: 'contact',
                  inquiryMode: 'quote',
                  preselectedProduct: 'catalogue-rfq',
                })}
                onClick={(e) => goToContact(e, 'catalogue-rfq')}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#0A5F49] transition-colors whitespace-nowrap"
              >
                <span>
                  {isAr ? 'إكمال طلب عرض السعر' : 'Complete Quotation Request'}
                </span>
                <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
              </a>
              <p className="text-[11px] text-[#5D6A62] text-center">
                {isAr
                  ? 'الأسعار الأساسية لا تشمل ضريبة 15٪ وتخضع لتأكيد المبيعات.'
                  : 'Base prices exclude 15% VAT and are confirmed by our sales team.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
