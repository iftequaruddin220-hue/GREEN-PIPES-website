import { ArrowUpRight, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO, NAV_ITEMS, PRODUCT_SYSTEMS, t } from '../data/content';
import { Language, RouteState } from '../types/site';
import { buildHash } from '../utils/router';
import { BrandLogo } from './BrandMark';

interface FooterProps {
  lang: Language;
  onNavigate: (route: RouteState) => void;
  onToggleLang: () => void;
}

export function Footer({ lang, onNavigate, onToggleLang }: FooterProps) {
  const isAr = lang === 'ar';

  const handleLink = (e: React.MouseEvent, route: RouteState) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="bg-[#0B110E] text-white border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10 pb-14 border-b border-white/10">
          <div className="lg:col-span-4 space-y-5">
            <a
              href="#/"
              onClick={(e) => handleLink(e, { page: 'home' })}
              className="inline-flex items-center"
              aria-label={isAr ? 'الأنابيب الخضراء - الرئيسية' : 'Green Pipes Home'}
            >
              <BrandLogo
                className="h-11 sm:h-12 w-auto"
                tone="light"
                alt={isAr ? 'شعار الأنابيب الخضراء' : 'Green Pipes — الأنابيب الخضراء'}
              />
            </a>
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              {isAr
                ? 'شركة سعودية متخصصة في تصنيع وتوريد أنظمة الأنابيب الحرارية ووصلاتها (PPR / PPRC وHDPE) وفق المواصفات السعودية والأوروبية.'
                : 'Saudi manufacturer specializing in PPR/PPRC and HDPE thermoplastic piping systems and fittings engineered to Saudi and European standards.'}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onToggleLang}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium border border-white/20 text-white/85 hover:text-white hover:border-[#10B981] transition-colors"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{isAr ? 'English' : 'العربية'}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold tracking-wider text-white/50">
              {isAr ? 'التصفح' : 'Company'}
            </h3>
            <ul className="space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={buildHash({ page: item.id })}
                    onClick={(e) => handleLink(e, { page: item.id })}
                    className="text-sm text-white/75 hover:text-[#10B981] transition-colors"
                  >
                    {t(item.label, lang)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold tracking-wider text-white/50">
              {isAr ? 'المنتجات والأنظمة' : 'Piping Systems'}
            </h3>
            <ul className="space-y-2.5">
              {PRODUCT_SYSTEMS.map((product) => (
                <li key={product.slug}>
                  <a
                    href={buildHash({ page: 'product-detail', productSlug: product.slug })}
                    onClick={(e) =>
                      handleLink(e, { page: 'product-detail', productSlug: product.slug })
                    }
                    className="text-sm text-white/75 hover:text-[#10B981] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>{t(product.shortName, lang)}</span>
                    <ArrowUpRight className={`w-3.5 h-3.5 opacity-50 ${isAr ? '-scale-x-100' : ''}`} />
                  </a>
                </li>
              ))}
            </ul>
            <div className="pt-4 border-t border-white/10">
              <p className="text-xs text-white/50 mb-1">
                {isAr ? 'الاعتمادات الموثقة' : 'Verified Standards'}
              </p>
              <div className="text-xs text-white/70 font-tabular space-y-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="whitespace-nowrap">ISO 9001</span>
                  <span aria-hidden="true" className="text-white/30">·</span>
                  <span className="whitespace-nowrap">ISO 14001</span>
                  <span aria-hidden="true" className="text-white/30">·</span>
                  <span className="whitespace-nowrap">ISO 45001</span>
                </div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="whitespace-nowrap">FM 1613</span>
                  <span aria-hidden="true" className="text-white/30">·</span>
                  <span className="whitespace-nowrap">NWC</span>
                  <span aria-hidden="true" className="text-white/30">·</span>
                  <span className="whitespace-nowrap">GS1</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold tracking-wider text-white/50">
              {isAr ? 'معلومات التواصل الرسمية' : 'Official Contact'}
            </h3>
            <div className="space-y-3 text-sm text-white/75">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                <span>{t(COMPANY_INFO.headOffice.address, lang)}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                <div className="flex flex-col gap-0.5 font-tabular" dir="ltr">
                  {COMPANY_INFO.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="hover:text-white transition-colors"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  dir="ltr"
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
              <p className="text-xs text-white/60 ps-6 font-tabular">
                {isAr
                  ? `ص.ب ${COMPANY_INFO.poBox.ar}`
                  : `P.O. Box ${COMPANY_INFO.poBox.en}`}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/50">
          <p>
            © {new Date().getFullYear()} {t(COMPANY_INFO.legalName, lang)}.{' '}
            {isAr ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
          </p>
          <a
            href={COMPANY_INFO.website}
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors inline-flex items-center gap-1"
            dir="ltr"
          >
            <span>greenpipes.com.sa</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
