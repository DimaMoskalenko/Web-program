import type { GameItem, GameItemPatch, NewGameItem } from './types/game-item.js';

export const EDITABLE_FIELDS: readonly (keyof NewGameItem)[] = [
  'title',
  'genre',
  'price',
  'releaseYear',
  'completionHours',
  'addedAt',
  'platforms',
  'description',
  'inStock',
];

function isSameValue(a: unknown, b: unknown): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

function copyField<K extends keyof NewGameItem>(
  patch: GameItemPatch,
  source: NewGameItem,
  key: K,
): void {
  patch[key] = source[key];
}

export function diffItem(original: GameItem, edited: NewGameItem): GameItemPatch {
  const patch: GameItemPatch = {};
  for (const key of EDITABLE_FIELDS) {
    if (!isSameValue(original[key], edited[key])) {
      copyField(patch, edited, key);
    }
  }
  return patch;
}

export function isEmptyPatch(patch: GameItemPatch): boolean {
  return Object.keys(patch).length === 0;
}
