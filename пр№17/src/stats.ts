import type { GameItem } from './types/game-item.js';
import { calculateStats, countByPlatform } from './collection.js';
import { formatPrice } from './format.js';

export function renderStats(items: readonly GameItem[], container: HTMLElement): void {
  const stats = calculateStats(items);
  const byPlatform = countByPlatform(items);
  const dl = document.createElement('dl');
  const pairs: ReadonlyArray<readonly [string, string]> = [
    ['Позицій', String(stats.count)],
    ['Середня ціна', stats.averagePrice === null ? '—' : formatPrice(Math.round(stats.averagePrice))],
    ['Мін. ціна', stats.minPrice === null ? '—' : formatPrice(stats.minPrice)],
    ['Макс. ціна', stats.maxPrice === null ? '—' : formatPrice(stats.maxPrice)],
    ['В наявності', String(stats.inStock)],
    ['Платформи', Object.entries(byPlatform).map(([k, v]) => `${k}: ${v}`).join(', ')],
  ];
  for (const [label, value] of pairs) {
    const dt = document.createElement('dt');
    dt.textContent = label;
    const dd = document.createElement('dd');
    dd.textContent = value;
    dl.append(dt, dd);
  }
  container.replaceChildren(dl);
}
