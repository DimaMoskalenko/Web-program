import type { NewGameItem } from './types/game-item.js';
import type { ValidationContext, Validator } from './types/validation.js';
import { normalize } from './collection.js';

export function validateTrimmedLength(min: number): Validator {
  return (value) => (normalize(value).length < min ? `Мінімум ${min} символів.` : '');
}

export function validateTitleUnique(value: string, context: ValidationContext): string {
  const needle = normalize(value);
  if (!needle) return '';
  return context.items.some((item) => item.id !== context.currentId && normalize(item.title) === needle)
    ? 'Назва вже існує.'
    : '';
}

export function validateNotInFuture(value: string, context: ValidationContext): string {
  return value && value > context.today ? 'Дата не може бути в майбутньому.' : '';
}

export const RULES = {
  title: [validateTrimmedLength(2), validateTitleUnique],
  addedAt: [validateNotInFuture],
  description: [validateTrimmedLength(10)],
} satisfies Partial<Record<keyof NewGameItem, readonly Validator[]>>;
