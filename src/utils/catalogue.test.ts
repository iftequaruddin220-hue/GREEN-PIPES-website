import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  CATALOGUE_BADGES,
  MANIFOLD_IMAGES,
  SITE_IMAGES,
  getCatalogueFamilyImage,
} from '../data/assets';
import {
  CATALOGUE_CATEGORIES,
  CATALOGUE_CREDENTIALS,
  CATALOGUE_CURRENCY_CONFIG,
  CATALOGUE_ITEMS,
  CATALOGUE_PRICING_NOTICE,
} from '../data/productCatalogue';
import {
  buildQuoteSummaryText,
  filterAndSortCatalogue,
  formatCataloguePrice,
  getAvailableSizes,
  getCategoryCounts,
  removeQuoteItem,
  setQuoteItemQuantity,
  upsertQuoteItem,
} from './catalogue';

test('catalogue extracts all 313 SKUs across pages 2–7 with exact category counts', () => {
  assert.equal(CATALOGUE_ITEMS.length, 313);
  const counts = getCategoryCounts(CATALOGUE_ITEMS);
  assert.equal(counts['standard-ppr'], 99);
  assert.equal(counts['threaded-fittings'], 55);
  assert.equal(counts['valves-components'], 60);
  assert.equal(counts['tools-equipment'], 14);
  assert.equal(counts['uv-resistant'], 85);
  assert.equal(counts['custom-manifolds'], 0);
  assert.equal(CATALOGUE_CATEGORIES.length, 6);
  assert.equal(CATALOGUE_CREDENTIALS.length, 8);
});

test('every catalogue item has a unique id and unique SKU code', () => {
  const ids = new Set<string>();
  const codes = new Set<string>();
  for (const item of CATALOGUE_ITEMS) {
    assert.equal(ids.has(item.id), false, `Duplicate id: ${item.id}`);
    assert.equal(codes.has(item.code), false, `Duplicate code: ${item.code}`);
    ids.add(item.id);
    codes.add(item.code);
    assert.ok(item.name.en.length > 0);
    assert.ok(item.name.ar.length > 0);
    assert.ok(item.price > 0);
    assert.ok(item.sourcePage >= 2 && item.sourcePage <= 7);
  }
});

test('spot-checks exact PDF codes, suffixes, sizes, decimal prices, and MT units', () => {
  const byCode = new Map(CATALOGUE_ITEMS.map((item) => [item.code, item]));

  assert.equal(byCode.get('10310')?.price, 164.49);
  assert.equal(byCode.get('10310')?.priceUnit, null);
  assert.equal(byCode.get('10310-1')?.price, 28.36);
  assert.equal(byCode.get('10310-1')?.priceUnit, 'MT');
  assert.equal(byCode.get('10508-1')?.price, 0.96);
  assert.equal(byCode.get('10534')?.price, 9.6);
  assert.equal(byCode.get('10634')?.price, 10.1);
  assert.equal(byCode.get('10716')?.price, 37.44);
  assert.equal(byCode.get('11408')?.size, '25 - 1/2"');
  assert.equal(byCode.get('11406')?.size, '25 - 3/4"');
  assert.equal(byCode.get('11208')?.price, 8.75);
  assert.equal(byCode.get('12004N')?.price, 69.0);
  assert.equal(byCode.get('11815-B')?.productRange, 'standard');
  assert.equal(byCode.get('11822-B')?.size, '-');
  assert.equal(byCode.get('11932')?.price, 74.52);
  assert.equal(byCode.get('12722')?.price, 552.0);
  assert.equal(byCode.get('10302-B(4MT)')?.price, 21.2);
  assert.ok(byCode.get('10302-B(4MT)')?.sourceNote);
  assert.equal(byCode.get('10314-B-1')?.priceUnit, 'MT');
  assert.equal(byCode.get('10610-B')?.price, 8.39);
  assert.equal(byCode.get('11414-B')?.size, '50 - 1"');
  assert.ok(byCode.get('11414-B')?.sourceNote);
  assert.equal(byCode.get('10508-B-1')?.price, 1.2);
  assert.equal(byCode.get('12004-B')?.price, 31.62);
  assert.equal(byCode.get('10758-B')?.size, '90 - 32 - 90');
  assert.equal(byCode.get('11846-B')?.price, 555.0);
});

test('price formatter preserves decimals, appends MT only when stated, and invents no currency', () => {
  assert.equal(CATALOGUE_CURRENCY_CONFIG.confirmed, false);
  assert.equal(formatCataloguePrice(17, null, 'en'), '17.00');
  assert.equal(formatCataloguePrice(28.36, 'MT', 'en'), '28.36 / MT');
  assert.equal(formatCataloguePrice(28.36, 'MT', 'ar'), '28.36 / متر');
  assert.equal(
    formatCataloguePrice(45, 'MT', 'en', {
      code: 'SAR',
      symbol: 'SAR',
      label: { en: 'SAR', ar: 'ر.س' },
      confirmed: true,
    }),
    'SAR 45.00 / MT'
  );
  assert.match(CATALOGUE_PRICING_NOTICE.en, /exclude 15% VAT/i);
  assert.match(CATALOGUE_PRICING_NOTICE.ar, /15٪/);
});

