import { ArrowRight, Check, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO, t } from '../data/content';
import { Language, RouteState } from '../types/site';
import { buildHash } from '../utils/router';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

interface WarrantyGuaranteeBandProps {
  lang: Language;
  onNavigate: (route: RouteState) => void;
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
    <section className="bg-[#F7F8F5] py-20 lg:py-28">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Editorial Anchor: Monumental 15-Year Warranty */}
          <Reveal className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#064E3B] mb-6">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>
                  {isAr ? 'الضمان الشامل وخدمة ما بعد البيع' : 'The Green Pipes Guarantee'}
                </span>
              </div>

              <div className="flex items-end gap-4 pb-8 border-b border-[#101814]/12">
                <span
                  dir="ltr"
                  className="text-[clamp(4.5rem,9vw,7.25rem)] font-extrabold leading-[0.86] tracking-tight text-[#064E3B] font-tabular"
                >
                  15
                </span>
                <div className="pb-2">
                  <p className="text-lg sm:text-xl font-bold text-[#101814] leading-tight">
                    {isAr ? 'عاماً' : 'Years'}
                  </p>
                  <p className="text-xs sm:text-[13px] text-[#5D6A62]">
                    {isAr ? 'ضمان مكتوب وشامل' : 'Comprehensive Coverage'}
                  </p>
                </div>
              </div>

              <h2 className="mt-8 text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.12] tracking-tight text-[#101814]">
                {isAr
                  ? 'حماية حقيقية تمتد لما هو أبعد من المنتج.'
                  : 'Written Protection That Covers More Than the Pipe.'}
              </h2>

              <p className="mt-4 text-[15px] text-[#435048] leading-[1.72] max-w-md">
                {isAr
                  ? 'بمجرد اجتياز المشروع لاختبارات الضغط المجانية الثلاثة تحت إشراف فريقنا الفني، يصبح النظام مؤهلاً للحصول على شهادة ضمان شاملة وموثّقة من شركة ومصنع الأنابيب الخضراء.'
                  : 'Upon passing all three complimentary pressure tests under Green Pipes supervision, eligible piping systems receive written warranty protection backed directly by our Saudi manufacturing headquarters.'}
              </p>
            </div>

            <div className="mt-10 pt-6 border-t border-[#101814]/12 flex flex-wrap items-center justify-between gap-4">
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

          {/* Right Column: Architectural Photography + 3-Pillar Coverage Ledger */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <Reveal delay={0.08}>
              <div className="aspect-[16/9] max-h-[360px] w-full overflow-hidden border border-[#101814]/10 bg-[#101814] group">
                <SafeImage
                  imageKey="infrastructure"
                  alt={
                    isAr
                      ? 'تمديدات أنابيب PPR الخضراء داخل غرفة ميكانيك حديثة'
                      : 'Precision-installed green PPR pressurized water distribution system inside a modern mechanical corridor'
                  }
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-7">
              {coverageItems.map((item, idx) => (
                <Reveal
                  key={item.code}
                  delay={0.1 + idx * 0.06}
                  className="pt-5 border-t border-[#101814]/18 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-mono text-[#064E3B] font-tabular">
                        {item.code}.
                      </span>
                      <Check className="w-3.5 h-3.5 text-[#10B981]" />
                    </div>
                    <h3 className="text-[15.5px] font-bold text-[#101814] leading-snug">
                      {t(item.title, lang)}
                    </h3>
                    <p className="mt-2 text-xs sm:text-[13px] text-[#435048] leading-relaxed">
                      {t(item.detail, lang)}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal
              delay={0.22}
              className="p-5 sm:px-6 bg-[#101814] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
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
        </div>
      </div>
    </section>
  );
}
