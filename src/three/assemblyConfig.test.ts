import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CAMERA_PRESETS,
  clampExplodeAmount,
  computeExplodeVector,
  getAssemblyPalette,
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
