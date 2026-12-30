import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ClipboardList, Download, Minus, Plus, Trash2, X } from 'lucide-react';
import { getCatalogueCategoryMeta } from '../data/productCatalogue';
import { t } from '../data/content';
import { QuoteCartEntry } from '../types/catalogue';
import { Language, RouteState } from '../types/site';
import { buildQuoteCsv, downloadCsvFile } from '../utils/catalogue';
import { buildHash } from '../utils/router';

interface QuoteBasketDrawerProps {
  open: boolean;
  lang: Language;
  quoteItems: QuoteCartEntry[];
  onClose: () => void;
  onUpdateQty: (itemId: string, quantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearAll: () => void;
  onNavigate: (route: RouteState) => void;
}

export function QuoteBasketDrawer({
  open,
  lang,
  quoteItems,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearAll,
  onNavigate,
}: QuoteBasketDrawerProps) {
  const isAr = lang === 'ar';

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const totalUnits = quoteItems.reduce((sum, entry) => sum + entry.quantity, 0);

  const handleGoToRfq = (e: React.MouseEvent) => {
    e.preventDefault();
    onClose();
    onNavigate({
      page: 'contact',
      inquiryMode: 'quote',
      preselectedProduct: quoteItems.length > 0 ? 'catalogue-rfq' : undefined,
    });
  };

  const handleBrowseProducts = (e: React.MouseEvent) => {
    e.preventDefault();
    onClose();
    onNavigate({ page: 'products' });
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[70]"
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? 'قائمة طلب عرض السعر' : 'Quotation List'}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0B110E]/65 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: isAr ? '-100%' : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: isAr ? '-100%' : '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className={`absolute top-0 bottom-0 ${
              isAr ? 'left-0 border-e' : 'right-0 border-s'
            } w-full max-w-[430px] bg-[#F7F8F5] text-[#101814] border-[#101814]/15 shadow-2xl flex flex-col`}
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#101814]/12 flex items-center justify-between gap-4 bg-white">
              <div>
                <p className="text-[11px] font-semibold tracking-wider text-[#064E3B] mb-0.5">
                  {isAr ? 'طلب تسعير مشروع' : 'Project RFQ List'}
                </p>
                <h2 className="text-lg font-bold text-[#101814] leading-tight">
                  {isAr
                    ? `الأصناف المختارة (${quoteItems.length})`
                    : `Selected Items (${quoteItems.length})`}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={isAr ? 'إغلاق قائمة التسعير' : 'Close quotation list'}
                className="w-10 h-10 flex items-center justify-center border border-[#101814]/15 text-[#101814] hover:border-[#064E3B] hover:text-[#064E3B] transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {quoteItems.length === 0 ? (
                <div className="h-full min-h-[260px] flex flex-col items-center justify-center text-center py-10 px-4">
                  <div className="w-12 h-12 flex items-center justify-center border border-[#101814]/12 bg-white text-[#064E3B] mb-4">
                    <ClipboardList className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#101814]">
                    {isAr ? 'قائمة التسعير فارغة حالياً' : 'Your Quotation List Is Empty'}
                  </h3>
                  <p className="mt-2 text-xs text-[#5D6A62] leading-relaxed max-w-xs">
                    {isAr
                      ? 'تصفح المنتجات وأضف المقاسات والأصناف المطلوبة لتجهيز طلب عرض سعر رسمي متكامل.'
                      : 'Browse the catalogue and add the piping families, sizes, or fittings you need to prepare a complete RFQ.'}
                  </p>
                  <a
                    href={buildHash({ page: 'products' })}
                    onClick={handleBrowseProducts}
                    className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-[#064E3B] text-white text-xs font-semibold hover:bg-[#0A5F49] transition-colors"
                  >
                    <span>{isAr ? 'تصفح المنتجات' : 'Browse Products'}</span>
                    <ArrowRight className={`w-3.5 h-3.5 ${isAr ? 'rotate-180' : ''}`} />
                  </a>
                </div>
              ) : (
                <div className="divide-y divide-[#101814]/10">
                  {quoteItems.map(({ item, quantity }) => {
                    const catMeta = getCatalogueCategoryMeta(item.categoryId);
                    return (
                      <div key={item.id} className="py-4 first:pt-0 space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-[11px] font-mono font-bold text-[#064E3B] font-tabular">
                              <span dir="ltr" className="inline-block">
                                {item.code}
                              </span>
                            </p>
                            <h3 className="mt-0.5 text-sm font-semibold text-[#101814] leading-snug">
                              {t(item.name, lang)}
                            </h3>
                            <p className="mt-0.5 text-[11.5px] text-[#5D6A62]">
                              <span dir="ltr" className="inline-block font-medium text-[#435048]">
                                {item.size === '-' ? '—' : item.size}
                              </span>
                              {' · '}
                              {t(catMeta.shortLabel, lang)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            aria-label={isAr ? `حذف ${item.code}` : `Remove ${item.code}`}
                            className="w-8 h-8 flex items-center justify-center text-[#5D6A62] hover:text-[#B91C1C] transition-colors shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-3">
                          <span className="text-[11px] text-[#5D6A62]">
                            {isAr ? 'الكمية' : 'Quantity'}
                          </span>
                          <div className="inline-flex items-center border border-[#101814]/18 bg-white">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQty(item.id, Math.max(1, quantity - 1))
                              }
                              aria-label={isAr ? 'تقليل الكمية' : 'Decrease quantity'}
                              className="w-8 h-8 flex items-center justify-center text-[#435048] hover:text-[#064E3B] hover:bg-[#EEEFE9]/60 transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <input
                              type="number"
                              min={1}
                              value={quantity}
                              onChange={(e) =>
                                onUpdateQty(
                                  item.id,
                                  Math.max(1, parseInt(e.target.value, 10) || 1)
                                )
                              }
                              aria-label={
                                isAr ? `الكمية لـ ${item.code}` : `Quantity for ${item.code}`
                              }
                              className="w-12 h-8 text-center text-xs font-semibold font-tabular text-[#101814] border-x border-[#101814]/12 focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, quantity + 1)}
                              aria-label={isAr ? 'زيادة الكمية' : 'Increase quantity'}
                              className="w-8 h-8 flex items-center justify-center text-[#435048] hover:text-[#064E3B] hover:bg-[#EEEFE9]/60 transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer */}
            {quoteItems.length > 0 && (
              <div className="px-5 sm:px-6 py-4 sm:py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] border-t border-[#101814]/12 bg-white space-y-3">
                <div className="flex items-center justify-between text-xs text-[#435048]">
                  <span>
                    {isAr ? 'إجمالي الوحدات' : 'Total Requested Units'}
                  </span>
                  <span className="font-bold text-[#101814] font-tabular">
                    {totalUnits}
                  </span>
                </div>
                <a
                  href={buildHash({
                    page: 'contact',
                    inquiryMode: 'quote',
                    preselectedProduct: 'catalogue-rfq',
                  })}
                  onClick={handleGoToRfq}
                  className="w-full py-3.5 px-5 bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#0A5F49] transition-colors flex items-center justify-center gap-2"
                >
                  <span>
                    {isAr ? 'متابعة إلى طلب عرض السعر' : 'Proceed to Quotation Form'}
                  </span>
                  <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    const csv = buildQuoteCsv(quoteItems, lang);
                    downloadCsvFile('green-pipes-rfq-list.csv', csv);
                  }}
                  className="w-full py-2.5 px-4 border border-[#101814]/18 bg-[#F7F8F5] text-[#101814] text-xs font-semibold hover:border-[#064E3B] hover:text-[#064E3B] transition-colors flex items-center justify-center gap-2"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{isAr ? 'تصدير جدول الكميات (CSV)' : 'Export BOQ List (CSV)'}</span>
                </button>
                <div className="flex items-center justify-between pt-1 text-[11px]">
                  <a
                    href={buildHash({ page: 'products' })}
                    onClick={handleBrowseProducts}
                    className="font-semibold text-[#064E3B] hover:underline"
                  >
                    {isAr ? '+ إضافة أصناف أخرى' : '+ Add More Products'}
                  </a>
                  <button
                    type="button"
                    onClick={onClearAll}
                    className="font-semibold text-[#B91C1C] hover:underline"
                  >
                    {isAr ? 'مسح القائمة' : 'Clear List'}
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
