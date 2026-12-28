import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { CATALOGUE_ITEMS } from '../data/productCatalogue';
import {
  DETAIL_GALLERY_ITEMS,
  STAGE_HOTSPOTS,
  STORY_CHAPTERS,
  STORY_PRODUCT_FAMILIES,
} from '../data/productStory';
import {
  clampPanOffset,
  getDistinctFamiliesInCategory,
  getFamilySiblings,
  getQuoteItemCount,
  resolveItemByCode,
  validateHotspotBounds,
} from './productStory';

test('all 6 storytelling product families resolve to real local assets and valid SKUs', () => {
  assert.equal(STORY_PRODUCT_FAMILIES.length, 6);
  for (const family of STORY_PRODUCT_FAMILIES) {
    const diskPath = path.join(process.cwd(), 'public', family.imageSrc.replace(/^\//, ''));
    assert.equal(fs.existsSync(diskPath), true, `Missing asset: ${family.imageSrc}`);
    for (const sku of family.featuredSkus) {
      const found = resolveItemByCode(CATALOGUE_ITEMS, sku);
      assert.ok(found, `Missing featured SKU ${sku} in ${family.categoryId}`);
    }
  }
});

test('all stage hotspots stay within visible bounds and match real catalogue SKUs', () => {
  assert.equal(validateHotspotBounds(STAGE_HOTSPOTS), true);
  assert.ok(STAGE_HOTSPOTS.length >= 6);
  for (const spot of STAGE_HOTSPOTS) {
    const item = resolveItemByCode(CATALOGUE_ITEMS, spot.skuCode);
    assert.ok(item, `Missing hotspot SKU ${spot.skuCode}`);
    const siblings = getFamilySiblings(CATALOGUE_ITEMS, item);
    assert.ok(siblings.length >= 1);
  }
});

test('detail gallery items resolve to existing local images and real SKUs when defined', () => {
  assert.ok(DETAIL_GALLERY_ITEMS.length >= 6);
  for (const item of DETAIL_GALLERY_ITEMS) {
    const diskPath = path.join(process.cwd(), 'public', item.imageSrc.replace(/^\//, ''));
    assert.equal(fs.existsSync(diskPath), true, `Missing detail image: ${item.imageSrc}`);
    if (item.skuCode) {
      assert.ok(
        resolveItemByCode(CATALOGUE_ITEMS, item.skuCode),
        `Missing detail SKU ${item.skuCode}`
      );
    }
  }
});

test('story chapters cover overview through section 05 quote builder', () => {
  assert.deepEqual(
    STORY_CHAPTERS.map((c) => c.id),
    ['ch0', 'ch1', 'ch2', 'ch3', 'ch4', 'ch5']
  );
});

test('distinct families helper groups catalogue categories cleanly', () => {
  const pprFamilies = getDistinctFamiliesInCategory(CATALOGUE_ITEMS, 'standard-ppr');
  assert.ok(pprFamilies.length >= 5);
  const totalCount = pprFamilies.reduce((sum, f) => sum + f.items.length, 0);
  assert.equal(totalCount, 99);
});

test('pan clamping and quote item totals behave accurately', () => {
  assert.equal(clampPanOffset(50, 1, 600), 0);
  assert.equal(clampPanOffset(500, 2, 600), 300);
  assert.equal(clampPanOffset(-500, 2, 600), -300);
  assert.equal(clampPanOffset(120, 2, 600), 120);
  assert.equal(getQuoteItemCount([{ quantity: 2 }, { quantity: 5 }]), 7);
  assert.equal(getQuoteItemCount([]), 0);
});
