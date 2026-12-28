import { CheckCircle2, ClipboardCheck } from 'lucide-react';
import { Language } from '../types/site';
import { Reveal } from './Reveal';

interface TestingSupervisionSectionProps {
  lang: Language;
}

export function TestingSupervisionSection({ lang }: TestingSupervisionSectionProps) {
  const isAr = lang === 'ar';

  const stages = [
    {
      num: '01',
      title: { en: 'Stage 1', ar: 'المرحلة الأولى' },
      heading: {
        en: 'Pipes & Fittings Before Plastering',
        ar: 'بعد تركيب المواسير والوصلات وقبل اللياسة',
      },
      detail: {
        en: 'Performed immediately after installation of pipes and fittings, before plastering work begins.',
        ar: 'بعد الانتهاء من تركيب المواسير والوصلات وقبل اللياسة.',
      },
    },
    {
      num: '02',
      title: { en: 'Stage 2', ar: 'المرحلة الثانية' },
      heading: {
        en: 'Tank Network Before Floor Covering',
        ar: 'بعد تركيب شبكة الخزان وقبل الدفان',
      },
      detail: {
        en: 'Performed after installation of the tank network (manifold), before floor covering or backfilling.',
        ar: 'بعد الانتهاء من تركيب شبكة الخزان (البطارية) وقبل مرحلة دفان السطح.',
      },
    },
    {
      num: '03',
      title: { en: 'Stage 3', ar: 'المرحلة الثالثة' },
      heading: {
        en: 'Post-Finishing Before Mixers',
        ar: 'بعد التشطيبات وقبل تركيب الخلاطات',
      },
      detail: {
        en: 'Performed after finishing work is complete, before installing mixers and final sanitary fixtures.',
        ar: 'بعد الانتهاء من التشطيبات وقبل تركيب الخلاطات.',
      },
    },
  ];

  return (
    <section className="bg-[#EEEFE9] border-t border-[#101814]/10 py-16 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#064E3B] mb-3">
              <ClipboardCheck className="w-4 h-4 shrink-0" />
              <span>
                {isAr
                  ? 'إشراف مجاني على التنفيذ في جميع المراحل الثلاثة'
                  : 'Complimentary On-Site Supervision Across All Three Stages'}
              </span>
            </div>
            <h2 className="text-[clamp(1.8rem,3.2vw,2.75rem)] font-bold leading-[1.12] tracking-tight text-[#101814]">
              {isAr
                ? 'الإشراف الهندسي واختبار الضغط المجاني.'
                : 'Complimentary Engineering Supervision & Pressure Testing.'}
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-[#435048] leading-relaxed max-w-md">
            {isAr
              ? 'وفق الكتالوج الرسمي، تقدم الأنابيب الخضراء خدمة اختبار ضغط وإشراف مجاني على التنفيذ عبر ثلاث مراحل متتابعة، وبعد إكمال المراحل الثلاثة يُمنح العميل الضمان الشامل.'
              : 'As described in the official catalogue, Green Pipes provides complimentary supervision and testing across all three stages. Once all three stages are successfully passed, the customer qualifies for the comprehensive warranty.'}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {stages.map((stage, idx) => (
            <Reveal
              key={stage.num}
              delay={idx * 0.06}
              className="bg-[#F7F8F5] border border-[#101814]/12 p-7 flex flex-col justify-between relative"
            >
              <div>
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#101814]/10 mb-5">
                  <span
                    dir="ltr"
                    className="text-2xl font-extrabold text-[#064E3B] font-mono font-tabular inline-block"
                  >
                    {stage.num}
                  </span>
                  <span className="text-xs font-semibold text-[#5D6A62]">
                    {stage.title[lang]}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#101814] leading-snug">
                  {stage.heading[lang]}
                </h3>
                <p className="mt-2.5 text-sm text-[#435048] leading-relaxed">
                  {stage.detail[lang]}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#101814]/8 flex items-center gap-2 text-xs font-semibold text-[#064E3B]">
                <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                <span>
                  {isAr ? 'إشراف مجاني على التنفيذ' : 'Complimentary supervision included'}
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 px-6 py-4 bg-[#064E3B] text-white text-sm font-medium flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span>
            {isAr
              ? 'بعد إكمال المراحل الثلاثة بنجاح يُمنح العميل الضمان الشامل لمدة 15 عاماً.'
              : 'Upon successful completion of all three pressure test stages, the project qualifies for the 15-year comprehensive warranty.'}
          </span>
          <span className="text-xs text-[#34D399] font-mono whitespace-nowrap">
            {isAr ? 'مرجع الكتالوج: صفحة 5' : 'PDF ref: p. 5'}
          </span>
        </div>
      </div>
    </section>
  );
}
