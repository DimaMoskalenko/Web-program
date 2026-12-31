import type { Platform } from './game-item.js';

export const SORT_KEYS = ['title-asc', 'price-asc', 'price-desc', 'date-desc'] as const;
export type SortKey = (typeof SORT_KEYS)[number];

export interface FilterState {
  query: string;
  platform: Platform | 'all';
  sort: SortKey;
}

export const DEFAULT_STATE: FilterState = {
  query: '',
  platform: 'all',
  sort: 'title-asc',
};
