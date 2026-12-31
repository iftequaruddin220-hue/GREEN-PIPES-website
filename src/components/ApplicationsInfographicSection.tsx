import { HelpCircle } from 'lucide-react';
import { t } from '../data/content';
import { PPR_WHY_WHEN_WHERE } from '../data/submittalData';
import { Language } from '../types/site';
import { Reveal } from './Reveal';

interface ApplicationsInfographicSectionProps {
  lang: Language;
}

export function ApplicationsInfographicSection({
  lang,
}: ApplicationsInfographicSectionProps) {
  const isAr = lang === 'ar';

  return (
    <>
      {/* 8 Fields of Application + Why / When / Where (Submittal p. 11) */}
      <section
        id="ppr-fields-of-application"
        aria-label={isAr ? 'مجالات تطبيق أنابيب PPR' : 'PPR Fields of Application'}
        className="bg-[#101814] text-white py-20 lg:py-24 dark-grid-bg border-y border-white/10 scroll-mt-24"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-3xl mb-12">
            <p className="text-xs font-medium text-[#34D399] mb-3 font-tabular">
              {isAr ? 'مجالات التطبيق الهندسية' : 'Fields of Application'}
            </p>
            <h2 className="text-[clamp(1.9rem,3.4vw,2.85rem)] font-bold leading-[1.1] rtl:leading-[1.28] tracking-tight text-white [text-wrap:balance]">
              {isAr
                ? 'ثمانية قطاعات حيوية تعتمد على أنظمة PPR.'
                : 'Eight Core Sectors Powered by PPR Piping.'}
            </h2>
          </Reveal>

          {/* Fields of Application Infographic (WebP) */}
          <Reveal className="mb-14">
            <div className="bg-white border border-white/20 p-4 sm:p-6 lg:p-8 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.45)]">
              <img
                src="/assets/submittal/fields-of-application.webp"
                width={1277}
                height={833}
                loading="lazy"
                decoding="async"
                alt={
                  isAr
                    ? 'إنفوجرافيك مجالات تطبيق أنابيب PPR: مياه الشرب، المسابح، الري والزراعة، إطفاء الحريق، الصناعات الكيميائية، المباني الصناعية، التدفئة الأرضية، والبنية التحتية'
                    : 'Fields of Application infographic: potable water, swimming pools, irrigation and agriculture, fire protection sprinklers, chemical industrial, industrial buildings, underfloor heating, and infrastructure systems'
                }
                className="w-full h-auto max-w-[1120px] mx-auto block object-contain bg-white"
              />
            </div>
          </Reveal>

          {/* Why / When / Where Signature 3-Column Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PPR_WHY_WHEN_WHERE.map((card, idx) => (
              <Reveal
                key={card.id}
                delay={idx * 0.05}
                className="bg-[#077A4B]/20 border border-[#34D399]/25 p-7 sm:p-8 space-y-4"
              >
                <div className="flex items-baseline gap-2.5 pb-4 border-b border-white/12">
                  <span className="text-2xl sm:text-3xl font-bold text-[#34D399]">
                    {t(card.kicker, lang)}
                  </span>
                  <span className="text-sm font-medium text-white/80">
                    {t(card.subtitle, lang)}
                  </span>
                </div>

                {card.body && (
                  <p className="text-sm text-white/80 leading-[1.78]">
                    {t(card.body, lang)}
                  </p>
                )}

                {card.bullets && (
                  <ul className="space-y-2.5 text-sm text-white/85">
                    {card.bullets.map((b) => (
                      <li key={b.en} className="flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 bg-[#34D399] shrink-0" />
                        <span>{t(b, lang)}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Water Distribution System Planning Example (Submittal p. 13) */}
      <section
        id="water-distribution-example"
        aria-label={
          isAr
            ? 'مثال تخطيطي لشبكة توزيع المياه في شقة'
            : 'Water Distribution System Planning Example in a Flat'
        }
        className="bg-[#F7F8F5] py-16 lg:py-24 border-b border-[#101814]/10 scroll-mt-24"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold text-[#064E3B] font-tabular">
                {isAr ? 'مثال هندسي تخطيطي' : 'System Planning Example'}
              </p>
              <h2 className="text-[clamp(1.85rem,3vw,2.6rem)] font-bold leading-[1.1] rtl:leading-[1.28] tracking-tight text-[#101814]">
                {isAr
                  ? 'نموذج توزيع شبكة المياه داخل وحدة سكنية.'
                  : 'Planning Example of a Water Distribution System in a Flat.'}
              </h2>
              <p className="text-[15px] text-[#435048] leading-[1.78]">
                {isAr
                  ? 'لتحديد القطر الأنسب للتوصيل بالخط الرئيسي، تُحتسب نقاط السحب الفعلية في الوحدة السكنية وفق جدول معدلات التدفق، وبمجرد تحديد معامل الوحدة (UDC) يمكن استخراج معدل التدفق المقابل بيانياً بدقة.'
                  : 'To define the diameter connecting to the main supply line, the combination of drawing points for the installation is determined via the flow rate table. Once the corresponding UDC is identified, the required flow rate can be read directly from the chart.'}
              </p>

              <div className="pt-4 border-t border-[#101814]/12 flex items-start gap-3 text-xs text-[#435048] leading-relaxed">
                <HelpCircle className="w-4 h-4 text-[#064E3B] shrink-0 mt-0.5" />
                <span>
                  {isAr
                    ? 'يوضح المخطط توزيع أنابيب 25 ملم مع الوصلات القياسية (كوع 90°، جلبة، تي، وواي تي) لربط السخان، المغاسل، الغسالة، المروش، والمرحاض.'
                    : 'Schematic illustrates 25 mm PPR pipe routing with standard Socket, Elbow 90°, Tee, and Y-Tee fittings serving heater, basins, WC, shower, and washing machine.'}
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="bg-white border border-[#101814]/12 p-4 sm:p-6 shadow-[0_18px_48px_-28px_rgba(16,24,20,0.16)]">
                <img
                  src="/assets/submittal/water-distribution-flat.webp"
                  width={1672}
                  height={1177}
                  loading="lazy"
                  decoding="async"
                  alt={
                    isAr
                      ? 'مخطط تخطيطي لشبكة توزيع مياه الشرب داخل شقة سكنية باستخدام أنابيب ووصلات PPR بمقاس 25 ملم'
                      : 'Planning diagram of a residential flat water distribution system using 25mm Green Pipes PPR pipes and fittings'
                  }
                  className="w-full h-auto object-contain bg-white"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
