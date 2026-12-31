import type { GameItem, GameItemPatch, NewGameItem } from './types/game-item.js';
export const EDITABLE_FIELDS: readonly (keyof NewGameItem)[] = [
  'title', 'genre', 'price', 'releaseYear', 'completionHours', 'addedAt', 'platforms', 'description', 'inStock',
];
function copyField<K extends keyof NewGameItem>(patch: GameItemPatch, source: NewGameItem, key: K): void {
  patch[key] = source[key];
}
export function diffItem(original: GameItem, edited: NewGameItem): GameItemPatch {
  const patch: GameItemPatch = {};
  for (const key of EDITABLE_FIELDS) {
    if (JSON.stringify(original[key]) !== JSON.stringify(edited[key])) {
      copyField(patch, edited, key);
    }
  }
  return patch;
}
export function isEmptyPatch(patch: GameItemPatch): boolean {
  return Object.keys(patch).length === 0;
}
