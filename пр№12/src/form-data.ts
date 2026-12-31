import type { NewGameItem, Platform } from './types/game-item.js';
import { isPlatform } from './guards.js';
import { normalizeSpaces, parseOptionalNumber, readText } from './form-values.js';

export type ParseResult =
  | { readonly ok: true; readonly item: NewGameItem }
  | { readonly ok: false; readonly field: keyof NewGameItem };

export function formDataToItem(data: FormData): ParseResult {
  const title = normalizeSpaces(readText(data, 'title'));
  const category = normalizeSpaces(readText(data, 'category'));
  const description = normalizeSpaces(readText(data, 'description'));
  const addedAt = readText(data, 'addedAt');
  const releaseYear = parseOptionalNumber(readText(data, 'releaseYear'));
  const price = parseOptionalNumber(readText(data, 'price'));
  const hoursToBeat = parseOptionalNumber(readText(data, 'hoursToBeat'));

  const rawPlatforms = data.getAll('platforms').filter((v): v is string => typeof v === 'string');
  const platforms: Platform[] = rawPlatforms.filter(isPlatform);
  if (platforms.length === 0) return { ok: false, field: 'platforms' };
  if (releaseYear === null) return { ok: false, field: 'releaseYear' };
  if (price === null) return { ok: false, field: 'price' };

  return {
    ok: true,
    item: {
      title,
      category: category || 'RPG',
      platforms,
      releaseYear,
      price,
      hoursToBeat,
      addedAt,
      description,
      inStock: data.has('inStock'),
      imageAlt: `Обкладинка гри ${title}`,
      requirements: [],
    },
  };
}

export function fillForm(form: HTMLFormElement, item: NewGameItem): void {
  const setField = (name: string, val: string): void => {
    const el = form.elements.namedItem(name);
    if (el instanceof RadioNodeList || el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement) {
      el.value = val;
    }
  };
  setField('title', item.title);
  setField('category', item.category);
  setField('releaseYear', String(item.releaseYear));
  setField('price', String(item.price));
  setField('hoursToBeat', item.hoursToBeat === null ? '' : String(item.hoursToBeat));
  setField('addedAt', item.addedAt);
  setField('description', item.description);

  const stock = form.elements.namedItem('inStock');
  if (stock instanceof HTMLInputElement) stock.checked = item.inStock;

  const selected: ReadonlySet<Platform> = new Set(item.platforms);
  for (const el of form.elements) {
    if (el instanceof HTMLInputElement && el.type === 'checkbox' && el.name === 'platforms') {
      el.checked = isPlatform(el.value) && selected.has(el.value);
    }
  }
}
