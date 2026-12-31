import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, MapPin, Maximize2, ShieldCheck, X } from 'lucide-react';
import {
  COMPANY_INFO,
  MANUFACTURING_GALLERY,
  MANUFACTURING_STEPS,
  PRESSURE_TEST_STAGES,
  t,
} from '../data/content';
import { Language, RouteState } from '../types/site';
import { buildHash } from '../utils/router';
import { MaterialScienceSection } from '../components/MaterialScienceSection';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';

interface ManufacturingPageProps {
  lang: Language;
  onNavigate: (route: RouteState) => void;
}

export function ManufacturingPage({ lang, onNavigate }: ManufacturingPageProps) {
  const [activeStage, setActiveStage] = useState(1);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const isAr = lang === 'ar';
  const selectedStage =
    PRESSURE_TEST_STAGES.find((s) => s.stage === activeStage) ?? PRESSURE_TEST_STAGES[0];
  const activePhoto = MANUFACTURING_GALLERY[activePhotoIndex] ?? MANUFACTURING_GALLERY[0];

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxOpen(false);
      } else if (event.key === 'ArrowRight') {
        setActivePhotoIndex((prev) => (prev + 1) % MANUFACTURING_GALLERY.length);
      } else if (event.key === 'ArrowLeft') {
        setActivePhotoIndex(
          (prev) => (prev - 1 + MANUFACTURING_GALLERY.length) % MANUFACTURING_GALLERY.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  return (
    <div className="bg-[#101814] text-white">
      {/* Dark Hero */}
      <section className="relative min-h-[68vh] lg:min-h-[72vh] flex flex-col justify-end overflow-hidden bg-[radial-gradient(ellipse_at_top_right,_rgba(16,185,129,0.2),_transparent_60%),linear-gradient(135deg,#0B110E_0%,#064E3B_65%,#101814_100%)]">
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-10 pt-28 pb-12 lg:pt-32 lg:pb-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <Reveal className="lg:col-span-5 max-w-xl">
            <p className="text-xs font-semibold tracking-wider text-[#34D399] mb-3 sm:mb-4">
              {t(COMPANY_INFO.factory.label, lang)} ·{' '}
              <span dir="ltr" className="inline-block font-tabular">
                20,000 m²
              </span>
            </p>
            <h1 className="text-[clamp(2.15rem,3.6vw,3.35rem)] font-bold leading-[1.08] tracking-tight text-white">
              {isAr
                ? 'دقة التصنيع في الخرج. جودة موثّقة في كل متر.'
                : 'Precision Extrusion & Integrated Quality Control.'}
            </h1>
            <p className="mt-5 text-base sm:text-[17px] text-white/80 leading-relaxed max-w-xl">
              {isAr
                ? 'منشأة صناعية متكاملة بمساحة 20,000 متر مربع تضم خطوط إنتاج حديثة ومختبرات اختبار فيزيائية وميكانيكية بإشراف مهندسين وفنيين متخصصين.'
                : 'Inside our 20,000 m² Al-Kharj Industrial Area plant, modern extrusion lines operate alongside dedicated physical and mechanical testing laboratories.'}
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7 space-y-2.5">
            <div className="border border-white/15 bg-[#0A110E] shadow-2xl">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={
                  isAr
                    ? `تكبير صورة: ${t(activePhoto.caption, lang)}`
                    : `Expand image: ${t(activePhoto.caption, lang)}`
                }
                className="relative block w-full overflow-hidden bg-[#0A110E] aspect-[16/9] cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34D399]"
              >
                <SafeImage
                  src={activePhoto.src}
                  srcSet={activePhoto.srcSet}
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  width={activePhoto.width}
                  height={activePhoto.height}
                  alt={t(activePhoto.caption, lang)}
                  priority
                  containerClassName="w-full h-full bg-[#0A110E] flex items-center justify-center"
                  className="w-full h-full object-contain"
                />
              </button>
              <div className="px-4 py-3 border-t border-white/10 bg-[#0A110E] flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-[#6EE7B7] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>{isAr ? 'المنطقة الصناعية بالخرج' : 'Al-Kharj Industrial Area'}</span>
                  </p>
                  <p className="mt-0.5 text-xs sm:text-[13px] font-medium text-white leading-snug">
                    {t(activePhoto.caption, lang)}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-[11px] font-tabular text-white/70" dir="ltr">
                    {String(activePhotoIndex + 1).padStart(2, '0')} /{' '}
                    {String(MANUFACTURING_GALLERY.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label={
                      isAr
                        ? `تكبير صورة: ${t(activePhoto.caption, lang)}`
                        : `Expand image: ${t(activePhoto.caption, lang)}`
                    }
                    className="inline-flex items-center justify-center w-8 h-8 border border-white/20 text-white/80 hover:text-[#34D399] hover:border-[#34D399]/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34D399]"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <div
              className="grid grid-cols-3 gap-2.5"
              role="tablist"
              aria-label={isAr ? 'صور داخل مصنع الخرج' : 'Al-Kharj factory interior views'}
            >
              {MANUFACTURING_GALLERY.map((photo, idx) => {
                const selected = idx === activePhotoIndex;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-label={t(photo.caption, lang)}
                    onClick={() => setActivePhotoIndex(idx)}
                    className={`relative overflow-hidden aspect-[16/9] border bg-[#0A110E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34D399] ${
                      selected
                        ? 'border-[#34D399] opacity-100'
                        : 'border-white/15 opacity-60 hover:opacity-100 hover:border-white/45'
                    }`}
                  >
                    <SafeImage
                      src={photo.thumbnailSrc}
                      width={480}
                      height={Math.round((480 * photo.height) / photo.width)}
                      alt={t(photo.caption, lang)}
                      containerClassName="w-full h-full bg-[#0A110E] flex items-center justify-center"
                      className="w-full h-full object-contain"
                    />
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(activePhoto.caption, lang)}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-[#050907]/92 backdrop-blur-sm p-4 sm:p-8 flex flex-col items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label={isAr ? 'إغلاق العرض المكبّر' : 'Close enlarged view'}
            className="self-end inline-flex items-center gap-2 px-3 py-2 border border-white/20 bg-[#0A110E] text-white/90 hover:border-[#34D399] hover:text-[#34D399] text-xs font-semibold transition-colors"
          >
            <X className="w-4 h-4" />
            <span>{isAr ? 'إغلاق' : 'Close'}</span>
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-[92vw] max-h-[80vh] flex items-center justify-center"
          >
            <img
              src={activePhoto.lightboxSrc}
              srcSet={activePhoto.lightboxSrcSet}
              sizes="92vw"
              width={activePhoto.width}
              height={activePhoto.height}
              alt={t(activePhoto.caption, lang)}
              decoding="async"
              className="w-auto h-auto max-w-full max-h-[80vh] object-contain border border-white/15 bg-[#0A110E]"
            />
          </div>
          <p className="text-xs sm:text-sm text-white/85 text-center max-w-2xl">
            {t(activePhoto.caption, lang)}
          </p>
        </div>
      )}

      {/* 4-Step Production Process */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 py-20 lg:py-28 border-b border-white/10">
        <Reveal className="max-w-2xl mb-14">
          <p className="text-xs font-semibold tracking-wider text-[#34D399] mb-3">
            {isAr ? 'مراحل الإنتاج' : 'Production Workflow'}
          </p>
          <h2 className="text-[clamp(1.85rem,3.3vw,2.8rem)] font-bold text-white leading-snug">
            {isAr ? 'انضباط هندسي من المواد الخام وحتى التسليم.' : 'From Raw Polymer to Verified Site Delivery.'}
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {MANUFACTURING_STEPS.map((step, idx) => (
            <Reveal
              key={step.code}
              delay={idx * 0.06}
              className="pt-6 border-t border-white/20 space-y-3"
            >
              <span className="text-sm font-mono text-[#34D399] font-tabular">{step.code}.</span>
              <h3 className="text-lg font-semibold text-white">{t(step.title, lang)}</h3>
              <p className="text-sm text-white/70 leading-relaxed">{t(step.description, lang)}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Basic Materials & Polypropylene (PP-R) Science (Submittal pp. 03–04) */}
      <MaterialScienceSection lang={lang} />

      {/* Interactive 3-Stage Pressure Testing Explorer */}
      <section className="bg-[#F7F8F5] text-[#101814] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider text-[#064E3B] mb-3">
                {isAr ? 'برنامج الفحص الميداني المجاني' : 'Complimentary Field Testing'}
              </p>
              <h2 className="text-[clamp(1.85rem,3.2vw,2.7rem)] font-bold leading-[1.1] tracking-tight text-[#101814]">
                {isAr
                  ? 'ثلاث مراحل اختبار ضغط لتفعيل الضمان الشامل.'
                  : 'Three Supervised Pressure Tests Before Warranty Issuance.'}
              </h2>
              <p className="mt-4 text-[15px] text-[#435048] leading-relaxed">
                {isAr
                  ? 'لا يقتصر التزامنا على بوابة المصنع؛ بل يشرف فريقنا الفني ميدانياً على فحص شبكات المشروع في ثلاث محطات حاسمة لضمان خلوها التام من التسربات.'
                  : 'Our accountability extends beyond the factory gate. Green Pipes technicians inspect your project across three critical milestones—free of charge—to safeguard long-term performance.'}
              </p>

              <div className="mt-8 flex flex-col gap-2" role="tablist" aria-label={isAr ? 'مراحل اختبار الضغط' : 'Pressure testing stages'}>
                {PRESSURE_TEST_STAGES.map((stage) => {
                  const isActive = stage.stage === activeStage;
                  return (
                    <button
                      key={stage.stage}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveStage(stage.stage)}
                      className={`w-full text-start px-5 py-4 border transition-colors flex items-center justify-between gap-4 ${
                        isActive
                          ? 'bg-[#064E3B] text-white border-[#064E3B]'
                          : 'bg-[#EEEFE9]/65 text-[#101814] border-[#101814]/12 hover:border-[#064E3B]'
                      }`}
                    >
                      <div>
                        <span
                          className={`text-xs font-mono font-tabular block ${
                            isActive ? 'text-[#34D399]' : 'text-[#5D6A62]'
                          }`}
                        >
                          {t(stage.label, lang)}
                        </span>
                        <span className="text-sm sm:text-base font-semibold mt-0.5 block">
                          {t(stage.title, lang)}
                        </span>
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? 'text-[#34D399]' : 'opacity-40'
                        } ${isAr ? 'rotate-180' : ''}`}
                      />
                    </button>
                  );
                })}
              </div>
            </Reveal>

            <div className="lg:col-span-7 space-y-8">
              <div className="aspect-[16/9] overflow-hidden border border-[#101814]/12 bg-white p-6 sm:p-8 flex items-center justify-center">
                <SafeImage
                  imageKey="lab"
                  alt={
                    isAr
                      ? 'مكينة اختبار الضغط الهيدروستاتيكي من الأنابيب الخضراء'
                      : 'Green Pipes hydrostatic pressure test machine'
                  }
                  containerClassName="w-full h-full bg-white flex items-center justify-center"
                  className="w-full h-full object-contain"
                />
              </div>

              <motion.div
                key={selectedStage.stage}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="p-7 sm:p-9 bg-[#EEEFE9] border border-[#101814]/12"
              >
                <div className="flex items-center gap-2 text-xs font-mono text-[#064E3B] font-tabular mb-2">
                  <span>{t(selectedStage.label, lang)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t(selectedStage.timing, lang)}</span>
                </div>
                <h3 className="text-2xl font-bold text-[#101814]">
                  {t(selectedStage.title, lang)}
                </h3>
                <p className="mt-3 text-[15px] text-[#435048] leading-relaxed">
                  {t(selectedStage.description, lang)}
                </p>
                <div className="mt-6 pt-5 border-t border-[#101814]/12 flex items-center gap-3 text-sm font-medium text-[#064E3B]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{t(selectedStage.outcome, lang)}</span>
                </div>
              </motion.div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <div className="flex items-center gap-2.5 text-sm text-[#435048]">
                  <ShieldCheck className="w-5 h-5 text-[#064E3B] shrink-0" />
                  <span>
                    {isAr
                      ? 'تغطية ضمان شامل لمدة 15 عاماً عند اجتياز المراحل الثلاث.'
                      : '15-year comprehensive warranty activated upon completing all 3 stages.'}
                  </span>
                </div>
                <a
                  href={buildHash({ page: 'quality' })}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: 'quality' });
                  }}
                  className="text-sm font-semibold text-[#064E3B] hover:text-[#10B981] whitespace-nowrap"
                >
                  {isAr ? 'مراجعة شروط الضمان' : 'Review Warranty Terms'}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
