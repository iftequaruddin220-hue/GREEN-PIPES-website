import { ModelId } from './assemblyConfig';

export type CalloutAccent = 'emerald' | 'amber' | 'cyan';

export interface ExplodeCalloutSpec {
  id: string;
  labelKey: string;
  labelEn: string;
  labelAr: string;
  skuCode?: string;
  accent: CalloutAccent;
  /** Subtle pixel offset so adjacent parts separate cleanly from the anchor dot */
  dx: number;
  dy: number;
  /** Show on narrow mobile screens (< 640px) to keep mobile view legible */
  showOnMobile?: boolean;
}

/** Curated, uncluttered callouts mapped to live Object3D anchors on each 3D model. */
export const MODEL_EXPLODE_CALLOUTS: Record<ModelId, ExplodeCalloutSpec[]> = {
  manifold: [
    {
      id: 'm-coupler',
      labelKey: 'coupler',
      labelEn: 'Socket Coupler',
      labelAr: 'جلبة لحام',
      skuCode: '10402',
      accent: 'emerald',
      dx: -28,
      dy: -46,
      showOnMobile: false,
    },
    {
      id: 'm-handwheel',
      labelKey: 'handwheel',
      labelEn: 'Handwheel & Bonnet',
      labelAr: 'طارة وقلب المحبس',
      skuCode: '11800',
      accent: 'emerald',
      dx: -20,
      dy: -46,
      showOnMobile: true,
    },
    {
      id: 'm-ball',
      labelKey: 'ball',
      labelEn: 'Hollow Chrome Sphere',
      labelAr: 'كرة كروم مجوّفة',
      skuCode: '11920',
      accent: 'cyan',
      dx: -18,
      dy: 38,
      showOnMobile: true,
    },
    {
      id: 'm-adapter',
      labelKey: 'adapter',
      labelEn: 'Brass Male Adapter',
      labelAr: 'وصلة ذكر نحاس',
      skuCode: '11702',
      accent: 'amber',
      dx: 16,
      dy: 46,
      showOnMobile: true,
    },
    {
      id: 'm-elbow',
      labelKey: 'elbow',
      labelEn: 'UV Elbow & Crown',
      labelAr: 'كوع UV وتاج نحاس',
      accent: 'amber',
      dx: 28,
      dy: -54,
      showOnMobile: false,
    },
  ],
  'stop-valve': [
    {
      id: 'sv-cap',
      labelKey: 'cap',
      labelEn: 'Chrome Cap & Screw',
      labelAr: 'غطاء كروم ومسمار',
      accent: 'amber',
      dx: 32,
      dy: -16,
      showOnMobile: true,
    },
    {
      id: 'sv-handwheel',
      labelKey: 'handwheel',
      labelEn: '5-Lobe Handwheel',
      labelAr: 'طارة حمراء خماسية',
      skuCode: '11800',
      accent: 'emerald',
      dx: -34,
      dy: -18,
      showOnMobile: true,
    },
    {
      id: 'sv-bonnet',
      labelKey: 'bonnet',
      labelEn: 'Bonnet & Brass Spindle',
      labelAr: 'قلب المحبس ومحور نحاس',
      accent: 'amber',
      dx: 36,
      dy: -4,
      showOnMobile: true,
    },
    {
      id: 'sv-disc',
      labelKey: 'disc',
      labelEn: 'EPDM Disc Seal',
      labelAr: 'قرص إحكام EPDM',
      accent: 'cyan',
      dx: -34,
      dy: 10,
      showOnMobile: false,
    },
    {
      id: 'sv-stub',
      labelKey: 'leftStub',
      labelEn: 'PN-20 Pipe Stub',
      labelAr: 'ماسورة PN-20',
      accent: 'emerald',
      dx: -20,
      dy: 32,
      showOnMobile: false,
    },
  ],
  'ball-valve': [
    {
      id: 'bv-lever',
      labelKey: 'lever',
      labelEn: 'Quarter-Turn Lever',
      labelAr: 'ذراع ربع دورة',
      skuCode: '11920',
      accent: 'emerald',
      dx: 24,
      dy: -24,
      showOnMobile: true,
    },
    {
      id: 'bv-stem',
      labelKey: 'stem',
      labelEn: 'Stem & O-Rings',
      labelAr: 'محور وحلقات إحكام',
      accent: 'emerald',
      dx: -34,
      dy: -16,
      showOnMobile: false,
    },
    {
      id: 'bv-ball',
      labelKey: 'ball',
      labelEn: 'Chrome Hollow Ball',
      labelAr: 'كرة كروم مجوّفة',
      accent: 'cyan',
      dx: -12,
      dy: 34,
      showOnMobile: true,
    },
    {
      id: 'bv-nut',
      labelKey: 'rightNut',
      labelEn: 'Hex Union Nut',
      labelAr: 'صامولة شد وصل',
      accent: 'amber',
      dx: 24,
      dy: -34,
      showOnMobile: true,
    },
    {
      id: 'bv-collar',
      labelKey: 'leftCollar',
      labelEn: 'Socket Weld Collar',
      labelAr: 'جلبة لحام حراري',
      accent: 'emerald',
      dx: -22,
      dy: 32,
      showOnMobile: false,
    },
  ],
  'tee-adapter': [
    {
      id: 'ta-crown',
      labelKey: 'crown',
      labelEn: 'Brass Female Crown',
      labelAr: 'سن أنثى نحاسي',
      skuCode: '11411',
      accent: 'amber',
      dx: 28,
      dy: -20,
      showOnMobile: true,
    },
    {
      id: 'ta-ptfe',
      labelKey: 'topPtfe',
      labelEn: 'PTFE Seal Ring',
      labelAr: 'حلقة عزل PTFE',
      accent: 'cyan',
      dx: -34,
      dy: -14,
      showOnMobile: false,
    },
    {
      id: 'ta-plug',
      labelKey: 'endPlug',
      labelEn: 'Hydro-Test Plug',
      labelAr: 'سدادة اختبار ضغط',
      accent: 'emerald',
      dx: -18,
      dy: 32,
      showOnMobile: true,
    },
    {
      id: 'ta-male',
      labelKey: 'brassMale',
      labelEn: 'Threaded Brass Male',
      labelAr: 'سن ذكر نحاسي',
      skuCode: '11702',
      accent: 'amber',
      dx: 20,
      dy: -32,
      showOnMobile: true,
    },
    {
      id: 'ta-left',
      labelKey: 'leftStub',
      labelEn: 'Socket & Stub',
      labelAr: 'جلبة وماسورة',
      accent: 'emerald',
      dx: -24,
      dy: -28,
      showOnMobile: false,
    },
  ],
  header: [
    {
      id: 'hd-inlet',
      labelKey: 'inlet',
      labelEn: 'Brass Inlet Flange',
      labelAr: 'مدخل نحاس مفلنج',
      accent: 'amber',
      dx: -16,
      dy: 34,
      showOnMobile: true,
    },
    {
      id: 'hd-wheel',
      labelKey: 'midWheel',
      labelEn: 'Outlet Stop Valves',
      labelAr: 'محابس المخارج',
      accent: 'emerald',
      dx: -20,
      dy: -34,
      showOnMobile: true,
    },
    {
      id: 'hd-nozzle',
      labelKey: 'midNozzle',
      labelEn: 'Threaded Brass Outlets',
      labelAr: 'مخارج نحاسية مسنّنة',
      accent: 'cyan',
      dx: 14,
      dy: 58,
      showOnMobile: true,
    },
    {
      id: 'hd-cap',
      labelKey: 'endCap',
      labelEn: 'Weld End Cap',
      labelAr: 'طبّة نهاية لحام',
      accent: 'emerald',
      dx: 18,
      dy: -30,
      showOnMobile: false,
    },
  ],
};

