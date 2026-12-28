import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Eye, FileText } from 'lucide-react';
import { PRODUCT_SYSTEMS, t } from '../data/content';
import { CATALOGUE_ITEMS } from '../data/productCatalogue';
import { CatalogueItem, QuoteCartEntry } from '../types/catalogue';
import { Language, ProductSystem, RouteState } from '../types/site';
import { buildHash } from '../utils/router';
import { CatalogueCredentialsStrip } from '../components/CatalogueCredentialsStrip';
import { CatalogueWarrantySection } from '../components/CatalogueWarrantySection';
import { FinalCta } from '../components/FinalCta';
import { ProductCatalogue } from '../components/ProductCatalogue';
import { ProductQuickDrawer } from '../components/ProductQuickDrawer';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { TestingSupervisionSection } from '../components/TestingSupervisionSection';

interface ProductsPageProps {
  lang: Language;
  quoteItems: QuoteCartEntry[];
  onAddToQuote: (item: CatalogueItem, quantity?: number) => void;
  onClearQuoteCart: () => void;
  onNavigate: (route: RouteState) => void;
}

type FilterKey = 'all' | 'pprc' | 'hdpe' | 'components';

export function ProductsPage({
  lang,
  quoteItems,
  onAddToQuote,
  onClearQuoteCart,
  onNavigate,
}: ProductsPageProps) {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [quickProduct, setQuickProduct] = useState<ProductSystem | null>(null);
  const isAr = lang === 'ar';

  const filters: { key: FilterKey; label: string }[] = [
    { key: 'all', label: isAr ? 'جميع الأنظمة' : 'All Systems' },
    { key: 'pprc', label: isAr ? 'بولي بروبلين PPR' : 'PPR / PPRC' },
    { key: 'hdpe', label: isAr ? 'بولي إيثيلين HDPE' : 'HDPE' },
    { key: 'components', label: isAr ? 'الصمامات والوصلات' : 'Valves & Fittings' },
  ];

  const visibleProducts =
    filter === 'all'
      ? PRODUCT_SYSTEMS
      : PRODUCT_SYSTEMS.filter((item) => item.categoryKey === filter);

  return (
    <div className="pt-[72px] bg-[#F7F8F5]">
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 pt-14 pb-12 lg:pt-20 lg:pb-16 border-b border-[#101814]/10">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wider text-[#064E3B] mb-4">
            {isAr ? 'الكتالوج الفني والمنتجات' : 'Technical Product Portfolio'}
          </p>
          <h1 className="text-[clamp(2.2rem,4.4vw,3.8rem)] font-bold leading-[1.06] tracking-tight text-[#101814]">
            {isAr
              ? 'أنظمة أنابيب ووصلات معتمدة لمشاريع المياه والبنية التحتية.'
              : 'Engineered Thermoplastic Piping Systems.'}
          </h1>
          <p className="mt-5 text-[15.5px] sm:text-lg text-[#435048] leading-relaxed max-w-2xl">
            {isAr
              ? 'مجموعة متكاملة من أنظمة PPR / PPRC وHDPE والملحقات المصنّعة في المملكة وفق معايير SASO وWRAS وISO.'
              : 'Explore Green Pipes core product lines manufactured at our Al-Kharj facility to Saudi (SASO), WRAS, and European standards.'}
          </p>
        </Reveal>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {filters.map((item) => {
              const active = filter === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setFilter(item.key)}
                  className={`px-4 py-2.5 text-xs sm:text-[13px] font-semibold transition-colors whitespace-nowrap border ${
                    active
                      ? 'bg-[#064E3B] text-white border-[#064E3B]'
                      : 'bg-transparent text-[#435048] border-[#101814]/15 hover:border-[#064E3B] hover:text-[#101814]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              document
                .getElementById('complete-catalogue')
                ?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#101814] text-white text-xs sm:text-[13px] font-semibold hover:bg-[#064E3B] transition-colors whitespace-nowrap"
          >
            <span>
              {isAr
                ? `تصفح الكتالوج الكامل (${CATALOGUE_ITEMS.length} صنف)`
                : `Browse Complete SKU Catalogue (${CATALOGUE_ITEMS.length})`}
            </span>
            <ArrowDown className="w-3.5 h-3.5 shrink-0" />
          </button>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 py-14 lg:py-20 space-y-10">
        {visibleProducts.map((product, index) => (
          <motion.article
            key={product.slug}
            layout
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="group grid grid-cols-1 lg:grid-cols-12 border border-[#101814]/12 bg-white overflow-hidden hover:border-[#064E3B]/45 hover:shadow-[0_20px_48px_-28px_rgba(6,78,59,0.22)] transition-all duration-300"
          >
            <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto bg-white border-b lg:border-b-0 lg:border-e border-[#101814]/10 p-6 sm:p-8 flex items-center justify-center overflow-hidden">
              <SafeImage
                imageKey={product.imageKey}
                alt={t(product.name, lang)}
                containerClassName="w-full h-full bg-white flex items-center justify-center overflow-hidden"
                className="w-full h-full max-h-[340px] object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
            </div>

            <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#5D6A62] font-tabular mb-3">
                  <span>{product.code}.</span>
                  <span>{t(product.pressureSummary, lang)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{product.standards.join(' / ')}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#101814] leading-snug">
                  {t(product.name, lang)}
                </h2>
                <p className="mt-3 text-[15px] text-[#435048] leading-relaxed max-w-2xl">
                  {t(product.summary, lang)}
                </p>

                <div className="mt-6 pt-6 border-t border-[#101814]/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {product.applications.map((app) => (
                    <div key={app.en} className="flex items-start gap-2.5 text-sm text-[#435048]">
                      <span className="w-1.5 h-1.5 bg-[#064E3B] mt-2 shrink-0" />
                      <span>{t(app, lang)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#101814]/10 flex flex-wrap items-center gap-5">
                <a
                  href={buildHash({ page: 'product-detail', productSlug: product.slug })}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: 'product-detail', productSlug: product.slug });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#0A5F49] transition-colors whitespace-nowrap"
                >
                  <span>{isAr ? 'استعراض المواصفات الكاملة' : 'View Technical Details'}</span>
                  <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
                </a>
                <button
                  type="button"
                  onClick={() => setQuickProduct(product)}
                  className="inline-flex items-center gap-2 px-4 py-3 border border-[#101814]/20 text-[#101814] text-sm font-medium hover:border-[#064E3B] hover:text-[#064E3B] transition-colors whitespace-nowrap"
                >
                  <Eye className="w-4 h-4" />
                  <span>{isAr ? 'معاينة سريعة' : 'Quick Preview'}</span>
                </button>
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
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#101814] hover:text-[#064E3B] transition-colors whitespace-nowrap"
                >
                  <FileText className="w-4 h-4" />
                  <span>{isAr ? 'طلب نشرة فنية / تسعير' : 'Request Submittal & Quote'}</span>
                </a>
              </div>
            </div>
          </motion.article>
        ))}

        {/* Submittal Transparency Note */}
        <div className="p-7 sm:p-9 bg-[#101814] text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h3 className="text-lg font-semibold text-white">
              {isAr
                ? 'جداول الأقطار التفصيلية والكتالوج الرسمي للأسعار'
                : 'Technical Submittals & Official Catalogue Price List'}
            </h3>
            <p className="mt-2 text-sm text-white/75 leading-relaxed">
              {isAr
                ? 'يمكنك تصفح كافة أصناف الكتالوج الرسمي ورموزها ومقاساتها وأسعارها الأساسية أدناه. كما يتم تزويد الاستشاريين والمقاولين بسماكات الجدار ومخططات الاعتماد الفني مباشرة عند تقديم طلب التسعير.'
                : 'Browse every SKU, size, and base list price from the official Green Pipes catalogue below. Project-specific wall-thickness schedules, SDR data, and formal engineering submittals are supplied directly with each quotation.'}
            </p>
          </div>
          <a
            href={buildHash({ page: 'contact', inquiryMode: 'quote' })}
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ page: 'contact', inquiryMode: 'quote' });
            }}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#10B981] text-[#0B110E] text-sm font-semibold hover:bg-[#34D399] transition-colors whitespace-nowrap shrink-0"
          >
            <span>{isAr ? 'اطلب الملف الفني' : 'Request Datasheet'}</span>
            <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
          </a>
        </div>
      </section>

      <ProductCatalogue
        lang={lang}
        quoteItems={quoteItems}
        onAddToQuote={onAddToQuote}
        onClearQuoteCart={onClearQuoteCart}
        onNavigate={onNavigate}
      />

      <TestingSupervisionSection lang={lang} />

      <CatalogueWarrantySection lang={lang} onNavigate={onNavigate} />

      <CatalogueCredentialsStrip lang={lang} />

      <FinalCta lang={lang} onNavigate={onNavigate} />
      <ProductQuickDrawer
        product={quickProduct}
        lang={lang}
        onClose={() => setQuickProduct(null)}
        onNavigate={onNavigate}
      />
    </div>
  );
}
