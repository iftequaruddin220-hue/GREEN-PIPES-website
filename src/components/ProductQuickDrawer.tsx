import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Info, ShieldCheck, X } from 'lucide-react';
import { t } from '../data/content';
import { Language, ProductSystem, RouteState } from '../types/site';
import { buildHash } from '../utils/router';
import { SafeImage } from './SafeImage';

interface ProductQuickDrawerProps {
  product: ProductSystem | null;
  lang: Language;
  onClose: () => void;
  onNavigate: (route: RouteState) => void;
}

export function ProductQuickDrawer({
  product,
  lang,
  onClose,
  onNavigate,
}: ProductQuickDrawerProps) {
  const isAr = lang === 'ar';

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [product, onClose]);

  const go = (route: RouteState) => {
    onClose();
    onNavigate(route);
  };

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-[80]"
          role="dialog"
          aria-modal="true"
          aria-label={t(product.name, lang)}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0B110E]/70 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: isAr ? '-100%' : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: isAr ? '-100%' : '100%' }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className={`absolute top-0 bottom-0 ${
              isAr ? 'left-0 border-r' : 'right-0 border-l'
            } w-full max-w-[560px] bg-[#F7F8F5] text-[#101814] border-[#101814]/15 flex flex-col overflow-hidden`}
          >
            <div className="px-6 sm:px-8 h-[72px] shrink-0 border-b border-[#101814]/10 flex items-center justify-between gap-4">
              <div className="text-xs font-mono text-[#064E3B] font-tabular">
                {product.code}. {isAr ? 'معاينة فنية سريعة' : 'Quick Technical Preview'}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={isAr ? 'إغلاق المعاينة' : 'Close quick preview'}
                className="w-10 h-10 flex items-center justify-center border border-[#101814]/15 text-[#101814] hover:border-[#064E3B] hover:text-[#064E3B] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto">
              <div className="aspect-[16/10] bg-white border-b border-[#101814]/10 p-6 overflow-hidden flex items-center justify-center">
                <SafeImage
                  imageKey={product.imageKey}
                  alt={t(product.name, lang)}
                  containerClassName="w-full h-full bg-white flex items-center justify-center"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <p className="text-xs text-[#5D6A62] font-tabular mb-2">
                    {t(product.pressureSummary, lang)} · {product.standards.join(' / ')}
                  </p>
                  <h2 className="text-2xl font-bold text-[#101814] leading-snug">
                    {t(product.name, lang)}
                  </h2>
                  <p className="mt-3 text-sm text-[#435048] leading-relaxed">
                    {t(product.summary, lang)}
                  </p>
                </div>

                <div className="border-y border-[#101814]/10 divide-y divide-[#101814]/10">
                  {product.specRows.slice(0, 4).map((row) => (
                    <div
                      key={row.label.en}
                      className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                    >
                      <span className="sm:col-span-5 text-xs font-semibold text-[#101814]">
                        {t(row.label, lang)}
                      </span>
                      <span className="sm:col-span-7 text-xs text-[#435048] font-tabular">
                        {t(row.value, lang)}
                      </span>
                    </div>
                  ))}
                </div>

                <div>
                  <h3 className="text-xs font-semibold tracking-wider text-[#064E3B] mb-3">
                    {isAr ? 'أبرز المزايا الموثقة' : 'Verified Highlights'}
                  </h3>
                  <ul className="space-y-2.5">
                    {product.features.map((feat) => (
                      <li key={feat.en} className="flex items-start gap-2.5 text-sm text-[#435048]">
                        <Check className="w-4 h-4 text-[#064E3B] shrink-0 mt-0.5" />
                        <span>{t(feat, lang)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 bg-[#EEEFE9] border border-[#101814]/10 flex items-start gap-2.5 text-xs text-[#435048] leading-relaxed">
                  <Info className="w-4 h-4 text-[#064E3B] shrink-0 mt-0.5" />
                  <span>{t(product.submittalNote, lang)}</span>
                </div>
              </div>
            </div>

            <div className="p-5 sm:px-8 sm:py-5 shrink-0 bg-[#EEEFE9] border-t border-[#101814]/10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={buildHash({
                  page: 'contact',
                  inquiryMode: 'quote',
                  preselectedProduct: product.slug,
                })}
                onClick={(e) => {
                  e.preventDefault();
                  go({
                    page: 'contact',
                    inquiryMode: 'quote',
                    preselectedProduct: product.slug,
                  });
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#0A5F49] transition-colors whitespace-nowrap"
              >
                <span>{isAr ? 'اطلب عرض سعر للنظام' : 'Request Quote'}</span>
                <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
              </a>
              <a
                href={buildHash({ page: 'product-detail', productSlug: product.slug })}
                onClick={(e) => {
                  e.preventDefault();
                  go({ page: 'product-detail', productSlug: product.slug });
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#101814]/20 text-[#101814] text-sm font-medium hover:border-[#064E3B] hover:text-[#064E3B] transition-colors whitespace-nowrap"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{isAr ? 'الصفحة الكاملة' : 'Full Datasheet'}</span>
              </a>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
