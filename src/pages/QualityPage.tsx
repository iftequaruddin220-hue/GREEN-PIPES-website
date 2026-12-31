import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ShieldCheck, X, ZoomIn } from 'lucide-react';
import { OFFICIAL_CERTIFICATES } from '../data/assets';
import { PRESSURE_TEST_STAGES, t } from '../data/content';
import { Language } from '../types/site';
import { QualityControlSection } from '../components/QualityControlSection';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';

interface QualityPageProps {
  lang: Language;
}

export function QualityPage({ lang }: QualityPageProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const isAr = lang === 'ar';

  const items = OFFICIAL_CERTIFICATES;
  const activeCert = activeIndex !== null ? items[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + (isAr ? -1 : 1) + items.length) % items.length
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + (isAr ? 1 : -1) + items.length) % items.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, isAr, items.length]);

  const warrantyCoverage = [
    {
      title: { en: 'On-Site Technical Inspection', ar: 'خدمات الفحص الفني الميداني' },
      desc: {
        en: 'Dedicated inspection services to verify leak integrity and diagnose any approved claim.',
        ar: 'تنفيذ خدمات الفحص الميداني للتحقق من سلامة الشبكة ومعالجة أي مطالبات معتمدة.',
      },
    },
    {
      title: { en: 'Tile Removal & Reinstallation', ar: 'إزالة وإعادة تركيب البلاط' },
      desc: {
        en: 'Coverage includes approved tile removal and restoration work associated with verified warranty cases.',
        ar: 'يشمل الضمان أعمال إزالة وإعادة تركيب البلاط المرتبطة بحالات الاستبدال المعتمدة.',
      },
    },
    {
      title: { en: 'Replacement Supply & Installation', ar: 'توريد وتركيب البدائل' },
      desc: {
        en: 'Supply and installation of replacement Green Pipes products under approved warranty terms and conditions.',
        ar: 'توريد وتركيب منتجات بديلة من الأنابيب الخضراء وفق شروط وأحكام الضمان المعتمدة.',
      },
    },
  ];

  return (
    <div className="pt-[72px] bg-[#F7F8F5]">
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 pt-10 pb-14 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
          <Reveal className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-[#064E3B] mb-4">
              {isAr ? 'ضمان الجودة والاعتمادات الموثقة' : 'Quality Assurance & Certifications'}
            </p>
            <h1 className="text-[clamp(2.2rem,4.4vw,3.8rem)] font-bold leading-[1.06] tracking-tight text-[#101814]">
              {isAr
                ? 'معايير موثّقة لا مجال فيها للمساومة.'
                : 'Verified Standards. Zero Compromises.'}
            </h1>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="text-[15.5px] text-[#435048] leading-relaxed">
              {isAr
                ? 'استعرض الشهادات والاعتمادات الرسمية لشركة مصنع الأنابيب الخضراء واضغط على أي شهادة لعرضها بدقة كاملة.'
                : 'Browse the official certificates held by Green Pipes Manufacturing Company and click any document to inspect it at full resolution.'}
            </p>
          </Reveal>
        </div>

        {/* Official Certificate Document Gallery (no overlaid lettering or description text) */}
        <div
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6"
          data-testid="official-certificates-grid"
        >
          {items.map((cert, idx) => (
            <motion.button
              key={cert.id}
              type="button"
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              onClick={() => setActiveIndex(idx)}
              aria-label={isAr ? `عرض ${cert.alt.ar}` : `Inspect ${cert.alt.en}`}
              data-testid={`certificate-card-${cert.id}`}
              className="group relative bg-white border border-[#101814]/12 hover:border-[#064E3B]/55 p-3 sm:p-4 transition-all duration-300 shadow-[0_2px_10px_rgba(16,24,20,0.04)] hover:shadow-[0_14px_34px_rgba(6,78,59,0.12)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#064E3B] cursor-zoom-in"
            >
              <div className="relative w-full aspect-[3/4] flex items-center justify-center overflow-hidden bg-white">
                <img
                  src={cert.src}
                  srcSet={cert.srcSet}
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  width={cert.width}
                  height={cert.height}
                  alt={t(cert.alt, lang)}
                  loading={idx < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                  fetchPriority={idx === 0 ? 'high' : 'auto'}
                  className="w-full h-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                />
              </div>

              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 end-4 inline-flex items-center justify-center w-9 h-9 bg-[#064E3B]/92 text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 shadow-sm"
              >
                <ZoomIn className="w-4 h-4" />
              </span>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Quality Control, Manufacturing Controls & Laboratory Suite (Submittal pp. 02, 07–08) */}
      <QualityControlSection lang={lang} />

      {/* 15-Year Comprehensive Warranty Section */}
      <section className="bg-[#101814] text-white py-20 lg:py-28 dark-grid-bg">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#34D399] mb-4">
                <ShieldCheck className="w-4 h-4" />
                <span>{isAr ? 'ضمان معتمد ومكتوب' : 'Written Warranty Protection'}</span>
              </div>
              <h2 className="text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] text-white">
                {isAr
                  ? 'ضمان شامل لمدة 15 عاماً بعد اجتياز الاختبارات الثلاثة.'
                  : '15-Year Comprehensive System Warranty.'}
              </h2>
              <p className="mt-4 text-[15.5px] text-white/75 leading-relaxed">
                {isAr
                  ? 'يُمنح الضمان الشامل للمشاريع التي تنجح في اجتياز اختبارات الضغط المجانية الثلاثة تحت إشراف فريقنا الفني في المراحل المحددة.'
                  : 'Issued upon successful completion and verification of our three complimentary pressure tests conducted under Green Pipes supervision across key construction stages.'}
              </p>

              <div className="mt-8 space-y-6">
                {warrantyCoverage.map((item, idx) => (
                  <div key={item.title.en} className="pt-4 border-t border-white/15">
                    <h3 className="text-base font-semibold text-white">
                      0{idx + 1}. {t(item.title, lang)}
                    </h3>
                    <p className="mt-1.5 text-sm text-white/70 leading-relaxed">
                      {t(item.desc, lang)}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 space-y-6">
              <div className="aspect-[16/10] bg-white p-6 overflow-hidden border border-white/15 flex items-center justify-center">
                <SafeImage
                  imageKey="lab"
                  alt={
                    isAr
                      ? 'مكينة اختبار الضغط الهيدروستاتيكي من الأنابيب الخضراء'
                      : 'Hydrostatic pressure test pump'
                  }
                  containerClassName="w-full h-full bg-white flex items-center justify-center"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="p-6 border border-white/15 bg-white/5 space-y-3">
                <p className="text-xs font-semibold text-[#34D399]">
                  {isAr ? 'مراحل التأهل للضمان' : 'Eligibility Milestones'}
                </p>
                {PRESSURE_TEST_STAGES.map((stage) => (
                  <div key={stage.stage} className="flex items-baseline gap-3 text-sm text-white/80">
                    <span className="font-mono text-xs text-[#34D399] font-tabular shrink-0">
                      0{stage.stage}
                    </span>
                    <span>{t(stage.timing, lang)}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Full-Resolution Certificate Lightbox */}
      <AnimatePresence>
        {activeCert && activeIndex !== null && (
          <motion.div
            key="cert-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#0A100D]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={t(activeCert.alt, lang)}
            onClick={() => setActiveIndex(null)}
            data-testid="certificate-lightbox"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label={isAr ? 'إغلاق المعاينة' : 'Close preview'}
              className="absolute top-4 end-4 z-10 w-10 h-10 inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex((activeIndex - 1 + items.length) % items.length);
                  }}
                  aria-label={isAr ? 'الشهادة السابقة' : 'Previous certificate'}
                  className="absolute start-3 sm:start-6 top-1/2 -translate-y-1/2 z-10 w-11 h-11 inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-colors cursor-pointer"
                >
                  {isAr ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex((activeIndex + 1) % items.length);
                  }}
                  aria-label={isAr ? 'الشهادة التالية' : 'Next certificate'}
                  className="absolute end-3 sm:end-6 top-1/2 -translate-y-1/2 z-10 w-11 h-11 inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-colors cursor-pointer"
                >
                  {isAr ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                </button>
              </>
            )}

            <motion.img
              key={activeCert.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              src={activeCert.lightboxSrc}
              srcSet={activeCert.lightboxSrcSet}
              sizes="92vw"
              width={activeCert.width}
              height={activeCert.height}
              alt={t(activeCert.alt, lang)}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] max-w-[92vw] w-auto h-auto object-contain bg-white shadow-2xl border border-white/15"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
