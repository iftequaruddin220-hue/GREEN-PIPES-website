/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ManufacturingPage } from './pages/ManufacturingPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProductsPage } from './pages/ProductsPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { QualityPage } from './pages/QualityPage';
import { CATALOGUE_ITEMS } from './data/productCatalogue';
import { CatalogueItem, QuoteCartEntry } from './types/catalogue';
import { Language, RouteState } from './types/site';
import {
  loadQuoteCart,
  removeQuoteItem,
  saveQuoteCart,
  setQuoteItemQuantity,
  upsertQuoteItem,
} from './utils/catalogue';
import { buildHash, parseRoute } from './utils/router';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem('gp_lang');
      return saved === 'ar' ? 'ar' : 'en';
    } catch {
      return 'en';
    }
  });

  const [route, setRoute] = useState<RouteState>(() => parseRoute(window.location.hash));
  const [quoteItems, setQuoteItems] = useState<QuoteCartEntry[]>(() =>
    loadQuoteCart(CATALOGUE_ITEMS)
  );
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setGmpQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  useEffect(() => {
    saveQuoteCart(quoteItems);
  }, [quoteItems]);

  const handleAddToQuote = (item: CatalogueItem, quantity = 1) => {
    setQuoteItems((prev) => upsertQuoteItem(prev, item, quantity));
  };

  const handleUpdateQuoteQty = (itemId: string, quantity: number) => {
    setQuoteItems((prev) => setQuoteItemQuantity(prev, itemId, quantity));
  };

  const handleRemoveQuoteItem = (itemId: string) => {
    setQuoteItems((prev) => removeQuoteItem(prev, itemId));
  };

  const handleClearQuoteCart = () => {
    setQuoteItems([]);
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'ar'
        ? 'الأنابيب الخضراء | أنظمة الأنابيب الحرارية — المملكة العربية السعودية'
        : 'Green Pipes | Thermoplastic Piping Systems — Saudi Arabia';
    try {
      window.localStorage.setItem('gp_lang', lang);
    } catch {
      // ignore storage errors in restricted iframes
    }
  }, [lang]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseRoute(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [route.page, route.productSlug]);

  const navigate = (nextRoute: RouteState) => {
    const nextHash = buildHash(nextRoute);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const routeKey = `${route.page}-${route.productSlug ?? ''}-${lang}`;

  const renderPage = () => {
    switch (route.page) {
      case 'home':
        return (
          <HomePage
            lang={lang}
            quoteItems={quoteItems}
            onAddToQuote={handleAddToQuote}
            onUpdateQuoteQty={handleUpdateQuoteQty}
            onRemoveQuoteItem={handleRemoveQuoteItem}
            onNavigate={navigate}
          />
        );
      case 'about':
        return <AboutPage lang={lang} onNavigate={navigate} />;
      case 'products':
        return (
          <ProductsPage
            lang={lang}
            quoteItems={quoteItems}
            onAddToQuote={handleAddToQuote}
            onClearQuoteCart={handleClearQuoteCart}
            onNavigate={navigate}
          />
        );
      case 'product-detail':
        return (
          <ProductDetailPage
            slug={route.productSlug ?? 'pprc'}
            lang={lang}
            onNavigate={navigate}
          />
        );
      case 'manufacturing':
        return <ManufacturingPage lang={lang} onNavigate={navigate} />;
      case 'quality':
        return <QualityPage lang={lang} onNavigate={navigate} />;
      case 'projects':
        return <ProjectsPage lang={lang} onNavigate={navigate} />;
      case 'contact':
        return (
          <ContactPage
            lang={lang}
            initialMode={route.inquiryMode ?? 'quote'}
            preselectedProduct={route.preselectedProduct}
            quoteItems={quoteItems}
            onAddToQuote={handleAddToQuote}
            onUpdateQuoteQty={handleUpdateQuoteQty}
            onRemoveQuoteItem={handleRemoveQuoteItem}
            onClearQuoteCart={handleClearQuoteCart}
            onNavigate={navigate}
          />
        );
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F7F8F5] text-[#101814]">
        {gmpQuotaExceeded && (
          <div
            role="alert"
            className="sticky top-0 z-50 bg-amber-100 border-b border-amber-300 text-amber-950 px-4 py-2.5 text-xs sm:text-sm flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center"
          >
            <span>
              {lang === 'ar'
                ? 'تم تجاوز الحصة المؤقتة لخرائط Google في هذه المعاينة.'
                : 'The preview Google Maps key has reached its quota limit or encountered an authorization error.'}
            </span>
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline hover:text-amber-900"
            >
              {lang === 'ar' ? 'كيفية حل المشكلة' : 'Learn how to resolve'}
            </a>
          </div>
        )}
        <ScrollProgress />
        <Navbar
          currentPage={route.page}
          lang={lang}
          onNavigate={navigate}
          onToggleLang={toggleLanguage}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={routeKey}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer lang={lang} onNavigate={navigate} onToggleLang={toggleLanguage} />
      </div>
    </MotionConfig>
  );
}
