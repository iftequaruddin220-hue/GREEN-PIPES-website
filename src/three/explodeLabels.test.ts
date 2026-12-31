import test from 'node:test';
import assert from 'node:assert/strict';
import { MODEL_OPTIONS } from './assemblyConfig';
import {
  MODEL_EXPLODE_CALLOUTS,
  computeCalloutOpacity,
  projectNdcToOverlayPx,
} from './explodeLabels';

test('MODEL_EXPLODE_CALLOUTS provides concise bilingual labels for every 3D model', () => {
  for (const model of MODEL_OPTIONS) {
    const specs = MODEL_EXPLODE_CALLOUTS[model.id];
    assert.ok(Array.isArray(specs) && specs.length >= 3 && specs.length <= 6);
    const keys = new Set<string>();
    for (const s of specs) {
      assert.ok(s.labelEn.trim().length > 0);
      assert.ok(s.labelAr.trim().length > 0);
      assert.ok(s.labelKey.trim().length > 0);
      assert.equal(keys.has(s.labelKey), false);
      keys.add(s.labelKey);
    }
    assert.ok(specs.some((s) => s.showOnMobile));
  }
});

test('computeCalloutOpacity stays hidden at rest and ramps smoothly once exploded', () => {
  assert.equal(computeCalloutOpacity(0, true), 0);
  assert.equal(computeCalloutOpacity(0.25, true), 0);
  assert.equal(computeCalloutOpacity(1, false), 0);
  assert.equal(computeCalloutOpacity(Number.NaN, true), 0);

  const mid = computeCalloutOpacity(0.45, true);
  assert.ok(mid > 0 && mid < 1);
  assert.equal(computeCalloutOpacity(0.65, true), 1);
  assert.equal(computeCalloutOpacity(1, true), 1);
});

test('projectNdcToOverlayPx maps NDC coordinates cleanly and hides behind-camera points', () => {
  const center = projectNdcToOverlayPx(0, 0, 0.2, 1000, 500);
  assert.equal(center.visible, true);
  assert.equal(center.x, 500);
  assert.equal(center.y, 250);

  const behind = projectNdcToOverlayPx(0, 0, 1.4, 1000, 500);
  assert.equal(behind.visible, false);

  const farOff = projectNdcToOverlayPx(1.8, 0, 0.1, 1000, 500);
  assert.equal(farOff.visible, false);

  const clamped = projectNdcToOverlayPx(-1.05, 1.05, 0.2, 1000, 500, 70, 40, 60);
  assert.equal(clamped.visible, true);
  assert.equal(clamped.x, 70);
  assert.equal(clamped.y, 40);
});
