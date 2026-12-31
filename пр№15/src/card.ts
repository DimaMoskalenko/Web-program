import type { GameItem } from './types/game-item.js';
import { IMAGE_WIDTHS, CARD_SIZES, buildImagePath, buildSrcset } from './media.js';
import { setTransitionName } from './motion.js';

export function createCard(item: GameItem, index = 0): HTMLElement {
  const li = document.createElement('li');
  li.className = 'catalog__item';
  li.style.setProperty('--index', String(Math.min(index, 8)));

  const article = document.createElement('article');
  article.className = 'card';

  const img = document.createElement('img');
  img.className = 'card__image';
  img.srcset = buildSrcset(item.id, IMAGE_WIDTHS);
  img.sizes = CARD_SIZES;
  img.src = buildImagePath(item.id, 640);
  img.width = 640;
  img.height = 480;
  img.loading = index < 2 ? 'eager' : 'lazy';
  if (index < 2) img.fetchPriority = 'high';
  img.alt = `${item.title} — обкладинка гри`;
  setTransitionName(img, item.id);

  const title = document.createElement('h3');
  title.className = 'card__title';
  const a = document.createElement('a');
  a.href = `details.html?id=${encodeURIComponent(item.id)}`;
  a.textContent = item.title;
  title.append(a);

  const meta = document.createElement('p');
  meta.textContent = `${item.genre} · ${item.releaseYear} · ${item.price} грн`;

  const desc = document.createElement('p');
  desc.className = 'card__description';
  desc.textContent = item.description;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'button';
  btn.setAttribute('aria-pressed', 'false');
  btn.textContent = 'Пройдено';
  btn.addEventListener('click', () => {
    btn.setAttribute('aria-pressed', String(btn.getAttribute('aria-pressed') !== 'true'));
  });

  article.append(img, title, meta, desc, btn);
  li.append(article);
  return li;
}
