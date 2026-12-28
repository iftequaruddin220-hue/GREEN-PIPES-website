import { ArrowLeft, ArrowRight, Check, Info, ShieldCheck } from 'lucide-react';
import { PRODUCT_SYSTEMS, t } from '../data/content';
import { Language, ProductSlug, RouteState } from '../types/site';
import { buildHash } from '../utils/router';
import { FinalCta } from '../components/FinalCta';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';

interface ProductDetailPageProps {
  slug: ProductSlug;
  lang: Language;
  onNavigate: (route: RouteState) => void;
}

export function ProductDetailPage({ slug, lang, onNavigate }: ProductDetailPageProps) {
  const isAr = lang === 'ar';
  const product = PRODUCT_SYSTEMS.find((item) => item.slug === slug) ?? PRODUCT_SYSTEMS[0];
  const related = PRODUCT_SYSTEMS.filter((item) => item.slug !== product.slug);

  return (
    <div className="pt-[72px] bg-[#F7F8F5]">
      {/* Breadcrumb & Hero Split */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 pt-10 pb-16 lg:pt-14 lg:pb-24">
        <a
          href={buildHash({ page: 'products' })}
          onClick={(e) => {
            e.preventDefault();
            onNavigate({ page: 'products' });
          }}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#435048] hover:text-[#064E3B] mb-8 transition-colors"
        >
          <ArrowLeft className={`w-3.5 h-3.5 ${isAr ? 'rotate-180' : ''}`} />
          <span>{isAr ? 'العودة إلى المنتجات' : 'Back to All Products'}</span>
        </a>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <Reveal className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#064E3B] font-tabular mb-3">
                {product.code}. {t(product.pressureSummary, lang)} · {product.standards.join(' / ')}
              </p>
              <h1 className="text-[clamp(2rem,3.8vw,3.3rem)] font-bold leading-[1.08] tracking-tight text-[#101814]">
                {t(product.name, lang)}
              </h1>
              <p className="mt-4 text-lg font-medium text-[#064E3B] leading-snug">
                {t(product.tagline, lang)}
              </p>
              <div className="mt-6 space-y-4 text-[15.5px] text-[#435048] leading-[1.75]">
                {product.description.map((paragraph, idx) => (
                  <p key={idx}>{t(paragraph, lang)}</p>
                ))}
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-[#101814]/12 flex flex-wrap items-center gap-4">
              <a
                href={buildHash({
                  page: 'contact',
                  inquiryMode: 'quote',
                  preselectedProduct: product.slug,
                })}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({
                    page: 'contact',
                    inquiryMode: 'quote',
                    preselectedProduct: product.slug,
                  });
                }}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#0A5F49] transition-colors whitespace-nowrap"
              >
                <span>
                  {isAr ? 'اطلب عرض سعر لهذا النظام' : 'Request a Quote for This System'}
                </span>
                <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
              </a>
              <a
                href={buildHash({ page: 'quality' })}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ page: 'quality' });
                }}
                className="inline-flex items-center gap-2 px-5 py-3.5 border border-[#101814]/20 text-[#101814] text-sm font-medium hover:border-[#064E3B] hover:text-[#064E3B] transition-colors whitespace-nowrap"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{isAr ? 'تفاصيل الجودة والضمان' : 'Quality & Warranty'}</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="h-full min-h-[320px] lg:min-h-[460px] border border-[#101814]/10 overflow-hidden bg-white p-8 flex items-center justify-center">
              <SafeImage
                imageKey={product.imageKey}
                alt={t(product.name, lang)}
                priority
                containerClassName="w-full h-full bg-white flex items-center justify-center"
                className="w-full h-full max-h-[400px] object-contain"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Technical Datasheet Table */}
      <section className="bg-[#EEEFE9] border-y border-[#101814]/10 py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold tracking-wider text-[#064E3B] mb-3">
                {isAr ? 'البيانات الفنية الموثقة' : 'Verified Specification Profile'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#101814] leading-snug">
                {isAr ? 'نظرة هندسية على النظام.' : 'Key System Attributes.'}
              </h2>
              <div className="mt-6 p-5 bg-[#F7F8F5] border border-[#101814]/10 flex items-start gap-3 text-xs text-[#435048] leading-relaxed">
                <Info className="w-4 h-4 text-[#064E3B] shrink-0 mt-0.5" />
                <p>{t(product.submittalNote, lang)}</p>
              </div>
            </div>

            <div className="lg:col-span-8 bg-[#F7F8F5] border border-[#101814]/12 divide-y divide-[#101814]/10">
              {product.specRows.map((row) => (
                <div
                  key={row.label.en}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 px-6 py-4 sm:py-5"
                >
                  <dt className="sm:col-span-5 text-xs sm:text-sm font-semibold text-[#101814]">
                    {t(row.label, lang)}
                  </dt>
                  <dd className="sm:col-span-7 text-sm text-[#435048] font-tabular">
                    {t(row.value, lang)}
                  </dd>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Applications & Features */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          <Reveal className="pt-6 border-t border-[#101814]/15">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101814] mb-6">
              {isAr ? 'التطبيقات الرئيسية' : 'Verified Applications'}
            </h2>
            <ul className="space-y-3.5">
              {product.applications.map((app) => (
                <li key={app.en} className="flex items-start gap-3 text-[15px] text-[#435048]">
                  <span className="w-1.5 h-1.5 bg-[#064E3B] mt-2.5 shrink-0" />
                  <span>{t(app, lang)}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08} className="pt-6 border-t border-[#064E3B]">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101814] mb-6">
              {isAr ? 'مزايا الأداء والموثوقية' : 'Key System Strengths'}
            </h2>
            <ul className="space-y-3.5">
              {product.features.map((feature) => (
                <li key={feature.en} className="flex items-start gap-3 text-[15px] text-[#435048]">
                  <Check className="w-4 h-4 text-[#064E3B] mt-1 shrink-0" />
                  <span>{t(feature, lang)}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Related Systems */}
        <div className="mt-20 pt-14 border-t border-[#101814]/12">
          <h3 className="text-xs font-semibold tracking-wider text-[#5D6A62] mb-6">
            {isAr ? 'أنظمة أخرى من الأنابيب الخضراء' : 'Other Green Pipes Systems'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {related.map((item) => (
              <a
                key={item.slug}
                href={buildHash({ page: 'product-detail', productSlug: item.slug })}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ page: 'product-detail', productSlug: item.slug });
                }}
                className="group p-6 bg-[#EEEFE9]/60 border border-[#101814]/10 hover:border-[#064E3B] transition-colors flex items-center justify-between gap-4"
              >
                <div>
                  <span className="text-xs text-[#5D6A62] font-tabular">
                    {item.code}. {t(item.pressureSummary, lang)}
                  </span>
                  <h4 className="mt-1 text-lg font-bold text-[#101814] group-hover:text-[#064E3B] transition-colors">
                    {t(item.shortName, lang)}
                  </h4>
                </div>
                <ArrowRight
                  className={`w-5 h-5 text-[#064E3B] shrink-0 transition-transform group-hover:translate-x-1 ${
                    isAr ? 'rotate-180 group-hover:-translate-x-1' : ''
                  }`}
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      <FinalCta lang={lang} onNavigate={onNavigate} />
    </div>
  );
}
