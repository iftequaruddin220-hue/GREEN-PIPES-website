import { PageId, ProductSlug, RouteState } from '../types/site';

const VALID_PRODUCT_SLUGS: ProductSlug[] = ['pprc', 'hdpe', 'valves-fittings'];

export function isValidProductSlug(value: string): value is ProductSlug {
  return (VALID_PRODUCT_SLUGS as string[]).includes(value);
}

export function parseRoute(rawHash: string): RouteState {
  const cleaned = rawHash.replace(/^#/, '').trim();
  if (!cleaned || cleaned === '/') {
    return { page: 'home' };
  }

  const [pathPart] = cleaned.split('?');
  const normalizedPath = pathPart.replace(/^\/+|\/+$/g, '').toLowerCase();

  if (normalizedPath === 'about') {
    return { page: 'about' };
  }
  if (normalizedPath === 'products') {
    return { page: 'products' };
  }
  if (normalizedPath.startsWith('products/')) {
    const slug = normalizedPath.replace('products/', '');
    if (isValidProductSlug(slug)) {
      return { page: 'product-detail', productSlug: slug };
    }
    return { page: 'products' };
  }
  if (normalizedPath === 'manufacturing') {
    return { page: 'manufacturing' };
  }
  if (normalizedPath === 'quality') {
    return { page: 'quality' };
  }
  if (normalizedPath === 'projects') {
    return { page: 'projects' };
  }
  if (normalizedPath === 'contact') {
    return { page: 'contact' };
  }

  return { page: 'home' };
}

export function buildHash(route: RouteState): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'about':
      return '#/about';
    case 'products':
      return '#/products';
    case 'product-detail':
      return route.productSlug ? `#/products/${route.productSlug}` : '#/products';
    case 'manufacturing':
      return '#/manufacturing';
    case 'quality':
      return '#/quality';
    case 'projects':
      return '#/projects';
    case 'contact':
      return '#/contact';
  }
}

export function isNavItemActive(currentPage: PageId, targetPage: PageId): boolean {
  if (targetPage === 'products' && currentPage === 'product-detail') {
    return true;
  }
  return currentPage === targetPage;
}
