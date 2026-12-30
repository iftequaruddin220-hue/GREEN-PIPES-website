import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import {
  COMPANY_INFO,
  FACTORY_GALLERY,
  MANUFACTURING_STEPS,
  PRESSURE_TEST_STAGES,
  t,
} from '../data/content';
import { Language, RouteState } from '../types/site';
import { buildHash } from '../utils/router';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';

interface ManufacturingPageProps {
  lang: Language;
  onNavigate: (route: RouteState) => void;
}

export function ManufacturingPage({ lang, onNavigate }: ManufacturingPageProps) {
  const [activeStage, setActiveStage] = useState(1);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const isAr = lang === 'ar';
  const selectedStage =
    PRESSURE_TEST_STAGES.find((s) => s.stage === activeStage) ?? PRESSURE_TEST_STAGES[0];
  const activePhoto = FACTORY_GALLERY[activePhotoIndex] ?? FACTORY_GALLERY[0];

  return (
    <div className="bg-[#101814] text-white">
      {/* Dark Hero */}
      <section className="relative min-h-[68vh] lg:min-h-[72vh] flex flex-col justify-end overflow-hidden bg-[radial-gradient(ellipse_at_top_right,_rgba(16,185,129,0.2),_transparent_60%),linear-gradient(135deg,#0B110E_0%,#064E3B_65%,#101814_100%)]">
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-10 pt-28 pb-12 lg:pt-36 lg:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <Reveal className="lg:col-span-7 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#34D399] mb-3 sm:mb-4">
              {t(COMPANY_INFO.factory.label, lang)} ·{' '}
              <span dir="ltr" className="inline-block font-tabular">
                20,000 m²
              </span>
            </p>
            <h1 className="text-[clamp(2.3rem,4.6vw,4rem)] font-bold leading-[1.06] tracking-tight text-white">
              {isAr
                ? 'دقة التصنيع في الخرج. جودة موثّقة في كل متر.'
                : 'Precision Extrusion & Integrated Quality Control.'}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
              {isAr
                ? 'منشأة صناعية متكاملة بمساحة 20,000 متر مربع تضم خطوط إنتاج حديثة ومختبرات اختبار فيزيائية وميكانيكية بإشراف مهندسين وفنيين متخصصين.'
                : 'Inside our 20,000 m² Al-Kharj Industrial Area plant, modern extrusion lines operate alongside dedicated physical and mechanical testing laboratories.'}
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5 space-y-2.5">
            <div className="relative overflow-hidden border border-white/15 bg-[#0C1410] shadow-2xl aspect-[4/3]">
              <SafeImage
                src={activePhoto.src}
                alt={t(activePhoto.caption, lang)}
                priority
                containerClassName="w-full h-full bg-[#0C1410]"
                className={`w-full h-full object-cover ${activePhoto.objectPosition ?? 'object-center'} transition-transform duration-500`}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A110E]/92 via-[#0A110E]/50 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold text-[#6EE7B7] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>{isAr ? 'المنطقة الصناعية بالخرج' : 'Al-Kharj Industrial Area'}</span>
                  </p>
                  <p className="mt-0.5 text-xs sm:text-[13px] font-medium text-white">
                    {t(activePhoto.caption, lang)}
                  </p>
                </div>
                <span className="text-[11px] font-tabular text-white/70 shrink-0" dir="ltr">
                  {String(activePhotoIndex + 1).padStart(2, '0')} /{' '}
                  {String(FACTORY_GALLERY.length).padStart(2, '0')}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2" role="tablist" aria-label={isAr ? 'صور مصنع الخرج' : 'Al-Kharj factory views'}>
              {FACTORY_GALLERY.map((photo, idx) => {
                const selected = idx === activePhotoIndex;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-label={t(photo.caption, lang)}
                    onClick={() => setActivePhotoIndex(idx)}
                    className={`relative overflow-hidden aspect-[4/3] border transition-all ${
                      selected
                        ? 'border-[#34D399] opacity-100'
                        : 'border-white/15 opacity-55 hover:opacity-90 hover:border-white/40'
                    }`}
                  >
                    <SafeImage
                      src={photo.src}
                      alt={t(photo.caption, lang)}
                      containerClassName="w-full h-full bg-[#0C1410]"
                      className={`w-full h-full object-cover ${photo.objectPosition ?? 'object-center'}`}
                    />
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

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
