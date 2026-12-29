import { ShieldCheck } from 'lucide-react';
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
      label: { en: 'Stage One', ar: 'المرحلة الأولى' },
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
      label: { en: 'Stage Two', ar: 'المرحلة الثانية' },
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
      label: { en: 'Stage Three', ar: 'المرحلة الثالثة' },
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
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#064E3B] mb-2.5">
              {isAr
                ? 'إشراف مجاني على التنفيذ'
                : 'Complimentary On-Site Quality Supervision'}
            </p>
            <h2 className="text-[clamp(1.8rem,3.1vw,2.65rem)] font-bold leading-[1.1] tracking-tight text-[#101814]">
              {isAr
                ? 'اختبار الضغط والإشراف الهندسي عبر ثلاث مراحل.'
                : 'Three-Stage Pressure Testing & Field Supervision.'}
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-[#435048] leading-relaxed max-w-md">
            {isAr
              ? 'تقدم الأنابيب الخضراء خدمة اختبار ضغط وإشراف مجاني على التنفيذ عبر ثلاث مراحل متتابعة لتأهيل المشروع للضمان الشامل.'
              : 'Every qualifying project receives complimentary on-site supervision and pressure testing across three construction milestones.'}
          </p>
        </Reveal>

        {/* Horizontal Editorial Milestone Progression */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {stages.map((stage, idx) => (
            <Reveal
              key={stage.num}
              delay={idx * 0.06}
              className="flex flex-col border-t-2 border-[#064E3B]/25 pt-6 relative group hover:border-[#064E3B] transition-colors"
            >
              <div className="flex items-baseline justify-between gap-3 mb-5">
                <span
                  dir="ltr"
                  className="text-3xl font-bold text-[#064E3B] font-mono font-tabular tracking-tight leading-none"
                >
                  {stage.num}
                </span>
                <span className="text-xs font-medium text-[#5D6A62]">
                  {stage.label[lang]}
                </span>
              </div>
              <h3 className="text-[19px] font-bold text-[#101814] leading-snug tracking-tight">
                {stage.heading[lang]}
              </h3>
              <p className="mt-2.5 text-sm text-[#435048] leading-relaxed">
                {stage.detail[lang]}
              </p>
            </Reveal>
          ))}
        </div>

        {/* Quiet Qualification Line */}
        <div className="mt-12 pt-6 border-t border-[#101814]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-[#101814]">
          <div className="flex items-center gap-2.5 font-medium">
            <ShieldCheck className="w-4 h-4 text-[#064E3B] shrink-0" />
            <span>
              {isAr
                ? 'بعد اجتياز المراحل الثلاثة بنجاح، يُمنح المشروع الضمان الشامل لمدة 15 عاماً.'
                : 'Passing all three pressure tests qualifies the installation for the 15-year comprehensive warranty.'}
            </span>
          </div>
          <span className="text-xs text-[#5D6A62] whitespace-nowrap">
            {isAr ? 'مشمول بدون رسوم إضافية' : 'Included at no extra charge'}
          </span>
        </div>
      </div>
    </section>
  );
}
