import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, ArrowRight, Check, FilePlus2, Minus, Plus, X } from 'lucide-react';
import { getCatalogueFamilyImage } from '../data/assets';
import { CATALOGUE_CURRENCY_CONFIG, CATALOGUE_PRICING_NOTICE, getCatalogueCategoryMeta } from '../data/productCatalogue';
import { t } from '../data/content';
import { CatalogueItem } from '../types/catalogue';
import { Language } from '../types/site';
import { formatCataloguePrice } from '../utils/catalogue';
import { SafeImage } from './SafeImage';

interface CatalogueDetailModalProps {
  item: CatalogueItem | null;
  lang: Language;
  isInQuote: boolean;
  onClose: () => void;
  onAddToQuote: (item: CatalogueItem, quantity: number) => void;
  onGoToQuote: (item: CatalogueItem, quantity: number) => void;
}

export function CatalogueDetailModal({
  item,
  lang,
  isInQuote,
  onClose,
  onAddToQuote,
  onGoToQuote,
}: CatalogueDetailModalProps) {
  const isAr = lang === 'ar';
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [item?.id]);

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
                      {item.size === '-' ? (isAr ? 'غير محدد بالكتالوج' : 'Not specified in source') : item.size}
                    </dd>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-[#5D6A62]">{isAr ? 'السعر الأساسي قبل الخصم' : 'Base List Price'}</dt>
                    <dd
                      dir={isAr && item.priceUnit === 'MT' ? 'rtl' : 'ltr'}
                      className="text-lg font-bold text-[#064E3B] font-tabular"
                    >
                      {formatCataloguePrice(item.price, item.priceUnit, lang)}
                    </dd>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-[#5D6A62]">{isAr ? 'وحدة السعر' : 'Price Unit'}</dt>
                    <dd className="text-[#101814] font-medium">
                      {item.priceUnit === 'MT'
                        ? isAr
                          ? 'لكل متر (MT)'
                          : 'Per metre (MT)'
                        : isAr
                        ? 'غير محددة في المصدر'
                        : 'Not specified in source'}
                    </dd>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-[#5D6A62]">{isAr ? 'العملة' : 'Currency'}</dt>
                    <dd className="text-[#5D6A62] text-xs font-medium">
                      {CATALOGUE_CURRENCY_CONFIG.confirmed
                        ? t(CATALOGUE_CURRENCY_CONFIG.label, lang)
                        : t(CATALOGUE_CURRENCY_CONFIG.label, lang)}
                    </dd>
                  </div>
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
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-[#5D6A62]">{isAr ? 'مرجع الكتالوج' : 'Source PDF Reference'}</dt>
                    <dd className="font-mono text-xs text-[#435048] font-tabular">
                      {isAr ? `صفحة ${item.sourcePage} من 8` : `Page ${item.sourcePage} of 8`}
                    </dd>
                  </div>
                </dl>

                {item.sourceNote && (
                  <div className="p-4 bg-[#FEF3C7]/70 border border-[#D97706]/30 flex items-start gap-2.5 text-xs text-[#78350F] leading-relaxed">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <p>{t(item.sourceNote, lang)}</p>
                  </div>
                )}

                <div className="p-4 bg-[#EEEFE9] border border-[#101814]/10 text-xs text-[#435048] leading-relaxed">
                  {t(CATALOGUE_PRICING_NOTICE, lang)}
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 p-6 bg-[#F7F8F5] border-t border-[#101814]/12 space-y-3">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-semibold text-[#101814]">
                  {isAr ? 'الكمية المطلوبة للتسعير' : 'Requested Quantity'}
                </span>
                <div className="inline-flex items-center border border-[#101814]/20 bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label={isAr ? 'تقليل الكمية' : 'Decrease quantity'}
                    className="w-9 h-9 flex items-center justify-center text-[#101814] hover:bg-[#EEEFE9]"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <input
                    type="number"
                    min={1}
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value, 10) || 1))}
                    aria-label={isAr ? 'الكمية' : 'Quantity'}
                    className="w-14 h-9 text-center text-sm font-semibold font-tabular border-x border-[#101814]/15"
                  />
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label={isAr ? 'زيادة الكمية' : 'Increase quantity'}
                    className="w-9 h-9 flex items-center justify-center text-[#101814] hover:bg-[#EEEFE9]"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onAddToQuote(item, quantity);
                    onClose();
                  }}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 border border-[#064E3B] text-[#064E3B] text-xs font-semibold hover:bg-[#064E3B]/5 transition-colors"
                >
                  {isInQuote ? <Check className="w-4 h-4" /> : <FilePlus2 className="w-4 h-4" />}
                  <span>
                    {isInQuote
                      ? isAr
                        ? 'إضافة كمية أخرى'
                        : 'Add More to List'
                      : isAr
                      ? 'إضافة لقائمة التسعير'
                      : 'Add to Quote List'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onGoToQuote(item, quantity);
                    onClose();
                  }}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#064E3B] text-white text-xs font-semibold hover:bg-[#0A5F49] transition-colors"
                >
                  <span>{isAr ? 'طلب تسعير الآن' : 'Proceed to Quote'}</span>
                  <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
                </button>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
