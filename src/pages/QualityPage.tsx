import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS, PRESSURE_TEST_STAGES, t } from '../data/content';
import { Language, RouteState } from '../types/site';
import { FinalCta } from '../components/FinalCta';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';

interface QualityPageProps {
  lang: Language;
  onNavigate: (route: RouteState) => void;
}

type CertFilter = 'all' | 'management' | 'conformity' | 'origin';

export function QualityPage({ lang, onNavigate }: QualityPageProps) {
  const [filter, setFilter] = useState<CertFilter>('all');
  const isAr = lang === 'ar';

  const filters: { key: CertFilter; label: string }[] = [
    { key: 'all', label: isAr ? 'جميع الشهادات (6)' : 'All Credentials (6)' },
    { key: 'management', label: isAr ? 'أنظمة إدارة ISO' : 'ISO Management' },
    { key: 'conformity', label: isAr ? 'المطابقة والسلامة' : 'Conformity & Water Safety' },
    { key: 'origin', label: isAr ? 'التصنيع الوطني' : 'National Origin' },
  ];

  const items =
    filter === 'all'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((cert) => cert.category === filter);

  const warrantyCoverage = [
    {
      title: { en: 'On-Site Technical Inspection', ar: 'خدمات الفحص الفني الميداني' },
      desc: {
        en: 'Dedicated inspection services to verify leak integrity and diagnose any approved claim.',
        ar: 'تنفيذ خدمات الفحص الميداني للتحقق من سلامة الشبكة ومعالجة أي مطالبات معتمدة.',
      },
    },
    {
      title: { en: 'Tile Removal & Reinstallation', ar: 'إزالة وإعادة تركيب البلاط' },
      desc: {
        en: 'Coverage includes approved tile removal and restoration work associated with verified warranty cases.',
        ar: 'يشمل الضمان أعمال إزالة وإعادة تركيب البلاط المرتبطة بحالات الاستبدال المعتمدة.',
      },
    },
    {
      title: { en: 'Replacement Supply & Installation', ar: 'توريد وتركيب البدائل' },
      desc: {
        en: 'Supply and installation of replacement Green Pipes products under approved warranty terms and conditions.',
        ar: 'توريد وتركيب منتجات بديلة من الأنابيب الخضراء وفق شروط وأحكام الضمان المعتمدة.',
      },
    },
  ];

  return (
    <div className="pt-[72px] bg-[#F7F8F5]">
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 pt-14 pb-16 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
          <Reveal className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-[#064E3B] mb-4">
              {isAr ? 'ضمان الجودة والاعتمادات الموثقة' : 'Quality Assurance & Certifications'}
            </p>
            <h1 className="text-[clamp(2.2rem,4.4vw,3.8rem)] font-bold leading-[1.06] tracking-tight text-[#101814]">
              {isAr
                ? 'معايير موثّقة لا مجال فيها للمساومة.'
                : 'Verified Standards. Zero Compromises.'}
            </h1>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="text-[15.5px] text-[#435048] leading-relaxed">
              {isAr
                ? 'تُدرج هذه الصفحة الشهادات والاعتمادات الموثقة رسمياً فقط لشركة ومصنع الأنابيب الخضراء، دون إضافة أي شعارات أو شهادات غير مؤكدة.'
                : 'Only officially verified certifications and conformity marks held by Green Pipes Company are published here, spanning quality, environment, safety, potable water suitability, and Saudi Made origin.'}
            </p>
          </Reveal>
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          {filters.map((f) => {
            const active = filter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                className={`px-4 py-2.5 text-xs sm:text-[13px] font-semibold border transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#064E3B] text-white border-[#064E3B]'
                    : 'bg-transparent text-[#435048] border-[#101814]/15 hover:border-[#064E3B] hover:text-[#101814]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-s border-[#101814]/12">
          {items.map((cert, idx) => (
            <motion.article
              key={cert.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="p-8 border-e border-b border-[#101814]/12 bg-[#F7F8F5] flex flex-col justify-between min-h-[270px]"
            >
              <div>
                <p className="text-2xl font-bold text-[#064E3B] font-tabular">{cert.code}</p>
                <h2 className="mt-3 text-lg font-bold text-[#101814]">{t(cert.title, lang)}</h2>
                <p className="mt-3 text-sm text-[#435048] leading-relaxed">
                  {t(cert.summary, lang)}
                </p>
                <p className="mt-4 text-xs text-[#5D6A62] leading-relaxed">
                  {t(cert.scope, lang)}
                </p>
              </div>
              <p className="mt-6 pt-4 border-t border-[#101814]/10 text-xs font-medium text-[#101814]">
                {t(cert.issuingBody, lang)}
              </p>
            </motion.article>
          ))}
        </div>
      </section>

      {/* 15-Year Comprehensive Warranty Section */}
      <section className="bg-[#101814] text-white py-20 lg:py-28 dark-grid-bg">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#34D399] mb-4">
                <ShieldCheck className="w-4 h-4" />
                <span>{isAr ? 'ضمان معتمد ومكتوب' : 'Written Warranty Protection'}</span>
              </div>
              <h2 className="text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] text-white">
                {isAr
                  ? 'ضمان شامل لمدة 15 عاماً بعد اجتياز الاختبارات الثلاثة.'
                  : '15-Year Comprehensive System Warranty.'}
              </h2>
              <p className="mt-4 text-[15.5px] text-white/75 leading-relaxed">
                {isAr
                  ? 'يُمنح الضمان الشامل للمشاريع التي تنجح في اجتياز اختبارات الضغط المجانية الثلاثة تحت إشراف فريقنا الفني في المراحل المحددة.'
                  : 'Issued upon successful completion and verification of our three complimentary pressure tests conducted under Green Pipes supervision across key construction stages.'}
              </p>

              <div className="mt-8 space-y-6">
                {warrantyCoverage.map((item, idx) => (
                  <div key={item.title.en} className="pt-4 border-t border-white/15">
                    <h3 className="text-base font-semibold text-white">
                      0{idx + 1}. {t(item.title, lang)}
                    </h3>
                    <p className="mt-1.5 text-sm text-white/70 leading-relaxed">
                      {t(item.desc, lang)}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 space-y-6">
              <div className="aspect-[16/10] bg-white p-6 overflow-hidden border border-white/15 flex items-center justify-center">
                <SafeImage
                  imageKey="lab"
                  alt={
                    isAr
                      ? 'مكينة اختبار الضغط الهيدروستاتيكي من الأنابيب الخضراء'
                      : 'Hydrostatic pressure test pump from the official Green Pipes catalogue'
                  }
                  containerClassName="w-full h-full bg-white flex items-center justify-center"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="p-6 border border-white/15 bg-white/5 space-y-3">
                <p className="text-xs font-semibold text-[#34D399]">
                  {isAr ? 'مراحل التأهل للضمان' : 'Eligibility Milestones'}
                </p>
                {PRESSURE_TEST_STAGES.map((stage) => (
                  <div key={stage.stage} className="flex items-baseline gap-3 text-sm text-white/80">
                    <span className="font-mono text-xs text-[#34D399] font-tabular shrink-0">
                      0{stage.stage}
                    </span>
                    <span>{t(stage.timing, lang)}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <FinalCta lang={lang} onNavigate={onNavigate} />
    </div>
  );
}
