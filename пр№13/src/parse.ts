import type { GameItem, Requirement } from './types/game-item.js';
import type { Review } from './types/review.js';
import { isPlatform } from './guards.js';
import { NotFoundError } from './errors.js';

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function isRequirement(value: unknown): value is Requirement {
  if (!isRecord(value)) return false;
  return typeof value.parameter === 'string'
    && typeof value.minimum === 'string'
    && typeof value.recommended === 'string';
}

export function isGameItem(value: unknown): value is GameItem {
  if (!isRecord(value)) return false;
  if (typeof value.id !== 'string' || typeof value.title !== 'string' || typeof value.category !== 'string') return false;
  if (typeof value.releaseYear !== 'number' || typeof value.price !== 'number') return false;
  if (value.hoursToBeat !== null && typeof value.hoursToBeat !== 'number') return false;
  if (typeof value.addedAt !== 'string' || typeof value.description !== 'string' || typeof value.imageAlt !== 'string') return false;
  if (typeof value.inStock !== 'boolean') return false;
  if (!Array.isArray(value.platforms) || !value.platforms.every((p): p is GameItem['platforms'][number] => typeof p === 'string' && isPlatform(p))) return false;
  if (!Array.isArray(value.requirements) || !value.requirements.every(isRequirement)) return false;
  return true;
}

export function isReview(value: unknown): value is Review {
  if (!isRecord(value)) return false;
  return typeof value.id === 'string'
    && typeof value.gameId === 'string'
    && typeof value.author === 'string'
    && typeof value.rating === 'number'
    && typeof value.comment === 'string'
    && typeof value.createdAt === 'string';
}

export function parseList<T>(json: string, isItem: (value: unknown) => value is T): T[] {
  const data: unknown = JSON.parse(json);
  if (!Array.isArray(data)) return [];
  const values: readonly unknown[] = data;
  return values.filter(isItem);
}

export function parseOne<T>(json: string, isItem: (value: unknown) => value is T, missingId: string): T {
  const data: unknown = JSON.parse(json);
  if (!isItem(data)) throw new NotFoundError(missingId);
  return data;
}
