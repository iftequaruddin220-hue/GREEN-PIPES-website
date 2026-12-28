import test from 'node:test';
import assert from 'node:assert/strict';
import { buildHash, isNavItemActive, parseRoute } from './router';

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
