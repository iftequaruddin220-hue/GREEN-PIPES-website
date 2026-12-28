export type AssemblyFinish = 'mixed' | 'standard' | 'uv';

export type CameraPresetKey = 'hero' | 'valve' | 'top' | 'detail';

export interface CameraPreset {
  key: CameraPresetKey;
  labelEn: string;
  labelAr: string;
  position: [number, number, number];
  target: [number, number, number];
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
    position: [4.6, 2.7, 5.5],
    target: [-0.08, 0.46, -0.04],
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
    labelEn: 'Threads',
    labelAr: 'السن النحاسي',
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

export function getAssemblyPalette(finish: AssemblyFinish): AssemblyPalette {
  if (finish === 'standard') {
    return {
      pprBodyHex: 0x067441,
      pprSocketHex: 0x045730,
      uvBodyHex: 0x067441,
      handwheelHex: 0xc91b22,
      leverHex: 0x155d9c,
      brassHex: 0xc9a04c,
      chromeHex: 0xdbe2e5,
    };
  }
  if (finish === 'uv') {
    return {
      pprBodyHex: 0x1b2024,
      pprSocketHex: 0x121619,
      uvBodyHex: 0x181d21,
      handwheelHex: 0xc91b22,
      leverHex: 0x1863a8,
      brassHex: 0xc9a04c,
      chromeHex: 0xdbe2e5,
    };
  }
  return {
    pprBodyHex: 0x067441,
    pprSocketHex: 0x045730,
    uvBodyHex: 0x1a1f24,
    handwheelHex: 0xc91b22,
    leverHex: 0x155d9c,
    brassHex: 0xc9a04c,
    chromeHex: 0xdbe2e5,
  };
}
