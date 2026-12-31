import { Language } from '../types/site';
import { CatalogueCredentialsStrip } from '../components/CatalogueCredentialsStrip';
import { CatalogueWarrantySection } from '../components/CatalogueWarrantySection';
import { PprEngineeringSuite } from '../components/PprEngineeringSuite';
import { ProductCatalogue } from '../components/ProductCatalogue';
import { TestingSupervisionSection } from '../components/TestingSupervisionSection';

interface ProductsPageProps {
  lang: Language;
}

export function ProductsPage({ lang }: ProductsPageProps) {
  return (
    <div className="pt-[72px] bg-[#F7F8F5]">
      <ProductCatalogue lang={lang} />

      <PprEngineeringSuite lang={lang} />

      <TestingSupervisionSection lang={lang} />

      <CatalogueWarrantySection lang={lang} />

      <CatalogueCredentialsStrip lang={lang} />
    </div>
  );
}
