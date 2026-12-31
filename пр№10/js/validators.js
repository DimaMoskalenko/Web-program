import { normalize } from './collection.js';

export function validateTrimMinLength(minLen) {
  return (value) => normalize(value).length < minLen
    ? `Після видалення пробілів має бути щонайменше ${minLen} символів.`
    : '';
}

export function validateTitleUnique(value, context) {
  const needle = normalize(value);
  if (!needle) return '';
  const items = context?.items ?? [];
  const currentId = context?.currentId ?? null;
  const dup = items.some((item) => item.id !== currentId && normalize(item.title) === needle);
  return dup ? 'Гра з такою назвою вже є в каталозі.' : '';
}

export function validateNotInFuture(value, context) {
  if (!value) return '';
  const today = context?.today;
  if (!today) return '';
  return value > today ? 'Дата додавання не може бути в майбутньому.' : '';
}

export function validateReleaseYear(value, context) {
  if (value === '' || value === undefined || value === null) return '';
  const year = Number(value);
  const maxYear = context?.maxYear ?? 2027;
  if (!Number.isInteger(year) || year < 1970 || year > maxYear) {
    return `Рік випуску має бути в межах 1970–${maxYear}.`;
  }
  return '';
}

export function validateAtLeastOnePlatform(_value, context) {
  const platforms = context?.platforms ?? [];
  return platforms.length > 0 ? '' : 'Оберіть щонайменше одну платформу.';
}

export function validateOptionalPhone(value) {
  const trimmed = String(value ?? '').trim();
  if (!trimmed) return '';
  return /^\+?[0-9\s\-()]{7,18}$/.test(trimmed)
    ? ''
    : 'Введіть коректний номер телефону або залиште поле порожнім.';
}

export function validateRatingSelected(value) {
  return value ? '' : 'Оберіть оцінку.';
}

export function validateConsentChecked(_value, context) {
  return context?.consent ? '' : 'Підтвердьте згоду на обробку відгуку та публікацію.';
}

export const ADMIN_RULES = {
  title: [validateTrimMinLength(2), validateTitleUnique],
  releaseYear: [validateReleaseYear],
  addedAt: [validateNotInFuture],
  description: [validateTrimMinLength(10)]
};

export const FEEDBACK_RULES = {
  phone: [validateOptionalPhone],
  rating: [validateRatingSelected],
  comment: [validateTrimMinLength(10)],
  consent: [validateConsentChecked]
};
