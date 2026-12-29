import {
  CatalogueCategoryId,
  CatalogueFilterCategoryId,
  CatalogueItem,
  CatalogueSortOption,
  CurrencyConfig,
  FilteredProductFamily,
  PriceUnit,
  ProductFamily,
  ProductFamilySourceNote,
  QuoteCartEntry,
} from '../types/catalogue';
import { InquiryFormData, Language } from '../types/site';
import { getCatalogueFamilyImage } from '../data/assets';
import { CATALOGUE_CURRENCY_CONFIG, getCatalogueCategoryMeta } from '../data/productCatalogue';

export const QUOTE_CART_STORAGE_KEY = 'gp_quote_items';

export function formatCataloguePrice(
  price: number,
  priceUnit: PriceUnit,
  lang: Language,
  currency: CurrencyConfig = CATALOGUE_CURRENCY_CONFIG
): string {
  const formattedNumber = price.toFixed(2);
  const withCurrency = currency.confirmed
    ? currency.symbol
      ? `${currency.symbol} ${formattedNumber}`
      : currency.code
      ? `${formattedNumber} ${currency.code}`
      : formattedNumber
    : formattedNumber;

  if (priceUnit === 'MT') {
    return lang === 'ar' ? `${withCurrency} / متر` : `${withCurrency} / MT`;
  }
  return withCurrency;
}

export interface CatalogueFilterParams {
  categoryId: CatalogueFilterCategoryId;
  searchQuery: string;
  sizeFilter: string;
  sortBy: CatalogueSortOption;
  lang: Language;
}

