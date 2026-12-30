export type AssemblyFinish = 'mixed' | 'standard' | 'uv';

export type ModelId = 'manifold' | 'stop-valve' | 'ball-valve' | 'tee-adapter' | 'header';

export type CameraPresetKey = 'hero' | 'valve' | 'top' | 'detail';

export interface CameraPreset {
  key: CameraPresetKey;
  labelEn: string;
  labelAr: string;
  position: [number, number, number];
  target: [number, number, number];
}

export interface ModelOption {
  id: ModelId;
  shortLabelEn: string;
  shortLabelAr: string;
  fullLabelEn: string;
  fullLabelAr: string;
  skuCode: string;
  partCount: number;
  hasValveAction: boolean;
  presets: Record<CameraPresetKey, { position: [number, number, number]; target: [number, number, number] }>;
}

export interface AssemblyPalette {
  pprBodyHex: number;
  pprSocketHex: number;
  uvBodyHex: number;
  handwheelHex: number;
  leverHex: number;
  brassHex: number;
  chromeHex: number;
}

export const CAMERA_PRESETS: Record<CameraPresetKey, CameraPreset> = {
  hero: {
    key: 'hero',
    labelEn: 'Hero',
    labelAr: 'رئيسي',
    position: [4.75, 2.8, 5.75],
    target: [-0.22, 0.48, -0.04],
  },
  valve: {
    key: 'valve',
    labelEn: 'Valve',
    labelAr: 'المحبس',
    position: [1.75, 2.0, 2.95],
    target: [-0.52, 0.9, 0.45],
  },
  detail: {
    key: 'detail',
    labelEn: 'Detail',
    labelAr: 'تفاصيل',
    position: [3.2, 1.25, 2.4],
    target: [1.85, 0.52, 0.56],
  },
  top: {
    key: 'top',
    labelEn: 'Top',
    labelAr: 'علوي',
    position: [0.05, 6.8, 2.05],
    target: [-0.05, 0.32, -0.08],
  },
};

export const MODEL_OPTIONS: ModelOption[] = [
  {
    id: 'manifold',
    shortLabelEn: 'Manifold',
    shortLabelAr: 'الشبكة',
    fullLabelEn: 'Hybrid Manifold',
    fullLabelAr: 'شبكة هجينة',
    skuCode: 'PN-20 · UV',
    partCount: 11,
    hasValveAction: true,
    presets: {
      hero: { position: [5.65, 3.55, 6.95], target: [-0.14, 0.54, -0.06] },
      valve: { position: [2.85, 3.15, 5.45], target: [-0.45, 1.15, 0.35] },
      detail: { position: [4.35, 1.95, 4.35], target: [1.65, 0.58, 0.45] },
      top: { position: [-0.12, 7.6, 2.2], target: [-0.15, 0.38, -0.08] },
    },
  },
  {
    id: 'stop-valve',
    shortLabelEn: 'Stop Valve',
    shortLabelAr: 'محبس عادي',
    fullLabelEn: 'Stop Valve',
    fullLabelAr: 'محبس عادي',
    skuCode: '11800',
    partCount: 10,
    hasValveAction: true,
    presets: {
      hero: { position: [6.2, 4.05, 7.25], target: [-0.08, 1.48, 0.0] },
      valve: { position: [2.95, 3.85, 4.65], target: [0.0, 1.9, 0.0] },
      detail: { position: [4.25, 2.15, 4.85], target: [0.0, 1.25, 0.0] },
      top: { position: [0.0, 6.8, 2.0], target: [0.0, 1.05, 0.0] },
    },
  },
  {
    id: 'ball-valve',
    shortLabelEn: 'Ball Valve',
    shortLabelAr: 'محبس سكين',
    fullLabelEn: 'Union Ball Valve',
    fullLabelAr: 'محبس سكين شد وصل',
    skuCode: '11920',
    partCount: 12,
    hasValveAction: true,
    presets: {
      hero: { position: [5.85, 3.45, 6.65], target: [-0.1, 1.08, 0.0] },
      valve: { position: [2.95, 2.95, 4.45], target: [0.0, 1.2, 0.0] },
      detail: { position: [4.45, 1.95, 5.15], target: [0.15, 0.85, 0.0] },
      top: { position: [0.0, 6.9, 2.0], target: [0.0, 0.72, 0.0] },
    },
  },
  {
    id: 'tee-adapter',
    shortLabelEn: 'Brass Tee',
    shortLabelAr: 'قسام نحاس',
    fullLabelEn: 'Brass Transition',
    fullLabelAr: 'وصلة تحويل نحاسية',
    skuCode: '11411',
    partCount: 9,
    hasValveAction: false,
    presets: {
      hero: { position: [5.5, 3.35, 6.15], target: [-0.08, 1.02, 0.0] },
      valve: { position: [2.75, 2.95, 4.45], target: [0.0, 1.25, 0.0] },
      detail: { position: [4.45, 2.05, 4.45], target: [0.85, 0.82, 0.0] },
      top: { position: [0.0, 6.6, 1.95], target: [0.0, 0.65, 0.0] },
    },
  },
  {
    id: 'header',
    shortLabelEn: 'Header',
    shortLabelAr: 'بطارية',
    fullLabelEn: 'Multi-Outlet Header',
    fullLabelAr: 'بطارية توزيع متعددة',
    skuCode: 'CUSTOM',
    partCount: 14,
    hasValveAction: true,
    presets: {
      hero: { position: [6.15, 3.55, 7.05], target: [-0.14, 0.82, 0.0] },
      valve: { position: [3.2, 2.55, 4.55], target: [0.15, 1.15, 0.0] },
      detail: { position: [-3.4, 1.9, 3.95], target: [-1.85, 0.72, 0.0] },
      top: { position: [-0.1, 8.2, 2.45], target: [-0.1, 0.45, 0.0] },
    },
  },
];

