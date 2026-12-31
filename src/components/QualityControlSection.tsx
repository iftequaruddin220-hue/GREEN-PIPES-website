import { CheckCircle2, Cpu, FlaskConical, TrendingUp } from 'lucide-react';
import { t } from '../data/content';
import { QC_LAB_TESTS, QC_MANUFACTURING_CONTROLS } from '../data/submittalData';
import { Language } from '../types/site';
import { Reveal } from './Reveal';

interface QualityControlSectionProps {
  lang: Language;
}

export function QualityControlSection({ lang }: QualityControlSectionProps) {
  const isAr = lang === 'ar';

  const lifecycleSteps = [
    {
      num: '01',
      label: { en: 'Raw Material Testing', ar: 'فحص المواد الخام' },
      desc: {
        en: 'Incoming polymer resin verification before production entry.',
        ar: 'التحقق من جودة الخامات البوليمرية قبل دخولها خطوط الإنتاج.',
      },
    },
    {
      num: '02',
      label: { en: 'In-Process Survey', ar: 'مراقبة أثناء الإنتاج' },
      desc: {
        en: 'Continuous extrusion monitoring and real-time ultrasonic checks.',
        ar: 'مراقبة مستمرة لخطوط البثق مع قياسات فورية بالموجات فوق الصوتية.',
      },
    },
    {
      num: '03',
      label: { en: 'Finished Product Testing', ar: 'اختبار المنتج النهائي' },
      desc: {
        en: 'Full compliance check per DIN SASO ISO 15874-2 & 15874-3.',
        ar: 'فحص المطابقة الكامل وفق مواصفات DIN SASO ISO 15874-2 و15874-3.',
      },
    },
    {
      num: '04',
      label: { en: 'Independent Audits', ar: 'اعتمادات ومختبرات مستقلة' },
      desc: {
        en: 'Regular external audits and testing collaborations for constant quality.',
        ar: 'تعاون مستمر وتدقيق دوري مع جهات ومختبرات فحص مستقلة.',
      },
    },
  ];

  return (
    <section
      id="quality-control"
      aria-label={
        isAr ? 'ضبط الجودة ومختبرات الفحص' : 'Quality Control & Assurance Laboratories'
      }
      className="bg-[#EEEFE9] text-[#101814] py-16 lg:py-24 border-y border-[#101814]/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end mb-12">
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-semibold text-[#064E3B] mb-3 font-tabular">
              {isAr ? 'ضمان وضبط الجودة — ISO 9001 · 14001 · 45001' : 'Quality Control & Assurance'}
            </p>
            <h2 className="text-[clamp(1.9rem,3.3vw,2.8rem)] font-bold leading-[1.08] rtl:leading-[1.28] tracking-tight text-[#101814] [text-wrap:balance]">
              {isAr
                ? 'منظومة جودة شاملة من المادة الخام وحتى خدمة ما بعد البيع.'
                : 'Total Quality From Raw Resin to After-Sales Support.'}
            </h2>
          </Reveal>
          <Reveal delay={0.05} className="lg:col-span-6">
            <p className="text-[15px] text-[#435048] leading-[1.78]">
              {isAr
                ? 'نُطبّق نظاماً متكاملاً لضبط وضمان الجودة وفق معايير DIN ISO 9001 و14001 و45001، مع إجراء الاختبارات باستمرار في مختبراتنا وتوثيق جميع النتائج لتتبع الأداء وضمان أعلى درجات الأمان.'
                : 'Our quality management operates in conformity with DIN ISO 9001, 14001, and 45001 — continuously testing inside our own laboratories, archiving every measurement record, and collaborating with independent testing institutes.'}
            </p>
          </Reveal>
        </div>

        {/* 4-Stage QA Lifecycle Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-[#101814]/12 divide-y sm:divide-y-0 lg:divide-x lg:divide-[#101814]/12 rtl:lg:divide-x-reverse mb-12">
          {lifecycleSteps.map((step) => (
            <div
              key={step.num}
              className="py-6 lg:px-6 first:lg:ps-0 last:lg:pe-0 space-y-2"
            >
              <span className="text-xs font-mono font-tabular text-[#064E3B] font-semibold">
                {step.num}
              </span>
              <h3 className="text-base font-bold text-[#101814]">
                {t(step.label, lang)}
              </h3>
              <p className="text-xs sm:text-[13px] text-[#435048] leading-relaxed">
                {t(step.desc, lang)}
              </p>
            </div>
          ))}
        </div>

        {/* Two Architectural Columns: Manufacturing Control & Laboratories */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <Reveal className="bg-white border border-[#101814]/12 p-7 sm:p-9 space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 bg-[#064E3B] text-white flex items-center justify-center shrink-0">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#101814]">
                  {isAr ? 'ضبط الجودة أثناء التصنيع' : 'Quality Control in Manufacturing'}
                </h3>
                <p className="mt-1 text-sm text-[#5D6A62]">
                  {isAr
                    ? 'رقابة آلية دقيقة ترصد وتصحح أي انحراف فوراً'
                    : 'Automated systems detecting and correcting deviations immediately'}
                </p>
              </div>
            </div>

            <ul className="space-y-3.5 pt-4 border-t border-[#101814]/10">
              {QC_MANUFACTURING_CONTROLS.map((item) => (
                <li
                  key={item.en}
                  className="flex items-start gap-3 text-[14.5px] text-[#435048] leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#064E3B] shrink-0 mt-1" />
                  <span>{t(item, lang)}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.06} className="bg-white border border-[#101814]/12 p-7 sm:p-9 space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 bg-[#064E3B] text-white flex items-center justify-center shrink-0">
                <FlaskConical className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#101814]">
                  {isAr ? 'مختبرات الجودة المتطورة' : 'Quality Control Laboratories'}
                </h3>
                <p className="mt-1 text-sm text-[#5D6A62]">
                  {isAr
                    ? 'أجهزة فحص متقدمة للخواص الفيزيائية والكيميائية'
                    : 'Advanced instrumentation for physical and chemical verification'}
                </p>
              </div>
            </div>

            <ul className="space-y-3.5 pt-4 border-t border-[#101814]/10">
              {QC_LAB_TESTS.map((item) => (
                <li
                  key={item.en}
                  className="flex items-start gap-3 text-[14.5px] text-[#435048] leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#064E3B] shrink-0 mt-1" />
                  <span>{t(item, lang)}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Continuous Improvement Strip */}
        <div className="mt-8 p-6 sm:p-7 bg-[#101814] text-white flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="w-10 h-10 bg-[#10B981]/20 text-[#34D399] flex items-center justify-center shrink-0">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm sm:text-base font-bold text-white">
              {isAr ? 'التحسين المستمر للجودة' : 'Continuous Quality Improvement'}
            </h3>
            <p className="text-xs sm:text-sm text-white/75 leading-relaxed max-w-4xl">
              {isAr
                ? 'نلتزم بتطوير أنظمتنا وتقنياتنا وبرامج تدريب كوادرنا باستمرار لرفع الكفاءة التشغيلية وجودة المنتجات بما يفوق تطلعات العملاء.'
                : 'We continually upgrade our systems, technologies, and staff training programs so every team member contributes to exceeding customer expectations and elevating operational quality.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
