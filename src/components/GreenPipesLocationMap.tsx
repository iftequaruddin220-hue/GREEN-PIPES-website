import { useState } from 'react';
import { Building2, ExternalLink, Factory, MapPin, Navigation, Route as RouteIcon } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';
import { Language } from '../types/site';

interface GreenPipesLocationMapProps {
  lang: Language;
}

export type FacilityKey = 'hq' | 'plant';

export const FACILITY_CONFIG: Record<
  FacilityKey,
  {
    query: string;
    embedQuery: string;
    zoom: number;
    title: { en: string; ar: string };
    address: { en: string; ar: string };
    meta?: { en: string; ar: string };
  }
> = {
  hq: {
    query: 'Green Pipes Company, Riyadh, Saudi Arabia',
    embedQuery: 'Green Pipes Company, Riyadh, Saudi Arabia',
    zoom: 16,
    title: {
      en: 'Riyadh Head Office',
      ar: 'المقر الرئيسي — الرياض',
    },
    address: COMPANY_INFO.headOffice.address,
  },
  plant: {
    query: 'Green Pipes Manufacturing Company, W7Q8+M4Q, Al-Kharj, Saudi Arabia',
    embedQuery: 'Green Pipes Factory, Al-Kharj, Saudi Arabia',
    zoom: 16,
    title: {
      en: 'Al-Kharj Manufacturing Plant',
      ar: 'مصنع الأنابيب الخضراء — الخرج',
    },
    address: COMPANY_INFO.factory.address,
    meta: {
      en: 'Facility Area: 20,000 m² · W7Q8+M4Q',
      ar: 'المساحة الصناعية: 20,000 م² · W7Q8+M4Q',
    },
  },
};

function buildEmbedUrl(facility: FacilityKey, lang: Language): string {
  const { embedQuery, zoom } = FACILITY_CONFIG[facility];
  const params = new URLSearchParams({
    q: embedQuery,
    t: 'm',
    z: String(zoom),
    ie: 'UTF8',
    output: 'embed',
    hl: lang,
  });
  return `https://maps.google.com/maps?${params.toString()}`;
}

export function buildMapsPlaceUrl(facility: FacilityKey): string {
  const { query } = FACILITY_CONFIG[facility];
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function buildDirectionsUrl(facility: FacilityKey): string {
  const { query } = FACILITY_CONFIG[facility];
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
}

export function GreenPipesLocationMap({ lang }: GreenPipesLocationMapProps) {
  const isAr = lang === 'ar';
  const [active, setActive] = useState<FacilityKey>('hq');

  const current = FACILITY_CONFIG[active];
  const embedSrc = buildEmbedUrl(active, lang);
  const routeUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
    FACILITY_CONFIG.hq.query
  )}&destination=${encodeURIComponent(FACILITY_CONFIG.plant.query)}`;

  const tabs: { id: FacilityKey; labelEn: string; labelAr: string }[] = [
    { id: 'hq', labelEn: 'Riyadh HQ', labelAr: 'مقر الرياض' },
    { id: 'plant', labelEn: 'Al-Kharj Plant', labelAr: 'مصنع الخرج' },
  ];

  return (
    <div className="bg-[#101814] text-white overflow-hidden" data-testid="locations-map-card">
      {/* Header & Facility Switcher */}
      <div className="px-5 pt-5 pb-3.5 flex flex-wrap items-center justify-between gap-3 border-b border-white/10">
        <div>
          <p className="text-xs font-semibold text-[#34D399]">
            {isAr ? 'مواقعنا على الخريطة' : 'Our Locations'}
          </p>
          <p className="text-[11px] text-white/65 mt-0.5">
            {isAr ? 'الرياض — المنطقة الصناعية بالخرج' : 'Riyadh — Al-Kharj Industrial Area'}
          </p>
        </div>

        <div
          className="flex items-center gap-1"
          role="group"
          aria-label={isAr ? 'اختيار الموقع' : 'Select facility'}
        >
          {tabs.map((tab) => {
            const isSelected = active === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActive(tab.id)}
                data-testid={`map-focus-${tab.id}`}
                aria-pressed={isSelected}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#10B981]/25 border-[#34D399] text-white'
                    : 'bg-transparent border-white/15 text-white/70 hover:text-white hover:border-white/35'
                }`}
              >
                {tab.id === 'hq' ? (
                  <Building2 className="w-3 h-3 shrink-0" />
                ) : (
                  <Factory className="w-3 h-3 shrink-0" />
                )}
                <span>{isAr ? tab.labelAr : tab.labelEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Keyless Embedded Google Map */}
      <div className="relative w-full h-[320px] sm:h-[360px] bg-[#0B1410]">
        <iframe
          key={`${active}-${lang}`}
          title={current.title[lang]}
          src={embedSrc}
          className="w-full h-full border-0 block"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>

      {/* Selected Location Details & Actions */}
      <div className="px-5 py-4 bg-[#0B1410] border-t border-white/10 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5 min-w-0">
            <MapPin className="w-4 h-4 text-[#34D399] shrink-0 mt-0.5" />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white">{current.title[lang]}</p>
              <p className="text-[11.5px] text-white/70 leading-relaxed mt-0.5">
                {current.address[lang]}
              </p>
              {current.meta && (
                <p className="text-[11px] font-medium text-[#34D399] mt-1">
                  {current.meta[lang]}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="pt-2.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-[11.5px]">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={buildDirectionsUrl(active)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#34D399] font-semibold hover:underline"
            >
              <Navigation className="w-3.5 h-3.5 shrink-0" />
              <span>{isAr ? 'الحصول على الاتجاهات' : 'Get Directions'}</span>
            </a>
            <a
              href={buildMapsPlaceUrl(active)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-white/75 hover:text-white transition-colors"
            >
              <span>{isAr ? 'عرض في خرائط Google' : 'Open in Google Maps'}</span>
              <ExternalLink className="w-3 h-3 shrink-0" />
            </a>
          </div>

          <a
            href={routeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-white/70 hover:text-[#34D399] transition-colors"
          >
            <RouteIcon className="w-3.5 h-3.5 shrink-0" />
            <span>{isAr ? 'المسار بين الرياض والخرج' : 'HQ ↔ Plant Route'}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