export function getModelOption(id: ModelId): ModelOption {
  return MODEL_OPTIONS.find((m) => m.id === id) ?? MODEL_OPTIONS[0];
}

export function getModelCameraPreset(
  modelId: ModelId,
  presetKey: CameraPresetKey
): CameraPreset {
  const base = CAMERA_PRESETS[presetKey];
  const model = getModelOption(modelId);
  const override = model.presets[presetKey];
  return {
    ...base,
    position: override.position,
    target: override.target,
  };
}

export function clampExplodeAmount(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export function computeExplodeVector(
  baseX: number,
  baseY: number,
  baseZ: number,
  offsetX: number,
  offsetY: number,
  offsetZ: number,
  explode: number
): [number, number, number] {
  const t = clampExplodeAmount(explode);
  return [baseX + offsetX * t, baseY + offsetY * t, baseZ + offsetZ * t];
}

/** Smooth staggered reveal factor for sequenced mechanical disassembly. */
export function computeStaggeredExplode(explode: number, start: number, end: number): number {
  const t = clampExplodeAmount(explode);
  if (end <= start) return t >= end ? 1 : 0;
  const u = Math.max(0, Math.min(1, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

/** Wraps a circular wheel index safely across [0, count - 1]. */
export function wrapModelIndex(index: number, count: number): number {
  if (count <= 0) return 0;
  return ((index % count) + count) % count;
}

/** Computes dial rotation angle (degrees) so the selected node aligns to top indicator. */
export function computeWheelRotationDeg(selectedIndex: number, count: number): number {
  if (count <= 0) return 0;
  const wrapped = wrapModelIndex(selectedIndex, count);
  return wrapped === 0 ? 0 : -(wrapped * (360 / count));
}

/** Returns shortest signed step count along a circular wheel from currentIndex to targetIndex. */
export function computeShortestWheelStep(
  currentIndex: number,
  targetIndex: number,
  count: number
): number {
  if (count <= 0) return 0;
  const cur = wrapModelIndex(currentIndex, count);
  const tgt = wrapModelIndex(targetIndex, count);
  let diff = tgt - cur;
  if (diff > count / 2) diff -= count;
  if (diff < -count / 2) diff += count;
  return diff;
}

/** Wraps a node's signed distance from a continuous wheel position into [-count/2, count/2]. */
export function computeWrappedArcOffset(
  nodeIndex: number,
  wheelPosition: number,
  count: number
): number {
  if (count <= 0) return 0;
  let offset = ((nodeIndex - wheelPosition) % count + count) % count;
  if (offset > count / 2) offset -= count;
  return offset;
}

export function getAssemblyPalette(finish: AssemblyFinish): AssemblyPalette {
  if (finish === 'standard') {
    return {
      pprBodyHex: 0x067441,
      pprSocketHex: 0x045730,
      uvBodyHex: 0x067441,
      handwheelHex: 0xc91b22,
      leverHex: 0x155d9c,
      brassHex: 0xc99a3e,
      chromeHex: 0x9aa6ad,
    };
  }
  if (finish === 'uv') {
    return {
      pprBodyHex: 0x1b2024,
      pprSocketHex: 0x121619,
      uvBodyHex: 0x181d21,
      handwheelHex: 0xc91b22,
      leverHex: 0x1863a8,
      brassHex: 0xc99a3e,
      chromeHex: 0x9aa6ad,
    };
  }
  return {
    pprBodyHex: 0x067441,
    pprSocketHex: 0x045730,
    uvBodyHex: 0x1a1f24,
    handwheelHex: 0xc91b22,
    leverHex: 0x155d9c,
    brassHex: 0xc99a3e,
    chromeHex: 0x9aa6ad,
  };
}

export interface FlowState {
  upstreamSpeed: number;
  downstreamSpeed: number;
  upstreamOpacity: number;
  downstreamOpacity: number;
  blockedByValve: boolean;
}

/** Computes animated water flow speeds and opacities respecting valve state. */
export function computeFlowState(
  flowEnabled: boolean,
  valveOpen: boolean,
  hasValveAction: boolean
): FlowState {
  if (!flowEnabled) {
    return {
      upstreamSpeed: 0,
      downstreamSpeed: 0,
      upstreamOpacity: 0,
      downstreamOpacity: 0,
      blockedByValve: false,
    };
  }
  const blocked = hasValveAction && !valveOpen;
  if (blocked) {
    return {
      upstreamSpeed: 0.22,
      downstreamSpeed: 0,
      upstreamOpacity: 0.9,
      downstreamOpacity: 0,
      blockedByValve: true,
    };
  }
  return {
    upstreamSpeed: 1.0,
    downstreamSpeed: 1.0,
    upstreamOpacity: 0.9,
    downstreamOpacity: 0.9,
    blockedByValve: false,
  };
}

/** Returns exact world-space Z clipping plane coordinates for each 3D model cutaway. */
export function getCutawayPlaneZ(modelId: ModelId): { openZ: number; cutZ: number } {
  if (modelId === 'manifold') {
    return { openZ: 2.8, cutZ: 0.56 };
  }
  return { openZ: 2.8, cutZ: 0.0 };
}

