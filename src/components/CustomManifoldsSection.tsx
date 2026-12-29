import { ArrowRight, Check } from 'lucide-react';
import { MANIFOLD_IMAGES } from '../data/assets';
import { CUSTOM_MANIFOLDS_INFO } from '../data/productCatalogue';
import { t } from '../data/content';
import { Language, RouteState } from '../types/site';
import { buildHash } from '../utils/router';
import { SafeImage } from './SafeImage';

interface CustomManifoldsSectionProps {
  lang: Language;
  onNavigate: (route: RouteState) => void;
}

export function CustomManifoldsSection({ lang, onNavigate }: CustomManifoldsSectionProps) {
  const isAr = lang === 'ar';

  const manifolds = [
    {
      src: MANIFOLD_IMAGES.compactBlack,
      label: { en: 'Compact UV-Resistant Manifold', ar: 'شبكة توزيع مقاومة للأشعة' },
    },
    {
      src: MANIFOLD_IMAGES.multiPortBlack,
      label: { en: 'Multi-Outlet Black Header', ar: 'بطارية توزيع سوداء متعددة المخارج' },
    },
    {
      src: MANIFOLD_IMAGES.greenPpr,
      label: { en: 'Green PPR Valve Manifold', ar: 'شبكة توزيع PPR خضراء بالمحابس' },
    },
  ];

  return (
    <div className="border border-[#101814]/15 bg-[#0F1814] text-white overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Seamless Studio Showcase Column */}
        <div className="lg:col-span-6 bg-[radial-gradient(circle_at_50%_40%,#FFFFFF_0%,#F2F4EF_100%)] p-7 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-e border-[#101814]/10">
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#101814]/10 text-[11.5px]">
            <span className="font-semibold text-[#064E3B]">
              {isAr ? 'الفئة F · تصنيع حسب الطلب' : 'Made to Order Fabrication'}
            </span>
            <span className="text-[#5D6A62]">
              {isAr ? 'نماذج منفذة فعلياً' : 'Factory Assemblies'}
            </span>
          </div>

          <div className="my-6 flex flex-col gap-6">
            <figure className="text-center">
              <SafeImage
                src={manifolds[1].src}
                alt={t(manifolds[1].label, lang)}
                containerClassName="w-full h-44 sm:h-48 bg-transparent flex items-center justify-center"
                className="w-full h-full object-contain mix-blend-multiply"
              />
              <figcaption className="mt-2 text-xs font-medium text-[#435048]">
                {t(manifolds[1].label, lang)}
              </figcaption>
            </figure>

            <div className="grid grid-cols-2 gap-6 pt-5 border-t border-[#101814]/10">
              {[manifolds[0], manifolds[2]].map((item) => (
                <figure key={item.src} className="text-center">
                  <SafeImage
                    src={item.src}
                    alt={t(item.label, lang)}
                    containerClassName="w-full h-28 sm:h-32 bg-transparent flex items-center justify-center"
                    className="w-full h-full object-contain mix-blend-multiply"
                  />
                  <figcaption className="mt-2 text-[11.5px] font-medium text-[#435048] leading-snug">
                    {t(item.label, lang)}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <p className="text-[11.5px] text-[#5D6A62] text-center pt-4 border-t border-[#101814]/8">
            {isAr
              ? 'تصميم وتنفيذ حسب متطلبات المشروع ومخططات السباكة'
              : 'Engineered and welded per approved project plumbing drawings'}
          </p>
        </div>

        {/* Editorial Specification Brief Column */}
        <div className="lg:col-span-6 p-8 sm:p-11 lg:p-14 flex flex-col justify-between dark-grid-bg">
          <div>
            <p className="text-xs font-semibold text-[#34D399] mb-3">
              {isAr ? 'خدمة هندسية مخصصة' : 'Custom Fabrication Service'}
            </p>
            <h2 className="text-[clamp(1.75rem,2.8vw,2.45rem)] font-bold text-white leading-[1.12] tracking-tight">
              {t(CUSTOM_MANIFOLDS_INFO.title, lang)}
            </h2>
            <p className="mt-3 text-[15px] text-[#34D399]/90 font-medium leading-relaxed">
              {t(CUSTOM_MANIFOLDS_INFO.subtitle, lang)}
            </p>
            <p className="mt-4 text-sm sm:text-[15px] text-white/75 leading-relaxed max-w-xl">
              {t(CUSTOM_MANIFOLDS_INFO.description, lang)}
            </p>

            <ul className="mt-7 space-y-3 border-t border-white/12 pt-6">
              {CUSTOM_MANIFOLDS_INFO.highlights.map((point) => (
                <li key={point.en} className="flex items-start gap-3 text-sm text-white/85">
                  <Check className="w-4 h-4 text-[#34D399] shrink-0 mt-0.5" />
                  <span>{t(point, lang)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-9 pt-6 border-t border-white/12 flex flex-wrap items-center justify-between gap-4">
            <a
              href={buildHash({
                page: 'contact',
                inquiryMode: 'quote',
                preselectedProduct: 'custom-manifolds',
              })}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({
                  page: 'contact',
                  inquiryMode: 'quote',
                  preselectedProduct: 'custom-manifolds',
                });
              }}
              className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#10B981] text-[#0B110E] text-sm font-semibold hover:bg-[#34D399] transition-colors whitespace-nowrap"
            >
              <span>{isAr ? 'طلب تصنيع شبكة مخصصة' : 'Request Custom Manifold'}</span>
              <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
            </a>
            <span className="text-xs text-white/55">
              {isAr ? 'التسعير حسب المواصفات' : 'Quoted per project specification'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
