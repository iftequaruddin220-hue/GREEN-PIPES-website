import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, CheckCircle2, Eye, ShieldCheck } from 'lucide-react';
import { CATALOGUE_BADGES } from '../data/assets';
import {
  CERTIFICATIONS,
  COMPANY_INFO,
  PRESSURE_TEST_STAGES,
  PRODUCT_SYSTEMS,
  VALUE_PROPOSITIONS,
  VERIFIED_METRICS,
  t,
} from '../data/content';
import { Language, ProductSystem, RouteState } from '../types/site';
import { buildHash } from '../utils/router';
import { FinalCta } from '../components/FinalCta';
import { ProductQuickDrawer } from '../components/ProductQuickDrawer';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { SystemSelector } from '../components/SystemSelector';
import { WarrantyGuaranteeBand } from '../components/WarrantyGuaranteeBand';

interface HomePageProps {
  lang: Language;
  onNavigate: (route: RouteState) => void;
}

export function HomePage({ lang, onNavigate }: HomePageProps) {
  const isAr = lang === 'ar';
  const [quickProduct, setQuickProduct] = useState<ProductSystem | null>(null);
  const [activeStage, setActiveStage] = useState(1);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroBgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const heroBgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);

  const selectedStage =
    PRESSURE_TEST_STAGES.find((s) => s.stage === activeStage) ?? PRESSURE_TEST_STAGES[0];

  const go = (e: React.MouseEvent, route: RouteState) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <div>
      {/* SECTION 2: ARCHITECTURAL HERO WITH AUTHENTIC PRODUCT COLLAGE */}
      <section
        ref={heroRef}
        className="relative min-h-[100svh] flex flex-col justify-end bg-[#0B110E] text-white overflow-hidden"
      >
        <motion.div
          style={{ y: heroBgY, scale: heroBgScale }}
          className="absolute inset-0 will-change-transform bg-[radial-gradient(ellipse_at_top_right,_rgba(16,185,129,0.22),_transparent_58%),linear-gradient(135deg,#0B110E_0%,#064E3B_58%,#0B110E_100%)]"
        />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-10 pt-28 sm:pt-32 pb-14 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 max-w-2xl"
            >
              <p className="text-xs sm:text-[13px] font-medium tracking-wider text-[#34D399] mb-5">
                {isAr
                  ? 'صناعة سعودية · الرياض والمنطقة الصناعية بالخرج'
                  : 'Saudi Made · Al-Kharj Industrial Area & Riyadh HQ'}
              </p>
              <h1 className="text-[clamp(2.4rem,5vw,4.35rem)] font-bold leading-[1.04] tracking-tight text-white">
                {isAr ? 'نهندس تدفّق المستقبل.' : 'Engineering the Flow of Tomorrow.'}
              </h1>
              <p className="mt-6 text-base sm:text-lg text-white/85 leading-relaxed max-w-xl">
                {isAr
                  ? 'أنظمة أنابيب حرارية متقدمة مصممة للموثوقية والأداء العالي ومستقبل مستدام في مشاريع البناء والبنية التحتية.'
                  : 'Advanced piping solutions engineered for reliability, performance, and a sustainable future across Saudi Arabia’s residential, commercial, and infrastructure projects.'}
              </p>

              <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a
                  href={buildHash({ page: 'products' })}
                  onClick={(e) => go(e, { page: 'products' })}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#10B981] text-[#0B110E] text-sm font-semibold hover:bg-[#34D399] transition-colors whitespace-nowrap"
                >
                  <span>{isAr ? 'استكشف حلولنا' : 'Explore Our Solutions'}</span>
                  <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
                </a>
                <a
                  href={buildHash({ page: 'manufacturing' })}
                  onClick={(e) => go(e, { page: 'manufacturing' })}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 border border-white/30 bg-white/5 backdrop-blur-xs text-white text-sm font-medium hover:bg-white/15 transition-colors whitespace-nowrap"
                >
                  <span>{isAr ? 'تعرّف على قدرات التصنيع' : 'Discover Our Manufacturing'}</span>
                </a>
              </div>
            </motion.div>

            {/* Right Crisp Studio Showcase — Official PDF Product Collage + Warranty Mark */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="bg-white border border-white/20 p-5 sm:p-7 shadow-2xl">
                <SafeImage
                  imageKey="hero"
                  alt={
                    isAr
                      ? 'تشكيلة منتجات الأنابيب الخضراء من المواسير والمحابس والوصلات النحاسية'
                      : 'Green Pipes PPR pipes, UV-resistant black pipes, valves, and brass fittings'
                  }
                  priority
                  containerClassName="w-full aspect-[4/3] bg-white flex items-center justify-center"
                  className="w-full h-full object-contain"
                />
                <div
                  dir="ltr"
                  className="mt-5 pt-4 border-t border-[#101814]/10 grid grid-cols-3 gap-4 items-center"
                >
                  <SafeImage
                    src={CATALOGUE_BADGES.saso}
                    alt="SASO Quality Mark"
                    containerClassName="w-full h-16 sm:h-[72px] bg-white flex items-center justify-center"
                    className="w-full h-full object-contain"
                    priority
                  />
                  <SafeImage
                    src={CATALOGUE_BADGES.warranty15}
                    alt="15-Year Comprehensive Warranty"
                    containerClassName="w-full h-[72px] sm:h-20 bg-white flex items-center justify-center"
                    className="w-full h-full object-contain"
                    priority
                  />
                  <SafeImage
                    src={CATALOGUE_BADGES.wras}
                    alt="WRAS Approved Product"
                    containerClassName="w-full h-12 sm:h-14 bg-white flex items-center justify-center"
                    className="w-full h-full object-contain"
                    priority
                  />
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mt-14 lg:mt-16 pt-8 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {VERIFIED_METRICS.map((metric) => (
              <div key={metric.label.en}>
                <div className="flex items-baseline gap-2">
                  <span
                    dir="ltr"
                    className="text-2xl sm:text-3xl font-bold text-white font-tabular inline-block"
                  >
                    {metric.value}
                  </span>
                  {metric.unit && (
                    <span className="text-xs font-medium text-[#34D399]">
                      {t(metric.unit, lang)}
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-xs sm:text-[13px] text-white/70">
                  {t(metric.label, lang)}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* VERIFIED STANDARDS RIBBON */}
      <section
        aria-label={isAr ? 'الاعتمادات الموثقة' : 'Verified Standards'}
        className="bg-[#0B110E] border-y border-white/10"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x divide-white/10 rtl:divide-x-reverse">
            {CERTIFICATIONS.map((cert) => (
              <a
                key={cert.id}
                href={buildHash({ page: 'quality' })}
                onClick={(e) => go(e, { page: 'quality' })}
                className="group py-5 px-4 flex flex-col items-center justify-center text-center hover:bg-white/5 transition-colors"
              >
                <span className="text-xs sm:text-[13px] font-bold tracking-wider text-white/90 group-hover:text-[#34D399] transition-colors font-tabular">
                  {cert.code}
                </span>
                <span className="mt-1 text-[11px] text-white/50 truncate max-w-full">
                  {t(cert.title, lang)}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: COMPANY INTRODUCTION (ASYMMETRIC EDITORIAL) */}
      <section className="bg-[#F7F8F5] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <Reveal className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#064E3B] mb-4">
                  {isAr ? 'عن الأنابيب الخضراء' : 'About Green Pipes'}
                </p>
                <h2 className="text-[clamp(1.85rem,3.4vw,3rem)] font-bold leading-[1.1] tracking-tight text-[#101814]">
                  {isAr
                    ? 'خبرة صناعية سعودية راسخة في تصنيع أنظمة الأنابيب الحرارية.'
                    : 'Saudi Industrial Precision in Thermoplastic Piping Systems.'}
                </h2>
                <div className="mt-6 space-y-4 text-[15.5px] text-[#435048] leading-[1.7] max-w-xl">
                  <p>
                    {isAr
                      ? 'تأسست شركة ومصنع الأنابيب الخضراء على يد الشيخ محمد بن عبدالله الحسين، وتجمع بين خبرة تمتد لأكثر من 30 عاماً في قطاع الصناعة وتطوير الأعمال، ومنشأة تصنيع حديثة في المنطقة الصناعية بالخرج على مساحة 20,000 متر مربع.'
                      : 'Founded by Sheikh Mohammed bin Abdullah Al-Hussain, Green Pipes combines over 30 years of industry and project experience with a 20,000 m² manufacturing facility in Al-Kharj Industrial Area.'}
                  </p>
                  <p>
                    {isAr
                      ? 'ننتج أنابيب ووصلات البولي بروبلين (PPR / PPRC) والبولي إيثيلين (HDPE) وفق المواصفات السعودية والأوروبية، مدعومة باختبارات ضغط مجانية من ثلاث مراحل وضمان شامل لمدة 15 عاماً.'
                      : 'We manufacture PPR/PPRC and HDPE pipes and fittings aligned with Saudi (SASO) and European standards, supported by three complimentary field pressure tests and a 15-year comprehensive warranty.'}
                  </p>
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-[#101814]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="text-xs text-[#5D6A62] space-y-1">
                  <p className="font-semibold text-[#101814]">
                    {t(COMPANY_INFO.headOffice.label, lang)}
                  </p>
                  <p>{t(COMPANY_INFO.factory.label, lang)}</p>
                </div>
                <a
                  href={buildHash({ page: 'about' })}
                  onClick={(e) => go(e, { page: 'about' })}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#064E3B] hover:text-[#10B981] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{isAr ? 'اكتشف شركتنا' : 'Discover Our Company'}</span>
                  <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="h-full min-h-[340px] lg:min-h-[460px] group overflow-hidden bg-white border border-[#101814]/10 p-6 sm:p-8 flex items-center justify-center">
                <SafeImage
                  imageKey="factory"
                  alt={
                    isAr
                      ? 'تشكيلة منتجات الأنابيب الخضراء المصنّعة في المملكة'
                      : 'Authentic Green Pipes manufactured piping, valve, and fitting product range'
                  }
                  containerClassName="w-full h-full flex items-center justify-center bg-white"
                  className="w-full h-full max-h-[420px] object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 4: PRODUCT SYSTEMS SHOWCASE WITH QUICK SPEC DRAWER */}
      <section className="bg-[#EEEFE9] py-20 lg:py-28 border-y border-[#101814]/8">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <Reveal className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#064E3B] mb-3">
                {isAr ? 'الأنظمة والمنتجات' : 'Product Portfolio'}
              </p>
              <h2 className="text-[clamp(1.85rem,3.4vw,2.9rem)] font-bold leading-[1.1] tracking-tight text-[#101814]">
                {isAr
                  ? 'أنظمة أنابيب مصممة لكل ضغط وبيئة تشغيل.'
                  : 'Core Thermoplastic Systems Built for Demanding Networks.'}
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <a
                href={buildHash({ page: 'products' })}
                onClick={(e) => go(e, { page: 'products' })}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#101814] hover:text-[#064E3B] border-b border-[#101814]/30 hover:border-[#064E3B] pb-1 transition-colors whitespace-nowrap"
              >
                <span>{isAr ? 'عرض كافة المنتجات' : 'View Full Product Range'}</span>
                <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
              </a>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            {PRODUCT_SYSTEMS.map((product, index) => {
              const isPrimary = index < 2;
              return (
                <Reveal
                  key={product.slug}
                  delay={index * 0.08}
                  className={`${
                    isPrimary ? 'lg:col-span-6' : 'lg:col-span-12'
                  } group bg-[#F7F8F5] border border-[#101814]/10 flex ${
                    isPrimary ? 'flex-col' : 'flex-col lg:flex-row'
                  } overflow-hidden transition-colors hover:border-[#064E3B]/45`}
                >
                  <div
                    className={`${
                      isPrimary ? 'aspect-[4/3] w-full' : 'aspect-[16/9] lg:aspect-auto lg:w-[44%]'
                    } overflow-hidden bg-white border-b lg:border-b-0 border-[#101814]/8 p-6 sm:p-8 flex items-center justify-center`}
                  >
                    <SafeImage
                      imageKey={product.imageKey}
                      alt={t(product.name, lang)}
                      containerClassName="w-full h-full bg-white flex items-center justify-center"
                      className="w-full h-full max-h-[340px] object-contain transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div
                    className={`p-7 sm:p-8 flex flex-col justify-between flex-1 ${
                      !isPrimary ? 'lg:p-10' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#5D6A62] font-tabular mb-3">
                        <span>{product.code}.</span>
                        <span>{t(product.pressureSummary, lang)}</span>
                        <span aria-hidden="true">·</span>
                        <span>{product.standards.slice(0, 2).join(' / ')}</span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#101814] leading-snug">
                        {t(product.name, lang)}
                      </h3>
                      <p className="mt-3 text-sm sm:text-[15px] text-[#435048] leading-relaxed">
                        {t(product.summary, lang)}
                      </p>
                      <ul className="mt-5 space-y-1.5 text-xs sm:text-[13px] text-[#435048]">
                        {product.applications.slice(0, 3).map((app) => (
                          <li key={app.en} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-[#064E3B] shrink-0" />
                            <span>{t(app, lang)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 pt-5 border-t border-[#101814]/10 flex flex-wrap items-center justify-between gap-4">
                      <a
                        href={buildHash({ page: 'product-detail', productSlug: product.slug })}
                        onClick={(e) =>
                          go(e, { page: 'product-detail', productSlug: product.slug })
                        }
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#064E3B] group-hover:text-[#10B981] transition-colors"
                      >
                        <span>{isAr ? 'استعراض المواصفات' : 'Explore Product'}</span>
                        <ArrowRight
                          className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${
                            isAr ? 'rotate-180 group-hover:-translate-x-1' : ''
                          }`}
                        />
                      </a>
                      <div className="flex items-center gap-4">
                        <button
                          type="button"
                          onClick={() => setQuickProduct(product)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#435048] hover:text-[#064E3B] transition-colors whitespace-nowrap"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>{isAr ? 'معاينة سريعة' : 'Quick Specs'}</span>
                        </button>
                        <a
                          href={buildHash({
                            page: 'contact',
                            inquiryMode: 'quote',
                            preselectedProduct: product.slug,
                          })}
                          onClick={(e) =>
                            go(e, {
                              page: 'contact',
                              inquiryMode: 'quote',
                              preselectedProduct: product.slug,
                            })
                          }
                          className="text-xs font-semibold text-[#5D6A62] hover:text-[#101814] transition-colors whitespace-nowrap"
                        >
                          {isAr ? 'طلب تسعير' : 'Quote'}
                        </a>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: MANUFACTURING EXCELLENCE (DARK CINEMATIC + INTERACTIVE STAGES) */}
      <section className="bg-[#101814] text-white py-20 lg:py-28 dark-grid-bg">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end mb-14">
            <Reveal className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wider text-[#34D399] mb-4">
                {isAr ? 'التميز الصناعي — الخرج' : 'Manufacturing Excellence — Al-Kharj'}
              </p>
              <h2 className="text-[clamp(1.9rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-tight text-white">
                {isAr
                  ? 'انضباط تصنيعي وفحص ضغط شامل من المصنع وحتى الموقع.'
                  : 'Precision Production Paired with Three-Stage Field Verification.'}
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5">
              <p className="text-[15px] text-white/75 leading-relaxed">
                {isAr
                  ? 'يمتد مصنع الأنابيب الخضراء على مساحة 20,000 متر مربع بالمنطقة الصناعية بالخرج، ويعمل بإشراف مهندسين وفنيين متخصصين لضمان مطابقة كل دفعة إنتاج لأعلى معايير الجودة.'
                  : 'Spanning 20,000 m² in Al-Kharj Industrial Area, our plant unites modern extrusion lines with rigorous physical, mechanical, and dimensional testing managed by specialized engineers.'}
              </p>
            </Reveal>
          </div>

          <Reveal className="mb-12">
            <div className="bg-white border border-white/15 p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-5 flex items-center justify-center">
                <SafeImage
                  imageKey="lab"
                  alt={
                    isAr
                      ? 'مكينة اختبار الضغط الهيدروستاتيكي من الأنابيب الخضراء'
                      : 'Green Pipes hydrostatic pressure test machine from the official catalogue'
                  }
                  containerClassName="w-full max-w-[360px] h-[240px] sm:h-[280px] bg-white flex items-center justify-center"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="md:col-span-7 text-[#101814] space-y-3 border-t md:border-t-0 md:border-s border-[#101814]/10 pt-6 md:pt-0 md:ps-8">
                <p className="text-xs font-mono font-semibold text-[#064E3B]">
                  {isAr ? 'رمز الأداة: 12722 · الكتالوج الرسمي صفحة 5' : 'Equipment SKU 12722 · Official Catalogue p. 5'}
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold leading-snug">
                  {isAr
                    ? 'اختبارات ضغط مجانية في ثلاث مراحل معتمدة.'
                    : 'Complimentary Three-Stage Field Pressure Testing.'}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#435048] leading-relaxed">
                  {isAr
                    ? 'يشرف فريق الأنابيب الخضراء الفني على فحص الشبكة في ثلاث مراحل متتالية باستخدام أجهزة اختبار الضغط المعتمدة لضمان خلو النظام من التسرب قبل التسليم وإصدار شهادة الضمان.'
                    : 'Green Pipes technicians supervise pressure verification across three construction milestones using certified hydrostatic test pumps before handover and warranty issuance.'}
                </p>
              </div>
            </div>
          </Reveal>

          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6"
            role="tablist"
            aria-label={isAr ? 'مراحل اختبار الضغط الثلاث' : 'Three pressure test stages'}
          >
            {PRESSURE_TEST_STAGES.map((item) => {
              const isSelected = item.stage === activeStage;
              return (
                <button
                  key={item.stage}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveStage(item.stage)}
                  className={`text-start p-6 border-t-2 transition-colors ${
                    isSelected
                      ? 'border-[#10B981] bg-white/[0.06]'
                      : 'border-white/20 bg-transparent hover:bg-white/[0.03]'
                  }`}
                >
                  <span
                    className={`text-xs font-mono font-tabular ${
                      isSelected ? 'text-[#34D399]' : 'text-white/50'
                    }`}
                  >
                    {t(item.label, lang)}
                  </span>
                  <h3 className="mt-2.5 text-lg font-semibold text-white">
                    {t(item.title, lang)}
                  </h3>
                  <p className="mt-2 text-xs text-white/60">{t(item.timing, lang)}</p>
                </button>
              );
            })}
          </div>

          <motion.div
            key={selectedStage.stage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
            className="mt-6 p-6 sm:p-8 border border-white/12 bg-white/[0.03] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
          >
            <div className="lg:col-span-8">
              <p className="text-sm sm:text-[15.5px] text-white/85 leading-relaxed">
                {t(selectedStage.description, lang)}
              </p>
            </div>
            <div className="lg:col-span-4 flex items-center gap-3 text-xs sm:text-[13px] font-medium text-[#34D399] lg:border-s lg:border-white/10 lg:ps-6">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{t(selectedStage.outcome, lang)}</span>
            </div>
          </motion.div>

          <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-sm text-white/80">
              <ShieldCheck className="w-5 h-5 text-[#10B981] shrink-0" />
              <span>
                {isAr
                  ? 'إتمام المراحل الثلاث يفعّل الضمان الشامل لمدة 15 عاماً وفق الشروط المعتمدة.'
                  : 'Completing all three complimentary tests activates the 15-year comprehensive warranty.'}
              </span>
            </div>
            <a
              href={buildHash({ page: 'manufacturing' })}
              onClick={(e) => go(e, { page: 'manufacturing' })}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#34D399] hover:text-white transition-colors whitespace-nowrap"
            >
              <span>{isAr ? 'تفاصيل المصنع والاختبارات' : 'Explore Manufacturing Process'}</span>
              <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 6: QUALITY & CERTIFICATIONS */}
      <section className="bg-[#F7F8F5] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <Reveal className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#064E3B] mb-3">
                {isAr ? 'الجودة والاعتمادات' : 'Quality & Certifications'}
              </p>
              <h2 className="text-[clamp(1.85rem,3.4vw,2.9rem)] font-bold leading-[1.1] tracking-tight text-[#101814]">
                {isAr
                  ? 'موثوقية موثّقة بمعايير محلية ودولية معتمدة.'
                  : 'Verified Credentials Underpinning Every Pipe Length.'}
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <a
                href={buildHash({ page: 'quality' })}
                onClick={(e) => go(e, { page: 'quality' })}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#064E3B] hover:text-[#10B981] transition-colors whitespace-nowrap"
              >
                <span>{isAr ? 'استعراض الشهادات والضمان' : 'View Quality & Warranty'}</span>
                <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
              </a>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-s border-[#101814]/12">
            {CERTIFICATIONS.map((cert, idx) => (
              <Reveal
                key={cert.id}
                delay={idx * 0.04}
                className="p-7 sm:p-8 border-e border-b border-[#101814]/12 bg-[#F7F8F5] hover:bg-[#EEEFE9]/65 transition-colors flex flex-col justify-between"
              >
                <div>
                  <p className="text-xl sm:text-2xl font-bold tracking-tight text-[#064E3B] font-tabular">
                    {cert.code}
                  </p>
                  <h3 className="mt-3 text-base font-semibold text-[#101814]">
                    {t(cert.title, lang)}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#435048] leading-relaxed">
                    {t(cert.summary, lang)}
                  </p>
                </div>
                <p className="mt-6 text-xs text-[#5D6A62]">{t(cert.issuingBody, lang)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: WHY GREEN PIPES */}
      <section className="bg-[#EEEFE9] py-20 lg:py-28 border-t border-[#101814]/8">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <p className="text-xs font-semibold tracking-wider text-[#064E3B] mb-3">
                {isAr ? 'لماذا الأنابيب الخضراء' : 'Why Green Pipes'}
              </p>
              <h2 className="text-[clamp(1.8rem,3vw,2.6rem)] font-bold leading-[1.12] tracking-tight text-[#101814]">
                {isAr
                  ? 'شريك تصنيع يجمع بين الدقة الهندسية وسرعة التوريد الوطني.'
                  : 'Built on Accountability, Testing, and Local Capacity.'}
              </h2>
              <p className="mt-5 text-[15px] text-[#435048] leading-relaxed">
                {isAr
                  ? 'نلتزم بتقديم قيمة عملية وملموسة للاستشاريين والمقاولين والملاك في مختلف مراحل المشروع، من اختيار المواصفات وحتى الفحص الميداني.'
                  : 'Every differentiator we present reflects verifiable operations inside our Al-Kharj factory and Riyadh technical office.'}
              </p>
            </Reveal>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
              {VALUE_PROPOSITIONS.map((item, idx) => (
                <Reveal
                  key={item.code}
                  delay={idx * 0.05}
                  className="pt-5 border-t border-[#101814]/15"
                >
                  <span className="text-xs font-mono text-[#064E3B] font-tabular">
                    {item.code}.
                  </span>
                  <h3 className="mt-2.5 text-lg font-semibold text-[#101814]">
                    {t(item.title, lang)}
                  </h3>
                  <p className="mt-2 text-sm text-[#435048] leading-relaxed">
                    {t(item.description, lang)}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: 15-YEAR COMPREHENSIVE WARRANTY GUARANTEE */}
      <WarrantyGuaranteeBand lang={lang} onNavigate={onNavigate} />

      {/* INTERACTIVE SYSTEM SELECTOR */}
      <SystemSelector lang={lang} onNavigate={onNavigate} />

      {/* SECTION 9: FINAL CTA */}
      <FinalCta lang={lang} onNavigate={onNavigate} />

      {/* PRODUCT QUICK SPEC DRAWER */}
      <ProductQuickDrawer
        product={quickProduct}
        lang={lang}
        onClose={() => setQuickProduct(null)}
        onNavigate={onNavigate}
      />
    </div>
  );
}
