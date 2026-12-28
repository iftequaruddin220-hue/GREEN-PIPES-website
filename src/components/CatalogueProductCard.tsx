import { Check, Eye, FilePlus2 } from 'lucide-react';
import { getCatalogueFamilyImage } from '../data/assets';
import { getCatalogueCategoryMeta } from '../data/productCatalogue';
import { t } from '../data/content';
import { CatalogueItem } from '../types/catalogue';
import { Language } from '../types/site';
import { formatCataloguePrice } from '../utils/catalogue';
import { SafeImage } from './SafeImage';

interface CatalogueProductCardProps {
  item: CatalogueItem;
  lang: Language;
  isInQuote: boolean;
  onViewDetails: (item: CatalogueItem) => void;
  onRequestQuote: (item: CatalogueItem) => void;
}

export function CatalogueProductCard({
  item,
  lang,
  isInQuote,
  onViewDetails,
  onRequestQuote,
}: CatalogueProductCardProps) {
  const isAr = lang === 'ar';
  const isUv = item.productRange === 'uv-resistant';
  const category = getCatalogueCategoryMeta(item.categoryId);
  const priceText = formatCataloguePrice(item.price, item.priceUnit, lang);

  return (
    <article
      className={`group flex flex-col justify-between border bg-[#F7F8F5] transition-colors ${
        isUv
          ? 'border-[#101814]/25 hover:border-[#101814]'
          : 'border-[#101814]/12 hover:border-[#064E3B]'
      }`}
    >
      <div>
        <div className="px-4 py-2.5 border-b border-[#101814]/8 bg-white flex items-center justify-between gap-2 text-[11px]">
          <span
            className={`font-semibold tracking-wide ${
              isUv ? 'text-[#101814]' : 'text-[#064E3B]'
            }`}
          >
            {isUv ? (isAr ? 'مقاوم للأشعة UV' : 'UV-Resistant') : isAr ? 'قياسي' : 'Standard'}
            <span className="mx-1.5 text-[#101814]/25" aria-hidden="true">·</span>
            <span className="font-normal text-[#5D6A62]">{t(category.shortLabel, lang)}</span>
          </span>
          <span dir="ltr" className="font-mono font-semibold text-[#101814] font-tabular shrink-0">
            {item.code}
          </span>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden bg-white border-b border-[#101814]/10 p-5">
          <SafeImage
            src={getCatalogueFamilyImage(item.familyKey)}
            alt={t(item.name, lang)}
            containerClassName="w-full h-full bg-white flex items-center justify-center"
            className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </div>

        <div className="p-5">
          <h3 className="text-[15.5px] font-bold text-[#101814] leading-snug">
            {isAr ? item.name.ar : item.name.en}
          </h3>
          <p className="mt-1 text-xs text-[#5D6A62] leading-snug">
            {isAr ? item.name.en : item.name.ar}
          </p>

          <dl className="mt-4 pt-4 border-t border-[#101814]/10 grid grid-cols-2 gap-3">
            <div>
              <dt className="text-[11px] text-[#5D6A62]">
                {isAr ? 'المقاس' : 'Size'}
              </dt>
              <dd dir="ltr" className="mt-0.5 text-sm font-semibold text-[#101814] font-tabular inline-block">
                {item.size === '-' ? (isAr ? 'غير محدد' : '—') : item.size}
              </dd>
            </div>
            <div className={isAr ? 'text-start' : 'text-end'}>
              <dt className="text-[11px] text-[#5D6A62]">
                {isAr ? 'السعر الأساسي' : 'Base List Price'}
              </dt>
              <dd
                dir={isAr && item.priceUnit === 'MT' ? 'rtl' : 'ltr'}
                className="mt-0.5 text-sm font-bold text-[#064E3B] font-tabular inline-block"
              >
                {priceText}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="px-5 pb-5 pt-3 flex items-center gap-2 border-t border-[#101814]/8">
        <button
          type="button"
          onClick={() => onRequestQuote(item)}
          className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
            isInQuote
              ? 'bg-[#10B981]/20 text-[#064E3B] border border-[#10B981]/40 hover:bg-[#10B981]/30'
              : 'bg-[#064E3B] text-white hover:bg-[#0A5F49]'
          }`}
        >
          {isInQuote ? (
            <>
              <Check className="w-3.5 h-3.5 shrink-0" />
              <span>{isAr ? 'مضاف للتسعير' : 'Added to Quote'}</span>
            </>
          ) : (
            <>
              <FilePlus2 className="w-3.5 h-3.5 shrink-0" />
              <span>{isAr ? 'طلب تسعير' : 'Request Quote'}</span>
            </>
          )}
        </button>
        <button
          type="button"
          onClick={() => onViewDetails(item)}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 border border-[#101814]/20 text-[#101814] text-xs font-medium hover:border-[#064E3B] hover:text-[#064E3B] transition-colors whitespace-nowrap"
        >
          <Eye className="w-3.5 h-3.5 shrink-0" />
          <span>{isAr ? 'التفاصيل' : 'View Details'}</span>
        </button>
      </div>
    </article>
  );
}
