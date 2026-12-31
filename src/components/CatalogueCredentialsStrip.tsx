import { Award } from 'lucide-react';
import { OFFICIAL_CERTIFICATES } from '../data/assets';
import { CATALOGUE_CREDENTIALS } from '../data/productCatalogue';
import { Language } from '../types/site';
import { Reveal } from './Reveal';

interface CatalogueCredentialsStripProps {
  lang: Language;
}

export function CatalogueCredentialsStrip({ lang }: CatalogueCredentialsStripProps) {
  const isAr = lang === 'ar';

  return (
    <section className="bg-[#F7F8F5] border-t border-[#101814]/10 py-14 lg:py-20">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#064E3B] mb-2">
              <Award className="w-4 h-4 shrink-0" />
              <span>{isAr ? 'الاعتمادات والمزايا الموثقة' : 'Quality & Credentials'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#101814] leading-snug">
              {isAr
                ? 'شهادات الجودة ومعايير التصنيع المعتمدة.'
                : 'Certified Quality & Manufacturing Standards.'}
            </h2>
          </div>
          <p className="text-xs text-[#5D6A62] max-w-sm">
            {isAr
              ? 'الشهادات الرسمية الموثقة لأنظمة الإدارة والمطابقة والترميز الداعمة لمشاريع المياه والبنية التحتية.'
              : 'Official Bureau Veritas ISO, FM Approvals, NWC, and GS1 certificates supporting residential, commercial, and infrastructure projects.'}
          </p>
        </Reveal>

        <Reveal className="mb-10 bg-white border border-[#101814]/10 p-4 sm:p-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 items-stretch">
          {OFFICIAL_CERTIFICATES.map((cert) => (
            <a
              key={cert.id}
              href="#/quality"
              aria-label={cert.alt[lang]}
              className="group bg-[#F7F8F5] border border-[#101814]/10 hover:border-[#064E3B] p-2 flex items-center justify-center aspect-[3/4] transition-colors"
            >
              <img
                src={cert.srcSet.split(',')[0].trim().split(' ')[0]}
                alt={cert.alt[lang]}
                width={cert.width}
                height={cert.height}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-[1.03]"
              />
            </a>
          ))}
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 border-t border-s border-[#101814]/10">
          {CATALOGUE_CREDENTIALS.map((cred) => (
            <div
              key={cred.id}
              className="p-5 sm:p-6 border-e border-b border-[#101814]/10 bg-white/55 hover:bg-white transition-colors flex flex-col justify-between min-h-[128px]"
            >
              <span
                dir="ltr"
                className="text-xs font-mono font-bold text-[#064E3B] tracking-wide inline-block"
              >
                {cred.code}
              </span>
              <div className="mt-5">
                <h3 className="text-[14.5px] font-bold text-[#101814] leading-snug">
                  {cred.label[lang]}
                </h3>
                <p className="mt-1 text-xs text-[#5D6A62] leading-relaxed">
                  {cred.description[lang]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
