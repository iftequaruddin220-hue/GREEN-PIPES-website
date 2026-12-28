import { ArrowRight, Check, Wrench } from 'lucide-react';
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
    <div className="border border-[#101814]/15 bg-[#101814] text-white overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-5 bg-white p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-e border-[#101814]/12">
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#101814]/10 text-[11px] font-semibold">
            <span className="text-[#064E3B] font-mono">
              {isAr ? 'الفئة F · تصنيع خاص' : 'Section F · Made to Order'}
            </span>
            <span className="text-[#5D6A62]">
              {isAr ? 'صور حقيقية من الكتالوج' : 'Official Catalogue Photos'}
            </span>
          </div>

          <div className="my-5 space-y-4">
            <div className="bg-white border border-[#101814]/8 p-3">
              <SafeImage
                src={manifolds[1].src}
                alt={t(manifolds[1].label, lang)}
                containerClassName="w-full h-32 sm:h-36 bg-white flex items-center justify-center"
                className="w-full h-full object-contain"
              />
              <p className="mt-2 text-center text-[11px] font-medium text-[#5D6A62]">
                {t(manifolds[1].label, lang)}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[manifolds[0], manifolds[2]].map((item) => (
                <div key={item.src} className="bg-white border border-[#101814]/8 p-2.5">
                  <SafeImage
                    src={item.src}
                    alt={t(item.label, lang)}
                    containerClassName="w-full h-28 bg-white flex items-center justify-center"
                    className="w-full h-full object-contain"
                  />
                  <p className="mt-1.5 text-center text-[10.5px] font-medium text-[#5D6A62] leading-snug">
                    {t(item.label, lang)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <p className="text-[11px] text-[#5D6A62] text-center">
            {isAr
              ? 'تصميم وتنفيذ حسب متطلبات المشروع ومخططات السباكة'
              : 'Engineered and welded per project plumbing drawings'}
          </p>
        </div>

        <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#34D399] mb-3">
              <Wrench className="w-4 h-4 shrink-0" />
              <span>{isAr ? 'خدمة هندسية مخصصة' : 'Custom Fabrication Service'}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
              {t(CUSTOM_MANIFOLDS_INFO.title, lang)}
            </h3>
            <p className="mt-2 text-sm sm:text-base text-[#34D399]/90 font-medium">
              {t(CUSTOM_MANIFOLDS_INFO.subtitle, lang)}
            </p>
            <p className="mt-4 text-sm sm:text-[15px] text-white/75 leading-relaxed max-w-2xl">
              {t(CUSTOM_MANIFOLDS_INFO.description, lang)}
            </p>

            <ul className="mt-6 space-y-2.5">
              {CUSTOM_MANIFOLDS_INFO.highlights.map((point) => (
                <li key={point.en} className="flex items-start gap-2.5 text-sm text-white/85">
                  <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>{t(point, lang)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 pt-6 border-t border-white/12 flex flex-wrap items-center justify-between gap-4">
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
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#10B981] text-[#0B110E] text-sm font-semibold hover:bg-[#34D399] transition-colors whitespace-nowrap"
            >
              <span>{isAr ? 'طلب تصنيع شبكة مخصصة' : 'Request Custom Manifold'}</span>
              <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
            </a>
            <span className="text-xs text-white/55 font-mono">
              {isAr
                ? `التسعير حسب المواصفات · مرجع الكتالوج: صفحة ${CUSTOM_MANIFOLDS_INFO.sourcePage}`
                : `Quoted per specification · PDF ref: p. ${CUSTOM_MANIFOLDS_INFO.sourcePage}`}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