test('filterAndSortCatalogue separates standard and UV, searches EN/AR/SKU/size, and sorts cleanly', () => {
  const uvOnly = filterAndSortCatalogue(CATALOGUE_ITEMS, {
    categoryId: 'uv-resistant',
    searchQuery: '',
    sizeFilter: '',
    sortBy: 'default',
    lang: 'en',
  });
  assert.ok(uvOnly.every((item) => item.productRange === 'uv-resistant'));

  const bySku = filterAndSortCatalogue(CATALOGUE_ITEMS, {
    categoryId: 'all',
    searchQuery: '10508-B-1',
    sizeFilter: '',
    sortBy: 'default',
    lang: 'en',
  });
  assert.equal(bySku.length, 1);
  assert.equal(bySku[0].code, '10508-B-1');

  const byArabic = filterAndSortCatalogue(CATALOGUE_ITEMS, {
    categoryId: 'all',
    searchQuery: 'مكينة ضغط',
    sizeFilter: '',
    sortBy: 'default',
    lang: 'ar',
  });
  assert.equal(byArabic.length, 1);
  assert.equal(byArabic[0].code, '12722');

  const sortedDesc = filterAndSortCatalogue(CATALOGUE_ITEMS, {
    categoryId: 'valves-components',
    searchQuery: '',
    sizeFilter: '',
    sortBy: 'name-desc',
    lang: 'en',
  });
  assert.ok(sortedDesc.length > 0);
  assert.ok(
    sortedDesc[0].name.en.localeCompare(sortedDesc[sortedDesc.length - 1].name.en, 'en') >= 0
  );

  const sizes = getAvailableSizes(CATALOGUE_ITEMS, 'tools-equipment');
  assert.ok(sizes.includes('20MM'));
  assert.equal(sizes[sizes.length - 1], '-');
});

test('quote cart helpers add, increment, update quantity, remove, and generate summary text', () => {
  const pipe = CATALOGUE_ITEMS.find((i) => i.code === '10300')!;
  const valve = CATALOGUE_ITEMS.find((i) => i.code === '11826-B')!;

  let cart = upsertQuoteItem([], pipe, 2);
  cart = upsertQuoteItem(cart, pipe, 3);
  cart = upsertQuoteItem(cart, valve, 1);
  assert.equal(cart.length, 2);
  assert.equal(cart[0].quantity, 5);

  cart = setQuoteItemQuantity(cart, valve.id, 4);
  assert.equal(cart[1].quantity, 4);

  const summary = buildQuoteSummaryText(
    'GP-RFQ-123456',
    {
      mode: 'quote',
      fullName: 'Tariq Al-Mansoor',
      companyName: 'Al-Riyadh Contracting',
      email: 'tariq@company.sa',
      phone: '+966 55 123 4567',
      city: 'Riyadh',
      productSystem: 'catalogue-rfq',
      projectType: '',
      message: 'Please send final quote with delivery schedule.',
    },
    cart,
    'en'
  );
  assert.match(summary, /\[10300\]/);
  assert.match(summary, /\[11826-B\]/);
  assert.doesNotMatch(summary, /Base Price/i);
  assert.doesNotMatch(summary, /15% VAT/i);

  cart = removeQuoteItem(cart, pipe.id);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].item.code, '11826-B');
});

test('all 313 catalogue SKUs, site images, badges, and manifolds resolve to existing extracted PDF assets', () => {
  const toDiskPath = (webPath: string) => path.join(process.cwd(), 'public', webPath.replace(/^\/+/, ''));

  const checked = new Set<string>();
  for (const item of CATALOGUE_ITEMS) {
    const imgUrl = getCatalogueFamilyImage(item.familyKey);
    assert.ok(!imgUrl.includes('assets/images'), `AI asset path leaked for ${item.code}`);
    if (!checked.has(imgUrl)) {
      checked.add(imgUrl);
      assert.equal(fs.existsSync(toDiskPath(imgUrl)), true, `Missing extracted PDF image: ${imgUrl}`);
    }
  }
  assert.equal(checked.size, 58, 'Expected 58 distinct product family photos extracted from PDF');

  for (const imgUrl of [
    ...Object.values(SITE_IMAGES),
    ...Object.values(CATALOGUE_BADGES),
    ...Object.values(MANIFOLD_IMAGES),
  ]) {
    assert.ok(!imgUrl.includes('assets/images'), `AI asset path leaked: ${imgUrl}`);
    assert.equal(fs.existsSync(toDiskPath(imgUrl)), true, `Missing asset file: ${imgUrl}`);
  }
});
