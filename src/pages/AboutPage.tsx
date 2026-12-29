import { Building2, Factory, MapPin } from 'lucide-react';
import { COMPANY_INFO, VERIFIED_METRICS, t } from '../data/content';
import { Language, RouteState } from '../types/site';
import { buildHash } from '../utils/router';
import { FinalCta } from '../components/FinalCta';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  lang: Language;
  onNavigate: (route: RouteState) => void;
}

export function AboutPage({ lang, onNavigate }: AboutPageProps) {
  const isAr = lang === 'ar';

  return (
    <div className="pt-[72px] bg-[#F7F8F5]">
      {/* Editorial Masthead */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 pt-14 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
          <Reveal className="lg:col-span-8">
            <p className="text-xs font-semibold tracking-wider text-[#064E3B] mb-4">
              {isAr ? 'عن شركة ومصنع الأنابيب الخضراء' : 'About Green Pipes Company'}
            </p>
            <h1 className="text-[clamp(2.2rem,4.5vw,3.9rem)] font-bold leading-[1.06] tracking-tight text-[#101814]">
              {isAr
                ? 'أكثر من ثلاثة عقود من الخبرة السعودية في صناعة أنظمة الأنابيب.'
                : 'Over Three Decades of Saudi Experience in Piping Systems.'}
            </h1>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-4">
            <p className="text-[15.5px] text-[#435048] leading-relaxed">
              {isAr
                ? 'تتخصص شركة ومصنع الأنابيب الخضراء في تصنيع وتوريد أنظمة الأنابيب الحرارية ووصلاتها للمشاريع السكنية والتجارية ومشاريع البنية التحتية في المملكة العربية السعودية.'
                : 'Green Pipes Company specializes in manufacturing and supplying thermoplastic piping systems and fittings engineered for Saudi residential, commercial, and infrastructure demands.'}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="mt-12 lg:mt-16">
          <div className="aspect-[16/9] max-h-[500px] w-full overflow-hidden border border-[#101814]/10 bg-white p-6 sm:p-10 flex items-center justify-center">
            <SafeImage
              imageKey="factory"
              alt={
                isAr
                  ? 'منتجات الأنابيب الخضراء الأصلية المصنّعة في المملكة'
                  : 'Authentic Green Pipes manufactured piping, valve, and fitting product range'
              }
              priority
              containerClassName="w-full h-full bg-white flex items-center justify-center"
              className="w-full h-full object-contain"
            />
          </div>
        </Reveal>
      </section>

      {/* Verified Key Figures Bar */}
      <section className="bg-[#EEEFE9] border-y border-[#101814]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {VERIFIED_METRICS.map((metric) => (
            <div key={metric.label.en} className="space-y-1.5">
              <div className="flex items-baseline gap-2">
                <span
                  dir="ltr"
                  className="text-3xl font-bold text-[#064E3B] font-tabular inline-block"
                >
                  {metric.value}
                </span>
                {metric.unit && (
                  <span className="text-xs font-semibold text-[#5D6A62]">
                    {t(metric.unit, lang)}
                  </span>
                )}
              </div>
              <h2 className="text-sm font-semibold text-[#101814]">{t(metric.label, lang)}</h2>
              <p className="text-xs text-[#435048] leading-relaxed">{t(metric.detail, lang)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <Reveal className="pt-6 border-t border-[#064E3B]">
            <p className="text-xs font-semibold tracking-wider text-[#064E3B] mb-3">
              {isAr ? '01. الرؤية' : '01. Our Vision'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#101814] leading-snug">
              {isAr
                ? 'أن نكون من أبرز المصنعين الإقليميين لأنابيب ووصلات البولي بروبلين عالية الجودة.'
                : 'A Leading Regional Manufacturer of High-Quality Polypropylene Systems.'}
            </h2>
            <p className="mt-4 text-[15.5px] text-[#435048] leading-[1.75]">
              {isAr
                ? 'تهدف الأنابيب الخضراء إلى ترسيخ مكانتها كواحدة من أكبر وأبرز الشركات المصنعة لأنابيب ووصلات البولي بروبلين في المنطقة، وشريك موثوق في تقديم حلول متكاملة ومستدامة لعملائها.'
                : 'To become one of the region’s largest and most prominent manufacturers of high-quality polypropylene pipes and fittings, strengthening our position as a trusted partner delivering integrated and sustainable customer solutions.'}
            </p>
          </Reveal>

          <Reveal delay={0.08} className="pt-6 border-t border-[#101814]/25">
            <p className="text-xs font-semibold tracking-wider text-[#064E3B] mb-3">
              {isAr ? '02. الهدف والرسالة' : '02. Goal & Mission'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#101814] leading-snug">
              {isAr
                ? 'تطوير مستمر للمنتجات والأداء وفق أعلى معايير الجودة والسلامة.'
                : 'Continuous Product Advancement Backed by Modern Manufacturing.'}
            </h2>
            <p className="mt-4 text-[15.5px] text-[#435048] leading-[1.75]">
              {isAr
                ? 'الاستمرار في تطوير منتجاتنا وتعزيز كفاءة الأداء وفق معايير الجودة والسلامة المعتمدة، عبر توظيف التقنيات الحديثة وممارسات التصنيع المتقدمة لخدمة الأسواق المحلية والدولية.'
                : 'Continuously developing products and enhancing performance according to recognized quality and safety standards by utilizing advanced technologies and modern manufacturing practices to serve local and international markets.'}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Founder & Leadership */}
      <section className="bg-[#101814] text-white py-20 lg:py-28 dark-grid-bg">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-5">
              <div className="relative overflow-hidden border border-white/12 bg-[radial-gradient(ellipse_at_50%_38%,#284A3D_0%,#162720_58%,#0C1410_100%)] pt-8 px-4 sm:px-6 flex items-end justify-center aspect-[4/4.6] max-w-[460px] mx-auto lg:mx-0">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0A110D]/75 to-transparent z-10"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 border border-white/[0.06] m-2.5"
                />
                <SafeImage
                  src="/assets/aistudio/IMG_1524_____________911c3728.png"
                  alt={t(COMPANY_INFO.founder.name, lang)}
                  containerClassName="relative w-full h-full flex items-end justify-center bg-transparent"
                  className="w-full h-full object-contain object-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,0.5)] select-none"
                />
              </div>
              <div className="mt-4 max-w-[460px] mx-auto lg:mx-0 flex items-center justify-between gap-4 text-xs text-white/60">
                <span className="font-medium text-white/85">
                  {t(COMPANY_INFO.founder.name, lang)}
                </span>
                <span className="text-[#34D399] font-medium shrink-0">
                  {t(COMPANY_INFO.founder.role, lang)}
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7 space-y-9">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#34D399] mb-4">
                  {isAr ? 'القيادة والتأسيس' : 'Founding Leadership'}
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-[1.12]">
                  {isAr ? 'رؤية تأسيسية قائمة على الخبرة الوطنية.' : 'Built on Experience & Industrial Commitment.'}
                </h2>
              </div>

              <div className="pt-8 border-t border-white/15">
                <p className="text-xs text-[#34D399] font-medium mb-2">
                  {t(COMPANY_INFO.founder.role, lang)}
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold text-white">
                  {t(COMPANY_INFO.founder.name, lang)}
                </h3>
                <p className="mt-4 text-[15.5px] text-white/75 leading-[1.8] max-w-2xl">
                  {t(COMPANY_INFO.founder.bio, lang)}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Chief Executive Officer */}
      <section className="bg-[#F7F8F5] border-b border-[#101814]/10 py-20 lg:py-28 editorial-grid-bg">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Executive Biography & Strategic Pillars */}
            <Reveal className="lg:col-span-7 order-2 lg:order-1 space-y-8">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#064E3B] mb-3">
                  {isAr ? 'القيادة التنفيذية' : 'Executive Leadership'}
                </p>
                <h2 className="text-[clamp(2rem,3.6vw,3.1rem)] font-bold tracking-tight text-[#101814] leading-[1.08]">
                  {t(COMPANY_INFO.ceo.name, lang)}
                </h2>
                <p className="mt-2.5 text-sm font-medium text-[#064E3B] flex flex-wrap items-center gap-2">
                  <span>{t(COMPANY_INFO.ceo.role, lang)}</span>
                  <span aria-hidden="true" className="text-[#101814]/25">
                    ·
                  </span>
                  <span className="text-[#5D6A62] font-normal">
                    {isAr ? 'شركة الأنابيب الخضراء' : 'Green Pipes Company'}
                  </span>
                </p>
              </div>

              <p className="text-[16px] text-[#435048] leading-[1.8] max-w-2xl">
                {t(COMPANY_INFO.ceo.bio, lang)}
              </p>
            </Reveal>

            {/* Studio Executive Portrait */}
            <Reveal delay={0.08} className="lg:col-span-5 order-1 lg:order-2">
              <div className="relative overflow-hidden border border-[#101814]/15 bg-[#142023] aspect-[4/4.6] max-w-[460px] mx-auto lg:ms-auto lg:me-0 shadow-[0_28px_64px_-28px_rgba(16,24,20,0.42)]">
                <SafeImage
                  src="/assets/aistudio/Abdullah_Mohammad_Alhussain_____________________c4b094d4.jpg"
                  alt={t(COMPANY_INFO.ceo.name, lang)}
                  containerClassName="w-full h-full bg-[#142023]"
                  className="w-full h-full object-cover object-top select-none"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0C1417]/50 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 border border-white/12 m-2.5"
                />
              </div>
              <div className="mt-4 max-w-[460px] mx-auto lg:ms-auto lg:me-0 flex items-center justify-between gap-4 text-xs text-[#5D6A62]">
                <span className="font-semibold text-[#101814]">
                  {t(COMPANY_INFO.ceo.name, lang)}
                </span>
                <span className="text-[#064E3B] font-semibold shrink-0">
                  {t(COMPANY_INFO.ceo.role, lang)}
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Riyadh HQ vs Al-Kharj Factory */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 py-20 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Reveal className="p-8 sm:p-10 bg-[#EEEFE9] border border-[#101814]/10 space-y-4">
            <Building2 className="w-6 h-6 text-[#064E3B]" />
            <h3 className="text-xl font-bold text-[#101814]">
              {t(COMPANY_INFO.headOffice.label, lang)}
            </h3>
            <p className="text-sm text-[#435048] leading-relaxed flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#064E3B] shrink-0 mt-0.5" />
              <span>{t(COMPANY_INFO.headOffice.address, lang)}</span>
            </p>
            <p className="text-xs text-[#5D6A62]">
              {isAr
                ? 'المبيعات، الاعتمادات الهندسية، طلبات التسعير، وتنسيق المشاريع.'
                : 'Commercial management, technical submittals, BOQ quotations, and client coordination.'}
            </p>
          </Reveal>

          <Reveal delay={0.08} className="p-8 sm:p-10 bg-[#EEEFE9] border border-[#101814]/10 space-y-4">
            <Factory className="w-6 h-6 text-[#064E3B]" />
            <h3 className="text-xl font-bold text-[#101814]">
              {t(COMPANY_INFO.factory.label, lang)}
            </h3>
            <p className="text-sm text-[#435048] leading-relaxed flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#064E3B] shrink-0 mt-0.5" />
              <span>{t(COMPANY_INFO.factory.address, lang)}</span>
            </p>
            <p className="text-xs text-[#5D6A62] font-tabular">
              {isAr
                ? 'منشأة صناعية بمساحة 20,000 م² تضم خطوط الإنتاج ومختبرات الفحص وضبط الجودة.'
                : '20,000 m² industrial plant housing extrusion lines and quality testing laboratories.'}
            </p>
          </Reveal>
        </div>
      </section>

      <FinalCta lang={lang} onNavigate={onNavigate} />
    </div>
  );
}
