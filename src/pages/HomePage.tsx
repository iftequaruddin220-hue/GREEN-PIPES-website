import { Suspense, lazy, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import {
  CERTIFICATIONS,
  COMPANY_INFO,
  VERIFIED_METRICS,
  t,
} from '../data/content';
import { CATALOGUE_ITEMS } from '../data/productCatalogue';
import { CatalogueItem, QuoteCartEntry } from '../types/catalogue';
import { Language, RouteState } from '../types/site';
import { buildHash } from '../utils/router';
import { CatalogueDetailModal } from '../components/CatalogueDetailModal';
import { ChapterNav } from '../components/ChapterNav';
import { DetailGallerySection } from '../components/DetailGallerySection';
import { InlineQuoteBuilder } from '../components/InlineQuoteBuilder';
import { ProductFamilyShowcase } from '../components/ProductFamilyShowcase';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { TechnicalHotspotsSection } from '../components/TechnicalHotspotsSection';
import { TestingSupervisionSection } from '../components/TestingSupervisionSection';
import { WarrantyGuaranteeBand } from '../components/WarrantyGuaranteeBand';

const LivePipeHero3D = lazy(() =>
  import('../components/LivePipeHero3D').then((m) => ({ default: m.LivePipeHero3D }))
);

interface HomePageProps {
  lang: Language;
  quoteItems: QuoteCartEntry[];
  onAddToQuote: (item: CatalogueItem, quantity?: number) => void;
  onUpdateQuoteQty: (itemId: string, quantity: number) => void;
  onRemoveQuoteItem: (itemId: string) => void;
  onNavigate: (route: RouteState) => void;
}

export function HomePage({
  lang,
  quoteItems,
  onAddToQuote,
  onUpdateQuoteQty,
  onRemoveQuoteItem,
  onNavigate,
}: HomePageProps) {
  const isAr = lang === 'ar';
  const [inspectedItem, setInspectedItem] = useState<CatalogueItem | null>(null);

  const go = (e: React.MouseEvent, route: RouteState) => {
    e.preventDefault();
    onNavigate(route);
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleGoToQuoteFromModal = (item: CatalogueItem, quantity: number) => {
    onAddToQuote(item, quantity);
    onNavigate({
      page: 'contact',
      inquiryMode: 'quote',
      preselectedProduct: 'catalogue-rfq',
    });
  };

  return (
    <div className="relative">
      <ChapterNav lang={lang} />

      {/* HERO (CHAPTER 00) — IMMERSIVE LIVE 3D PRODUCT CENTERPIECE */}
      <section
        id="ch0"
        className="relative min-h-[100svh] bg-[#0B110E] text-white pt-[82px] sm:pt-[88px] pb-5 sm:pb-6 flex flex-col justify-between overflow-x-clip"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_62%,_rgba(16,185,129,0.20),_transparent_58%),linear-gradient(180deg,#0B110E_0%,#063529_55%,#0B110E_100%)]"
        />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-10 flex-1 flex flex-col items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl mx-auto"
          >
            <p className="text-xs sm:text-[13px] font-medium text-[#34D399] mb-2.5 rtl:mb-4">
              {isAr
                ? 'الأنابيب الخضراء · مصنع الخرج والرياض'
                : 'Green Pipes · Riyadh HQ & Al-Kharj Plant'}
            </p>
            <h1 className="text-[clamp(2rem,4.1vw,3.65rem)] font-bold leading-[1.06] rtl:leading-[1.3] tracking-tight text-white">
              {isAr
                ? 'نهندس تدفّق المستقبل.'
                : 'Engineering the Flow of Tomorrow.'}
            </h1>
            <p className="mt-2.5 text-[15px] sm:text-base text-white/80 leading-relaxed max-w-xl mx-auto">
              {isAr
                ? 'صناعة سعودية. بتقنية ألمانية. حلول أنابيب هندسية متكاملة.'
                : 'Saudi manufacturing. German technology. Engineered piping solutions.'}
            </p>

            <div className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
              <a
                href={buildHash({ page: 'products' })}
                onClick={(e) => go(e, { page: 'products' })}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-2.5 bg-[#10B981] text-[#0B110E] text-sm font-semibold hover:bg-[#34D399] transition-colors whitespace-nowrap"
              >
                <span>{isAr ? 'استكشف منتجاتنا' : 'Explore Our Products'}</span>
                <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
              </a>
              <button
                type="button"
                onClick={() => scrollToSection('ch1')}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-2.5 border border-white/30 bg-white/5 text-white text-sm font-medium hover:bg-white/12 transition-colors whitespace-nowrap"
              >
                <span>{isAr ? 'تعرّف على الأنابيب الخضراء' : 'Discover Green Pipes'}</span>
              </button>
            </div>
          </motion.div>

          {/* Seamless Live Interactive 3D WebGL Pipe & Valve Stage */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-[1160px] mt-2 sm:mt-3"
          >
            <Suspense
              fallback={
                <div
                  aria-hidden="true"
                  className="w-full h-[300px] sm:h-[440px] lg:h-[500px] flex items-center justify-center"
                >
                  <div className="w-8 h-8 border-2 border-[#34D399]/30 border-t-[#34D399] rounded-full animate-spin" />
                </div>
              }
            >
              <LivePipeHero3D lang={lang} />
            </Suspense>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="relative z-10 mt-4 flex justify-center">
          <button
            type="button"
            onClick={() => scrollToSection('ch1')}
            className="group inline-flex flex-col items-center gap-1 text-[11px] font-medium text-white/60 hover:text-[#34D399] transition-colors"
          >
            <span>{isAr ? 'مرّر للاستكشاف' : 'Scroll to explore'}</span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="w-3.5 h-3.5" />
            </motion.span>
          </button>
        </div>
      </section>

      {/* SECTION 01 — THE ENGINEERING */}
      <section
        id="ch1"
        aria-label={isAr ? 'الفصل 01 — الهندسة' : 'Chapter 01 — The Engineering'}
        className="bg-[#101814] text-white py-20 lg:py-28 scroll-mt-[72px] dark-grid-bg border-t border-white/10"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <Reveal className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-[#34D399] mb-4 font-tabular">
                  {isAr ? '01. الهندسة والتصنيع' : '01. The Engineering'}
                </p>
                <h2 className="text-[clamp(2rem,4vw,3.4rem)] font-bold leading-[1.06] tracking-tight text-white">
                  {isAr
                    ? 'مصممة لنقل المياه. وهندست لتدوم.'
                    : 'Built to Move Water. Engineered to Last.'}
                </h2>
                <div className="mt-6 space-y-4 text-[15.5px] text-white/75 leading-[1.7] max-w-xl">
                  <p>
                    {isAr
                      ? 'تأسست شركة الأنابيب الخضراء على يد محمد بن عبدالله الحسين، وتجمع بين خبرة تمتد لأكثر من 30 عاماً ومنشأة تصنيع متكاملة في المنطقة الصناعية بالخرج على مساحة 20,000 متر مربع.'
                      : 'Founded by Mohammed bin Abdullah Al-Hussain, Green Pipes combines over 30 years of industry experience with a 20,000 m² manufacturing facility in Al-Kharj Industrial Area.'}
                  </p>
                  <p>
                    {isAr
                      ? `نقدّم مجموعة متكاملة تضم ${CATALOGUE_ITEMS.length} صنفاً معتمداً من أنابيب ووصلات PPR القياسية والمقاومة للأشعة فوق البنفسجية والصمامات وأدوات اللحام، مدعومة بفحص ضغط مجاني من ثلاث مراحل وضمان شامل لمدة 15 عاماً.`
                      : `Our range spans ${CATALOGUE_ITEMS.length} verified products across PN-20 PPR piping, brass-threaded fittings, valves, welding tools, and UV-resistant black outdoor systems — backed by three complimentary site pressure tests and a 15-year comprehensive warranty.`}
                  </p>
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-white/12 flex flex-wrap items-center justify-between gap-6">
                <div className="text-xs text-white/60 space-y-1">
                  <p className="font-semibold text-white">
                    {t(COMPANY_INFO.headOffice.label, lang)}
                  </p>
                  <p>{t(COMPANY_INFO.factory.label, lang)}</p>
                </div>
                <a
                  href={buildHash({ page: 'manufacturing' })}
                  onClick={(e) => go(e, { page: 'manufacturing' })}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#34D399] hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>{isAr ? 'اكتشف قدرات التصنيع' : 'Discover Manufacturing'}</span>
                  <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6 grid grid-cols-1 gap-5">
              <div className="bg-white border border-white/15 overflow-hidden shadow-[0_24px_60px_-28px_rgba(0,0,0,0.55)] flex flex-col justify-between group">
                <div className="flex items-center justify-between text-[11.5px] font-medium text-[#435048] bg-[#F7F8F5] border-b border-[#101814]/8 px-6 py-3">
                  <span>{isAr ? 'أنابيب PN-20 بطول 5.8 متر' : 'Pipes 5.8 MT (PN-20)'}</span>
                  <span className="font-mono font-tabular text-[#064E3B]">20–110MM</span>
                </div>
                <div className="p-6 sm:p-7">
                  <SafeImage
                    src="/assets/catalogue/pipes-pn20.jpg"
                    alt={
                      isAr
                        ? 'أنابيب بولي بروبلين الخضراء ضغط 20 بار'
                        : 'Green Pipes PN-20 green PPR pipes'
                    }
                    containerClassName="w-full h-[175px] sm:h-[205px] bg-white flex items-center justify-center overflow-hidden"
                    className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              <div className="bg-white border border-white/15 overflow-hidden shadow-[0_24px_60px_-28px_rgba(0,0,0,0.55)] flex flex-col justify-between group">
                <div className="flex items-center justify-between text-[11.5px] font-medium text-[#435048] bg-[#F7F8F5] border-b border-[#101814]/8 px-6 py-3">
                  <span>
                    {isAr
                      ? 'تجميعات شبكات التوزيع حسب الطلب'
                      : 'Custom Welded Manifolds'}
                  </span>
                  <span className="font-mono font-tabular text-[#064E3B]">{isAr ? 'حسب الطلب' : 'Made to Order'}</span>
                </div>
                <div className="p-6 sm:p-7">
                  <SafeImage
                    src="/assets/catalogue/manifolds-banner.jpg"
                    alt={
                      isAr
                        ? 'تشكيلة بطاريات وشبكات التوزيع المصنعة حسب الطلب'
                        : 'Authentic Green Pipes custom fabricated manifold assemblies'
                    }
                    containerClassName="w-full h-[125px] sm:h-[150px] bg-white flex items-center justify-center overflow-hidden"
                    className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </Reveal>
          </div>

          {/* Verified Key Facts Bar */}
          <div className="mt-14 pt-10 border-t border-white/12 grid grid-cols-2 lg:grid-cols-4 gap-8">
            {VERIFIED_METRICS.map((metric) => (
              <div key={metric.label.en}>
                <div className="flex items-baseline gap-2">
                  <span
                    dir="ltr"
                    className="text-2xl sm:text-4xl font-bold text-white font-tabular inline-block"
                  >
                    {metric.value}
                  </span>
                  {metric.unit && (
                    <span className="text-xs font-medium text-[#34D399]">
                      {t(metric.unit, lang)}
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-xs sm:text-[13px] text-white/65">
                  {t(metric.label, lang)}
                </p>
              </div>
            ))}
          </div>

          {/* Verified Standards Strip */}
          <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {CERTIFICATIONS.map((cert) => (
              <a
                key={cert.id}
                href={buildHash({ page: 'quality' })}
                onClick={(e) => go(e, { page: 'quality' })}
                className="group py-2.5 text-start lg:text-center hover:text-[#34D399] transition-colors"
              >
                <span className="block text-xs sm:text-[13px] font-bold tracking-wider text-white/90 group-hover:text-[#34D399] font-tabular">
                  {cert.code}
                </span>
                <span className="block mt-1 text-[11px] text-white/50 truncate">
                  {t(cert.title, lang)}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 02 — THE PRODUCT (6 INTERACTIVE FAMILIES) */}
      <ProductFamilyShowcase
        lang={lang}
        onNavigate={onNavigate}
        onInspectItem={setInspectedItem}
      />

      {/* SECTION 03 — TECHNICAL DETAILS (INTERACTIVE HOTSPOTS & SIZE INSPECTOR) */}
      <TechnicalHotspotsSection
        lang={lang}
        quoteItems={quoteItems}
        onAddToQuote={onAddToQuote}
        onInspectItem={setInspectedItem}
      />

      {/* SECTION 04 — EVERY DETAIL MATTERS (MACRO CLOSE-UP GALLERY) */}
      <DetailGallerySection
        lang={lang}
        onInspectItem={setInspectedItem}
        onNavigate={onNavigate}
      />

      {/* SECTION 05 — MAKE IT YOURS (INLINE QUOTATION BUILDER) */}
      <InlineQuoteBuilder
        lang={lang}
        quoteItems={quoteItems}
        onAddToQuote={onAddToQuote}
        onUpdateQuoteQty={onUpdateQuoteQty}
        onRemoveQuoteItem={onRemoveQuoteItem}
        onNavigate={onNavigate}
      />

      {/* 3-STAGE COMPLIMENTARY SUPERVISION & PRESSURE TESTING */}
      <TestingSupervisionSection lang={lang} />

      {/* 15-YEAR COMPREHENSIVE WARRANTY & OFFICIAL PDF CREDENTIALS SHOWCASE */}
      <WarrantyGuaranteeBand lang={lang} onNavigate={onNavigate} />

      {/* SHARED CATALOGUE DETAIL DRAWER */}
      <CatalogueDetailModal
        item={inspectedItem}
        lang={lang}
        isInQuote={
          inspectedItem
            ? quoteItems.some((entry) => entry.item.id === inspectedItem.id)
            : false
        }
        onClose={() => setInspectedItem(null)}
        onAddToQuote={onAddToQuote}
        onGoToQuote={handleGoToQuoteFromModal}
      />
    </div>
  );
}
