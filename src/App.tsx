/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';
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
import { applyRouteMetadata } from './utils/seo';

const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const ManufacturingPage = lazy(() =>
  import('./pages/ManufacturingPage').then((m) => ({ default: m.ManufacturingPage }))
);
const ProductDetailPage = lazy(() =>
  import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage }))
);
const ProductsPage = lazy(() => import('./pages/ProductsPage').then((m) => ({ default: m.ProductsPage })));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage })));
const QualityPage = lazy(() => import('./pages/QualityPage').then((m) => ({ default: m.QualityPage })));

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
    try {
      window.localStorage.setItem('gp_lang', lang);
    } catch {
      // ignore storage errors in restricted iframes
    }
  }, [lang]);

  useEffect(() => {
    applyRouteMetadata(route, lang);
  }, [route.page, route.productSlug, route.inquiryMode, lang]);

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
        return <AboutPage lang={lang} />;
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
        return <QualityPage lang={lang} />;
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
        <ScrollProgress />
        <Navbar
          currentPage={route.page}
          lang={lang}
          quoteItems={quoteItems}
          onUpdateQuoteQty={handleUpdateQuoteQty}
          onRemoveQuoteItem={handleRemoveQuoteItem}
          onClearQuoteCart={handleClearQuoteCart}
          onNavigate={navigate}
          onToggleLang={toggleLanguage}
        />

        <main className="flex-1 min-h-[100svh]">
          <AnimatePresence mode="wait">
            <motion.div
              key={routeKey}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              <Suspense
                fallback={
                  <div
                    aria-busy="true"
                    className="min-h-[100svh] flex items-center justify-center bg-[#F7F8F5]"
                  >
                    <div className="w-8 h-8 border-2 border-[#064E3B]/25 border-t-[#064E3B] rounded-full animate-spin" />
                  </div>
                }
              >
                {renderPage()}
              </Suspense>
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer lang={lang} onNavigate={navigate} onToggleLang={toggleLanguage} />
      </div>
    </MotionConfig>
  );
}
