import type { Platform } from './types/game-item.js';

const priceFormatter = new Intl.NumberFormat('uk-UA', { style: 'currency', currency: 'UAH', maximumFractionDigits: 0 });
const dateFormatter = new Intl.DateTimeFormat('uk-UA', { dateStyle: 'long', timeZone: 'UTC' });
const pluralRules = new Intl.PluralRules('uk-UA');

export function formatPrice(amount: number): string { return priceFormatter.format(amount); }
export function formatDate(isoDate: string): string { return dateFormatter.format(new Date(`${isoDate}T00:00:00Z`)); }

export interface PluralForms {
  readonly one: string;
  readonly few: string;
  readonly many: string;
  readonly other: string;
}

export function pluralize(count: number, forms: PluralForms): string {
  const rule = pluralRules.select(count);
  switch (rule) {
    case 'one':
    case 'few':
    case 'many':
      return forms[rule];
    default:
      return forms.other;
  }
}

export function platformLabel(platform: Platform): string {
  switch (platform) {
    case 'PC': return 'ПК';
    case 'PS5': return 'PlayStation 5';
    case 'Xbox': return 'Xbox Series X|S';
    case 'Switch': return 'Nintendo Switch';
    default: {
      const _exhaustive: never = platform;
      return _exhaustive;
    }
  }
}
