import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Check, Info, Plus } from 'lucide-react';
import { getCatalogueCategoryMeta } from '../data/productCatalogue';
import { t } from '../data/content';
import { CatalogueItem, FilteredProductFamily } from '../types/catalogue';
import { Language } from '../types/site';
import { formatSizeSpan } from '../utils/catalogue';
import { SafeImage } from './SafeImage';

const MAX_SIZE_CHIPS = 4;

interface ProductFamilyCardProps {
  entry: FilteredProductFamily;
  lang: Language;
  quoteQtyById: Map<string, number>;
  onViewSpecifications: (entry: FilteredProductFamily) => void;
  onAddToQuote: (item: CatalogueItem, quantity?: number) => void;
}

export function ProductFamilyCard({
  entry,
  lang,
  quoteQtyById,
  onViewSpecifications,
  onAddToQuote,
}: ProductFamilyCardProps) {
  const { family, matchingVariantIds, matchedByVariantFilter } = entry;
  const isAr = lang === 'ar';
  const isUv = family.productRange === 'uv-resistant';
  const category = getCatalogueCategoryMeta(family.categoryId);
  const variantCount = family.variants.length;

  // Order variants so matching filter results always surface first in the card selector.
  const orderedVariants = useMemo(() => {
    if (!matchedByVariantFilter) return family.variants;
    return [
      ...family.variants.filter((v) => matchingVariantIds.has(v.id)),
      ...family.variants.filter((v) => !matchingVariantIds.has(v.id)),
    ];
  }, [family.variants, matchedByVariantFilter, matchingVariantIds]);

  const previewVariants = orderedVariants.slice(0, MAX_SIZE_CHIPS);
  const hiddenCount = Math.max(0, variantCount - previewVariants.length);

  const [activeVariantId, setActiveVariantId] = useState<string>(
    orderedVariants[0]?.id ?? ''
  );

  // Keep selected chip valid when search or size filters reorder the matching variants.
  useEffect(() => {
    if (!previewVariants.some((v) => v.id === activeVariantId)) {
      setActiveVariantId(previewVariants[0]?.id ?? '');
    }
  }, [previewVariants, activeVariantId]);

  const activeVariant =
    previewVariants.find((v) => v.id === activeVariantId) ?? previewVariants[0];
  const activeQty = activeVariant ? quoteQtyById.get(activeVariant.id) ?? 0 : 0;

  const selectedInFamilyCount = family.variants.reduce(
    (sum, variant) => sum + (quoteQtyById.has(variant.id) ? 1 : 0),
    0
  );

  const variantCountLabel = isAr
    ? variantCount === 1
      ? 'صنف واحد'
      : variantCount === 2
      ? 'صنفان'
      : variantCount <= 10
      ? `${variantCount} أصناف`
      : `${variantCount} صنفاً`
    : variantCount === 1
    ? '1 variant'
    : `${variantCount} variants`;

  const sizeSpan = formatSizeSpan(family, lang);

  return (
    <article
      className={`group flex flex-col bg-white border transition-all duration-300 hover:shadow-[0_18px_40px_-24px_rgba(16,24,20,0.28)] ${
        isUv
          ? 'border-[#101814]/18 hover:border-[#101814]/55'
          : 'border-[#101814]/10 hover:border-[#064E3B]/45'
      }`}
    >
      {/* Studio Gallery Image Stage */}
      <button
        type="button"
        onClick={() => onViewSpecifications(entry)}
        aria-label={
          isAr
            ? `عرض مواصفات ${family.familyName.ar}`
            : `View specifications for ${family.familyName.en}`
        }
        className={`relative block w-full aspect-[4/3] overflow-hidden p-7 sm:p-8 border-b focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#064E3B] ${
          isUv
            ? 'bg-[radial-gradient(circle_at_50%_48%,#FFFFFF_0%,#F0F2EE_100%)] border-[#101814]/10'
            : 'bg-[radial-gradient(circle_at_50%_48%,#FFFFFF_0%,#F3F6F2_100%)] border-[#101814]/8'
        }`}
      >
        <SafeImage
          src={family.imageSrc}
          alt={t(family.familyName, lang)}
          containerClassName="w-full h-full flex items-center justify-center bg-transparent"
          className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        />

        {/* Quiet Corner Indicators Only When Meaningful */}
        {selectedInFamilyCount > 0 && (
          <span
            className={`absolute top-3 ${
              isAr ? 'left-3' : 'right-3'
            } inline-flex items-center gap-1 px-2 py-0.5 bg-[#064E3B] text-white text-[11px] font-medium font-tabular`}
          >
            <Check className="w-3 h-3 text-[#34D399]" />
            <span>
              {isAr ? `${selectedInFamilyCount} مضاف` : `${selectedInFamilyCount} in quote`}
            </span>
          </span>
        )}

        {family.hasSourceNotes && (
          <span
            title={isAr ? 'تتضمن ملاحظة فنية' : 'Includes product note'}
            className={`absolute top-3 ${
              isAr ? 'right-3' : 'left-3'
            } inline-flex items-center gap-1 px-2 py-0.5 bg-white/95 border border-amber-300/80 text-amber-900 text-[10.5px] font-medium`}
          >
            <Info className="w-3 h-3 shrink-0" />
            <span>{isAr ? 'ملاحظة' : 'Note'}</span>
          </span>
        )}
      </button>

      {/* Body Content */}
      <div className="flex flex-1 flex-col p-5">
        {/* Unboxed Category Metadata Row */}
        <div className="flex items-center justify-between gap-2 text-[11.5px] leading-none">
          <div className="flex items-center gap-1.5 min-w-0 truncate">
            <span
              className={`font-semibold ${
                isUv ? 'text-[#101814]' : 'text-[#064E3B]'
              }`}
            >
              {isUv ? (isAr ? 'مقاوم للأشعة UV' : 'UV-Resistant') : t(category.shortLabel, lang)}
            </span>
            {isUv && family.categoryId !== 'uv-resistant' && (
              <>
                <span aria-hidden="true" className="text-[#101814]/25">
                  ·
                </span>
                <span className="text-[#5D6A62] truncate">
                  {t(category.shortLabel, lang)}
                </span>
              </>
            )}
          </div>
          <span className="font-mono text-[#5D6A62] font-tabular shrink-0">
            {variantCountLabel}
          </span>
        </div>

        {/* Title & Secondary Bilingual Name */}
        <div className="mt-2.5">
          <button
            type="button"
            onClick={() => onViewSpecifications(entry)}
            className="text-start w-full group/title focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#064E3B]"
          >
            <h3 className="text-[17px] font-bold text-[#101814] leading-snug tracking-tight group-hover/title:text-[#064E3B] transition-colors">
              {isAr ? family.familyName.ar : family.familyName.en}
            </h3>
          </button>
          <p className="mt-0.5 text-[12.5px] text-[#5D6A62] leading-snug truncate">
            {isAr ? family.familyName.en : family.familyName.ar}
          </p>
        </div>

        {/* Size Range Summary */}
        <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] text-[#5D6A62]">
          <span dir="ltr" className="font-medium text-[#435048] font-tabular">
            {sizeSpan}
          </span>
          {(family.uniformUnit === 'MT' || family.uniformUnit === 'MIXED') && (
            <>
              <span aria-hidden="true" className="text-[#101814]/25">
                ·
              </span>
              <span>{isAr ? 'متوفر بالمتر (MT)' : 'Supplied per MT'}</span>
            </>
          )}
          {matchedByVariantFilter && (
            <>
              <span aria-hidden="true" className="text-[#101814]/25">
                ·
              </span>
              <span className="font-semibold text-[#064E3B]">
                {isAr
                  ? `${matchingVariantIds.size} مطابق`
                  : `${matchingVariantIds.size} matched`}
              </span>
            </>
          )}
        </div>

        {/* Interactive Size Selector (pinned above footer for aligned baselines) */}
        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-center gap-1.5 min-h-[30px]">
            {previewVariants.map((variant) => {
              const selected = activeVariant?.id === variant.id;
              const isMatch = matchedByVariantFilter && matchingVariantIds.has(variant.id);
              const inQuote = quoteQtyById.has(variant.id);
              const baseSize = variant.size === '-' ? (isAr ? 'قياسي' : 'Standard') : variant.size;
              const codeSuffixMatch = variant.code.match(/\(([^)]+)\)/);
              const hasDuplicateSize =
                previewVariants.filter((v) => v.size === variant.size).length > 1;
              const displaySize =
                hasDuplicateSize && codeSuffixMatch
                  ? `${baseSize} (${codeSuffixMatch[1]})`
                  : baseSize;

              return (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => setActiveVariantId(variant.id)}
                  aria-pressed={selected}
                  dir="ltr"
                  className={`px-2.5 py-1 text-[11px] font-medium font-tabular border transition-colors whitespace-nowrap ${
                    selected
                      ? isUv
                        ? 'bg-[#101814] text-white border-[#101814]'
                        : 'bg-[#064E3B] text-white border-[#064E3B]'
                      : isMatch
                      ? 'bg-[#10B981]/10 text-[#064E3B] border-[#10B981]/45 hover:border-[#064E3B]'
                      : inQuote
                      ? 'bg-[#F0FDF4] text-[#064E3B] border-[#064E3B]/40 hover:border-[#064E3B]'
                      : 'bg-[#F7F8F5] text-[#435048] border-[#101814]/12 hover:border-[#101814]/35 hover:text-[#101814]'
                  }`}
                >
                  {displaySize}
                </button>
              );
            })}

            {hiddenCount > 0 && (
              <button
                type="button"
                onClick={() => onViewSpecifications(entry)}
                className="px-2 py-1 text-[11px] font-semibold text-[#064E3B] hover:underline whitespace-nowrap"
              >
                {isAr ? `+${hiddenCount} المزيد` : `+${hiddenCount} more`}
              </button>
            )}
          </div>

          {/* Selected Variant Code & One-Click Quote Bar */}
          {activeVariant && (
            <div className="mt-3 pt-3 border-t border-[#101814]/8 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[10.5px] text-[#5D6A62] leading-none">
                  {isAr ? 'رمز الصنف' : 'Product Code'}
                </p>
                <div className="mt-1 flex items-center gap-1.5">
                  <span
                    dir="ltr"
                    className="font-mono text-[13px] font-semibold text-[#101814] font-tabular"
                  >
                    {activeVariant.code}
                  </span>
                  {activeVariant.priceUnit === 'MT' && (
                    <span className="text-[11px] text-[#5D6A62]">/ MT</span>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onAddToQuote(activeVariant, 1)}
                aria-label={
                  isAr
                    ? `إضافة ${activeVariant.code} (${activeVariant.size}) إلى قائمة التسعير`
                    : `Add ${activeVariant.code} (${activeVariant.size}) to quote list`
                }
                className={`inline-flex items-center gap-1.5 h-8 px-3 text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                  activeQty > 0
                    ? 'bg-[#064E3B] text-white border-[#064E3B] hover:bg-[#0A5F49]'
                    : 'bg-white text-[#101814] border-[#101814]/20 hover:border-[#064E3B] hover:text-[#064E3B]'
                }`}
              >
                {activeQty > 0 ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#34D399]" />
                    <span className="font-tabular">
                      {isAr ? `مضاف (${activeQty})` : `Added (${activeQty})`}
                    </span>
                  </>
                ) : (
                  <>
                    <Plus className="w-3.5 h-3.5" />
                    <span>{isAr ? 'إضافة للتسعير' : 'Add to Quote'}</span>
                  </>
                )}
              </button>
            </div>
          )}

          {/* Primary Family Specifications Route */}
          <button
            type="button"
            onClick={() => onViewSpecifications(entry)}
            className="mt-3 pt-3 w-full border-t border-[#101814]/8 flex items-center justify-between text-xs font-semibold text-[#435048] hover:text-[#064E3B] transition-colors group/specs"
          >
            <span>
              {variantCount > 1
                ? isAr
                  ? `عرض جدول المواصفات (${variantCount})`
                  : `View Full Specifications (${variantCount})`
                : isAr
                ? 'عرض المواصفات الفنية'
                : 'View Specifications'}
            </span>
            <ArrowUpRight
              className={`w-4 h-4 text-[#064E3B] transition-transform duration-200 group-hover/specs:translate-x-0.5 group-hover/specs:-translate-y-0.5 ${
                isAr ? '-rotate-90 group-hover/specs:-translate-x-0.5' : ''
              }`}
            />
          </button>
        </div>
      </div>
    </article>
  );
}
