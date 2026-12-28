import { ArrowRight } from 'lucide-react';
import { t } from '../data/content';
import { CATALOGUE_ITEMS } from '../data/productCatalogue';
import { DETAIL_GALLERY_ITEMS } from '../data/productStory';
import { CatalogueItem } from '../types/catalogue';
import { Language, RouteState } from '../types/site';
import { resolveItemByCode } from '../utils/productStory';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

interface DetailGallerySectionProps {
  lang: Language;
  onInspectItem: (item: CatalogueItem) => void;
  onNavigate: (route: RouteState) => void;
}

export function DetailGallerySection({
  lang,
  onInspectItem,
  onNavigate,
}: DetailGallerySectionProps) {
  const isAr = lang === 'ar';

  return (
    <section
      id="ch4"
      aria-label={isAr ? 'الفصل 04 — كل تفصيلة تصنع الفرق' : 'Chapter 04 — Every Detail Matters'}
      className="bg-[#F7F8F5] py-20 lg:py-28 scroll-mt-[72px] border-b border-[#101814]/8"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-medium text-[#064E3B] mb-3 font-tabular">
              {isAr ? '04. الدقة والتصنيع' : '04. Every Detail Matters'}
            </p>
            <h2 className="text-[clamp(1.9rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-tight text-[#101814]">
              {isAr
                ? 'هندسة واضحة في كل وصلة ومحبس وأداة.'
                : 'Precision Machined Where Systems Connect.'}
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="max-w-sm text-sm text-[#435048] leading-relaxed">
            {isAr
              ? 'صور أصلية من كتالوج الأنابيب الخضراء الرسمي تبرز تفاصيل السن النحاسي والمحابس وأجهزة الاختبار.'
              : 'Authentic macro photography from the official catalogue showing threaded brass inserts, valves, UV fittings, and commissioning tools.'}
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {DETAIL_GALLERY_ITEMS.map((entry, idx) => {
            const linkedItem = entry.skuCode
              ? resolveItemByCode(CATALOGUE_ITEMS, entry.skuCode)
              : undefined;

            const handleOpen = () => {
              if (linkedItem) {
                onInspectItem(linkedItem);
              } else {
                onNavigate({
                  page: 'contact',
                  inquiryMode: 'quote',
                  preselectedProduct: 'custom-manifolds',
                });
              }
            };

            return (
              <Reveal key={entry.id} delay={idx * 0.04} className="h-full">
                <button
                  type="button"
                  onClick={handleOpen}
                  className="group w-full h-full text-start bg-white border border-[#101814]/10 hover:border-[#064E3B]/45 hover:shadow-[0_18px_40px_-24px_rgba(6,78,59,0.28)] transition-all duration-300 flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    <div className="aspect-[4/3] bg-white p-6 flex items-center justify-center border-b border-[#101814]/8 overflow-hidden">
                      <SafeImage
                        src={entry.imageSrc}
                        alt={t(entry.title, lang)}
                        containerClassName="w-full h-full bg-white flex items-center justify-center"
                        className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-1.5 text-[11px] text-[#5D6A62] font-tabular mb-2">
                        <span>{t(entry.categoryLabel, lang)}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono">
                          {entry.skuCode ? entry.skuCode : `p. ${entry.sourcePage}`}
                        </span>
                      </div>
                      <h3 className="text-[15.5px] font-bold text-[#101814] group-hover:text-[#064E3B] transition-colors leading-snug">
                        {t(entry.title, lang)}
                      </h3>
                      <p className="mt-2 text-xs text-[#435048] leading-relaxed">
                        {t(entry.fact, lang)}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 pb-4 pt-2 flex items-center justify-between text-xs font-semibold text-[#064E3B]">
                    <span>
                      {linkedItem
                        ? isAr
                          ? 'عرض المواصفات'
                          : 'Inspect SKU'
                        : isAr
                        ? 'طلب تصنيع'
                        : 'Request Quote'}
                    </span>
                    <ArrowRight
                      className={`w-3.5 h-3.5 transition-transform group-hover:translate-x-1 ${
                        isAr ? 'rotate-180 group-hover:-translate-x-1' : ''
                      }`}
                    />
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
