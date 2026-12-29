import { useEffect } from 'react';
import {
  ArrowRight,
  Check,
  Info,
  Plus,
  ShoppingBag,
  X,
} from 'lucide-react';
import { getCatalogueCategoryMeta } from '../data/productCatalogue';
import { t } from '../data/content';
import { CatalogueItem, FilteredProductFamily } from '../types/catalogue';
import { Language } from '../types/site';
import { formatSizeSpan } from '../utils/catalogue';
import { SafeImage } from './SafeImage';

interface ProductFamilyModalProps {
  entry: FilteredProductFamily | null;
  lang: Language;
  quoteQtyById: Map<string, number>;
  totalQuoteItemsCount: number;
  onClose: () => void;
  onAddToQuote: (item: CatalogueItem, quantity?: number) => void;
  onGoToQuotationForm: () => void;
}

export function ProductFamilyModal({
  entry,
  lang,
  quoteQtyById,
  totalQuoteItemsCount,
  onClose,
  onAddToQuote,
  onGoToQuotationForm,
}: ProductFamilyModalProps) {
  const isAr = lang === 'ar';

  useEffect(() => {
    if (!entry) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [entry, onClose]);

  if (!entry) return null;

  const { family, matchingVariantIds, matchedByVariantFilter } = entry;
  const isUv = family.productRange === 'uv-resistant';
  const category = getCatalogueCategoryMeta(family.categoryId);
  const variantCount = family.variants.length;
  const firstCode = family.variants[0]?.code ?? '—';
  const lastCode = family.variants[variantCount - 1]?.code ?? firstCode;
  const codeRange = variantCount > 1 ? `${firstCode} – ${lastCode}` : firstCode;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-5 bg-[#101814]/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-family-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full h-full sm:h-auto sm:max-h-[90vh] max-w-[960px] bg-[#F7F8F5] text-[#101814] border border-[#101814]/15 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.45)] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Clean Editorial Modal Header */}
        <div
          className={`shrink-0 px-6 sm:px-8 py-5 border-b flex items-start justify-between gap-4 ${
            isUv
              ? 'bg-[#101814] text-white border-[#101814]'
              : 'bg-white text-[#101814] border-[#101814]/10'
          }`}
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1.5 text-[11.5px]">
              <span
                className={`font-semibold ${
                  isUv ? 'text-[#34D399]' : 'text-[#064E3B]'
                }`}
              >
                {isUv
                  ? isAr
                    ? 'مقاوم للأشعة فوق البنفسجية'
                    : 'UV-Resistant'
                  : isAr
                  ? 'النظام القياسي'
                  : 'Standard'}
              </span>
              {(!isUv || family.categoryId !== 'uv-resistant') && (
                <>
                  <span
                    aria-hidden="true"
                    className={isUv ? 'text-white/30' : 'text-[#101814]/25'}
                  >
                    ·
                  </span>
                  <span className={isUv ? 'text-white/70' : 'text-[#5D6A62]'}>
                    {t(category.label, lang)}
                  </span>
                </>
              )}
            </div>

            <h2
              id="product-family-modal-title"
              className="text-xl sm:text-2xl font-bold leading-tight tracking-tight"
            >
              {isAr ? family.familyName.ar : family.familyName.en}
            </h2>
            <p className={`mt-0.5 text-sm ${isUv ? 'text-white/65' : 'text-[#5D6A62]'}`}>
              {isAr ? family.familyName.en : family.familyName.ar}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={isAr ? 'إغلاق المواصفات' : 'Close specifications'}
            className={`w-10 h-10 shrink-0 flex items-center justify-center border transition-colors ${
              isUv
                ? 'border-white/20 text-white hover:bg-white/10'
                : 'border-[#101814]/15 text-[#101814] hover:border-[#064E3B] hover:text-[#064E3B]'
            }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 space-y-6">
          {/* Family Overview: Studio Render + Hairline Metadata */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center pb-6 border-b border-[#101814]/10">
            <div className="md:col-span-4 aspect-[4/3] bg-[radial-gradient(circle_at_50%_48%,#FFFFFF_0%,#F0F3EE_100%)] border border-[#101814]/8 p-5 flex items-center justify-center">
              <SafeImage
                src={family.imageSrc}
                alt={t(family.familyName, lang)}
                containerClassName="w-full h-full flex items-center justify-center bg-transparent"
                className="w-full h-full object-contain mix-blend-multiply"
                priority
              />
            </div>

            <div className="md:col-span-8 flex flex-col justify-between gap-5">
              <div>
                <p className="text-[11.5px] font-semibold text-[#064E3B] mb-1.5">
                  {isAr ? 'نظرة عامة على الفئة' : 'System Overview'}
                </p>
                <p className="text-sm sm:text-[15px] text-[#435048] leading-relaxed">
                  {t(category.description, lang)}
                </p>
              </div>

              <dl className="grid grid-cols-2 sm:grid-cols-[minmax(80px,auto)_minmax(130px,1fr)_minmax(160px,1.2fr)] gap-5 pt-4 border-t border-[#101814]/10">
                <div>
                  <dt className="text-[11px] text-[#5D6A62]">
                    {isAr ? 'عدد الأصناف' : 'Variants'}
                  </dt>
                  <dd className="mt-0.5 text-base font-bold text-[#101814] font-tabular">
                    {variantCount}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#5D6A62]">
                    {isAr ? 'نطاق المقاسات' : 'Size Range'}
                  </dt>
                  <dd
                    dir="ltr"
                    className="mt-0.5 text-base font-bold text-[#101814] font-tabular inline-block"
                  >
                    {formatSizeSpan(family, lang)}
                  </dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="text-[11px] text-[#5D6A62]">
                    {isAr ? 'رموز المنتجات' : 'Code Range'}
                  </dt>
                  <dd
                    dir="ltr"
                    className="mt-0.5 text-base font-bold text-[#064E3B] font-mono font-tabular inline-block whitespace-nowrap"
                  >
                    {codeRange}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Existing Product Notes */}
          {family.hasSourceNotes && (
            <div className="bg-amber-50/85 border border-amber-200/90 px-4 py-3 text-xs text-amber-950 space-y-1.5">
              <div className="flex items-center gap-2 font-semibold">
                <Info className="w-4 h-4 text-amber-700 shrink-0" />
                <span>{isAr ? 'ملاحظات المنتج' : 'Product Notes'}</span>
              </div>
              <ul className="space-y-1 ps-6 list-disc">
                {family.sourceNotes.map((entryNote) => (
                  <li key={`${entryNote.code}-${entryNote.size}`}>
                    <span dir="ltr" className="font-mono font-semibold">
                      {entryNote.code}
                    </span>
                    <span className="mx-1.5 text-amber-700">—</span>
                    <span>{t(entryNote.note, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Complete Specifications Table (No prices displayed) */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-sm font-bold text-[#101814]">
                {isAr
                  ? `جدول المقاسات ورموز المنتجات (${variantCount})`
                  : `Available Sizes & Product Codes (${variantCount})`}
              </h3>
              {matchedByVariantFilter && (
                <p className="text-xs font-semibold text-[#064E3B]">
                  {isAr
                    ? `تم تمييز ${matchingVariantIds.size} أصناف مطابقة لبحثك مع عرض كامل المجموعة.`
                    : `${matchingVariantIds.size} matching ${
                        matchingVariantIds.size === 1 ? 'variant is' : 'variants are'
                      } highlighted — all ${variantCount} shown.`}
                </p>
              )}
            </div>

            <div className="bg-white border border-[#101814]/12 overflow-x-auto">
              <table className="w-full text-start border-collapse min-w-[500px]">
                <thead>
                  <tr className="bg-[#F2F4EF] border-b border-[#101814]/12 text-[11.5px] font-semibold text-[#435048]">
                    <th className="py-3 px-4 text-start">{isAr ? 'المقاس' : 'Size'}</th>
                    <th className="py-3 px-4 text-start">{isAr ? 'رمز المنتج' : 'Product Code'}</th>
                    <th className="py-3 px-4 text-center">{isAr ? 'الوحدة' : 'Unit'}</th>
                    <th className="py-3 px-4 text-end">{isAr ? 'الإجراء' : 'Quote Action'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#101814]/8 text-sm">
                  {family.variants.map((variant) => {
                    const isMatch = matchedByVariantFilter && matchingVariantIds.has(variant.id);
                    const qtyInQuote = quoteQtyById.get(variant.id) ?? 0;

                    return (
                      <tr
                        key={variant.id}
                        className={`transition-colors ${
                          isMatch
                            ? 'bg-[#10B981]/10 hover:bg-[#10B981]/15'
                            : 'hover:bg-[#F7F8F5]'
                        }`}
                      >
                        <td className="py-3 px-4">
                          <span
                            dir="ltr"
                            className="font-semibold text-[#101814] font-tabular inline-block"
                          >
                            {variant.size === '-' ? '—' : variant.size}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              dir="ltr"
                              className="font-mono text-[13px] font-semibold text-[#101814] font-tabular"
                            >
                              {variant.code}
                            </span>
                            {isMatch && (
                              <span className="text-[11px] font-semibold text-[#064E3B]">
                                {isAr ? '· مطابق' : '· Match'}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-center text-xs text-[#5D6A62]">
                          {variant.priceUnit === 'MT' ? (isAr ? 'متر (MT)' : 'MT') : '—'}
                        </td>
                        <td className="py-3 px-4 text-end">
                          <button
                            type="button"
                            onClick={() => onAddToQuote(variant, 1)}
                            className={`inline-flex items-center justify-center gap-1.5 h-8 px-3 text-xs font-semibold border transition-colors whitespace-nowrap ${
                              qtyInQuote > 0
                                ? 'bg-[#064E3B] text-white border-[#064E3B] hover:bg-[#0A5F49]'
                                : 'bg-white text-[#101814] border-[#101814]/20 hover:border-[#064E3B] hover:text-[#064E3B]'
                            }`}
                          >
                            {qtyInQuote > 0 ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-[#34D399] shrink-0" />
                                <span className="font-tabular">
                                  {isAr ? `مضاف (${qtyInQuote})` : `Added (${qtyInQuote})`}
                                </span>
                                <Plus className="w-3 h-3 shrink-0 opacity-75" />
                              </>
                            ) : (
                              <>
                                <Plus className="w-3.5 h-3.5 shrink-0" />
                                <span>{isAr ? 'إضافة للتسعير' : 'Add to Quote'}</span>
                              </>
                            )}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Sticky Modal Footer */}
        <div className="shrink-0 px-6 sm:px-8 py-4 bg-white border-t border-[#101814]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-[12px] text-[#5D6A62] leading-snug max-w-lg">
            {isAr
              ? 'يُؤكَّد عرض السعر الرسمي والاعتمادات الفنية مباشرة من فريق المبيعات.'
              : 'Official quotations and technical submittals are supplied directly by our sales team.'}
          </p>

          <div className="flex items-center justify-end gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-[#101814]/15 bg-[#F7F8F5] text-xs font-semibold text-[#101814] hover:border-[#064E3B] transition-colors"
            >
              {isAr ? 'إغلاق' : 'Close'}
            </button>
            <button
              type="button"
              onClick={onGoToQuotationForm}
              className="inline-flex items-center gap-2 px-5 py-2 bg-[#064E3B] text-white text-xs font-semibold hover:bg-[#0A5F49] transition-colors whitespace-nowrap"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#34D399]" />
              <span>
                {totalQuoteItemsCount > 0
                  ? isAr
                    ? `متابعة التسعير (${totalQuoteItemsCount})`
                    : `Review Quote (${totalQuoteItemsCount})`
                  : isAr
                  ? 'نموذج التسعير'
                  : 'Quotation Form'}
              </span>
              <ArrowRight className={`w-3.5 h-3.5 ${isAr ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
