import type { GameItem } from './types/game-item.js';
import { formatDate, formatPrice } from './format.js';
import { requireElement } from './dom.js';

export function createCard(item: GameItem, template: HTMLTemplateElement): HTMLLIElement {
  const fragment = document.importNode(template.content, true);
  const card = requireElement('.catalog-item', HTMLLIElement, fragment);
  card.dataset.id = item.id;

  const img = requireElement('.game-card__media', HTMLImageElement, card);
  img.src = './images/game-1.jpg';
  img.alt = item.imageAlt;

  requireElement('.game-card__title', HTMLHeadingElement, card).textContent = item.title;
  requireElement('.game-card__category', HTMLSpanElement, card).textContent = item.category;
  requireElement('.game-card__platform', HTMLSpanElement, card).textContent = item.platforms.join(' / ');
  requireElement('.game-card__stock', HTMLSpanElement, card).textContent = item.inStock ? 'В наявності' : 'Недоступно';
  requireElement('.game-card__summary', HTMLParagraphElement, card).textContent = item.description;

  const desc = requireElement('.game-card__description', HTMLParagraphElement, card);
  desc.textContent = item.description;
  desc.hidden = true;

  const price = requireElement('.game-card__price', HTMLDataElement, card);
  price.value = String(item.price);
  price.textContent = formatPrice(item.price);

  const date = requireElement('.game-card__date', HTMLTimeElement, card);
  date.dateTime = item.addedAt;
  date.textContent = formatDate(item.addedAt);

  const link = requireElement('.game-card__link', HTMLAnchorElement, card);
  link.href = `./details.html?id=${encodeURIComponent(item.id)}`;

  return card;
}
