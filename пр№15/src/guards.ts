import { PLATFORMS, type Platform } from './types/game-item.js';
import { SORT_KEYS, type SortKey } from './types/filter-state.js';

export function isPlatform(value: string): value is Platform {
  return PLATFORMS.some((platform) => platform === value);
}

export function isPlatformFilter(value: string): value is Platform | 'all' {
  return value === 'all' || isPlatform(value);
}

export function isSortKey(value: string): value is SortKey {
  return SORT_KEYS.some((key) => key === value);
}
