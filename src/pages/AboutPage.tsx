import { ArrowRight, Building2, Factory, MapPin } from 'lucide-react';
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-4">
              <p className="text-xs font-semibold tracking-wider text-[#34D399] mb-4">
                {isAr ? 'القيادة والتأسيس' : 'Founding Leadership'}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                {isAr ? 'رؤية تأسيسية قائمة على الخبرة الوطنية.' : 'Built on Experience & Industrial Commitment.'}
              </h2>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-8 space-y-10">
              <div className="pb-10 border-b border-white/15">
                <p className="text-xs text-[#34D399] font-medium mb-2">
                  {t(COMPANY_INFO.founder.role, lang)}
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold text-white">
                  {t(COMPANY_INFO.founder.name, lang)}
                </h3>
                <p className="mt-4 text-[15.5px] text-white/75 leading-[1.8] max-w-3xl">
                  {t(COMPANY_INFO.founder.bio, lang)}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <p className="text-xs text-[#34D399] font-medium mb-1">
                    {t(COMPANY_INFO.ceo.role, lang)}
                  </p>
                  <h3 className="text-xl font-semibold text-white">
                    {t(COMPANY_INFO.ceo.name, lang)}
                  </h3>
                </div>
                <a
                  href={buildHash({ page: 'manufacturing' })}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: 'manufacturing' });
                  }}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#34D399] hover:text-white transition-colors"
                >
                  <span>{isAr ? 'استكشف مصنع الخرج' : 'Tour Al-Kharj Operations'}</span>
                  <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
                </a>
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
