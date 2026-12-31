import { buildDetailsUrl, formatDate, formatPrice } from './format.js';

export function createCard(item, template) {
  const fragment = template.content.cloneNode(true);
  const card = fragment.querySelector('.game-card');
  if (!card) {
    throw new Error('У шаблоні картки відсутній .game-card');
  }

  card.dataset.id = item.id;
  card.dataset.inStock = String(Boolean(item.inStock));

  const img = card.querySelector('.game-card__media');
  if (img) {
    img.src = item.image;
    img.alt = item.imageAlt;
  }

  const title = card.querySelector('.game-card__title');
  if (title) title.textContent = item.title;

  const category = card.querySelector('.game-card__category');
  if (category) category.textContent = item.category;

  const platform = card.querySelector('.game-card__platform');
  if (platform) platform.textContent = item.platform;

  const stock = card.querySelector('.game-card__stock');
  if (stock) stock.textContent = item.inStock ? 'В наявності' : 'Недоступно';

  const summary = card.querySelector('.game-card__summary');
  if (summary) summary.textContent = item.shortSummary;

  const descId = `description-${item.id}`;
  const description = card.querySelector('.game-card__description');
  if (description) {
    description.id = descId;
    description.textContent = item.description;
    description.hidden = true;
  }

  const toggleBtn = card.querySelector('[data-action="toggle-description"]');
  if (toggleBtn) {
    toggleBtn.setAttribute('aria-controls', descId);
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.textContent = 'Показати опис';
  }

  const favBtn = card.querySelector('[data-action="favorite"]');
  if (favBtn) {
    favBtn.setAttribute('aria-pressed', 'false');
    favBtn.textContent = 'У вибране';
  }

  const price = card.querySelector('.game-card__price');
  if (price) {
    price.value = String(item.price);
    price.textContent = formatPrice(item.price);
  }

  const date = card.querySelector('.game-card__date');
  if (date) {
    date.dateTime = item.addedAt;
    date.textContent = formatDate(item.addedAt);
  }

  const link = card.querySelector('.game-card__link');
  if (link) link.href = buildDetailsUrl(item.id);

  return card;
}
