import { formatPrice } from './format.js';
export function renderStats(stats, countsByCategory, container) {
  const dl = document.createElement('dl');
  const entries = [
    ['Позицій', String(stats.count)],
    ['Середня ціна', stats.averagePrice === null ? '—' : formatPrice(Math.round(stats.averagePrice))],
    ['Мін. ціна', stats.minPrice === null ? '—' : formatPrice(stats.minPrice)],
    ['Макс. ціна', stats.maxPrice === null ? '—' : formatPrice(stats.maxPrice)],
    ['В наявності', String(stats.inStock)],
    ['Час проходження', `${stats.totalPlaytime} год`],
    ['За категоріями', Object.entries(countsByCategory).map(([k, v]) => `${k}: ${v}`).join(', ') || '—']
  ];
  for (const [k, v] of entries) {
    const dt = document.createElement('dt'); dt.textContent = k;
    const dd = document.createElement('dd'); dd.textContent = v;
    dl.append(dt, dd);
  }
  container.replaceChildren(dl);
}