/** Returns 0 when hidden or insufficiently exploded, smoothly ramping to 1 as parts separate. */
export function computeCalloutOpacity(explode: number, enabled: boolean): number {
  if (!enabled || !Number.isFinite(explode)) return 0;
  const clamped = Math.max(0, Math.min(1, explode));
  if (clamped <= 0.25) return 0;
  const u = Math.min(1, (clamped - 0.25) / 0.37);
  return u * u * (3 - 2 * u);
}

export interface ProjectedOverlayPoint {
  x: number;
  y: number;
  visible: boolean;
}

/** Projects normalized device coordinates (-1..1) into clamped pixel coordinates inside the stage. */
export function projectNdcToOverlayPx(
  ndcX: number,
  ndcY: number,
  ndcZ: number,
  width: number,
  height: number,
  padX = 64,
  padTop = 34,
  padBottom = 56
): ProjectedOverlayPoint {
  if (
    !Number.isFinite(ndcX) ||
    !Number.isFinite(ndcY) ||
    !Number.isFinite(ndcZ) ||
    width <= 0 ||
    height <= 0 ||
    ndcZ < -1 ||
    ndcZ > 1 ||
    Math.abs(ndcX) > 1.15 ||
    Math.abs(ndcY) > 1.15
  ) {
    return { x: 0, y: 0, visible: false };
  }

  const rawX = (ndcX * 0.5 + 0.5) * width;
  const rawY = (-ndcY * 0.5 + 0.5) * height;
  const minX = Math.min(padX, width * 0.25);
  const maxX = Math.max(minX, width - minX);
  const minY = Math.min(padTop, height * 0.25);
  const maxY = Math.max(minY, height - padBottom);

  return {
    x: Math.max(minX, Math.min(maxX, rawX)),
    y: Math.max(minY, Math.min(maxY, rawY)),
    visible: true,
  };
}
