import { ArrowUpRight, Check, FilePlus2, Info, Layers, Plus, SlidersHorizontal } from 'lucide-react';
import { getCatalogueCategoryMeta } from '../data/productCatalogue';
import { t } from '../data/content';
import { CatalogueItem, FilteredProductFamily } from '../types/catalogue';
import { Language } from '../types/site';
import { formatSizeSpan } from '../utils/catalogue';
import { SafeImage } from './SafeImage';

const MAX_PREVIEW_VARIANTS = 4;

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
  const isSingleVariant = variantCount === 1;
  const singleVariant = isSingleVariant ? family.variants[0] : null;
  const singleQty = singleVariant ? quoteQtyById.get(singleVariant.id) ?? 0 : 0;

  const selectedInFamilyCount = family.variants.reduce(
    (sum, variant) => sum + (quoteQtyById.has(variant.id) ? 1 : 0),
    0
  );

  // Order preview rows so matched variants appear first without discarding sibling counts.
  const orderedForPreview = matchedByVariantFilter
    ? [
        ...family.variants.filter((v) => matchingVariantIds.has(v.id)),
        ...family.variants.filter((v) => !matchingVariantIds.has(v.id)),
      ]
    : family.variants;

  const previewRows = orderedForPreview.slice(0, MAX_PREVIEW_VARIANTS);
  const hiddenCount = Math.max(0, variantCount - previewRows.length);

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
      className={`group flex flex-col justify-between bg-white border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_38px_-20px_rgba(16,24,20,0.3)] ${
        isUv
          ? 'border-[#101814]/25 hover:border-[#101814]'
          : 'border-[#101814]/12 hover:border-[#064E3B]'
      }`}
    >
      <div>
        {/* Range Accent Bar */}
        <div
          className={`h-[3px] w-full ${
            isUv
              ? 'bg-gradient-to-r from-[#101814] via-[#1E2A24] to-[#10B981]'
              : 'bg-gradient-to-r from-[#064E3B] via-[#0F8A52] to-[#34D399]'
          }`}
          aria-hidden="true"
        />

        {/* Compact Top Meta Strip */}
        <div
          className={`px-4 py-2.5 border-b flex items-center justify-between gap-2 text-[11px] ${
            isUv
              ? 'bg-[#101814] text-white border-[#101814]'
              : 'bg-[#F7F8F5] text-[#435048] border-[#101814]/10'
          }`}
        >
          <span className="font-semibold tracking-wide truncate inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className={`w-1.5 h-1.5 shrink-0 ${
                isUv ? 'bg-[#34D399]' : 'bg-[#064E3B]'
              }`}
            />
            <span>
              {isUv ? (isAr ? 'مقاوم للأشعة UV' : 'UV-Resistant') : isAr ? 'قياسي' : 'Standard'}
            </span>
            <span
              className={isUv ? 'text-white/30' : 'text-[#101814]/25'}
              aria-hidden="true"
            >
              ·
            </span>
            <span className={isUv ? 'text-white/75 font-normal' : 'text-[#5D6A62] font-normal'}>
              {t(category.shortLabel, lang)}
            </span>
          </span>

          <span
            className={`inline-flex items-center gap-1 font-mono font-semibold font-tabular shrink-0 ${
              isUv ? 'text-[#34D399]' : 'text-[#064E3B]'
            }`}
          >
            <Layers className="w-3 h-3 shrink-0" />
            <span>{variantCountLabel}</span>
          </span>
        </div>

        {/* Single Representative Family Image Stage */}
        <button
          type="button"
          onClick={() => onViewSpecifications(entry)}
          aria-label={
            isAr
              ? `عرض مواصفات ${family.familyName.ar}`
              : `View specifications for ${family.familyName.en}`
          }
          className="relative block w-full aspect-[4/3] overflow-hidden bg-gradient-to-b from-white via-white to-[#F4F6F2] border-b border-[#101814]/10 p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#064E3B]"
        >
          <SafeImage
            src={family.imageSrc}
            alt={t(family.familyName, lang)}
            containerClassName="w-full h-full flex items-center justify-center bg-transparent"
            className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-[1.05]"
          />

          {/* Subtle Corner Specs Cue on Hover */}
          <span
            aria-hidden="true"
            className={`absolute bottom-2.5 ${
              isAr ? 'left-2.5' : 'right-2.5'
            } inline-flex items-center gap-1 px-2 py-1 bg-[#101814]/85 text-white text-[10.5px] font-medium opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200`}
          >
            <span>{isAr ? 'استعراض الكل' : 'Inspect'}</span>
            <ArrowUpRight className={`w-3 h-3 ${isAr ? '-rotate-90' : ''}`} />
          </span>

          {selectedInFamilyCount > 0 && (
            <span
              className={`absolute top-2.5 ${
                isAr ? 'left-2.5' : 'right-2.5'
              } inline-flex items-center gap-1 px-2.5 py-1 bg-[#064E3B] text-white text-[10.5px] font-semibold font-tabular shadow-sm`}
            >
              <Check className="w-3 h-3 text-[#34D399]" />
              <span>
                {isAr
                  ? `${selectedInFamilyCount} في التسعير`
                  : `${selectedInFamilyCount} in quote`}
              </span>
            </span>
          )}

          {family.hasSourceNotes && (
            <span
              title={isAr ? 'تتضمن ملاحظة فنية' : 'Includes product note'}
              className={`absolute top-2.5 ${
                isAr ? 'right-2.5' : 'left-2.5'
              } inline-flex items-center gap-1 px-2 py-0.5 bg-amber-50 border border-amber-200/90 text-amber-900 text-[10px] font-semibold`}
            >
              <Info className="w-3 h-3 shrink-0" />
              <span>{isAr ? 'ملاحظة' : 'Note'}</span>
            </span>
          )}
        </button>

        {/* Family Title & Size Span */}
        <div className="px-4 pt-4 pb-3">
          <h3 className="text-[16px] font-bold text-[#101814] leading-snug tracking-tight">
            {isAr ? family.familyName.ar : family.familyName.en}
          </h3>
          <p className="mt-0.5 text-xs text-[#5D6A62] leading-snug">
            {isAr ? family.familyName.en : family.familyName.ar}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] text-[#435048]">
            <span className="inline-flex items-center gap-1.5">
              <span className="text-[#5D6A62]">{isAr ? 'المقاسات:' : 'Sizes:'}</span>
              <span dir="ltr" className="font-semibold text-[#101814] font-tabular">
                {sizeSpan}
              </span>
            </span>
            {family.uniformUnit === 'MT' || family.uniformUnit === 'MIXED' ? (
              <span className="px-1.5 py-0.5 bg-[#064E3B]/8 text-[#064E3B] font-semibold text-[10px]">
                {isAr ? 'يتوفر بالمتر (MT)' : 'Available / MT'}
              </span>
            ) : null}
          </div>

          {matchedByVariantFilter && (
            <p className="mt-2.5 inline-flex items-center gap-1.5 px-2 py-0.5 bg-[#10B981]/14 text-[#064E3B] text-[11px] font-semibold border border-[#10B981]/30">
              <span>
                {isAr
                  ? `مطابق: ${matchingVariantIds.size} من ${variantCount}`
                  : `Matched: ${matchingVariantIds.size} of ${variantCount}`}
              </span>
            </p>
          )}
        </div>

        {/* Clean Specification Preview (Size | Code | Quick Quote — zero prices) */}
        <div className="px-4 pb-4">
          <div className="border border-[#101814]/10 bg-[#F7F8F5]/75 divide-y divide-[#101814]/8 text-[11.5px]">
            <div className="grid grid-cols-[minmax(0,1fr)_88px_36px] gap-2 px-3 py-1.5 bg-[#EEEFE9]/85 text-[10.5px] font-semibold text-[#5D6A62]">
              <span>{isAr ? 'المقاس' : 'Size'}</span>
              <span className="text-center">{isAr ? 'رمز المنتج' : 'Code'}</span>
              <span className="text-end" aria-hidden="true">
                {isAr ? 'إضافة' : 'Add'}
              </span>
            </div>
            {previewRows.map((variant) => {
              const isMatch = matchedByVariantFilter && matchingVariantIds.has(variant.id);
              const qty = quoteQtyById.get(variant.id) ?? 0;
              return (
                <div
                  key={variant.id}
                  className={`grid grid-cols-[minmax(0,1fr)_88px_36px] gap-2 items-center px-3 py-1.5 transition-colors ${
                    isMatch
                      ? 'bg-[#10B981]/12 text-[#064E3B] font-semibold'
                      : 'text-[#101814] hover:bg-white'
                  }`}
                >
                  <span dir="ltr" className="font-tabular truncate text-start font-medium">
                    {variant.size === '-' ? '—' : variant.size}
                  </span>
                  <span
                    dir="ltr"
                    className="font-mono font-semibold font-tabular text-[#435048] text-center whitespace-nowrap"
                  >
                    {variant.code}
                  </span>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => onAddToQuote(variant, 1)}
                      aria-label={
                        isAr
                          ? `إضافة ${variant.code} (${variant.size}) إلى قائمة التسعير`
                          : `Add ${variant.code} (${variant.size}) to quote list`
                      }
                      title={
                        qty > 0
                          ? isAr
                            ? `مضاف (${qty}) — اضغط لزيادة الكمية`
                            : `Added (${qty}) — click to add another`
                          : isAr
                          ? 'إضافة سريعة للتسعير'
                          : 'Quick add to quote'
                      }
                      className={`w-6 h-6 flex items-center justify-center border transition-colors ${
                        qty > 0
                          ? 'bg-[#064E3B] border-[#064E3B] text-white'
                          : 'bg-white border-[#101814]/18 text-[#064E3B] hover:bg-[#064E3B] hover:border-[#064E3B] hover:text-white'
                      }`}
                    >
                      {qty > 0 ? <Check className="w-3 h-3 text-[#34D399]" /> : <Plus className="w-3 h-3" />}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {hiddenCount > 0 && (
            <button
              type="button"
              onClick={() => onViewSpecifications(entry)}
              className="mt-2.5 w-full flex items-center justify-between text-[11.5px] font-semibold text-[#064E3B] hover:text-[#0A5F49] group/more"
            >
              <span className="group-hover/more:underline">
                {isAr
                  ? `+ ${hiddenCount} مقاسات / أصناف إضافية`
                  : `+ ${hiddenCount} more ${hiddenCount === 1 ? 'variant' : 'variants'}`}
              </span>
              <span className="text-[11px] font-medium text-[#5D6A62] group-hover/more:text-[#064E3B]">
                {isAr ? 'عرض الجدول' : 'View all'}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Action Footer */}
      <div className="px-4 py-3 border-t border-[#101814]/10 bg-[#F7F8F5] flex items-center gap-2">
        <button
          type="button"
          onClick={() => onViewSpecifications(entry)}
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 bg-[#064E3B] text-white text-xs font-semibold hover:bg-[#0A5F49] transition-colors whitespace-nowrap"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
          <span>{isAr ? 'عرض المواصفات' : 'View Specifications'}</span>
        </button>

        {isSingleVariant && singleVariant ? (
          <button
            type="button"
            onClick={() => onAddToQuote(singleVariant, 1)}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold border transition-colors whitespace-nowrap ${
              singleQty > 0
                ? 'bg-[#10B981]/20 text-[#064E3B] border-[#10B981]/45 hover:bg-[#10B981]/30'
                : 'bg-white text-[#101814] border-[#101814]/20 hover:border-[#064E3B] hover:text-[#064E3B]'
            }`}
          >
            {singleQty > 0 ? (
              <>
                <Check className="w-3.5 h-3.5 shrink-0" />
                <span>{isAr ? `مضاف (${singleQty})` : `Added (${singleQty})`}</span>
              </>
            ) : (
              <>
                <FilePlus2 className="w-3.5 h-3.5 shrink-0" />
                <span>{isAr ? 'طلب تسعير' : 'Quote'}</span>
              </>
            )}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onViewSpecifications(entry)}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 bg-white text-[#101814] border border-[#101814]/20 text-xs font-semibold hover:border-[#064E3B] hover:text-[#064E3B] transition-colors whitespace-nowrap"
          >
            <FilePlus2 className="w-3.5 h-3.5 shrink-0" />
            <span>{isAr ? 'طلب تسعير' : 'Quote'}</span>
          </button>
        )}
      </div>
    </article>
  );
}
