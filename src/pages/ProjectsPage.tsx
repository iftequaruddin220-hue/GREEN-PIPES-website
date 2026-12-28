import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Info } from 'lucide-react';
import { APPLICATION_SECTORS, t } from '../data/content';
import { Language, RouteState } from '../types/site';
import { buildHash } from '../utils/router';
import { FinalCta } from '../components/FinalCta';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';

interface ProjectsPageProps {
  lang: Language;
  onNavigate: (route: RouteState) => void;
}

export function ProjectsPage({ lang, onNavigate }: ProjectsPageProps) {
  const [selectedId, setSelectedId] = useState(APPLICATION_SECTORS[0].id);
  const isAr = lang === 'ar';
  const activeSector =
    APPLICATION_SECTORS.find((s) => s.id === selectedId) ?? APPLICATION_SECTORS[0];

  return (
    <div className="pt-[72px] bg-[#F7F8F5]">
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 pt-14 pb-16 lg:pt-20 lg:pb-24">
        <Reveal className="max-w-3xl mb-14">
          <p className="text-xs font-semibold tracking-wider text-[#064E3B] mb-4">
            {isAr ? 'القطاعات والتطبيقات الهندسية' : 'Projects & Applications'}
          </p>
          <h1 className="text-[clamp(2.2rem,4.4vw,3.8rem)] font-bold leading-[1.06] tracking-tight text-[#101814]">
            {isAr
              ? 'مصممة لمتطلبات البناء والبنية التحتية الحديثة.'
              : 'Engineered Across Building & Infrastructure Sectors.'}
          </h1>
          <p className="mt-5 text-[15.5px] sm:text-lg text-[#435048] leading-relaxed max-w-2xl">
            {isAr
              ? 'استعرض القطاعات الفعلية التي تخدمها أنظمة الأنابيب الخضراء من المباني السكنية والتجارية وحتى شبكات المياه والصرف والغاز والتطبيقات الصناعية.'
              : 'Explore the verified application sectors served by Green Pipes PPR/PPRC, HDPE, and associated valve and fitting systems.'}
          </p>
        </Reveal>

        {/* Interactive Sector Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 divide-y divide-[#101814]/12 border-y border-[#101814]/12">
            {APPLICATION_SECTORS.map((sector) => {
              const active = sector.id === selectedId;
              return (
                <button
                  key={sector.id}
                  type="button"
                  onClick={() => setSelectedId(sector.id)}
                  className={`w-full text-start py-5 px-4 transition-colors flex items-start justify-between gap-4 ${
                    active ? 'bg-[#064E3B] text-white' : 'hover:bg-[#EEEFE9] text-[#101814]'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`text-xs font-mono font-tabular mt-1 ${
                        active ? 'text-[#34D399]' : 'text-[#064E3B]'
                      }`}
                    >
                      {sector.code}
                    </span>
                    <div>
                      <h2 className="text-base font-semibold leading-snug">
                        {t(sector.title, lang)}
                      </h2>
                      <p
                        className={`mt-1 text-xs ${
                          active ? 'text-white/75' : 'text-[#5D6A62]'
                        }`}
                      >
                        {t(sector.systems, lang)}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 mt-1 ${
                      active ? 'text-[#34D399]' : 'opacity-40'
                    } ${isAr ? 'rotate-180' : ''}`}
                  />
                </button>
              );
            })}
          </div>

          <motion.div
            key={activeSector.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-7 bg-[#EEEFE9]/55 border border-[#101814]/12 overflow-hidden"
          >
            <div className="aspect-[16/10] bg-white border-b border-[#101814]/10 p-6 sm:p-8 overflow-hidden flex items-center justify-center">
              <SafeImage
                imageKey={activeSector.imageKey}
                alt={t(activeSector.title, lang)}
                containerClassName="w-full h-full bg-white flex items-center justify-center"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="p-7 sm:p-10">
              <p className="text-xs font-semibold text-[#064E3B] mb-2">
                {activeSector.code}. {t(activeSector.systems, lang)}
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#101814]">
                {t(activeSector.title, lang)}
              </h3>
              <p className="mt-4 text-[15.5px] text-[#435048] leading-relaxed">
                {t(activeSector.description, lang)}
              </p>

              <ul className="mt-6 pt-6 border-t border-[#101814]/10 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm text-[#435048]">
                {activeSector.highlights.map((item) => (
                  <li key={item.en} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 bg-[#064E3B] mt-2 shrink-0" />
                    <span>{t(item, lang)}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-6 border-t border-[#101814]/10 flex flex-wrap items-center gap-4">
                <a
                  href={buildHash({ page: 'contact', inquiryMode: 'quote' })}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: 'contact', inquiryMode: 'quote' });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#0A5F49] transition-colors"
                >
                  <span>{isAr ? 'مناقشة متطلبات مشروعك' : 'Discuss Project Supply'}</span>
                  <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
                </a>
                <a
                  href={buildHash({ page: 'products' })}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: 'products' });
                  }}
                  className="text-sm font-semibold text-[#101814] hover:text-[#064E3B] transition-colors"
                >
                  {isAr ? 'استعراض الأنظمة المناسبة' : 'Browse Piping Systems'}
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Integrity Note on Project References */}
        <div className="mt-14 p-6 sm:p-8 bg-[#EEEFE9] border border-[#101814]/12 flex items-start gap-4">
          <Info className="w-5 h-5 text-[#064E3B] shrink-0 mt-0.5" />
          <div className="text-sm text-[#435048] leading-relaxed">
            <p className="font-semibold text-[#101814] mb-1">
              {isAr
                ? 'سجل المشاريع المعتمدة وشهادات الإنجاز'
                : 'Verified Project References & Client Credentials'}
            </p>
            <p>
              {isAr
                ? 'التزاماً بالمصداقية المهنية، لا يتم نشر أي شعارات عملاء أو أسماء مشاريع تقديرية. يمكن للجهات الاستشارية والمقاولين طلب ملف سابقة الأعمال الرسمي مباشرة من المقر الرئيسي بالرياض.'
                : 'Out of respect for accuracy and client confidentiality, this proposal avoids fabricated client logos or unverified project titles. Official project reference lists are available directly from Green Pipes headquarters upon formal request.'}
            </p>
          </div>
        </div>
      </section>

      <FinalCta lang={lang} onNavigate={onNavigate} />
    </div>
  );
}
