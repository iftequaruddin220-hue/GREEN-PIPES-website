import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { PRODUCT_SYSTEMS, t } from '../data/content';
import { Language, RouteState } from '../types/site';
import { buildHash } from '../utils/router';
import {
  EnvironmentType,
  ProjectNeed,
  recommendPipingSystem,
} from '../utils/systemFinder';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

interface SystemSelectorProps {
  lang: Language;
  onNavigate: (route: RouteState) => void;
}

export function SystemSelector({ lang, onNavigate }: SystemSelectorProps) {
  const isAr = lang === 'ar';
  const [need, setNeed] = useState<ProjectNeed>('building-water');
  const [environment, setEnvironment] = useState<EnvironmentType>('internal');

  const needs: { key: ProjectNeed; label: string }[] = [
    {
      key: 'building-water',
      label: isAr ? 'مياه الشرب للمباني السكنية والتجارية' : 'Building Potable Water',
    },
    { key: 'hvac', label: isAr ? 'التدفئة والتبريد المائية (HVAC)' : 'Hydronic Heating & Cooling' },
    { key: 'underground-water', label: isAr ? 'شبكات المياه المدفونة' : 'Underground Water Mains' },
    { key: 'drainage', label: isAr ? 'الصرف الصحي وتصريف المياه' : 'Sewerage & Drainage' },
    { key: 'gas-industrial', label: isAr ? 'شبكات الغاز والصناعة' : 'Gas & Industrial Lines' },
    {
      key: 'mechanical-room',
      label: isAr ? 'غرف الميكانيك والعزل والتوصيل' : 'Mechanical Room & Manifolds',
    },
  ];

  const environments: { key: EnvironmentType; label: string }[] = [
    { key: 'internal', label: isAr ? 'تمديدات داخلية مضغوطة' : 'Internal Pressurized' },
    { key: 'buried', label: isAr ? 'شبكة مدفونة تحت الأرض' : 'Buried Underground' },
    { key: 'manifold', label: isAr ? 'تجميع وتحكم وصمامات' : 'Manifold & Isolation' },
  ];

  const rec = recommendPipingSystem(need, environment);
  const primaryProduct =
    PRODUCT_SYSTEMS.find((p) => p.slug === rec.slug) ?? PRODUCT_SYSTEMS[0];

  return (
    <section className="bg-[#EEEFE9] py-20 lg:py-28 border-t border-[#101814]/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-wider text-[#064E3B] mb-3">
              {isAr ? 'أداة تحديد النظام المناسب' : 'Interactive System Selector'}
            </p>
            <h2 className="text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold leading-[1.1] tracking-tight text-[#101814]">
              {isAr
                ? 'حدّد النظام الأنسب لمشروعك خلال ثوانٍ.'
                : 'Match Your Project Scope to the Right System.'}
            </h2>
            <p className="mt-4 text-[15px] text-[#435048] leading-relaxed max-w-xl">
              {isAr
                ? 'اختر طبيعة التطبيق وبيئة التركيب لعرض نظام الأنابيب الموصى به من منتجات الأنابيب الخضراء الموثقة.'
                : 'Select your application and installation environment to identify the verified Green Pipes system suited to your engineering scope.'}
            </p>

            <div className="mt-8 space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#101814] mb-3">
                  {isAr ? '01. نوع التطبيق' : '01. Project Application'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {needs.map((item) => {
                    const active = need === item.key;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => setNeed(item.key)}
                        aria-pressed={active}
                        className={`text-start px-4 py-3 text-xs sm:text-[13px] font-medium border transition-colors ${
                          active
                            ? 'bg-[#064E3B] text-white border-[#064E3B]'
                            : 'bg-[#F7F8F5] text-[#435048] border-[#101814]/15 hover:border-[#064E3B] hover:text-[#101814]'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#101814] mb-3">
                  {isAr ? '02. بيئة التركيب' : '02. Installation Environment'}
                </p>
                <div className="flex flex-wrap gap-2">
                  {environments.map((env) => {
                    const active = environment === env.key;
                    return (
                      <button
                        key={env.key}
                        type="button"
                        onClick={() => setEnvironment(env.key)}
                        aria-pressed={active}
                        className={`px-4 py-2.5 text-xs sm:text-[13px] font-medium border transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-[#101814] text-white border-[#101814]'
                            : 'bg-[#F7F8F5] text-[#435048] border-[#101814]/15 hover:border-[#101814] hover:text-[#101814]'
                        }`}
                      >
                        {env.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-6">
            <motion.div
              key={`${primaryProduct.slug}-${need}-${environment}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#F7F8F5] border border-[#101814]/15 overflow-hidden"
            >
              <div className="aspect-[16/9] bg-white border-b border-[#101814]/10 p-6 overflow-hidden flex items-center justify-center">
                <SafeImage
                  imageKey={primaryProduct.imageKey}
                  alt={t(primaryProduct.name, lang)}
                  containerClassName="w-full h-full bg-white flex items-center justify-center"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="p-7 sm:p-9 space-y-5">
                <div>
                  <p className="text-xs font-semibold text-[#064E3B] font-tabular mb-2">
                    {isAr ? 'النظام الموصى به' : 'Recommended System'} ·{' '}
                    {primaryProduct.standards.join(' / ')}
                  </p>
                  <h3 className="text-2xl font-bold text-[#101814] leading-snug">
                    {t(primaryProduct.name, lang)}
                  </h3>
                  <p className="mt-3 text-sm text-[#435048] leading-relaxed">
                    {isAr ? rec.reasonAr : rec.reasonEn}
                  </p>
                </div>

                {rec.warrantyEligible && (
                  <div className="flex items-center gap-2.5 text-xs font-medium text-[#064E3B] pt-3 border-t border-[#101814]/10">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>
                      {isAr
                        ? 'مؤهل لاختبار الضغط المجاني من 3 مراحل والضمان الشامل لمدة 15 عاماً.'
                        : 'Eligible for 3-stage complimentary pressure testing & 15-year warranty.'}
                    </span>
                  </div>
                )}

                <div className="pt-4 flex flex-wrap items-center gap-4">
                  <a
                    href={buildHash({
                      page: 'contact',
                      inquiryMode: 'quote',
                      preselectedProduct: primaryProduct.slug,
                    })}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate({
                        page: 'contact',
                        inquiryMode: 'quote',
                        preselectedProduct: primaryProduct.slug,
                      });
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#0A5F49] transition-colors whitespace-nowrap"
                  >
                    <span>
                      {isAr ? 'اطلب تسعير هذا النظام' : 'Quote This System'}
                    </span>
                    <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
                  </a>
                  <a
                    href={buildHash({
                      page: 'product-detail',
                      productSlug: primaryProduct.slug,
                    })}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate({
                        page: 'product-detail',
                        productSlug: primaryProduct.slug,
                      });
                    }}
                    className="text-sm font-semibold text-[#101814] hover:text-[#064E3B] transition-colors whitespace-nowrap"
                  >
                    {isAr ? 'عرض المواصفات' : 'View Datasheet'}
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
