import test from 'node:test';
import assert from 'node:assert/strict';
import { recommendPipingSystem } from './systemFinder';

test('recommends PPR/PPRC for internal potable building water and HVAC', () => {
  const water = recommendPipingSystem('building-water', 'internal');
  assert.equal(water.slug, 'pprc');
  assert.equal(water.warrantyEligible, true);

  const hvac = recommendPipingSystem('hvac', 'internal');
  assert.equal(hvac.slug, 'pprc');
  assert.equal(hvac.warrantyEligible, true);
});

test('recommends HDPE for buried infrastructure, drainage, and gas/industrial', () => {
  assert.equal(recommendPipingSystem('underground-water', 'buried').slug, 'hdpe');
  assert.equal(recommendPipingSystem('drainage', 'buried').slug, 'hdpe');
  assert.equal(recommendPipingSystem('gas-industrial', 'internal').slug, 'hdpe');
  assert.equal(recommendPipingSystem('building-water', 'buried').slug, 'hdpe');
});

test('recommends Valves & Fittings for mechanical room or manifold assemblies', () => {
  const manifold = recommendPipingSystem('building-water', 'manifold');
  assert.equal(manifold.slug, 'valves-fittings');
  assert.equal(manifold.secondarySlug, 'pprc');

  const mechRoom = recommendPipingSystem('mechanical-room', 'internal');
  assert.equal(mechRoom.slug, 'valves-fittings');
});
