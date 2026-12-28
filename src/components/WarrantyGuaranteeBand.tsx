import { ArrowRight, Check } from 'lucide-react';
import { CATALOGUE_BADGES, SITE_IMAGES } from '../data/assets';
import { COMPANY_INFO, t } from '../data/content';
import { Language, RouteState } from '../types/site';
import { buildHash } from '../utils/router';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

interface WarrantyGuaranteeBandProps {
  lang: Language;
  onNavigate: (route: RouteState) => void;
}

function SaudiFlagIcon() {
  return (
    <svg
      viewBox="0 0 24 16"
      className="w-5 h-3.5 rounded-[2px] shrink-0 border border-[#101814]/10"
      aria-hidden="true"
    >
      <rect width="24" height="16" fill="#006C35" />
      <rect x="4" y="11" width="16" height="1.3" rx="0.6" fill="#FFFFFF" />
      <circle cx="19" cy="11.6" r="0.9" fill="#FFFFFF" />
      <path d="M5 6.8h14M6.5 4.8h11M8 8.7h8" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function GermanyFlagIcon() {
  return (
    <svg
      viewBox="0 0 24 16"
      className="w-5 h-3.5 rounded-[2px] shrink-0 border border-[#101814]/10"
      aria-hidden="true"
    >
      <rect width="24" height="5.34" y="0" fill="#111111" />
      <rect width="24" height="5.34" y="5.33" fill="#DD0000" />
      <rect width="24" height="5.34" y="10.66" fill="#FFCE00" />
    </svg>
  );
}

export function WarrantyGuaranteeBand({ lang, onNavigate }: WarrantyGuaranteeBandProps) {
  const isAr = lang === 'ar';

  const coverageItems = [
    {
      code: '01',
      title: {
        en: 'Technical Inspection Services',
        ar: 'خدمات الفحص الفني الميداني',
      },
      detail: {
        en: 'Supervised diagnostic visits to verify network integrity across approved claims.',
        ar: 'زيارات فحص فنية معتمدة للتحقق من سلامة الشبكة ومعالجة أي مطالبة مشمولة بالضمان.',
      },
    },
    {
      code: '02',
      title: {
        en: 'Tile Removal & Reinstallation',
        ar: 'إزالة وإعادة تركيب البلاط',
      },
      detail: {
        en: 'Approved restoration covering surface removal and reinstallation during warranty repairs.',
        ar: 'تغطية معتمدة لأعمال إزالة وإعادة تركيب البلاط المرتبطة بحالات الإصلاح والاستبدال.',
      },
    },
    {
      code: '03',
      title: {
        en: 'Replacement Supply & Installation',
        ar: 'توريد وتركيب المنتجات البديلة',
      },
      detail: {
        en: 'Genuine Green Pipes components supplied and fitted under written warranty terms.',
        ar: 'توريد وتركيب منتجات بديلة أصلية من الأنابيب الخضراء وفق شروط وأحكام الضمان المعتمدة.',
      },
    },
  ];

  const go = (e: React.MouseEvent, route: RouteState) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <section
      id="warranty-guarantee"
      aria-label={isAr ? 'الضمان الشامل لمدة 15 عاماً والاعتمادات الرسمية' : '15-Year Comprehensive Warranty & Official Credentials'}
      className="bg-[#F7F8F5] py-16 lg:py-24 scroll-mt-[84px]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Official PDF-Inspired 15-Year Warranty & Credentials Showcase Panel */}
        <Reveal>
          <div className="bg-white border border-[#101814]/12 border-t-2 border-t-[#064E3B] shadow-[0_20px_50px_-30px_rgba(16,24,20,0.16)] overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              {/* Left: Real Green Pipes Product Collage (Extracted from Official PDF p.1) */}
              <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex items-center justify-center bg-white">
                <SafeImage
                  src={SITE_IMAGES.hero}
                  alt={
                    isAr
                      ? 'تشكيلة منتجات الأنابيب الخضراء الأصلية من المواسير والمحابس والوصلات النحاسية'
                      : 'Authentic Green Pipes PPR and UV-resistant black pipes, red-handled valves, ball valve, and brass threaded fittings'
                  }
                  containerClassName="w-full max-w-[560px] aspect-[4/3] bg-white flex items-center justify-center"
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Right: SASO + Iconic 15-YEAR Lockup + WRAS / ISO / Saudi Made + Origin Statements */}
              <div
                dir="ltr"
                className="lg:col-span-6 px-6 sm:px-10 lg:px-14 pb-10 pt-2 lg:py-12 flex flex-col items-center justify-center gap-8 border-t lg:border-t-0 lg:border-s border-[#101814]/8"
              >
                {/* Top Row: SASO Quality Mark & 15-Year Comprehensive Warranty */}
                <div className="w-full max-w-[520px] grid grid-cols-12 gap-5 sm:gap-8 items-center justify-items-center">
                  <div className="col-span-5 flex items-center justify-center">
                    <SafeImage
                      src={CATALOGUE_BADGES.saso}
                      alt="SASO Quality Mark"
                      containerClassName="w-full max-w-[165px] h-[190px] sm:h-[225px] bg-white flex items-center justify-center"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="col-span-7 flex items-center justify-center">
                    <SafeImage
                      src={CATALOGUE_BADGES.warranty15}
                      alt={
                        isAr
                          ? 'ضمان شامل لمدة 15 عاماً من الأنابيب الخضراء'
                          : '15-Year Comprehensive Warranty Mark — Green Pipes'
                      }
                      containerClassName="w-full max-w-[260px] h-[190px] sm:h-[225px] bg-white flex items-center justify-center"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>

                {/* Middle Row: WRAS · ISO 9001/14001/45001 · Saudi Made */}
                <div className="w-full max-w-[540px] grid grid-cols-3 gap-4 sm:gap-6 items-center pt-5 border-t border-[#101814]/8">
                  <div className="flex items-center justify-center">
                    <SafeImage
                      src={CATALOGUE_BADGES.wras}
                      alt="WRAS Approved Product"
                      containerClassName="w-full h-14 sm:h-16 bg-white flex items-center justify-center"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex items-center justify-center">
                    <SafeImage
                      src={CATALOGUE_BADGES.iso}
                      alt="ISO 9001, 14001, 45001 Certified"
                      containerClassName="w-full h-14 sm:h-16 bg-white flex items-center justify-center"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex items-center justify-center">
                    <SafeImage
                      src={CATALOGUE_BADGES.saudiMade}
                      alt="Saudi Made"
                      containerClassName="w-full h-14 sm:h-16 bg-white flex items-center justify-center"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>

                {/* Bottom Statements: Saudi Made · German Technology + Government Projects Approved */}
                <div
                  dir={isAr ? 'rtl' : 'ltr'}
                  className="w-full max-w-[540px] flex flex-col items-center gap-2.5 text-center"
                >
                  <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm sm:text-base font-bold text-[#101814]">
                    <span className="inline-flex items-center gap-2 whitespace-nowrap">
                      <SaudiFlagIcon />
                      <span>{isAr ? 'صناعة سعودية' : 'Saudi Made'}</span>
                    </span>
                    <span className="hidden sm:inline text-[#101814]/25" aria-hidden="true">
                      ·
                    </span>
                    <span className="inline-flex items-center gap-2 whitespace-nowrap">
                      <GermanyFlagIcon />
                      <span>{isAr ? 'بتقنية ألمانية' : 'German Technology'}</span>
                    </span>
                  </div>
                  <p className="text-sm sm:text-[17px] font-bold text-[#008B47] tracking-tight">
                    {isAr
                      ? 'منتج معتمد لدى المشاريع الحكومية'
                      : 'Approved Product for Government Projects'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Written Protection Summary & 3-Pillar Coverage Ledger */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <Reveal className="lg:col-span-4 space-y-3">
            <h2 className="text-2xl sm:text-[1.75rem] font-bold leading-snug text-[#101814]">
              {isAr
                ? 'حماية حقيقية تمتد لما هو أبعد من المنتج.'
                : 'Written Protection Beyond the Pipe.'}
            </h2>
            <p className="text-sm text-[#435048] leading-relaxed">
              {isAr
                ? 'بمجرد اجتياز المشروع لاختبارات الضغط المجانية الثلاثة تحت إشراف فريقنا الفني، يصبح النظام مؤهلاً لشهادة الضمان الشامل لمدة 15 عاماً.'
                : 'Once a project passes all three complimentary supervised pressure tests, eligible systems qualify for our written 15-year comprehensive warranty.'}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-5">
              <a
                href={buildHash({ page: 'quality' })}
                onClick={(e) => go(e, { page: 'quality' })}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#064E3B] hover:text-[#10B981] transition-colors whitespace-nowrap"
              >
                <span>{isAr ? 'استعراض شروط الضمان' : 'Review Warranty Terms'}</span>
                <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
              </a>
              <a
                href={buildHash({ page: 'contact', inquiryMode: 'general' })}
                onClick={(e) => go(e, { page: 'contact', inquiryMode: 'general' })}
                className="text-xs font-medium text-[#5D6A62] hover:text-[#101814] transition-colors whitespace-nowrap"
              >
                {isAr ? 'جدولة اختبار ضغط' : 'Schedule Pressure Test'}
              </a>
            </div>
          </Reveal>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {coverageItems.map((item, idx) => (
              <Reveal
                key={item.code}
                delay={0.06 + idx * 0.05}
                className="pt-5 border-t border-[#101814]/15"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono text-[#064E3B] font-tabular">
                    {item.code}.
                  </span>
                  <Check className="w-3.5 h-3.5 text-[#008B47]" />
                </div>
                <h3 className="text-[15.5px] font-bold text-[#101814] leading-snug">
                  {t(item.title, lang)}
                </h3>
                <p className="mt-2 text-xs sm:text-[13px] text-[#435048] leading-relaxed">
                  {t(item.detail, lang)}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal
          delay={0.18}
          className="mt-8 p-5 sm:px-6 bg-[#101814] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
        >
          <span className="text-white/80">
            {isAr
              ? 'مدعوم مباشرة من مصنع الخرج (20,000 م²) والمقر الرئيسي بالرياض'
              : 'Backed directly by our 20,000 m² Al-Kharj Plant & Riyadh HQ'}
          </span>
          <a
            href={`mailto:${COMPANY_INFO.email}`}
            dir="ltr"
            className="font-mono text-[#34D399] hover:text-white transition-colors whitespace-nowrap"
          >
            {COMPANY_INFO.email}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
