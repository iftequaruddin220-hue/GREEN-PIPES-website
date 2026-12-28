import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { t } from '../data/content';
import { CATALOGUE_ITEMS, CATALOGUE_PRICING_NOTICE } from '../data/productCatalogue';
import { STORY_PRODUCT_FAMILIES } from '../data/productStory';
import { CatalogueItem } from '../types/catalogue';
import { Language, RouteState } from '../types/site';
import { formatCataloguePrice, getCategoryCounts } from '../utils/catalogue';
import { resolveItemByCode } from '../utils/productStory';
import { buildHash } from '../utils/router';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

interface ProductFamilyShowcaseProps {
  lang: Language;
  onNavigate: (route: RouteState) => void;
  onInspectItem: (item: CatalogueItem) => void;
}

export function ProductFamilyShowcase({
  lang,
  onNavigate,
  onInspectItem,
}: ProductFamilyShowcaseProps) {
  const isAr = lang === 'ar';
  const [selectedId, setSelectedId] = useState(STORY_PRODUCT_FAMILIES[0].categoryId);

  const counts = useMemo(() => getCategoryCounts(CATALOGUE_ITEMS), []);
  const activeFamily =
    STORY_PRODUCT_FAMILIES.find((f) => f.categoryId === selectedId) ??
    STORY_PRODUCT_FAMILIES[0];

  const featuredItems = useMemo(
    () =>
      activeFamily.featuredSkus
        .map((code) => resolveItemByCode(CATALOGUE_ITEMS, code))
        .filter((it): it is CatalogueItem => Boolean(it)),
    [activeFamily]
  );

  const go = (e: React.MouseEvent, route: RouteState) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <section
      id="ch2"
      aria-label={isAr ? 'الفصل 02 — المنتج' : 'Chapter 02 — The Product'}
      className="bg-[#F7F8F5] py-20 lg:py-28 scroll-mt-[72px] border-b border-[#101814]/8"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-medium text-[#064E3B] mb-3 font-tabular">
              {isAr ? '02. المنتج' : '02. The Product'}
            </p>
            <h2 className="text-[clamp(1.9rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-tight text-[#101814]">
              {isAr
                ? 'ست عائلات هندسية. منظومة أنابيب متكاملة.'
                : 'Six Engineered Families. One Unified System.'}
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <a
              href={buildHash({ page: 'products' })}
              onClick={(e) => go(e, { page: 'products' })}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#101814] hover:text-[#064E3B] border-b border-[#101814]/30 hover:border-[#064E3B] pb-1 transition-colors whitespace-nowrap"
            >
              <span>
                {isAr
                  ? `تصفّح الكتالوج الكامل (${CATALOGUE_ITEMS.length} صنفاً)`
                  : `Browse Full Catalogue (${CATALOGUE_ITEMS.length} SKUs)`}
              </span>
              <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
            </a>
          </Reveal>
        </div>

        {/* Interactive 6-family selector rail */}
        <div
          role="tablist"
          aria-label={isAr ? 'فئات منتجات الأنابيب الخضراء' : 'Green Pipes product families'}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 border-y border-[#101814]/12 mb-10"
        >
          {STORY_PRODUCT_FAMILIES.map((family) => {
            const active = family.categoryId === selectedId;
            const skuCount = counts[family.categoryId];
            return (
              <button
                key={family.categoryId}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(family.categoryId)}
                className={`group text-start px-4 py-4 border-b-2 transition-colors relative ${
                  active
                    ? 'border-[#064E3B] bg-white text-[#101814]'
                    : 'border-transparent hover:bg-[#EEEFE9]/70 text-[#435048]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono font-tabular mb-1.5">
                  <span className={active ? 'text-[#064E3B] font-semibold' : 'text-[#5D6A62]'}>
                    {family.code}
                  </span>
                  <span className="text-[#5D6A62]">
                    {family.isMadeToOrder
                      ? isAr
                        ? 'حسب الطلب'
                        : 'Custom'
                      : `${skuCount} ${isAr ? 'صنف' : 'SKUs'}`}
                  </span>
                </div>
                <span className="block text-xs sm:text-[13px] font-semibold leading-snug">
                  {t(family.title, lang)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Family Spotlight Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFamily.categoryId}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch"
          >
            {/* Studio Product Frame */}
            <div className="lg:col-span-6 bg-white border border-[#101814]/10 p-8 sm:p-12 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs text-[#5D6A62] font-tabular">
                <span className="font-mono">
                  {isAr
                    ? `مرجع الكتالوج: صفحة ${activeFamily.sourcePages.join('، ')}`
                    : `Catalogue PDF p. ${activeFamily.sourcePages.join(', ')}`}
                </span>
                <span>
                  {activeFamily.isMadeToOrder
                    ? isAr
                      ? 'تصنيع حسب المخطط'
                      : 'Made to order'
                    : `${counts[activeFamily.categoryId]} ${isAr ? 'رمز صنف موثق' : 'verified SKUs'}`}
                </span>
              </div>

              <div className="my-8 flex items-center justify-center group">
                <SafeImage
                  src={activeFamily.imageSrc}
                  alt={t(activeFamily.imageAlt, lang)}
                  containerClassName="w-full max-w-[460px] aspect-[4/3] bg-white flex items-center justify-center overflow-hidden"
                  className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <p className="text-xs text-[#5D6A62] text-center">
                {t(activeFamily.subtitle, lang)}
              </p>
            </div>

            {/* Technical Copy + Sample Verified SKUs */}
            <div className="lg:col-span-6 flex flex-col justify-between py-2">
              <div>
                <p className="text-xs font-medium text-[#064E3B] mb-3 font-tabular">
                  {activeFamily.code} · {t(activeFamily.subtitle, lang)}
                </p>
                <h3 className="text-2xl sm:text-4xl font-bold text-[#101814] leading-[1.12] tracking-tight">
                  {t(activeFamily.title, lang)}
                </h3>
                <p className="mt-4 text-[15.5px] text-[#435048] leading-[1.7] max-w-xl">
                  {t(activeFamily.description, lang)}
                </p>

                <ul className="mt-6 space-y-2.5 text-sm text-[#101814]">
                  {activeFamily.highlights.map((line) => (
                    <li key={line.en} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#064E3B] shrink-0 mt-0.5" />
                      <span>{t(line, lang)}</span>
                    </li>
                  ))}
                </ul>

                {featuredItems.length > 0 && (
                  <div className="mt-8 pt-6 border-t border-[#101814]/12">
                    <p className="text-xs font-medium text-[#5D6A62] mb-3">
                      {isAr
                        ? 'نماذج موثقة من هذا القسم (اضغط للتفاصيل والتسعير)'
                        : 'Representative catalogue SKUs (select to inspect)'}
                    </p>
                    <div className="divide-y divide-[#101814]/10 border-y border-[#101814]/10">
                      {featuredItems.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => onInspectItem(item)}
                          className="w-full py-3 px-2.5 -mx-2.5 flex items-center justify-between gap-4 text-start hover:bg-[#EEEFE9]/80 transition-colors group"
                        >
                          <div className="min-w-0 flex items-center gap-3">
                            <span
                              dir="ltr"
                              className="text-xs font-mono font-semibold text-[#064E3B] shrink-0"
                            >
                              {item.code}
                            </span>
                            <span className="text-sm font-medium text-[#101814] truncate group-hover:text-[#064E3B] transition-colors">
                              {t(item.name, lang)}
                            </span>
                          </div>
                          <div className="flex items-center gap-4 shrink-0 text-xs font-tabular">
                            <span dir="ltr" className="hidden sm:inline text-[#5D6A62]">
                              {item.size}
                            </span>
                            <span
                              dir={isAr && item.priceUnit === 'MT' ? 'rtl' : 'ltr'}
                              className="font-semibold text-[#101814] min-w-[64px] text-end"
                            >
                              {formatCataloguePrice(item.price, item.priceUnit, lang)}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                    <p className="mt-2.5 text-[11px] text-[#5D6A62]">
                      {t(CATALOGUE_PRICING_NOTICE, lang)}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-8 pt-6 border-t border-[#101814]/10 flex flex-wrap items-center gap-5">
                {activeFamily.isMadeToOrder ? (
                  <a
                    href={buildHash({
                      page: 'contact',
                      inquiryMode: 'quote',
                      preselectedProduct: 'custom-manifolds',
                    })}
                    onClick={(e) =>
                      go(e, {
                        page: 'contact',
                        inquiryMode: 'quote',
                        preselectedProduct: 'custom-manifolds',
                      })
                    }
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#0A5F49] transition-colors whitespace-nowrap"
                  >
                    <span>{isAr ? 'اطلب تصنيع شبكة مخصصة' : 'Request Custom Manifold'}</span>
                    <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
                  </a>
                ) : (
                  <a
                    href={buildHash({ page: 'products' })}
                    onClick={(e) => go(e, { page: 'products' })}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#0A5F49] transition-colors whitespace-nowrap"
                  >
                    <span>
                      {isAr ? 'استعراض القسم في الكتالوج' : 'Open Digital Catalogue'}
                    </span>
                    <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
                  </a>
                )}

                {activeFamily.relatedSystemSlug && (
                  <a
                    href={buildHash({
                      page: 'product-detail',
                      productSlug: activeFamily.relatedSystemSlug,
                    })}
                    onClick={(e) =>
                      go(e, {
                        page: 'product-detail',
                        productSlug: activeFamily.relatedSystemSlug,
                      })
                    }
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#101814] hover:text-[#064E3B] transition-colors whitespace-nowrap"
                  >
                    <span>{isAr ? 'صفحة النظام الفنية' : 'System Technical Page'}</span>
                    <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
