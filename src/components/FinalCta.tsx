import { ArrowRight } from 'lucide-react';
import { Language, RouteState } from '../types/site';
import { buildHash } from '../utils/router';
import { Reveal } from './Reveal';

interface FinalCtaProps {
  lang: Language;
  onNavigate: (route: RouteState) => void;
}

export function FinalCta({ lang, onNavigate }: FinalCtaProps) {
  const isAr = lang === 'ar';

  return (
    <section className="relative bg-[#064E3B] text-white overflow-hidden dark-grid-bg">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 py-20 lg:py-28 relative z-10">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-medium tracking-wider text-[#34D399] mb-5">
            {isAr ? 'المشاريع والاستفسارات الهندسية' : 'Project Consultation & Supply'}
          </p>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-white">
            {isAr ? 'لنبْنِ معاً بنية تدوم لعقود.' : 'Let’s Build Something That Lasts.'}
          </h2>
          <p className="mt-5 text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
            {isAr
              ? 'تواصل مع فريقنا الهندسي والتجاري في الرياض لتحديد نظام الأنابيب الأنسب لمشروعك القادم والحصول على الاعتمادات الفنية وجداول التسعير.'
              : 'Connect with our Riyadh headquarters team to identify the right piping system, technical submittal, and quotation for your next residential, commercial, or infrastructure project.'}
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <a
              href={buildHash({ page: 'contact', inquiryMode: 'quote' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'contact', inquiryMode: 'quote' });
              }}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#10B981] text-[#0B110E] text-sm font-semibold hover:bg-[#34D399] transition-colors whitespace-nowrap"
            >
              <span>{isAr ? 'اطلب عرض سعر' : 'Request a Quote'}</span>
              <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
            </a>
            <a
              href={buildHash({ page: 'contact', inquiryMode: 'general' })}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'contact', inquiryMode: 'general' });
              }}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 border border-white/30 text-white text-sm font-medium hover:bg-white/10 transition-colors whitespace-nowrap"
            >
              <span>{isAr ? 'تواصل مع فريقنا' : 'Contact Our Team'}</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
