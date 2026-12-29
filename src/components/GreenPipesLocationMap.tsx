import { useCallback, useEffect, useRef, useState } from 'react';
import {
  APILoadingStatus,
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { Building2, Factory, ExternalLink, Navigation, Route as RouteIcon } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';
import { Language } from '../types/site';

interface GreenPipesLocationMapProps {
  lang: Language;
}

type FacilityKey = 'hq' | 'plant';
type ViewFocus = 'both' | FacilityKey;

interface ResolvedPlace {
  key: FacilityKey;
  location: google.maps.LatLngLiteral;
  formattedAddress: string;
  placeId: string;
}

interface CorridorStats {
  distanceKm: number;
  durationMin: number;
}

const GMP_ATTRIBUTION_ID = 'gmp_mcp_codeassist_v1_aistudio';
const INITIAL_SAUDI_VIEW = { lat: 24.48, lng: 47.02 };

const FACILITY_QUERIES: Record<FacilityKey, string> = {
  hq: 'Al-Rayyan District, Eastern Ring Branch Road, Exit 13, Riyadh, Saudi Arabia',
  plant: 'Al-Kharj Industrial Area, Riyadh Region, Saudi Arabia',
};

function buildDirectionsUrl(place: ResolvedPlace): string {
  const dest = `${place.location.lat},${place.location.lng}`;
  const params = new URLSearchParams({
    api: '1',
    destination: dest,
  });
  if (place.placeId) {
    params.set('destination_place_id', place.placeId);
  }
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

function FacilityMarker({
  facility,
  isSelected,
  lang,
  onSelect,
  onClose,
}: {
  facility: ResolvedPlace;
  isSelected: boolean;
  lang: Language;
  onSelect: (key: FacilityKey) => void;
  onClose: () => void;
}) {
  const isAr = lang === 'ar';
  const [markerRef, marker] = useAdvancedMarkerRef();
  const isHq = facility.key === 'hq';

  const title = isHq
    ? isAr
      ? 'المقر الرئيسي — الرياض'
      : 'Riyadh Head Office'
    : isAr
      ? 'مصنع الأنابيب الخضراء — الخرج'
      : 'Al-Kharj Manufacturing Plant';

  const subtitle = isHq ? COMPANY_INFO.headOffice.address[lang] : COMPANY_INFO.factory.address[lang];

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={facility.location}
        title={title}
        onClick={() => onSelect(facility.key)}
      >
        <Pin
          background={isHq ? '#064E3B' : '#0F766E'}
          borderColor="#FFFFFF"
          glyphColor="#FFFFFF"
          scale={isSelected ? 1.2 : 1.05}
        >
          {isHq ? (
            <Building2 className="w-3.5 h-3.5 text-white" />
          ) : (
            <Factory className="w-3.5 h-3.5 text-white" />
          )}
        </Pin>
      </AdvancedMarker>

      {isSelected && marker && (
        <InfoWindow anchor={marker} maxWidth={260} onCloseClick={onClose}>
          <div className="text-[#101814] space-y-1.5 py-0.5" dir={isAr ? 'rtl' : 'ltr'}>
            <p className="text-xs font-bold text-[#064E3B]">{title}</p>
            <p className="text-[11px] leading-snug text-[#445049]">
              {facility.formattedAddress || subtitle}
            </p>
            {!isHq && (
              <p className="text-[11px] font-medium text-[#101814]">
                {isAr ? 'المساحة الصناعية: 20,000 م²' : 'Facility Area: 20,000 m²'}
              </p>
            )}
            <a
              href={buildDirectionsUrl(facility)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#064E3B] hover:underline pt-0.5"
            >
              <Navigation className="w-3 h-3" />
              <span>{isAr ? 'الحصول على الاتجاهات' : 'Get Directions'}</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function MapSceneController({
  lang,
  focus,
  selectedKey,
  onSelect,
  onCloseInfo,
  onStats,
  onError,
}: {
  lang: Language;
  focus: ViewFocus;
  selectedKey: FacilityKey | null;
  onSelect: (key: FacilityKey) => void;
  onCloseInfo: () => void;
  onStats: (stats: CorridorStats | null) => void;
  onError: (msg: string | null) => void;
}) {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const routesLib = useMapsLibrary('routes');
  const status = useApiLoadingStatus();

  const [resolved, setResolved] = useState<Partial<Record<FacilityKey, ResolvedPlace>>>({});
  const placesFetchedKeyRef = useRef<string | null>(null);
  const placesInFlightRef = useRef<Promise<Partial<Record<FacilityKey, ResolvedPlace>>> | null>(null);

  const routePolylinesRef = useRef<google.maps.Polyline[]>([]);
  const routeFetchedKeyRef = useRef<string | null>(null);
  const routeInFlightRef = useRef<{
    key: string;
    promise: ReturnType<typeof google.maps.routes.Route.computeRoutes>;
  } | null>(null);
  const onStatsRef = useRef(onStats);
  const onErrorRef = useRef(onError);
  onStatsRef.current = onStats;
  onErrorRef.current = onError;

  // Resolve real facility locations via Places API (New) — zero hardcoded coordinates
  useEffect(() => {
    if (!placesLib || status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
      return;
    }
    const fetchKey = `places:${lang}`;
    if (placesFetchedKeyRef.current === fetchKey) return;

    let cancelled = false;
    const runLookup = async (): Promise<Partial<Record<FacilityKey, ResolvedPlace>>> => {
      const results: Partial<Record<FacilityKey, ResolvedPlace>> = {};
      const keys: FacilityKey[] = ['hq', 'plant'];
      await Promise.all(
        keys.map(async (key) => {
          const response = await placesLib.Place.searchByText({
            textQuery: FACILITY_QUERIES[key],
            fields: ['id', 'displayName', 'location', 'formattedAddress'],
            maxResultCount: 1,
            language: lang,
            region: 'SA',
          });
          const place = response.places?.[0];
          if (place?.location) {
            results[key] = {
              key,
              location: { lat: place.location.lat(), lng: place.location.lng() },
              formattedAddress: place.formattedAddress ?? '',
              placeId: place.id ?? '',
            };
          }
        })
      );
      return results;
    };

    const promise = placesInFlightRef.current ?? runLookup();
    placesInFlightRef.current = promise;

    promise
      .then((results) => {
        if (cancelled) return;
        placesInFlightRef.current = null;
        placesFetchedKeyRef.current = fetchKey;
        if (results.hq || results.plant) {
          setResolved(results);
          onErrorRef.current(null);
        } else {
          onErrorRef.current('Facilities could not be located on Google Maps.');
        }
      })
      .catch(() => {
        if (cancelled) return;
        placesInFlightRef.current = null;
        placesFetchedKeyRef.current = fetchKey;
        onErrorRef.current('Unable to retrieve location data from Google Maps.');
      });

    return () => {
      cancelled = true;
    };
  }, [placesLib, status, lang]);

  const hqLat = resolved.hq?.location.lat ?? null;
  const hqLng = resolved.hq?.location.lng ?? null;
  const plantLat = resolved.plant?.location.lat ?? null;
  const plantLng = resolved.plant?.location.lng ?? null;

  // Compute driving corridor route using modern Routes SDK wrapper (Route.computeRoutes)
  useEffect(() => {
    if (!routesLib || !map || hqLat === null || hqLng === null || plantLat === null || plantLng === null) {
      return;
    }

    const requestKey = `${hqLat},${hqLng}->${plantLat},${plantLng}:DRIVING`;
    if (routeFetchedKeyRef.current === requestKey) {
      routePolylinesRef.current.forEach((p) => {
        if (p.getMap() !== map) p.setMap(map);
      });
      return;
    }

    let cancelled = false;
    const reuse = routeInFlightRef.current?.key === requestKey;
    const activePromise =
      reuse && routeInFlightRef.current
        ? routeInFlightRef.current.promise
        : routesLib.Route.computeRoutes({
            origin: { lat: hqLat, lng: hqLng },
            destination: { lat: plantLat, lng: plantLng },
            travelMode: 'DRIVING',
            fields: ['path', 'distanceMeters', 'durationMillis', 'viewport'],
          });

    if (!reuse) {
      routePolylinesRef.current.forEach((p) => p.setMap(null));
      routePolylinesRef.current = [];
      routeInFlightRef.current = { key: requestKey, promise: activePromise };
    }

    activePromise
      .then(({ routes }) => {
        if (cancelled) return;
        if (routeInFlightRef.current?.key === requestKey) {
          routeInFlightRef.current = null;
        }
        routeFetchedKeyRef.current = requestKey;
        const first = routes?.[0];
        if (!first) return;

        const polylines = first.createPolylines();
        polylines.forEach((polyline: google.maps.Polyline) => {
          polyline.setOptions({
            strokeColor: '#059669',
            strokeOpacity: 0.9,
            strokeWeight: 4,
          });
          polyline.setMap(map);
        });
        routePolylinesRef.current = polylines;

        if (typeof first.distanceMeters === 'number' && typeof first.durationMillis === 'number') {
          onStatsRef.current({
            distanceKm: Math.round(first.distanceMeters / 1000),
            durationMin: Math.round(first.durationMillis / 60000),
          });
        }

        if (focus === 'both' && first.viewport) {
          map.fitBounds(first.viewport, 48);
        }
      })
      .catch(() => {
        if (cancelled) return;
        if (routeInFlightRef.current?.key === requestKey) {
          routeInFlightRef.current = null;
        }
        routeFetchedKeyRef.current = requestKey;
      });

    return () => {
      cancelled = true;
    };
  }, [routesLib, map, hqLat, hqLng, plantLat, plantLng, focus]);

  // Camera framing when user switches between Both / HQ / Plant
  useEffect(() => {
    if (!map) return;
    if (focus === 'hq' && hqLat !== null && hqLng !== null) {
      map.panTo({ lat: hqLat, lng: hqLng });
      map.setZoom(14);
    } else if (focus === 'plant' && plantLat !== null && plantLng !== null) {
      map.panTo({ lat: plantLat, lng: plantLng });
      map.setZoom(13);
    } else if (focus === 'both' && hqLat !== null && hqLng !== null && plantLat !== null && plantLng !== null) {
      const bounds = new google.maps.LatLngBounds();
      bounds.extend({ lat: hqLat, lng: hqLng });
      bounds.extend({ lat: plantLat, lng: plantLng });
      map.fitBounds(bounds, 56);
    }
  }, [map, focus, hqLat, hqLng, plantLat, plantLng]);

  useEffect(() => {
    return () => {
      routePolylinesRef.current.forEach((p) => p.setMap(null));
      routePolylinesRef.current = [];
    };
  }, []);

  return (
    <>
      {resolved.hq && (
        <FacilityMarker
          facility={resolved.hq}
          isSelected={selectedKey === 'hq'}
          lang={lang}
          onSelect={onSelect}
          onClose={onCloseInfo}
        />
      )}
      {resolved.plant && (
        <FacilityMarker
          facility={resolved.plant}
          isSelected={selectedKey === 'plant'}
          lang={lang}
          onSelect={onSelect}
          onClose={onCloseInfo}
        />
      )}
    </>
  );
}

export function GreenPipesLocationMap({ lang }: GreenPipesLocationMapProps) {
  const isAr = lang === 'ar';
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  const [focus, setFocus] = useState<ViewFocus>('both');
  const [selectedKey, setSelectedKey] = useState<FacilityKey | null>(null);
  const [corridorStats, setCorridorStats] = useState<CorridorStats | null>(null);
  const [mapError, setMapError] = useState<string | null>(null);

  const handleSelectFocus = useCallback((next: ViewFocus) => {
    setFocus(next);
    setSelectedKey(next === 'both' ? null : next);
  }, []);

  const handleMarkerSelect = useCallback((key: FacilityKey) => {
    setSelectedKey(key);
    setFocus(key);
  }, []);

  const handleCloseInfo = useCallback(() => {
    setSelectedKey(null);
  }, []);

  const focusButtons: { id: ViewFocus; labelEn: string; labelAr: string }[] = [
    { id: 'both', labelEn: 'Both Locations', labelAr: 'الموقعان' },
    { id: 'hq', labelEn: 'Riyadh HQ', labelAr: 'مقر الرياض' },
    { id: 'plant', labelEn: 'Al-Kharj Plant', labelAr: 'مصنع الخرج' },
  ];

  return (
    <div className="bg-[#101814] text-white overflow-hidden" data-testid="locations-map-card">
      {/* Header & Interactive Facility Switcher */}
      <div className="px-5 pt-5 pb-3.5 flex flex-wrap items-center justify-between gap-3 border-b border-white/10">
        <div>
          <p className="text-xs font-semibold text-[#34D399]">
            {isAr ? 'خريطة المواقع التفاعلية' : 'Interactive Facility Map'}
          </p>
          <p className="text-[11px] text-white/65 mt-0.5">
            {isAr ? 'محور الرياض — الخرج الصناعي' : 'Riyadh — Al-Kharj Industrial Corridor'}
          </p>
        </div>

        <div className="flex items-center gap-1" role="group" aria-label={isAr ? 'اختيار الموقع' : 'Select facility'}>
          {focusButtons.map((btn) => {
            const active = focus === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => handleSelectFocus(btn.id)}
                data-testid={`map-focus-${btn.id}`}
                aria-pressed={active}
                className={`px-2.5 py-1 text-[11px] font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#10B981]/25 border-[#34D399] text-white'
                    : 'bg-transparent border-white/15 text-white/70 hover:text-white hover:border-white/35'
                }`}
              >
                {isAr ? btn.labelAr : btn.labelEn}
              </button>
            );
          })}
        </div>
      </div>

      {/* Explicit-height map container to avoid 0x0 collapse */}
      <div className="relative w-full h-[340px] sm:h-[360px] bg-[#0B1410]">
        {apiKey ? (
          <APIProvider
            apiKey={apiKey}
            language={isAr ? 'ar' : 'en'}
            region="SA"
            libraries={['places', 'routes', 'marker']}
          >
            <GoogleMap
              mapId="DEMO_MAP_ID"
              defaultCenter={INITIAL_SAUDI_VIEW}
              defaultZoom={9}
              gestureHandling="cooperative"
              streetViewControl={false}
              mapTypeControl={false}
              fullscreenControl
              internalUsageAttributionIds={[GMP_ATTRIBUTION_ID]}
              className="w-full h-full"
            >
              <MapSceneController
                lang={lang}
                focus={focus}
                selectedKey={selectedKey}
                onSelect={handleMarkerSelect}
                onCloseInfo={handleCloseInfo}
                onStats={setCorridorStats}
                onError={setMapError}
              />
            </GoogleMap>
          </APIProvider>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center px-6 text-center text-sm text-white/75 gap-2">
            <p>
              {isAr
                ? 'مفتاح خرائط Google غير مهيّأ حالياً في بيئة العرض.'
                : 'Interactive Google Map is awaiting API key configuration in this environment.'}
            </p>
            <p className="text-xs text-white/55">
              {COMPANY_INFO.headOffice.address[lang]} · {COMPANY_INFO.factory.address[lang]}
            </p>
          </div>
        )}

        {mapError && apiKey && (
          <div className="pointer-events-none absolute inset-x-3 bottom-3 bg-[#101814]/92 border border-amber-400/50 text-amber-100 px-3 py-2 text-xs">
            {mapError}
          </div>
        )}
      </div>

      {/* Live Corridor Distance & External Directions Footer */}
      <div className="px-5 py-3 bg-[#0B1410] border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] text-white/75">
        <div className="flex items-center gap-2">
          <RouteIcon className="w-3.5 h-3.5 text-[#34D399]" />
          {corridorStats ? (
            <span>
              {isAr
                ? `المسافة عبر الطريق: ${corridorStats.distanceKm} كم (حوالي ${corridorStats.durationMin} دقيقة)`
                : `Driving corridor: ${corridorStats.distanceKm} km (approx. ${corridorStats.durationMin} min)`}
            </span>
          ) : (
            <span>
              {isAr
                ? 'حي الريان، الرياض ↔ المنطقة الصناعية بالخرج'
                : 'Al-Rayyan, Riyadh ↔ Al-Kharj Industrial Area'}
            </span>
          )}
        </div>

        <a
          href={`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
            FACILITY_QUERIES.hq
          )}&destination=${encodeURIComponent(FACILITY_QUERIES.plant)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[#34D399] font-medium hover:underline"
        >
          <span>{isAr ? 'فتح المسار في خرائط Google' : 'Open route in Google Maps'}</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}
