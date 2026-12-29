import { ArrowRight, Info, ShieldCheck } from 'lucide-react';
import { CATALOGUE_BADGES } from '../data/assets';
import { Language, RouteState } from '../types/site';
import { buildHash } from '../utils/router';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

interface CatalogueWarrantySectionProps {
  lang: Language;
  onNavigate: (route: RouteState) => void;
}

export function CatalogueWarrantySection({ lang, onNavigate }: CatalogueWarrantySectionProps) {
  const isAr = lang === 'ar';

  const benefits = [
    {
      num: '01',
      title: { en: 'Inspection', ar: 'الكشف' },
      desc: {
        en: 'Technical inspection of the network for qualifying warranty claims.',
        ar: 'الكشف الفني على الشبكة للحالات المشمولة بالضمان.',
      },
    },
    {
      num: '02',
      title: { en: 'Tile Removal', ar: 'فك البلاط' },
      desc: {
        en: 'Tile removal work required to access affected piping.',
        ar: 'أعمال فك البلاط اللازمة للوصول إلى موضع الإصلاح.',
      },
    },
    {
      num: '03',
      title: { en: 'Product Supply', ar: 'توريد المنتجات' },
      desc: {
        en: 'Replacement Green Pipes products supplied under warranty terms.',
        ar: 'توريد المنتجات البديلة وفق شروط الضمان الشامل.',
      },
    },
    {
      num: '04',
      title: { en: 'Product Installation', ar: 'تركيب المنتجات' },
      desc: {
        en: 'Installation of replacement products with no financial charges to the customer under the described comprehensive warranty conditions.',
        ar: 'تركيب المنتجات البديلة دون أن يتحمل العميل أي مبالغ مالية ضمن شروط الضمان الشامل الموصوفة.',
      },
    },
  ];

  return (
    <section className="bg-[#101814] text-white py-16 lg:py-24 dark-grid-bg">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <Reveal className="lg:col-span-5 flex flex-col items-start gap-5">
            <div className="flex flex-col sm:flex-row sm:items-center gap-5 w-full">
              <div className="bg-white p-3 border border-white/20 shadow-[0_14px_34px_-14px_rgba(0,0,0,0.55)] shrink-0 w-[112px] h-[112px] sm:w-[126px] sm:h-[126px] flex items-center justify-center">
                <SafeImage
                  src={CATALOGUE_BADGES.warranty15}
                  alt={
                    isAr
                      ? 'ضمان شامل لمدة 15 عاماً من الأنابيب الخضراء'
                      : '15-Year Comprehensive Warranty Mark'
                  }
                  containerClassName="w-full h-full bg-white flex items-center justify-center"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="space-y-2.5 min-w-0">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#34D399]">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>{isAr ? 'ضمان شامل لمدة 15 عاماً' : 'Written Warranty Coverage'}</span>
                </div>
                <h2 className="text-[clamp(1.75rem,3vw,2.45rem)] font-bold text-white leading-[1.1] tracking-tight">
                  {isAr ? 'الضمان الشامل لمدة 15 عاماً.' : '15-Year Comprehensive Warranty.'}
                </h2>
              </div>
            </div>

            <p className="text-sm sm:text-[15px] text-white/80 leading-relaxed max-w-xl">
              {isAr
                ? 'يشمل الضمان الكشف وفك البلاط وتوريد المنتجات وتركيبها دون أن يتحمل العميل أي مبالغ مالية ضمن شروط الضمان الشامل المعتمدة.'
                : 'Covers inspection, tile removal, product supply, and product installation with no financial charges to the customer under the described comprehensive warranty conditions.'}
            </p>

            <div className="w-full p-4 bg-white/[0.04] border border-white/12 border-s-2 border-s-[#10B981] flex items-start gap-3 text-xs sm:text-[13px] text-white/85 leading-relaxed">
              <Info className="w-4 h-4 text-[#34D399] shrink-0 mt-0.5" />
              <p>
                {isAr
                  ? 'شرط الاستحقاق: يُمنح الضمان الشامل للعميل فقط بعد أن يجتاز المشروع اختبارات الضغط الثلاثة بنجاح. لا يُقصد بهذا تغطية غير مشروطة لكل منتج منفرد.'
                  : 'Qualification Condition: The comprehensive warranty is granted only after the project successfully passes all three pressure tests. It does not imply unconditional warranty coverage for every individual product.'}
              </p>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-4">
              <a
                href={buildHash({
                  page: 'contact',
                  inquiryMode: 'general',
                  preselectedProduct: 'warranty-info',
                })}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({
                    page: 'contact',
                    inquiryMode: 'general',
                    preselectedProduct: 'warranty-info',
                  });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#10B981] text-[#0B110E] text-sm font-semibold hover:bg-[#34D399] transition-colors whitespace-nowrap"
              >
                <span>{isAr ? 'طلب معلومات الضمان' : 'Request Warranty Information'}</span>
                <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
              </a>
            </div>
          </Reveal>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch">
            {benefits.map((item, idx) => (
              <Reveal
                key={item.num}
                delay={idx * 0.05}
                className="p-6 border border-white/15 bg-white/[0.03] hover:border-[#34D399]/40 transition-colors flex flex-col justify-start min-h-[178px] h-full"
              >
                <span
                  dir="ltr"
                  className="text-xs font-mono font-semibold text-[#34D399] font-tabular inline-block mb-5"
                >
                  {item.num}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-white leading-snug">{item.title[lang]}</h3>
                  <p className="mt-2.5 text-sm text-white/70 leading-relaxed">{item.desc[lang]}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
