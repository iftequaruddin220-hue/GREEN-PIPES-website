import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ClipboardList, Globe, Menu, X } from 'lucide-react';
import { COMPANY_INFO, NAV_ITEMS, t } from '../data/content';
import { QuoteCartEntry } from '../types/catalogue';
import { Language, PageId, RouteState } from '../types/site';
import { buildHash, isNavItemActive } from '../utils/router';
import { BrandLogo } from './BrandMark';
import { QuoteBasketDrawer } from './QuoteBasketDrawer';

interface NavbarProps {
  currentPage: PageId;
  lang: Language;
  quoteItems: QuoteCartEntry[];
  onUpdateQuoteQty: (itemId: string, quantity: number) => void;
  onRemoveQuoteItem: (itemId: string) => void;
  onClearQuoteCart: () => void;
  onNavigate: (route: RouteState) => void;
  onToggleLang: () => void;
}

export function Navbar({
  currentPage,
  lang,
  quoteItems,
  onUpdateQuoteQty,
  onRemoveQuoteItem,
  onClearQuoteCart,
  onNavigate,
  onToggleLang,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [basketOpen, setBasketOpen] = useState(false);
  const isAr = lang === 'ar';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  const overDarkHero = (currentPage === 'home' || currentPage === 'manufacturing') && !scrolled;

  const handleLinkClick = (e: React.MouseEvent, route: RouteState) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          overDarkHero
            ? 'bg-[#0B110E]/45 backdrop-blur-md border-b border-white/10'
            : 'bg-[#F7F8F5]/95 backdrop-blur-md border-b border-[#101814]/10 shadow-[0_6px_24px_-12px_rgba(16,24,20,0.18)]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10 h-[68px] sm:h-[72px] flex items-center justify-between gap-3 sm:gap-6">
          <a
            href="#/"
            onClick={(e) => handleLinkClick(e, { page: 'home' })}
            className="flex items-center whitespace-nowrap shrink-0 group py-1"
            aria-label={isAr ? 'الأنابيب الخضراء - الرئيسية' : 'Green Pipes Home'}
          >
            <BrandLogo
              className="h-8 sm:h-10 w-auto transition-transform duration-300 group-hover:scale-[1.02]"
              tone={overDarkHero ? 'light' : 'dark'}
              alt={isAr ? 'شعار الأنابيب الخضراء' : 'Green Pipes — الأنابيب الخضراء'}
            />
          </a>

          <nav
            className="hidden xl:flex items-center gap-6"
            aria-label={isAr ? 'التنقل الرئيسي' : 'Primary Navigation'}
          >
            {NAV_ITEMS.map((item) => {
              const active = isNavItemActive(currentPage, item.id);
              return (
                <a
                  key={item.id}
                  href={buildHash({ page: item.id })}
                  onClick={(e) => handleLinkClick(e, { page: item.id })}
                  className={`relative py-2 text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                    overDarkHero
                      ? active
                        ? 'text-white'
                        : 'text-white/75 hover:text-white'
                      : active
                      ? 'text-[#064E3B]'
                      : 'text-[#435048] hover:text-[#101814]'
                  }`}
                >
                  {t(item.label, lang)}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className={`absolute inset-x-0 -bottom-0.5 h-[2px] ${
                        overDarkHero ? 'bg-[#10B981]' : 'bg-[#064E3B]'
                      }`}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setBasketOpen(true)}
              aria-label={
                isAr
                  ? `قائمة طلب التسعير (${quoteItems.length})`
                  : `Open quotation list (${quoteItems.length})`
              }
              className={`relative inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 h-9 sm:h-10 text-[12px] sm:text-[13px] font-medium border transition-colors whitespace-nowrap shrink-0 ${
                quoteItems.length > 0
                  ? overDarkHero
                    ? 'border-[#10B981]/60 bg-[#10B981]/15 text-white hover:bg-[#10B981]/25'
                    : 'border-[#064E3B] bg-[#064E3B] text-white hover:bg-[#0A5F49]'
                  : overDarkHero
                  ? 'border-white/25 text-white/90 hover:bg-white/10'
                  : 'border-[#101814]/15 text-[#101814] hover:border-[#064E3B] hover:text-[#064E3B]'
              }`}
            >
              <ClipboardList className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">{isAr ? 'التسعير' : 'RFQ'}</span>
              <span
                className={`font-tabular text-[11px] font-bold leading-none ${
                  quoteItems.length > 0
                    ? 'text-[#6EE7B7]'
                    : overDarkHero
                    ? 'text-white/60'
                    : 'text-[#5D6A62]'
                }`}
              >
                {quoteItems.length}
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleLang}
              aria-label={isAr ? 'Switch language to English' : 'تبديل اللغة إلى العربية'}
              className={`inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 h-9 sm:h-10 text-[12px] sm:text-[13px] font-medium border transition-colors whitespace-nowrap shrink-0 ${
                overDarkHero
                  ? 'border-white/25 text-white hover:bg-white/10'
                  : 'border-[#101814]/15 text-[#101814] hover:border-[#064E3B] hover:text-[#064E3B]'
              }`}
            >
              <Globe className="w-3.5 h-3.5 shrink-0" />
              <span>{isAr ? 'EN' : 'العربية'}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={isAr ? 'فتح القائمة' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className={`xl:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 border transition-colors ${
                overDarkHero
                  ? 'border-white/25 text-white hover:bg-white/10'
                  : 'border-[#101814]/15 text-[#101814] hover:bg-[#101814]/5'
              }`}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <QuoteBasketDrawer
        open={basketOpen}
        lang={lang}
        quoteItems={quoteItems}
        onClose={() => setBasketOpen(false)}
        onUpdateQty={onUpdateQuoteQty}
        onRemoveItem={onRemoveQuoteItem}
        onClearAll={onClearQuoteCart}
        onNavigate={onNavigate}
      />

      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[60] xl:hidden" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-[#0B110E]/70 backdrop-blur-xs"
            />
            <motion.div
              initial={{ x: isAr ? '-100%' : '100%' }}
              animate={{ x: 0 }}
              exit={{ x: isAr ? '-100%' : '100%' }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className={`absolute top-0 bottom-0 ${
                isAr ? 'left-0' : 'right-0'
              } w-full max-w-[340px] bg-[#101814] text-white flex flex-col justify-between p-5 sm:p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] overflow-y-auto`}
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-white/10">
                  <BrandLogo
                    className="h-8 w-auto"
                    tone="light"
                    alt={isAr ? 'شعار الأنابيب الخضراء' : 'Green Pipes — الأنابيب الخضراء'}
                  />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label={isAr ? 'إغلاق القائمة' : 'Close navigation menu'}
                    className="w-10 h-10 flex items-center justify-center border border-white/15 text-white hover:bg-white/10"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-4 flex flex-col" aria-label={isAr ? 'قائمة الجوال' : 'Mobile Navigation'}>
                  {NAV_ITEMS.map((item) => {
                    const active = isNavItemActive(currentPage, item.id);
                    return (
                      <a
                        key={item.id}
                        href={buildHash({ page: item.id })}
                        onClick={(e) => handleLinkClick(e, { page: item.id })}
                        className={`relative py-3.5 text-[16.5px] font-medium border-b border-white/10 flex items-center justify-between transition-colors ${
                          active
                            ? 'text-[#34D399] ps-3'
                            : 'text-white/85 hover:text-white'
                        }`}
                      >
                        {active && (
                          <span
                            aria-hidden="true"
                            className="absolute start-0 top-3 bottom-3 w-[2px] bg-[#10B981]"
                          />
                        )}
                        <span>{t(item.label, lang)}</span>
                        <ArrowRight
                          className={`w-4 h-4 ${active ? 'text-[#34D399]' : 'opacity-45'} ${
                            isAr ? 'rotate-180' : ''
                          }`}
                        />
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-6 space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setBasketOpen(true);
                  }}
                  className="w-full py-3 px-4 border border-[#34D399]/35 bg-[#064E3B]/45 text-white text-sm font-medium flex items-center justify-between gap-2 hover:bg-[#064E3B]/75 transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <ClipboardList className="w-4 h-4 text-[#6EE7B7]" />
                    <span>{isAr ? 'قائمة طلب التسعير' : 'Quotation List (RFQ)'}</span>
                  </span>
                  <span className="font-tabular text-xs font-bold text-[#6EE7B7]">
                    {quoteItems.length}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onToggleLang();
                    setMobileOpen(false);
                  }}
                  className="w-full py-3 px-4 border border-white/20 text-white text-sm font-medium flex items-center justify-center gap-2 hover:bg-white/10 transition-colors"
                >
                  <Globe className="w-4 h-4" />
                  <span>{isAr ? 'Switch to English' : 'التبديل إلى العربية'}</span>
                </button>
                <a
                  href={buildHash({ page: 'contact', inquiryMode: 'quote' })}
                  onClick={(e) => handleLinkClick(e, { page: 'contact', inquiryMode: 'quote' })}
                  className="w-full py-3.5 px-4 bg-[#10B981] text-[#0B110E] text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#34D399] transition-colors"
                >
                  <span>{isAr ? 'اطلب عرض سعر' : 'Request a Quote'}</span>
                  <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
                </a>
                <p className="pt-2 text-xs text-white/50 text-center" dir="ltr">
                  {COMPANY_INFO.email}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
