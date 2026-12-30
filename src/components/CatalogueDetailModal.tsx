import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, X } from 'lucide-react';
import { getCatalogueFamilyImage } from '../data/assets';
import { getCatalogueCategoryMeta } from '../data/productCatalogue';
import { t } from '../data/content';
import { CatalogueItem } from '../types/catalogue';
import { Language } from '../types/site';
import { SafeImage } from './SafeImage';

interface CatalogueDetailModalProps {
  item: CatalogueItem | null;
  lang: Language;
  onClose: () => void;
}

export function CatalogueDetailModal({
  item,
  lang,
  onClose,
}: CatalogueDetailModalProps) {
  const isAr = lang === 'ar';

  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [item, onClose]);

  const category = item ? getCatalogueCategoryMeta(item.categoryId) : null;

  return (
    <AnimatePresence>
      {item && category && (
        <div
          className="fixed inset-0 z-[70] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="catalogue-drawer-title"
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
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-[520px] h-full bg-[#F7F8F5] text-[#101814] shadow-2xl flex flex-col justify-between overflow-y-auto"
          >
            <div>
              <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#F7F8F5]/95 backdrop-blur-md border-b border-[#101814]/12">
                <div className="flex items-center gap-2">
                  <span
                    className={`px-2 py-0.5 text-[10.5px] font-semibold ${
                      item.productRange === 'uv-resistant'
                        ? 'bg-[#101814] text-[#34D399]'
                        : 'bg-[#064E3B] text-white'
                    }`}
                  >
                    {item.productRange === 'uv-resistant'
                      ? isAr
                        ? 'مقاوم للأشعة UV'
                        : 'UV-Resistant'
                      : isAr
                      ? 'قياسي'
                      : 'Standard'}
                  </span>
                  <span dir="ltr" className="text-xs font-mono font-semibold text-[#5D6A62]">
                    SKU {item.code}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={isAr ? 'إغلاق التفاصيل' : 'Close product details'}
                  className="w-10 h-10 flex items-center justify-center border border-[#101814]/15 text-[#101814] hover:border-[#064E3B] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="aspect-[16/10] bg-white overflow-hidden border-b border-[#101814]/10 p-6">
                <SafeImage
                  src={getCatalogueFamilyImage(item.familyKey)}
                  alt={t(item.name, lang)}
                  containerClassName="w-full h-full bg-white flex items-center justify-center"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="p-6 sm:p-7 space-y-6">
                <div>
                  <p className="text-xs font-semibold text-[#064E3B] mb-2">
                    {t(category.label, lang)}
                  </p>
                  <h2 id="catalogue-drawer-title" className="text-2xl font-bold text-[#101814] leading-snug">
                    {isAr ? item.name.ar : item.name.en}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#5D6A62]">
                    {isAr ? item.name.en : item.name.ar}
                  </p>
                </div>

                <dl className="border-t border-[#101814]/12 divide-y divide-[#101814]/10 text-sm">
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-[#5D6A62]">{isAr ? 'رمز القطعة (SKU)' : 'Product Code / SKU'}</dt>
                    <dd dir="ltr" className="font-mono font-semibold text-[#101814] font-tabular">
                      {item.code}
                    </dd>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-[#5D6A62]">{isAr ? 'المقاس' : 'Size'}</dt>
                    <dd dir="ltr" className="font-semibold text-[#101814] font-tabular">
                      {item.size === '-' ? (isAr ? 'غير محدد' : 'Not specified') : item.size}
                    </dd>
                  </div>
                  {item.priceUnit === 'MT' && (
                    <div className="py-3 flex items-center justify-between gap-4">
                      <dt className="text-[#5D6A62]">{isAr ? 'وحدة القياس' : 'Unit'}</dt>
                      <dd className="text-[#101814] font-medium">
                        {isAr ? 'متر (MT)' : 'Meter (MT)'}
                      </dd>
                    </div>
                  )}
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-[#5D6A62]">{isAr ? 'الفئة' : 'Product Range'}</dt>
                    <dd className="text-[#101814] font-medium">
                      {item.productRange === 'uv-resistant'
                        ? isAr
                          ? 'مقاوم للأشعة فوق البنفسجية (أسود)'
                          : 'UV-Resistant (Black)'
                        : isAr
                        ? 'قياسي'
                        : 'Standard'}
                    </dd>
                  </div>
                </dl>

                {item.sourceNote && (
                  <div className="p-4 bg-[#FEF3C7]/70 border border-[#D97706]/30 flex items-start gap-2.5 text-xs text-[#78350F] leading-relaxed">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <p>{t(item.sourceNote, lang)}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="sticky bottom-0 p-6 bg-[#F7F8F5] border-t border-[#101814]/12 flex items-center justify-end">
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-6 py-3 bg-[#064E3B] text-white text-xs font-semibold hover:bg-[#0A5F49] transition-colors"
              >
                {isAr ? 'إغلاق التفاصيل' : 'Close Details'}
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
