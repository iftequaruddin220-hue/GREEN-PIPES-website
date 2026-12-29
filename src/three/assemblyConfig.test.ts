import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CAMERA_PRESETS,
  MODEL_OPTIONS,
  clampExplodeAmount,
  computeExplodeVector,
  computeFlowState,
  computeShortestWheelStep,
  computeStaggeredExplode,
  computeWheelRotationDeg,
  computeWrappedArcOffset,
  getAssemblyPalette,
  getCutawayPlaneZ,
  getModelCameraPreset,
  wrapModelIndex,
} from './assemblyConfig';

test('clampExplodeAmount bounds values cleanly between 0 and 1', () => {
  assert.equal(clampExplodeAmount(-0.5), 0);
  assert.equal(clampExplodeAmount(0), 0);
  assert.equal(clampExplodeAmount(0.45), 0.45);
  assert.equal(clampExplodeAmount(2.3), 1);
  assert.equal(clampExplodeAmount(Number.NaN), 0);
});

test('computeExplodeVector interpolates component separation accurately', () => {
  assert.deepEqual(computeExplodeVector(1, 2, 3, 0, 1.5, -2, 0), [1, 2, 3]);
  assert.deepEqual(computeExplodeVector(1, 2, 3, 0, 1.5, -2, 0.5), [1, 2.75, 2]);
  assert.deepEqual(computeExplodeVector(1, 2, 3, 0, 1.5, -2, 1), [1, 3.5, 1]);
});

test('getAssemblyPalette distinguishes mixed, standard, and uv finishes', () => {
  const mixed = getAssemblyPalette('mixed');
  const standard = getAssemblyPalette('standard');
  const uv = getAssemblyPalette('uv');
  assert.notEqual(mixed.pprBodyHex, mixed.uvBodyHex);
  assert.equal(standard.pprBodyHex, standard.uvBodyHex);
  assert.equal(uv.pprBodyHex, 0x1b2024);
  assert.equal(mixed.handwheelHex, 0xc91b22);
  assert.equal(mixed.leverHex, 0x155d9c);
});

test('camera presets provide finite positions and targets', () => {
  const keys = Object.keys(CAMERA_PRESETS) as Array<keyof typeof CAMERA_PRESETS>;
  assert.ok(keys.includes('hero'));
  assert.ok(keys.includes('valve'));
  assert.ok(keys.includes('detail'));
  assert.ok(keys.includes('top'));
  for (const key of keys) {
    const preset = CAMERA_PRESETS[key];
    for (const n of [...preset.position, ...preset.target]) {
      assert.equal(Number.isFinite(n), true);
    }
  }
});

test('MODEL_OPTIONS exposes 5 valid models with finite per-model camera presets', () => {
  assert.equal(MODEL_OPTIONS.length, 5);
  const presetKeys = Object.keys(CAMERA_PRESETS) as Array<keyof typeof CAMERA_PRESETS>;
  for (const model of MODEL_OPTIONS) {
    assert.ok(model.skuCode.length > 0);
    assert.ok(model.partCount >= 6);
    assert.ok(model.shortLabelEn.length > 0);
    assert.ok(model.shortLabelAr.length > 0);
    for (const pk of presetKeys) {
      const p = getModelCameraPreset(model.id, pk);
      for (const n of [...p.position, ...p.target]) {
        assert.equal(Number.isFinite(n), true);
      }
    }
  }
});

test('computeStaggeredExplode produces smooth monotonic staged progress', () => {
  assert.equal(computeStaggeredExplode(0, 0.2, 0.8), 0);
  assert.equal(computeStaggeredExplode(0.15, 0.2, 0.8), 0);
  assert.ok(Math.abs(computeStaggeredExplode(0.5, 0.2, 0.8) - 0.5) < 1e-9);
  assert.equal(computeStaggeredExplode(0.85, 0.2, 0.8), 1);
  assert.equal(computeStaggeredExplode(1, 0.2, 0.8), 1);
  assert.ok(computeStaggeredExplode(0.65, 0.2, 0.8) > computeStaggeredExplode(0.45, 0.2, 0.8));
});

test('wrapModelIndex and computeWheelRotationDeg keep rotary dial aligned', () => {
  assert.equal(wrapModelIndex(-1, 5), 4);
  assert.equal(wrapModelIndex(5, 5), 0);
  assert.equal(wrapModelIndex(2, 5), 2);
  assert.equal(computeWheelRotationDeg(0, 5), 0);
  assert.equal(computeWheelRotationDeg(1, 5), -72);
  assert.equal(computeWheelRotationDeg(4, 5), -288);
});

test('computeShortestWheelStep and computeWrappedArcOffset wrap smoothly across 0/4 seam', () => {
  assert.equal(computeShortestWheelStep(4, 0, 5), 1);
  assert.equal(computeShortestWheelStep(0, 4, 5), -1);
  assert.equal(computeShortestWheelStep(1, 3, 5), 2);
  assert.equal(computeShortestWheelStep(3, 1, 5), -2);
  assert.equal(computeWrappedArcOffset(4, 0, 5), -1);
  assert.equal(computeWrappedArcOffset(0, 4, 5), 1);
  assert.equal(computeWrappedArcOffset(2, 2, 5), 0);
});

test('computeFlowState halts downstream flow when valve is closed', () => {
  const off = computeFlowState(false, true, true);
  assert.equal(off.upstreamOpacity, 0);
  assert.equal(off.downstreamOpacity, 0);
  assert.equal(off.blockedByValve, false);

  const open = computeFlowState(true, true, true);
  assert.equal(open.upstreamSpeed, 1);
  assert.equal(open.downstreamSpeed, 1);
  assert.equal(open.blockedByValve, false);

  const closedValve = computeFlowState(true, false, true);
  assert.ok(closedValve.upstreamSpeed > 0);
  assert.equal(closedValve.downstreamSpeed, 0);
  assert.equal(closedValve.downstreamOpacity, 0);
  assert.equal(closedValve.blockedByValve, true);

  const valveless = computeFlowState(true, false, false);
  assert.equal(valveless.downstreamSpeed, 1);
  assert.equal(valveless.blockedByValve, false);
});

test('getCutawayPlaneZ aligns cross-section slice to each model main pipe axis', () => {
  const manifold = getCutawayPlaneZ('manifold');
  assert.ok(manifold.openZ > manifold.cutZ);
  assert.equal(manifold.cutZ, 0.56);
  for (const id of ['stop-valve', 'ball-valve', 'tee-adapter', 'header'] as const) {
    const cfg = getCutawayPlaneZ(id);
    assert.ok(cfg.openZ > cfg.cutZ);
    assert.equal(cfg.cutZ, 0);
  }
});
