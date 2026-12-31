import { PLATFORMS } from './types/game-item.js';
import { SORT_KEYS } from './types/filter-state.js';
export function isPlatform(value) {
    return PLATFORMS.some((platform) => platform === value);
}
export function isPlatformFilter(value) {
    return value === 'all' || isPlatform(value);
}
export function isSortKey(value) {
    return SORT_KEYS.some((key) => key === value);
}
//# sourceMappingURL=guards.js.map