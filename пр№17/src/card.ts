import type { GameItem } from './types/game-item.js';
import { IMAGE_WIDTHS, CARD_SIZES, buildImagePath, buildSrcset } from './media.js';

export function createCard(item: GameItem, index = 0): HTMLElement {
  const article = document.createElement('article');
  article.className = 'card';

  const isAboveFold = index < 2;
  const img = document.createElement('img');
  img.className = 'card__image';
  img.srcset = buildSrcset(item.id, IMAGE_WIDTHS);
  img.sizes = CARD_SIZES;
  img.src = buildImagePath(item.id, 640);
  img.width = 640;
  img.height = 480;
  img.loading = isAboveFold ? 'eager' : 'lazy';
  if (isAboveFold) {
    img.fetchPriority = 'high';
  }
  img.alt = `${item.title} — обкладинка гри (${item.platforms.join(', ')})`;

  const title = document.createElement('h3');
  title.className = 'card__title';

  const link = document.createElement('a');
  link.href = `details.html?id=${encodeURIComponent(item.id)}`;
  link.textContent = `${item.title} — деталі та ціна`;
  title.append(link);

  const meta = document.createElement('p');
  meta.className = 'card__meta';
  meta.textContent = `${item.genre} · ${item.releaseYear} · ${item.price} грн`;

  const platforms = document.createElement('ul');
  platforms.className = 'card__platforms';
  platforms.setAttribute('aria-label', 'Платформи');
  for (const p of item.platforms) {
    const li = document.createElement('li');
    li.textContent = p;
    platforms.append(li);
  }

  const description = document.createElement('p');
  description.className = 'card__description';
  description.textContent = item.description;

  article.append(img, title, meta, platforms, description);
  return article;
}
