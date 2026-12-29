import { CatalogueItem, QuoteCartEntry } from '../types/catalogue';
import { Language, RouteState } from '../types/site';
import { CatalogueCredentialsStrip } from '../components/CatalogueCredentialsStrip';
import { CatalogueWarrantySection } from '../components/CatalogueWarrantySection';
import { FinalCta } from '../components/FinalCta';
import { ProductCatalogue } from '../components/ProductCatalogue';
import { TestingSupervisionSection } from '../components/TestingSupervisionSection';

interface ProductsPageProps {
  lang: Language;
  quoteItems: QuoteCartEntry[];
  onAddToQuote: (item: CatalogueItem, quantity?: number) => void;
  onClearQuoteCart: () => void;
  onNavigate: (route: RouteState) => void;
}

export function ProductsPage({
  lang,
  quoteItems,
  onAddToQuote,
  onClearQuoteCart,
  onNavigate,
}: ProductsPageProps) {
  return (
    <div className="pt-[72px] bg-[#F7F8F5]">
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
    </div>
  );
}
