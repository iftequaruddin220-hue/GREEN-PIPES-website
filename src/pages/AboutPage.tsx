import { useEffect, useState } from 'react';
import {
  Building2,
  ChevronLeft,
  ChevronRight,
  Expand,
  ExternalLink,
  Factory,
  MapPin,
  Navigation,
  X,
} from 'lucide-react';
import { COMPANY_INFO, FACTORY_GALLERY, VERIFIED_METRICS, t } from '../data/content';
import { Language } from '../types/site';
import { buildDirectionsUrl, buildMapsPlaceUrl } from '../components/GreenPipesLocationMap';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  lang: Language;
}

export function AboutPage({ lang }: AboutPageProps) {
  const isAr = lang === 'ar';
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % FACTORY_GALLERY.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + FACTORY_GALLERY.length) % FACTORY_GALLERY.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex]);

  const activePhoto = lightboxIndex !== null ? FACTORY_GALLERY[lightboxIndex] : null;

  return (
    <div className="pt-[72px] bg-[#F7F8F5]">
      {/* Editorial Masthead */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 pt-10 pb-12 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
          <Reveal className="lg:col-span-8">
            <p className="text-xs font-semibold tracking-wider text-[#064E3B] mb-4">
              {isAr ? 'عن شركة الأنابيب الخضراء' : 'About Green Pipes Company'}
            </p>
            <h1 className="text-[clamp(2.2rem,4.5vw,3.9rem)] font-bold leading-[1.06] tracking-tight text-[#101814]">
              {isAr
                ? 'أكثر من ثلاثة عقود من الخبرة السعودية في صناعة أنظمة الأنابيب.'
                : 'Over Three Decades of Saudi Experience in Piping Systems.'}
            </h1>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-4">
            <p className="text-[15.5px] text-[#435048] leading-relaxed">
              {isAr
                ? 'تتخصص شركة الأنابيب الخضراء في تصنيع وتوريد أنظمة الأنابيب الحرارية ووصلاتها للمشاريع السكنية والتجارية ومشاريع البنية التحتية في المملكة العربية السعودية.'
                : 'Green Pipes Company specializes in manufacturing and supplying thermoplastic piping systems and fittings engineered for Saudi residential, commercial, and infrastructure demands.'}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="mt-12 lg:mt-16">
          <div className="w-full overflow-hidden border border-[#101814]/12 bg-white">
            {/* Real Al-Kharj Factory Photo Mosaic */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 p-2.5 bg-white">
              {/* Primary Signage Façade */}
              <button
                type="button"
                onClick={() => setLightboxIndex(0)}
                className="group relative lg:col-span-7 overflow-hidden bg-[#101814] text-start aspect-[4/3] lg:aspect-auto lg:min-h-[470px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#064E3B]"
                aria-label={t(FACTORY_GALLERY[0].caption, lang)}
              >
                <SafeImage
                  src={FACTORY_GALLERY[0].src}
                  alt={t(FACTORY_GALLERY[0].caption, lang)}
                  priority
                  containerClassName="w-full h-full bg-[#101814]"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-40 sm:h-44 bg-gradient-to-t from-[#0A110E]/92 via-[#0A110E]/60 to-transparent z-10"
                />
                <div className="absolute inset-x-0 bottom-0 z-20 p-5 sm:p-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold tracking-wider text-[#6EE7B7] mb-1 flex items-center gap-1.5 drop-shadow-sm">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {isAr ? 'المنطقة الصناعية بالخرج، المملكة العربية السعودية' : 'Al-Kharj Industrial Area, Saudi Arabia'}
                      </span>
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-white drop-shadow-sm">
                      {t(FACTORY_GALLERY[0].caption, lang)}
                    </p>
                  </div>
                  <span className="inline-flex items-center justify-center w-9 h-9 bg-black/35 backdrop-blur-sm border border-white/30 text-white shrink-0 transition-colors group-hover:bg-[#064E3B]">
                    <Expand className="w-4 h-4" />
                  </span>
                </div>
              </button>

              {/* Supporting Architectural Angles */}
              <div className="lg:col-span-5 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(1)}
                  className="group relative overflow-hidden bg-[#101814] aspect-[16/10] w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#064E3B]"
                  aria-label={t(FACTORY_GALLERY[1].caption, lang)}
                >
                  <SafeImage
                    src={FACTORY_GALLERY[1].src}
                    alt={t(FACTORY_GALLERY[1].caption, lang)}
                    containerClassName="w-full h-full bg-[#101814]"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[#0C1410]/0 group-hover:bg-[#0C1410]/15 transition-colors"
                  />
                </button>

                <div className="grid grid-cols-2 gap-2.5 flex-1">
                  {FACTORY_GALLERY.slice(2).map((photo, idx) => (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => setLightboxIndex(idx + 2)}
                      className="group relative overflow-hidden bg-[#101814] aspect-[4/3] lg:aspect-auto w-full h-full min-h-[140px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#064E3B]"
                      aria-label={t(photo.caption, lang)}
                    >
                      <SafeImage
                        src={photo.src}
                        alt={t(photo.caption, lang)}
                        containerClassName="w-full h-full bg-[#101814]"
                        className={`w-full h-full object-cover ${photo.objectPosition ?? 'object-center'} transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[#0C1410]/0 group-hover:bg-[#0C1410]/15 transition-colors"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Grounded Al-Kharj Factory Editorial Band */}
            <div className="border-t border-[#101814]/10 bg-[#EEEFE9]/55 px-6 sm:px-8 lg:px-10 py-7 lg:py-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                <div className="lg:col-span-5">
                  <p className="text-xs font-semibold tracking-wider text-[#064E3B] mb-1.5">
                    {isAr ? 'المنشأة الصناعية — الخرج' : 'Manufacturing Facility — Al-Kharj'}
                  </p>
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#101814] leading-snug">
                    {isAr
                      ? 'مصنع الأنابيب الخضراء بالخرج'
                      : 'Green Pipes Factory, Al-Kharj'}
                  </h2>
                </div>
                <div className="lg:col-span-7 space-y-5">
                  <p className="text-[14.5px] sm:text-[15px] text-[#435048] leading-[1.75]">
                    {isAr ? (
                      <>
                        يقع مصنع الأنابيب الخضراء في المنطقة الصناعية بالخرج بمنطقة الرياض على مساحة{' '}
                        <bdi>20,000</bdi> متر مربع، ويضم خطوط إنتاج حديثة لأنظمة{' '}
                        <bdi dir="ltr">PPR / PPRC</bdi> و<bdi dir="ltr">HDPE</bdi> إلى جانب مختبرات
                        متخصصة للاختبارات الفيزيائية والميكانيكية وقياسات الأبعاد وفق معايير{' '}
                        <bdi dir="ltr">ISO 9001</bdi> و<bdi dir="ltr">14001</bdi> و
                        <bdi dir="ltr">45001</bdi> والمواصفات السعودية (<bdi dir="ltr">SASO</bdi>).
                      </>
                    ) : (
                      'Located in the Al-Kharj Industrial Area in the Riyadh Region, our 20,000 m² manufacturing facility houses modern PPR/PPRC and HDPE extrusion lines alongside dedicated physical, mechanical, and dimensional testing laboratories operating under ISO 9001, 14001, 45001, and SASO standards.'
                    )}
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-[#101814]/10">
                    <div>
                      <p className="text-sm font-bold text-[#064E3B] font-tabular">
                        <span dir="ltr" className="inline-block">
                          {COMPANY_INFO.factory.areaSqm} m²
                        </span>
                      </p>
                      <p className="text-[11.5px] text-[#5D6A62] mt-0.5">
                        {isAr ? 'المساحة الصناعية' : 'Facility Footprint'}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#101814]">
                        {isAr ? 'الخرج، منطقة الرياض' : 'Al-Kharj, Riyadh Region'}
                      </p>
                      <p className="text-[11.5px] text-[#5D6A62] mt-0.5">
                        {isAr ? 'موقع المصنع' : 'Industrial Location'}
                      </p>
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <p className="text-sm font-bold text-[#101814]">
                        {isAr ? 'صناعة سعودية · ISO · SASO' : 'Saudi Made · ISO · SASO'}
                      </p>
                      <p className="text-[11.5px] text-[#5D6A62] mt-0.5">
                        {isAr ? 'الجودة والاعتمادات' : 'Standards & Origin'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Verified Key Figures Bar */}
      <section className="bg-[#EEEFE9] border-y border-[#101814]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {VERIFIED_METRICS.map((metric) => (
            <div key={metric.label.en} className="space-y-1.5">
              <div className="flex items-baseline gap-2">
                <span
                  dir="ltr"
                  className="text-3xl font-bold text-[#064E3B] font-tabular inline-block"
                >
                  {metric.value}
                </span>
                {metric.unit && (
                  <span className="text-xs font-semibold text-[#5D6A62]">
                    {t(metric.unit, lang)}
                  </span>
                )}
              </div>
              <h2 className="text-sm font-semibold text-[#101814]">{t(metric.label, lang)}</h2>
              <p className="text-xs text-[#435048] leading-relaxed">{t(metric.detail, lang)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <Reveal className="pt-6 border-t border-[#064E3B]">
            <p className="text-xs font-semibold tracking-wider text-[#064E3B] mb-3">
              {isAr ? '01. الرؤية' : '01. Our Vision'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#101814] leading-snug">
              {isAr
                ? 'أن نكون من أبرز المصنعين الإقليميين لأنابيب ووصلات البولي بروبلين عالية الجودة.'
                : 'A Leading Regional Manufacturer of High-Quality Polypropylene Systems.'}
            </h2>
            <p className="mt-4 text-[15.5px] text-[#435048] leading-[1.75]">
              {isAr
                ? 'تهدف الأنابيب الخضراء إلى ترسيخ مكانتها كواحدة من أكبر وأبرز الشركات المصنعة لأنابيب ووصلات البولي بروبلين في المنطقة، وشريك موثوق في تقديم حلول متكاملة ومستدامة لعملائها.'
                : 'To become one of the region’s largest and most prominent manufacturers of high-quality polypropylene pipes and fittings, strengthening our position as a trusted partner delivering integrated and sustainable customer solutions.'}
            </p>
          </Reveal>

          <Reveal delay={0.08} className="pt-6 border-t border-[#101814]/25">
            <p className="text-xs font-semibold tracking-wider text-[#064E3B] mb-3">
              {isAr ? '02. الهدف والرسالة' : '02. Goal & Mission'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#101814] leading-snug">
              {isAr
                ? 'تطوير مستمر للمنتجات والأداء وفق أعلى معايير الجودة والسلامة.'
                : 'Continuous Product Advancement Backed by Modern Manufacturing.'}
            </h2>
            <p className="mt-4 text-[15.5px] text-[#435048] leading-[1.75]">
              {isAr
                ? 'الاستمرار في تطوير منتجاتنا وتعزيز كفاءة الأداء وفق معايير الجودة والسلامة المعتمدة، عبر توظيف التقنيات الحديثة وممارسات التصنيع المتقدمة لخدمة الأسواق المحلية والدولية.'
                : 'Continuously developing products and enhancing performance according to recognized quality and safety standards by utilizing advanced technologies and modern manufacturing practices to serve local and international markets.'}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Founder & Leadership */}
      <section className="bg-[#101814] text-white py-20 lg:py-28 dark-grid-bg">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-5">
              <div className="relative overflow-hidden border border-white/12 bg-[radial-gradient(ellipse_at_50%_38%,#284A3D_0%,#162720_58%,#0C1410_100%)] pt-8 px-4 sm:px-6 flex items-end justify-center aspect-[4/4.6] max-w-[460px] mx-auto lg:mx-0">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0A110D]/75 to-transparent z-10"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 border border-white/[0.06] m-2.5"
                />
                <SafeImage
                  src="/assets/aistudio/IMG_1524_____________911c3728.png"
                  alt={t(COMPANY_INFO.founder.name, lang)}
                  containerClassName="relative w-full h-full flex items-end justify-center bg-transparent"
                  className="w-full h-full object-contain object-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,0.5)] select-none"
                />
              </div>
              <div className="mt-4 max-w-[460px] mx-auto lg:mx-0 flex flex-col gap-0.5 text-xs text-white/60">
                <span className="font-semibold text-white/90">
                  {t(COMPANY_INFO.founder.name, lang)}
                </span>
                <span className="text-[#34D399] font-medium">
                  {t(COMPANY_INFO.founder.role, lang)}
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7 space-y-9">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#34D399] mb-4">
                  {isAr ? 'القيادة والتأسيس' : 'Founding Leadership'}
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-[1.12]">
                  {isAr ? 'رؤية تأسيسية قائمة على الخبرة الوطنية.' : 'Built on Experience & Industrial Commitment.'}
                </h2>
              </div>

              <div className="pt-8 border-t border-white/15">
                <p className="text-xs text-[#34D399] font-medium mb-2">
                  {t(COMPANY_INFO.founder.role, lang)}
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold text-white">
                  {t(COMPANY_INFO.founder.name, lang)}
                </h3>
                <p className="mt-4 text-[15.5px] text-white/75 leading-[1.8] max-w-2xl">
                  {t(COMPANY_INFO.founder.bio, lang)}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Chief Executive Officer */}
      <section className="bg-[#F7F8F5] border-b border-[#101814]/10 py-20 lg:py-28 editorial-grid-bg">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Executive Biography & Strategic Pillars */}
            <Reveal className="lg:col-span-7 order-2 lg:order-1 space-y-8">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#064E3B] mb-3">
                  {isAr ? 'القيادة التنفيذية' : 'Executive Leadership'}
                </p>
                <h2 className="text-[clamp(2rem,3.6vw,3.1rem)] font-bold tracking-tight text-[#101814] leading-[1.08]">
                  {t(COMPANY_INFO.ceo.name, lang)}
                </h2>
                <p className="mt-2.5 text-sm font-medium text-[#064E3B] flex flex-wrap items-center gap-2">
                  <span>{t(COMPANY_INFO.ceo.role, lang)}</span>
                  <span aria-hidden="true" className="text-[#101814]/25">
                    ·
                  </span>
                  <span className="text-[#5D6A62] font-normal">
                    {isAr ? 'شركة الأنابيب الخضراء' : 'Green Pipes Company'}
                  </span>
                </p>
              </div>

              <p className="text-[16px] text-[#435048] leading-[1.8] max-w-2xl">
                {t(COMPANY_INFO.ceo.bio, lang)}
              </p>
            </Reveal>

            {/* Studio Executive Portrait */}
            <Reveal delay={0.08} className="lg:col-span-5 order-1 lg:order-2">
              <div className="relative overflow-hidden border border-[#101814]/15 bg-[#142023] aspect-[4/4.6] max-w-[460px] mx-auto lg:ms-auto lg:me-0 shadow-[0_28px_64px_-28px_rgba(16,24,20,0.42)]">
                <SafeImage
                  src="/assets/aistudio/Abdullah_Mohammad_Alhussain_____________________c4b094d4.jpg"
                  alt={t(COMPANY_INFO.ceo.name, lang)}
                  containerClassName="w-full h-full bg-[#142023]"
                  className="w-full h-full object-cover object-top select-none"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0C1417]/50 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 border border-white/12 m-2.5"
                />
              </div>
              <div className="mt-4 max-w-[460px] mx-auto lg:ms-auto lg:me-0 flex items-center justify-between gap-4 text-xs text-[#5D6A62]">
                <span className="font-semibold text-[#101814]">
                  {t(COMPANY_INFO.ceo.name, lang)}
                </span>
                <span className="text-[#064E3B] font-semibold shrink-0">
                  {t(COMPANY_INFO.ceo.role, lang)}
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Board of Directors */}
      <section className="bg-white border-b border-[#101814]/10 py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-10 lg:pb-12 mb-12 lg:mb-14 border-b border-[#101814]/10">
            <Reveal className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wider text-[#064E3B] mb-3">
                {isAr ? 'الحوكمة والقيادة' : 'Governance'}
              </p>
              <h2 className="text-[clamp(2rem,3.6vw,3.1rem)] font-bold tracking-tight text-[#101814] leading-[1.08]">
                {isAr ? 'مجلس الإدارة' : 'Board of Directors'}
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-5">
              <p className="text-[15.5px] text-[#435048] leading-relaxed">
                {isAr
                  ? 'إشراف استراتيجي يوجّه معايير التصنيع والحوكمة والنمو طويل الأمد لشركة الأنابيب الخضراء في المملكة.'
                  : 'Strategic oversight guiding Green Pipes Company’s manufacturing standards, governance, and long-term growth across the Kingdom.'}
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {COMPANY_INFO.boardOfDirectors.map((member, index) => (
              <Reveal key={member.id} delay={index * 0.08} className="group">
                <div className="relative overflow-hidden border border-[#101814]/12 bg-[#F4F5F1] aspect-[4/4.6]">
                  <SafeImage
                    src={member.image}
                    alt={t(member.alt, lang)}
                    containerClassName="w-full h-full bg-[#F4F5F1]"
                    className={`w-full h-full object-cover ${member.objectPosition} select-none transition-transform duration-500 ease-out group-hover:scale-[1.02]`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#101814]/[0.08] to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 border border-[#101814]/[0.06] m-2.5"
                  />
                </div>
                <div className="mt-4 pt-3.5 border-t border-[#101814]/10">
                  <h3 className="text-lg font-bold text-[#101814] leading-snug">
                    {t(member.name, lang)}
                  </h3>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Riyadh HQ vs Al-Kharj Factory */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 py-14 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <Reveal className="p-7 sm:p-10 bg-[#EEEFE9] border border-[#101814]/10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <Building2 className="w-6 h-6 text-[#064E3B]" />
              <h3 className="text-xl font-bold text-[#101814]">
                {t(COMPANY_INFO.headOffice.label, lang)}
              </h3>
              <p className="text-sm text-[#435048] leading-relaxed flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#064E3B] shrink-0 mt-0.5" />
                <span>{t(COMPANY_INFO.headOffice.address, lang)}</span>
              </p>
              <p className="text-xs text-[#5D6A62]">
                {isAr
                  ? 'المبيعات، الاعتمادات الهندسية، طلبات التسعير، وتنسيق المشاريع.'
                  : 'Commercial management, technical submittals, BOQ quotations, and client coordination.'}
              </p>
            </div>
            <div className="pt-4 border-t border-[#101814]/10 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
              <a
                href={buildDirectionsUrl('hq')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#064E3B] hover:underline"
              >
                <Navigation className="w-3.5 h-3.5 shrink-0" />
                <span>{isAr ? 'الحصول على الاتجاهات' : 'Get Directions'}</span>
              </a>
              <a
                href={buildMapsPlaceUrl('hq')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#435048] hover:text-[#101814] transition-colors"
              >
                <span>{isAr ? 'خرائط Google' : 'Google Maps'}</span>
                <ExternalLink className="w-3 h-3 shrink-0" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="p-7 sm:p-10 bg-[#EEEFE9] border border-[#101814]/10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <Factory className="w-6 h-6 text-[#064E3B]" />
              <h3 className="text-xl font-bold text-[#101814]">
                {t(COMPANY_INFO.factory.label, lang)}
              </h3>
              <p className="text-sm text-[#435048] leading-relaxed flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#064E3B] shrink-0 mt-0.5" />
                <span>{t(COMPANY_INFO.factory.address, lang)}</span>
              </p>
              <p className="text-xs text-[#5D6A62] font-tabular">
                {isAr ? (
                  <>
                    منشأة صناعية بمساحة <bdi dir="ltr">20,000 m²</bdi> تضم خطوط الإنتاج ومختبرات
                    الفحص وضبط الجودة.
                  </>
                ) : (
                  '20,000 m² industrial plant housing extrusion lines and quality testing laboratories.'
                )}
              </p>
            </div>
            <div className="pt-4 border-t border-[#101814]/10 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
              <a
                href={buildDirectionsUrl('plant')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#064E3B] hover:underline"
              >
                <Navigation className="w-3.5 h-3.5 shrink-0" />
                <span>{isAr ? 'الحصول على الاتجاهات' : 'Get Directions'}</span>
              </a>
              <a
                href={buildMapsPlaceUrl('plant')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#435048] hover:text-[#101814] transition-colors"
              >
                <span>{isAr ? 'خرائط Google' : 'Google Maps'}</span>
                <ExternalLink className="w-3 h-3 shrink-0" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Factory Gallery Lightbox */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(activePhoto.caption, lang)}
          className="fixed inset-0 z-50 bg-[#0A110E]/92 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label={isAr ? 'إغلاق' : 'Close'}
            className="absolute top-5 end-5 w-11 h-11 flex items-center justify-center bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="relative max-w-5xl w-full flex items-center justify-center gap-3 sm:gap-5"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setLightboxIndex(
                  (lightboxIndex - 1 + FACTORY_GALLERY.length) % FACTORY_GALLERY.length
                )
              }
              aria-label={isAr ? 'الصورة السابقة' : 'Previous photo'}
              className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 flex items-center justify-center bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="w-full max-h-[76vh] bg-[#101814] border border-white/15 overflow-hidden">
              <img
                src={activePhoto.src}
                alt={t(activePhoto.caption, lang)}
                className="w-full h-full max-h-[76vh] object-contain mx-auto"
              />
            </div>

            <button
              type="button"
              onClick={() => setLightboxIndex((lightboxIndex + 1) % FACTORY_GALLERY.length)}
              aria-label={isAr ? 'الصورة التالية' : 'Next photo'}
              className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 flex items-center justify-center bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div
            className="mt-4 max-w-5xl w-full flex items-center justify-between gap-4 text-xs sm:text-sm text-white/80"
            onClick={(e) => e.stopPropagation()}
          >
            <span>{t(activePhoto.caption, lang)}</span>
            <span className="font-tabular text-white/60 shrink-0" dir="ltr">
              {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
              {String(FACTORY_GALLERY.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
