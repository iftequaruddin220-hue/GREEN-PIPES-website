import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, FilePlus2, Info } from 'lucide-react';
import { getCatalogueFamilyImage, SITE_IMAGES } from '../data/assets';
import { t } from '../data/content';
import {
  CATALOGUE_CURRENCY_CONFIG,
  CATALOGUE_ITEMS,
  CATALOGUE_PRICING_NOTICE,
  getCatalogueCategoryMeta,
} from '../data/productCatalogue';
import { STAGE_HOTSPOTS, StageHotspot } from '../data/productStory';
import { CatalogueItem, QuoteCartEntry } from '../types/catalogue';
import { Language } from '../types/site';
import { formatCataloguePrice } from '../utils/catalogue';
import { getFamilySiblings, resolveItemByCode } from '../utils/productStory';
import { InteractiveProductStage } from './InteractiveProductStage';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

interface TechnicalHotspotsSectionProps {
  lang: Language;
  quoteItems: QuoteCartEntry[];
  onAddToQuote: (item: CatalogueItem, quantity?: number) => void;
  onInspectItem: (item: CatalogueItem) => void;
}

export function TechnicalHotspotsSection({
  lang,
  quoteItems,
  onAddToQuote,
  onInspectItem,
}: TechnicalHotspotsSectionProps) {
  const isAr = lang === 'ar';
  const [activeSpot, setActiveSpot] = useState<StageHotspot>(STAGE_HOTSPOTS[0]);
  const [selectedSkuId, setSelectedSkuId] = useState<string>('');
  const [justAdded, setJustAdded] = useState(false);

  const primaryItem = useMemo(
    () => resolveItemByCode(CATALOGUE_ITEMS, activeSpot.skuCode) ?? CATALOGUE_ITEMS[0],
    [activeSpot]
  );

  const sizeOptions = useMemo(
    () => getFamilySiblings(CATALOGUE_ITEMS, primaryItem),
    [primaryItem]
  );

  useEffect(() => {
    setSelectedSkuId(primaryItem.id);
    setJustAdded(false);
  }, [primaryItem.id]);

  const activeItem =
    sizeOptions.find((entry) => entry.id === selectedSkuId) ?? primaryItem;

  const categoryMeta = getCatalogueCategoryMeta(activeItem.categoryId);
  const isAlreadyInQuote = quoteItems.some((entry) => entry.item.id === activeItem.id);

  const handleAdd = () => {
    onAddToQuote(activeItem, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <section
      id="ch3"
      aria-label={isAr ? 'الفصل 03 — التفاصيل الفنية' : 'Chapter 03 — Technical Details'}
      className="bg-[#EEEFE9] py-20 lg:py-28 scroll-mt-[72px] border-b border-[#101814]/8"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-medium text-[#064E3B] mb-3 font-tabular">
              {isAr ? '03. التفاصيل الفنية' : '03. Technical Details'}
            </p>
            <h2 className="text-[clamp(1.9rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-tight text-[#101814]">
              {isAr
                ? 'استكشف كل قطعة ومقاسها وسعرها الأساسي.'
                : 'Inspect Every Component Directly on the Assembly.'}
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="max-w-sm text-sm text-[#435048] leading-relaxed">
            {isAr
              ? 'اضغط على أي رقم فوق صورة المنتجات الحقيقية لاستعراض رمز الصنف والمقاسات المتاحة وإضافته مباشرة لقائمة التسعير.'
              : 'Select any numbered pin on the real Green Pipes hardware assembly to inspect exact catalogue SKUs, sizes, and listed base prices.'}
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Interactive Hotspot Photography Stage */}
          <div className="lg:col-span-7 space-y-4">
            <InteractiveProductStage
              src={SITE_IMAGES.hero}
              alt={
                isAr
                  ? 'صورة تفاعلية لمنتجات الأنابيب الخضراء مع نقاط فحص فنية مرقمة'
                  : 'Interactive Green Pipes product assembly with numbered technical inspection points'
              }
              lang={lang}
              mode="inspect"
              hotspots={STAGE_HOTSPOTS}
              activeHotspotId={activeSpot.id}
              onSelectHotspot={setActiveSpot}
            />

            {/* Quick numbered pin index strip */}
            <div className="flex flex-wrap gap-1.5" role="group" aria-label={isAr ? 'دليل النقاط' : 'Component pin list'}>
              {STAGE_HOTSPOTS.map((spot) => {
                const active = spot.id === activeSpot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveSpot(spot)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#064E3B] text-white border-[#064E3B]'
                        : 'bg-white text-[#435048] border-[#101814]/12 hover:border-[#064E3B] hover:text-[#101814]'
                    }`}
                  >
                    <span className="font-mono font-semibold">{spot.number}</span>
                    <span>{t(spot.label, lang)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Technical Specification Inspector */}
          <div className="lg:col-span-5 lg:sticky lg:top-[96px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSpot.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white border border-[#101814]/12 p-6 sm:p-8 space-y-6"
              >
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#101814]/10">
                  <div>
                    <p className="text-xs font-medium text-[#5D6A62] font-tabular mb-1.5">
                      {isAr ? `نقطة ${activeSpot.number}` : `Pin ${activeSpot.number}`}
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span>{t(categoryMeta.shortLabel, lang)}</span>
                    </p>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#101814] leading-snug">
                      {t(activeItem.name, lang)}
                    </h3>
                    <p className="mt-2 text-sm text-[#435048] leading-relaxed">
                      {t(activeSpot.callout, lang)}
                    </p>
                  </div>
                  <SafeImage
                    src={getCatalogueFamilyImage(activeItem.familyKey)}
                    alt={t(activeItem.name, lang)}
                    containerClassName="w-20 h-20 shrink-0 bg-white border border-[#101814]/10 p-1.5 flex items-center justify-center"
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Size switcher within the inspected product family */}
                {sizeOptions.length > 1 && (
                  <div>
                    <label
                      htmlFor="hotspot-size-select"
                      className="block text-xs font-semibold text-[#101814] mb-2"
                    >
                      {isAr
                        ? `المقاسات المتاحة (${sizeOptions.length} مقاساً)`
                        : `Available Sizes (${sizeOptions.length} variants)`}
                    </label>
                    <select
                      id="hotspot-size-select"
                      value={activeItem.id}
                      onChange={(e) => setSelectedSkuId(e.target.value)}
                      dir="ltr"
                      className="w-full px-3.5 py-2.5 bg-[#F7F8F5] border border-[#101814]/20 text-sm font-medium text-[#101814] font-tabular focus:border-[#064E3B]"
                    >
                      {sizeOptions.map((option) => (
                        <option key={option.id} value={option.id}>
                          {option.size} — SKU {option.code} (
                          {formatCataloguePrice(option.price, option.priceUnit, 'en')})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Verified Catalogue Data Table */}
                <dl className="divide-y divide-[#101814]/10 border-y border-[#101814]/10 text-sm">
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-[#5D6A62]">{isAr ? 'رمز القطعة (SKU)' : 'SKU Code'}</dt>
                    <dd dir="ltr" className="font-mono font-semibold text-[#101814] font-tabular">
                      {activeItem.code}
                    </dd>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-[#5D6A62]">{isAr ? 'المقاس' : 'Size'}</dt>
                    <dd dir="ltr" className="font-semibold text-[#101814] font-tabular">
                      {activeItem.size === '-'
                        ? isAr
                          ? 'غير محدد بالمصدر'
                          : 'Not specified'
                        : activeItem.size}
                    </dd>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-[#5D6A62]">
                      {isAr ? 'السعر الأساسي قبل الخصم' : 'Base List Price'}
                    </dt>
                    <dd
                      dir={isAr && activeItem.priceUnit === 'MT' ? 'rtl' : 'ltr'}
                      className="text-lg font-bold text-[#064E3B] font-tabular"
                    >
                      {formatCataloguePrice(activeItem.price, activeItem.priceUnit, lang)}
                    </dd>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-[#5D6A62]">{isAr ? 'العملة' : 'Currency'}</dt>
                    <dd className="text-xs text-[#5D6A62]">
                      {t(CATALOGUE_CURRENCY_CONFIG.label, lang)}
                    </dd>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-[#5D6A62]">{isAr ? 'مرجع الكتالوج' : 'Source PDF Page'}</dt>
                    <dd className="font-mono text-xs text-[#435048] font-tabular">
                      {isAr
                        ? `صفحة ${activeItem.sourcePage} من 8`
                        : `Page ${activeItem.sourcePage} of 8`}
                    </dd>
                  </div>
                </dl>

                <div className="flex items-start gap-2 text-[11.5px] text-[#5D6A62] leading-relaxed">
                  <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#064E3B]" />
                  <span>{t(CATALOGUE_PRICING_NOTICE, lang)}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={handleAdd}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#064E3B] text-white text-xs sm:text-[13px] font-semibold hover:bg-[#0A5F49] transition-colors whitespace-nowrap"
                  >
                    {justAdded ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>{isAr ? 'تمت الإضافة' : 'Added to List'}</span>
                      </>
                    ) : (
                      <>
                        <FilePlus2 className="w-4 h-4" />
                        <span>
                          {isAlreadyInQuote
                            ? isAr
                              ? 'إضافة وحدة أخرى'
                              : 'Add Another Unit'
                            : isAr
                            ? 'إضافة لقائمة التسعير'
                            : 'Add to Quote List'}
                        </span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => onInspectItem(activeItem)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 border border-[#101814]/20 text-[#101814] text-xs sm:text-[13px] font-semibold hover:border-[#064E3B] hover:text-[#064E3B] transition-colors whitespace-nowrap"
                  >
                    <span>{isAr ? 'كامل التفاصيل' : 'Full Specifications'}</span>
                    <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
