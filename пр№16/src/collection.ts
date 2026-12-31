import type { GameItem } from './types/game-item.js';
import type { FilterState, SortKey } from './types/filter-state.js';
import { PLATFORMS, type Platform } from './types/game-item.js';

const collator = new Intl.Collator('uk-UA');
export type Comparator<T> = (a: T, b: T) => number;
export type LookupResult =
  | { readonly status: 'found'; readonly item: GameItem }
  | { readonly status: 'not-found'; readonly id: string | null };

export function normalize(text: string): string { return text.trim().toLocaleLowerCase('uk-UA'); }

export function filterByQuery(items: readonly GameItem[], query: string): GameItem[] {
  const needle = normalize(query);
  if (!needle) return [...items];
  return items.filter((item) => normalize(item.title).includes(needle) || normalize(item.description).includes(needle));
}

export function filterByPlatform(items: readonly GameItem[], platform: Platform | 'all'): GameItem[] {
  if (platform === 'all') return [...items];
  return items.filter((item) => item.platforms.includes(platform));
}

export function compareByTitle(a: GameItem, b: GameItem): number { return collator.compare(a.title, b.title); }
export function compareByPriceAsc(a: GameItem, b: GameItem): number { return a.price - b.price; }
export function compareByDateDesc(a: GameItem, b: GameItem): number { return b.addedAt.localeCompare(a.addedAt); }

const COMPARATORS = {
  'title-asc': compareByTitle,
  'price-asc': compareByPriceAsc,
  'price-desc': (a, b) => compareByPriceAsc(b, a),
  'date-desc': compareByDateDesc,
} satisfies Record<SortKey, Comparator<GameItem>>;

export function getComparator(sortKey: SortKey): Comparator<GameItem> { return COMPARATORS[sortKey]; }

export function applyFilters(items: readonly GameItem[], state: FilterState): GameItem[] {
  return filterByPlatform(filterByQuery(items, state.query), state.platform).toSorted(getComparator(state.sort));
}

export function calculateStats(items: readonly GameItem[]) {
  const acc = items.reduce(
    (r, item) => ({
      count: r.count + 1,
      totalPrice: r.totalPrice + item.price,
      minPrice: Math.min(r.minPrice, item.price),
      maxPrice: Math.max(r.maxPrice, item.price),
      inStock: r.inStock + (item.inStock ? 1 : 0),
    }),
    { count: 0, totalPrice: 0, minPrice: Infinity, maxPrice: -Infinity, inStock: 0 },
  );
  return {
    count: acc.count,
    averagePrice: acc.count === 0 ? null : acc.totalPrice / acc.count,
    minPrice: acc.count === 0 ? null : acc.minPrice,
    maxPrice: acc.count === 0 ? null : acc.maxPrice,
    inStock: acc.inStock,
  };
}

export function countByPlatform(items: readonly GameItem[]): Record<Platform, number> {
  const counts: Record<Platform, number> = { PC: 0, PS5: 0, Xbox: 0, Switch: 0 };
  for (const item of items) {
    for (const p of item.platforms) {
      if (PLATFORMS.includes(p)) counts[p] += 1;
    }
  }
  return counts;
}

export function findById<T extends { readonly id: string }>(items: readonly T[], id: string): T | undefined {
  return items.find((item) => item.id === id);
}

export function lookupItem(items: readonly GameItem[], id: string | null): LookupResult {
  const found = id === null ? undefined : findById(items, id);
  return found === undefined ? { status: 'not-found', id } : { status: 'found', item: found };
}
