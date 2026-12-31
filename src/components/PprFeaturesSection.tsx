import {
  Clock,
  Droplets,
  FlaskConical,
  Gauge,
  Hammer,
  ShieldCheck,
  Sparkles,
  VolumeX,
  Wrench,
  ZapOff,
} from 'lucide-react';
import { t } from '../data/content';
import { FeatureIconKey, PPR_FEATURES } from '../data/submittalData';
import { Language } from '../types/site';
import { Reveal } from './Reveal';

interface PprFeaturesSectionProps {
  lang: Language;
}

const FEATURE_ICONS: Record<FeatureIconKey, typeof Droplets> = {
  water: Droplets,
  shield: ShieldCheck,
  zap: ZapOff,
  flask: FlaskConical,
  impact: Hammer,
  appearance: Sparkles,
  quiet: VolumeX,
  install: Wrench,
  lifespan: Clock,
  pressure: Gauge,
};

export function PprFeaturesSection({ lang }: PprFeaturesSectionProps) {
  const isAr = lang === 'ar';

  return (
    <section
      id="ppr-features"
      aria-label={
        isAr ? 'مميزات وفوائد أنابيب PPR' : 'Features and Benefits of PPR Pipes'
      }
      className="bg-[#F7F8F5] py-16 lg:py-24 scroll-mt-[72px] border-b border-[#101814]/8"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-12">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold text-[#064E3B] mb-3 font-tabular">
              {isAr ? 'المزايا الهندسية — PP-R Type 3' : 'Engineering Performance — PP-R Type 3'}
            </p>
            <h2 className="text-[clamp(1.85rem,3.3vw,2.75rem)] font-bold leading-[1.08] rtl:leading-[1.28] tracking-tight text-[#101814] [text-wrap:balance]">
              {isAr
                ? 'عشر مزايا رئيسية لأنابيب البولي بروبلين (PPR)'
                : 'Ten Verified Features & Benefits of PPR Pipes.'}
            </h2>
          </Reveal>
          <Reveal delay={0.05} className="max-w-md">
            <p className="text-[14.5px] text-[#435048] leading-relaxed">
              {isAr
                ? 'مصممة لتحمل الضغط المستمر ودرجات الحرارة العالية مع عمر تشغيلي قد يتجاوز 50 عاماً ومطابقة كاملة لاشتراطات مياه الشرب العالمية.'
                : 'Engineered for continuous pressure and elevated temperatures with service life exceeding 50 years under recommended operating conditions.'}
            </p>
          </Reveal>
        </div>

        {/* Clean 2x5 Hairline-Ruled Architectural Matrix */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-s border-[#101814]/12 bg-white">
          {PPR_FEATURES.map((feature, idx) => {
            const Icon = FEATURE_ICONS[feature.icon];
            return (
              <Reveal
                key={feature.id}
                delay={idx * 0.025}
                className="group p-6 sm:p-6 border-e border-b border-[#101814]/12 flex flex-col justify-between gap-5 hover:bg-[#EEEFE9]/45 transition-colors duration-150"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="w-10 h-10 bg-[#064E3B] group-hover:bg-[#077A4B] text-white flex items-center justify-center shrink-0 transition-colors">
                    <Icon className="w-5 h-5" strokeWidth={1.8} />
                  </div>
                  <span className="text-[11px] font-mono font-tabular text-[#5D6A62]">
                    {feature.index}
                  </span>
                </div>

                <div>
                  <h3 className="text-[15px] font-bold text-[#101814] leading-snug mb-2">
                    {t(feature.title, lang)}
                  </h3>
                  <p className="text-[12.5px] text-[#435048] leading-[1.68]">
                    {t(feature.description, lang)}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
