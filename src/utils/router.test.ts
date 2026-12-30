import test from 'node:test';
import assert from 'node:assert/strict';
import { buildHash, isNavItemActive, parseRoute } from './router';
import { getRouteMetadata } from './seo';

test('parseRoute resolves home and unknown hashes to home', () => {
  assert.deepEqual(parseRoute(''), { page: 'home' });
  assert.deepEqual(parseRoute('#/'), { page: 'home' });
  assert.deepEqual(parseRoute('#/nonexistent'), { page: 'home' });
});

test('parseRoute resolves product detail slugs and falls back on invalid slug', () => {
  assert.deepEqual(parseRoute('#/products/pprc'), {
    page: 'product-detail',
    productSlug: 'pprc',
  });
  assert.deepEqual(parseRoute('#/products/hdpe'), {
    page: 'product-detail',
    productSlug: 'hdpe',
  });
  assert.deepEqual(parseRoute('#/products/unknown-pipe'), { page: 'products' });
});

test('parseRoute parses contact query parameters', () => {
  assert.deepEqual(parseRoute('#/contact?mode=quote&product=hdpe'), {
    page: 'contact',
    inquiryMode: 'quote',
    preselectedProduct: 'hdpe',
  });
  assert.deepEqual(parseRoute('#/contact?mode=general'), {
    page: 'contact',
    inquiryMode: 'general',
    preselectedProduct: undefined,
  });
});

test('buildHash generates symmetric route hashes', () => {
  assert.equal(buildHash({ page: 'about' }), '#/about');
  assert.equal(
    buildHash({ page: 'product-detail', productSlug: 'valves-fittings' }),
    '#/products/valves-fittings'
  );
  assert.equal(
    buildHash({ page: 'contact', inquiryMode: 'quote', preselectedProduct: 'pprc' }),
    '#/contact?mode=quote&product=pprc'
  );
});

test('isNavItemActive marks products nav active on product detail pages', () => {
  assert.equal(isNavItemActive('product-detail', 'products'), true);
  assert.equal(isNavItemActive('product-detail', 'about'), false);
  assert.equal(isNavItemActive('quality', 'quality'), true);
});

test('getRouteMetadata returns unique EN and AR titles and descriptions per route', () => {
  const routes = [
    { page: 'home' as const },
    { page: 'about' as const },
    { page: 'products' as const },
    { page: 'product-detail' as const, productSlug: 'pprc' as const },
    { page: 'product-detail' as const, productSlug: 'hdpe' as const },
    { page: 'product-detail' as const, productSlug: 'valves-fittings' as const },
    { page: 'manufacturing' as const },
    { page: 'quality' as const },
    { page: 'projects' as const },
    { page: 'contact' as const, inquiryMode: 'quote' as const },
    { page: 'contact' as const, inquiryMode: 'general' as const },
  ];

  const enTitles = new Set<string>();
  const arTitles = new Set<string>();
  for (const r of routes) {
    const en = getRouteMetadata(r, 'en');
    const ar = getRouteMetadata(r, 'ar');
    assert.ok(en.title.length > 0 && en.description.length > 0);
    assert.ok(ar.title.length > 0 && ar.description.length > 0);
    assert.equal(enTitles.has(en.title), false, `Duplicate EN title: ${en.title}`);
    assert.equal(arTitles.has(ar.title), false, `Duplicate AR title: ${ar.title}`);
    enTitles.add(en.title);
    arTitles.add(ar.title);
  }
});
