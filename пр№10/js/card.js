import { buildDetailsUrl, formatDate, formatPrice } from './format.js';

export function createCard(item, template) {
  const card = template.content.cloneNode(true).querySelector('.game-card');
  card.dataset.id = item.id;
  const img = card.querySelector('.game-card__media');
  if (img) { img.src = item.image; img.alt = item.imageAlt; }
  const setText = (sel, val) => { const el = card.querySelector(sel); if (el) el.textContent = val; };
  setText('.game-card__title', item.title);
  setText('.game-card__category', item.category);
  setText('.game-card__platform', item.platform);
  setText('.game-card__stock', item.inStock ? 'В наявності' : 'Недоступно');
  setText('.game-card__summary', item.shortSummary);
  const desc = card.querySelector('.game-card__description');
  if (desc) { desc.textContent = item.description; desc.hidden = true; }
  const price = card.querySelector('.game-card__price');
  if (price) { price.value = String(item.price); price.textContent = formatPrice(item.price); }
  const date = card.querySelector('.game-card__date');
  if (date) { date.dateTime = item.addedAt; date.textContent = formatDate(item.addedAt); }
  const link = card.querySelector('.game-card__link');
  if (link) link.href = buildDetailsUrl(item.id);
  return card;
}
