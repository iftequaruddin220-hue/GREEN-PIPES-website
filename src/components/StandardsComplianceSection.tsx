import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { t } from '../data/content';
import { PPR_STANDARDS, PprStandardGroup } from '../data/pprStandards';
import { Language, RouteState } from '../types/site';
import { buildHash } from '../utils/router';
import { Reveal } from './Reveal';

interface StandardsComplianceSectionProps {
  lang: Language;
  onNavigate: (route: RouteState) => void;
}

export function StandardsComplianceSection({
  lang,
  onNavigate,
}: StandardsComplianceSectionProps) {
  const isAr = lang === 'ar';
  const [activeGroup, setActiveGroup] = useState<PprStandardGroup>('all');

  const counts = useMemo(
    () => ({
      all: PPR_STANDARDS.length,
      piping: PPR_STANDARDS.filter((s) => s.group === 'piping').length,
      welding: PPR_STANDARDS.filter((s) => s.group === 'welding').length,
    }),
    []
  );

  const visibleStandards = useMemo(
    () =>
      activeGroup === 'all'
        ? PPR_STANDARDS
        : PPR_STANDARDS.filter((s) => s.group === activeGroup),
    [activeGroup]
  );

  const filters: { id: PprStandardGroup; label: string; count: number }[] = [
    {
      id: 'all',
      label: isAr ? 'جميع المعايير' : 'All Standards',
      count: counts.all,
    },
    {
      id: 'piping',
      label: isAr ? 'الأنابيب والوصلات' : 'Pipes & Fittings',
      count: counts.piping,
    },
    {
      id: 'welding',
      label: isAr ? 'اللحام والاختبار' : 'Welding & Testing',
      count: counts.welding,
    },
  ];

  const goQuality = (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate({ page: 'quality' });
  };

  return (
    <section
      id="standards"
      aria-label={
        isAr
          ? 'المعايير والمواصفات الهندسية لأنظمة PPR'
          : 'PPR Technical Standards & Specifications'
      }
      className="bg-[#101814] text-white py-14 lg:py-16 scroll-mt-[72px] dark-grid-bg border-y border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 lg:mb-9">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-medium text-[#34D399] mb-2.5 font-tabular">
              {isAr ? (
                <>
                  المواصفات المرجعية —{' '}
                  <span dir="ltr" className="inline-block">
                    DIN · SASO ISO · DVS
                  </span>
                </>
              ) : (
                'Technical Standards — DIN · SASO ISO · DVS'
              )}
            </p>
            <h2 className="text-[clamp(1.75rem,3vw,2.6rem)] font-bold leading-[1.1] rtl:leading-[1.28] tracking-tight text-white [text-wrap:balance]">
              {isAr
                ? 'مصنّعة وفق أدق المعايير الألمانية والسعودية والدولية'
                : 'Engineered to German, Saudi & International Standards.'}
            </h2>
          </Reveal>

          <Reveal delay={0.05}>
            {/* Functional Filter Segmented Control */}
            <div
              role="tablist"
              aria-label={
                isAr ? 'تصفية المعايير الهندسية' : 'Filter technical standards'
              }
              className="inline-flex items-center p-1 bg-white/[0.05] border border-white/12 overflow-x-auto max-w-full"
            >
              {filters.map((filter) => {
                const isActive = activeGroup === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveGroup(filter.id)}
                    className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-[#10B981] text-[#0B110E] font-semibold'
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    <span>{filter.label}</span>
                    <span
                      className={`font-mono font-tabular text-[11px] ${
                        isActive ? 'text-[#0B110E]/75' : 'text-white/40'
                      }`}
                    >
                      {filter.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Hairline-Ruled Architectural Standards Ledger */}
        <div className="border-y border-white/14 divide-y divide-white/10">
          {visibleStandards.map((item) => (
            <motion.div
              key={item.id}
              layout="position"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="group grid grid-cols-1 md:grid-cols-[288px_1fr] lg:grid-cols-12 gap-2.5 md:gap-5 items-start md:items-center py-3 sm:py-[13px] px-2 sm:px-3 hover:bg-white/[0.03] transition-colors duration-150"
            >
              {/* Index */}
              <span className="hidden lg:block lg:col-span-1 text-xs font-mono font-tabular text-white/35 group-hover:text-[#34D399]/80 transition-colors">
                {item.index}
              </span>

              {/* Slanted Emerald Standard Code Plate — outer div follows page dir, inner span stays strictly LTR */}
              <div className="lg:col-span-3 flex items-center gap-3">
                <span className="lg:hidden text-[11px] font-mono font-tabular text-white/40 shrink-0 w-5">
                  {item.index}
                </span>
                <div
                  className={`relative inline-flex items-center justify-start bg-[#077A4B] group-hover:bg-[#0B8F59] text-white font-mono font-bold text-[12px] sm:text-[12.5px] tracking-wide leading-tight min-h-[38px] w-full max-w-[244px] py-2 transition-colors duration-150 ${
                    isAr
                      ? 'pl-7 pr-4 [clip-path:polygon(15px_0,100%_0,100%_100%,0_100%)]'
                      : 'pl-4 pr-7 [clip-path:polygon(0_0,100%_0,calc(100%-15px)_100%,0_100%)]'
                  }`}
                >
                  <span dir="ltr" className="relative z-10 whitespace-nowrap">
                    {item.code}
                  </span>
                </div>
              </div>

              {/* Specification Description */}
              <p className="lg:col-span-6 text-[14px] sm:text-[14.5px] text-white/85 group-hover:text-white leading-snug [text-wrap:pretty] transition-colors">
                {t(item.description, lang)}
              </p>

              {/* Quiet Unboxed Scope Label */}
              <span className="hidden lg:block lg:col-span-2 lg:text-end text-xs font-medium text-[#34D399]/80 whitespace-nowrap">
                {t(item.category, lang)}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Footer Reference Line */}
        <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-white/55">
          <p className="font-tabular">
            {isAr
              ? `عرض ${visibleStandards.length} من أصل ${PPR_STANDARDS.length} معايير مرجعية معتمدة لأنظمة PPR`
              : `Showing ${visibleStandards.length} of ${PPR_STANDARDS.length} referenced PPR manufacturing & welding standards`}
          </p>
          <a
            href={buildHash({ page: 'quality' })}
            onClick={goQuality}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#34D399] hover:text-white transition-colors whitespace-nowrap self-start sm:self-auto"
          >
            <span>
              {isAr ? 'عرض الشهادات الرسمية' : 'View Official Certificates'}
            </span>
            <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
          </a>
        </div>
      </div>
    </section>
  );
}