export function filterAndSortCatalogue(
  items: readonly CatalogueItem[],
  params: CatalogueFilterParams
): CatalogueItem[] {
  const q = params.searchQuery.trim().toLowerCase();

  const filtered = items.filter((item) => {
    if (params.categoryId !== 'all' && item.categoryId !== params.categoryId) {
      return false;
    }
    if (params.sizeFilter && item.size !== params.sizeFilter) {
      return false;
    }
    if (!q) {
      return true;
    }
    const haystack = [
      item.name.en,
      item.name.ar,
      item.familyName.en,
      item.familyName.ar,
      item.code,
      item.size,
      item.productRange === 'uv-resistant' ? 'uv resistant مقاوم للأشعة' : 'standard قياسي',
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });

  const { sortBy } = params;
  if (sortBy === 'default') {
    return filtered;
  }

  return [...filtered].sort((a, b) => {
    switch (sortBy) {
      case 'name-asc': {
        const cmp = a.name[params.lang].localeCompare(b.name[params.lang], params.lang);
        return cmp !== 0 ? cmp : a.code.localeCompare(b.code);
      }
      case 'name-desc': {
        const cmp = b.name[params.lang].localeCompare(a.name[params.lang], params.lang);
        return cmp !== 0 ? cmp : a.code.localeCompare(b.code);
      }
    }
  });
}

function sizeSortWeight(size: string): number {
  const numMatch = size.match(/(\d+(?:\.\d+)?)/);
  return numMatch ? parseFloat(numMatch[1]) : Number.MAX_SAFE_INTEGER;
}

export function getAvailableSizes(
  items: readonly CatalogueItem[],
  categoryId: CatalogueFilterCategoryId
): string[] {
  const pool =
    categoryId === 'all' ? items : items.filter((item) => item.categoryId === categoryId);
  const unique = Array.from(new Set(pool.map((item) => item.size)));
  return unique.sort((a, b) => {
    if (a === '-' && b !== '-') return 1;
    if (b === '-' && a !== '-') return -1;
    const diff = sizeSortWeight(a) - sizeSortWeight(b);
    return diff !== 0 ? diff : a.localeCompare(b);
  });
}

export function getCategoryCounts(
  items: readonly CatalogueItem[]
): Record<CatalogueCategoryId, number> {
  const counts: Record<CatalogueCategoryId, number> = {
    'standard-ppr': 0,
    'threaded-fittings': 0,
    'valves-components': 0,
    'tools-equipment': 0,
    'uv-resistant': 0,
    'custom-manifolds': 0,
  };
  for (const item of items) {
    counts[item.categoryId] += 1;
  }
  return counts;
}

export function upsertQuoteItem(
  entries: readonly QuoteCartEntry[],
  item: CatalogueItem,
  quantityToAdd = 1
): QuoteCartEntry[] {
  const safeQty = Math.max(1, Math.floor(quantityToAdd) || 1);
  const idx = entries.findIndex((entry) => entry.item.id === item.id);
  if (idx === -1) {
    return [...entries, { item, quantity: safeQty }];
  }
  return entries.map((entry, i) =>
    i === idx ? { ...entry, quantity: entry.quantity + safeQty } : entry
  );
}

export function setQuoteItemQuantity(
  entries: readonly QuoteCartEntry[],
  itemId: string,
  quantity: number
): QuoteCartEntry[] {
  const safeQty = Math.max(1, Math.floor(quantity) || 1);
  return entries.map((entry) =>
    entry.item.id === itemId ? { ...entry, quantity: safeQty } : entry
  );
}

export function removeQuoteItem(
  entries: readonly QuoteCartEntry[],
  itemId: string
): QuoteCartEntry[] {
  return entries.filter((entry) => entry.item.id !== itemId);
}

export function loadQuoteCart(itemsLookup: readonly CatalogueItem[]): QuoteCartEntry[] {
  try {
    const raw = window.localStorage.getItem(QUOTE_CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Array<{ id: string; quantity: number }>;
    if (!Array.isArray(parsed)) return [];
    const byId = new Map(itemsLookup.map((it) => [it.id, it]));
    const restored: QuoteCartEntry[] = [];
    for (const row of parsed) {
      const found = byId.get(row?.id);
      if (found) {
        restored.push({
          item: found,
          quantity: Math.max(1, Math.floor(Number(row.quantity) || 1)),
        });
      }
    }
    return restored;
  } catch {
    return [];
  }
}

export function saveQuoteCart(entries: readonly QuoteCartEntry[]): void {
  try {
    const compact = entries.map((entry) => ({
      id: entry.item.id,
      quantity: entry.quantity,
    }));
    window.localStorage.setItem(QUOTE_CART_STORAGE_KEY, JSON.stringify(compact));
  } catch {
    // ignore storage errors in restricted iframes
  }
}

export function buildQuoteSummaryText(
  referenceId: string,
  formData: InquiryFormData,
  quoteItems: readonly QuoteCartEntry[],
  lang: Language
): string {
  const isAr = lang === 'ar';
  const lines: string[] = [
    isAr
      ? `طلب تسعير / استفسار — الأنابيب الخضراء (${referenceId})`
      : `Green Pipes Quotation / Inquiry (${referenceId})`,
    '----------------------------------------',
    `${isAr ? 'نوع الطلب' : 'Inquiry Type'}: ${
      formData.mode === 'quote'
        ? isAr
          ? 'طلب عرض سعر (RFQ)'
          : 'Request a Quote (RFQ)'
        : isAr
        ? 'استفسار عام'
        : 'General Inquiry'
    }`,
    `${isAr ? 'الاسم الكامل' : 'Full Name'}: ${formData.fullName}`,
  ];

  if (formData.companyName.trim()) {
    lines.push(`${isAr ? 'الشركة / الجهة' : 'Company'}: ${formData.companyName.trim()}`);
  }
  lines.push(`${isAr ? 'البريد الإلكتروني' : 'Email'}: ${formData.email}`);
  lines.push(`${isAr ? 'الهاتف' : 'Phone'}: ${formData.phone}`);
  if (formData.city.trim()) {
    lines.push(`${isAr ? 'المدينة / المنطقة' : 'City / Region'}: ${formData.city.trim()}`);
  }
  if (formData.mode === 'quote' && formData.productSystem) {
    lines.push(`${isAr ? 'النظام / القسم' : 'System / Category'}: ${formData.productSystem}`);
  }

  if (formData.mode === 'quote' && quoteItems.length > 0) {
    lines.push('');
    lines.push(isAr ? 'المنتجات المختارة:' : 'Selected Products:');
    quoteItems.forEach(({ item, quantity }, idx) => {
      const catMeta = getCatalogueCategoryMeta(item.categoryId);
      lines.push(
        `${idx + 1}. [${item.code}] ${item.name[lang]} | ${
          isAr ? 'المقاس' : 'Size'
        }: ${item.size} | ${isAr ? 'القسم' : 'Category'}: ${catMeta.label[lang]} | ${
          isAr ? 'الكمية' : 'Qty'
        }: ${quantity}`
      );
    });
  }

  lines.push('');
  lines.push(isAr ? 'الرسالة / التفاصيل:' : 'Message / Scope:');
  lines.push(formData.message.trim());

  return lines.join('\n');
}

export function buildMailtoHref(
  email: string,
  subject: string,
  body: string
): string {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function groupCatalogueByFamily(
  items: readonly CatalogueItem[]
): ProductFamily[] {
  const buckets = new Map<string, CatalogueItem[]>();

  for (const item of items) {
    // Key strictly by categoryId + familyKey so distinct categories or families never merge.
    const groupId = `${item.categoryId}::${item.familyKey}`;
    const existing = buckets.get(groupId);
    if (existing) {
      existing.push(item);
    } else {
      buckets.set(groupId, [item]);
    }
  }

  const families: ProductFamily[] = [];

  for (const [id, variants] of buckets.entries()) {
    const first = variants[0];
    const sizes = Array.from(new Set(variants.map((v) => v.size))).sort((a, b) => {
      if (a === '-' && b !== '-') return 1;
      if (b === '-' && a !== '-') return -1;
      const diff = sizeSortWeight(a) - sizeSortWeight(b);
      return diff !== 0 ? diff : a.localeCompare(b);
    });

    let minPrice = first.price;
    let maxPrice = first.price;
    let uniformUnit: PriceUnit | 'MIXED' = first.priceUnit;
    const sourceNotes: ProductFamilySourceNote[] = [];

    for (const v of variants) {
      if (v.price < minPrice) minPrice = v.price;
      if (v.price > maxPrice) maxPrice = v.price;
      if (uniformUnit !== 'MIXED' && v.priceUnit !== uniformUnit) {
        uniformUnit = 'MIXED';
      }
      if (v.sourceNote) {
        sourceNotes.push({
          code: v.code,
          size: v.size,
          note: v.sourceNote,
        });
      }
    }

    families.push({
      id,
      familyKey: first.familyKey,
      categoryId: first.categoryId,
      familyName: first.familyName,
      productRange: first.productRange,
      imageKey: first.imageKey,
      imageSrc: getCatalogueFamilyImage(first.familyKey),
      variants,
      sizes,
      minPrice,
      maxPrice,
      uniformUnit,
      hasSourceNotes: sourceNotes.length > 0,
      sourceNotes,
    });
  }

  return families;
}

export function getCategoryFamilyCounts(
  families: readonly ProductFamily[]
): Record<CatalogueCategoryId, number> {
  const counts: Record<CatalogueCategoryId, number> = {
    'standard-ppr': 0,
    'threaded-fittings': 0,
    'valves-components': 0,
    'tools-equipment': 0,
    'uv-resistant': 0,
    'custom-manifolds': 0,
  };
  for (const family of families) {
    counts[family.categoryId] += 1;
  }
  return counts;
}

export function filterAndSortProductFamilies(
  families: readonly ProductFamily[],
  params: CatalogueFilterParams
): FilteredProductFamily[] {
  const q = params.searchQuery.trim().toLowerCase();
  const hasSize = Boolean(params.sizeFilter);
  const results: FilteredProductFamily[] = [];

  for (const family of families) {
    if (params.categoryId !== 'all' && family.categoryId !== params.categoryId) {
      continue;
    }

    const catMeta = getCatalogueCategoryMeta(family.categoryId);
    const rangeTokens =
      family.productRange === 'uv-resistant'
        ? 'uv resistant مقاوم للأشعة'
        : 'standard قياسي';

    const familyLevelMatchesQuery = q
      ? [
          family.familyName.en,
          family.familyName.ar,
          family.familyKey,
          catMeta.label.en,
          catMeta.label.ar,
          catMeta.shortLabel.en,
          catMeta.shortLabel.ar,
          rangeTokens,
        ]
          .join(' ')
          .toLowerCase()
          .includes(q)
      : true;

    const matchingVariantIds = new Set<string>();
    let anyVariantMatchesBoth = false;
    let specificVariantMatched = false;

    for (const v of family.variants) {
      const sizeMatches = !hasSize || v.size === params.sizeFilter;
      if (!sizeMatches) continue;

      if (!q) {
        matchingVariantIds.add(v.id);
        anyVariantMatchesBoth = true;
        if (hasSize) specificVariantMatched = true;
        continue;
      }

      const variantHaystack = [
        v.code,
        v.size,
        v.name.en,
        v.name.ar,
        v.familyName.en,
        v.familyName.ar,
        rangeTokens,
      ]
        .join(' ')
        .toLowerCase();

      const variantMatchesQuery = variantHaystack.includes(q);
      if (variantMatchesQuery) {
        matchingVariantIds.add(v.id);
        anyVariantMatchesBoth = true;
        specificVariantMatched = true;
      } else if (familyLevelMatchesQuery) {
        matchingVariantIds.add(v.id);
        anyVariantMatchesBoth = true;
      }
    }

    if (!anyVariantMatchesBoth) {
      continue;
    }

    // Only mark as matchedByVariantFilter when narrowing by size or when a query hit specific variants
    // (or narrowed a subset of variants) so cards/modals highlight the relevant SKUs cleanly.
    const matchedByVariantFilter =
      hasSize ||
      (Boolean(q) &&
        specificVariantMatched &&
        matchingVariantIds.size < family.variants.length) ||
      (Boolean(q) &&
        specificVariantMatched &&
        family.variants.some((v) => v.code.toLowerCase().includes(q)));

    results.push({
      family,
      matchingVariantIds,
      matchedByVariantFilter,
    });
  }

  const { sortBy, lang } = params;
  if (sortBy === 'default') {
    return results;
  }

  return [...results].sort((a, b) => {
    const nameA = a.family.familyName[lang];
    const nameB = b.family.familyName[lang];
    if (sortBy === 'name-asc') {
      const cmp = nameA.localeCompare(nameB, lang);
      return cmp !== 0 ? cmp : a.family.familyKey.localeCompare(b.family.familyKey);
    }
    const cmp = nameB.localeCompare(nameA, lang);
    return cmp !== 0 ? cmp : a.family.familyKey.localeCompare(b.family.familyKey);
  });
}

export function formatSizeSpan(family: ProductFamily, lang: Language): string {
  const realSizes = family.sizes.filter((s) => s !== '-');
  if (realSizes.length === 0) {
    return lang === 'ar' ? 'قياسي' : 'Standard';
  }
  if (realSizes.length === 1) {
    return realSizes[0];
  }
  return `${realSizes[0]} – ${realSizes[realSizes.length - 1]}`;
}

export function formatPriceSpan(family: ProductFamily, lang: Language): string {
  if (family.uniformUnit === 'MIXED') {
    const minItem = family.variants.reduce((acc, cur) => (cur.price < acc.price ? cur : acc));
    const maxItem = family.variants.reduce((acc, cur) => (cur.price > acc.price ? cur : acc));
    const minText = formatCataloguePrice(minItem.price, minItem.priceUnit, lang);
    const maxText = formatCataloguePrice(maxItem.price, maxItem.priceUnit, lang);
    const base = minText === maxText ? minText : `${minText} – ${maxText}`;
    if (base.includes('MT') || base.includes('متر')) {
      return base;
    }
    return lang === 'ar' ? `${base} (يشمل / متر)` : `${base} (incl. / MT)`;
  }

  const unit = family.uniformUnit;
  if (family.minPrice === family.maxPrice) {
    return formatCataloguePrice(family.minPrice, unit, lang);
  }
  const minText = formatCataloguePrice(family.minPrice, null, lang);
  const maxText = formatCataloguePrice(family.maxPrice, unit, lang);
  return `${minText} – ${maxText}`;
}

