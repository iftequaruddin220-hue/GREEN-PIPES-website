import { CatalogueCategoryId, CatalogueItem } from '../types/catalogue';
import { StageHotspot } from '../data/productStory';

export function resolveItemByCode(
  items: readonly CatalogueItem[],
  code: string
): CatalogueItem | undefined {
  return items.find((item) => item.code === code);
}

export function getFamilySiblings(
  items: readonly CatalogueItem[],
  item: CatalogueItem
): CatalogueItem[] {
  return items.filter(
    (entry) =>
      entry.categoryId === item.categoryId &&
      entry.familyKey === item.familyKey
  );
}

export function getCategoryItems(
  items: readonly CatalogueItem[],
  categoryId: CatalogueCategoryId
): CatalogueItem[] {
  return items.filter((item) => item.categoryId === categoryId);
}

export function getDistinctFamiliesInCategory(
  items: readonly CatalogueItem[],
  categoryId: CatalogueCategoryId
): Array<{
  familyKey: string;
  familyName: CatalogueItem['familyName'];
  items: CatalogueItem[];
}> {
  const map = new Map<
    string,
    {
      familyKey: string;
      familyName: CatalogueItem['familyName'];
      items: CatalogueItem[];
    }
  >();

  for (const item of items) {
    if (item.categoryId !== categoryId) continue;
    const existing = map.get(item.familyKey);
    if (existing) {
      existing.items.push(item);
    } else {
      map.set(item.familyKey, {
        familyKey: item.familyKey,
        familyName: item.familyName,
        items: [item],
      });
    }
  }

  return Array.from(map.values());
}

export function validateHotspotBounds(hotspots: readonly StageHotspot[]): boolean {
  return hotspots.every(
    (h) =>
      Number.isFinite(h.x) &&
      Number.isFinite(h.y) &&
      h.x >= 2 &&
      h.x <= 98 &&
      h.y >= 2 &&
      h.y <= 98
  );
}

export function calculateZoomPanLimit(zoom: number, containerSize: number): number {
  if (zoom <= 1 || containerSize <= 0) return 0;
  return ((zoom - 1) * containerSize) / 2;
}

export function clampPanOffset(offset: number, zoom: number, containerSize: number): number {
  const limit = calculateZoomPanLimit(zoom, containerSize);
  if (offset > limit) return limit;
  if (offset < -limit) return -limit;
  return offset;
}

export function getQuoteItemCount(entries: ReadonlyArray<{ quantity: number }>): number {
  return entries.reduce((sum, entry) => sum + Math.max(0, entry.quantity), 0);
}
