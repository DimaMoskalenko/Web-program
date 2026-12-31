import { pluralize } from './format.js';
const GAME_FORMS = { one: 'гра', few: 'гри', many: 'ігор', other: 'ігор' };
export function updateFavoritesCounter(counterEl, count) {
  counterEl.textContent = `У вибраному ${count} ${pluralize(count, GAME_FORMS)}`;
}
export function createCatalogClickHandler(container, counterEl) {
  let favoritesCount = 0;
  updateFavoritesCounter(counterEl, favoritesCount);
  return (event) => {
    const button = event.target.closest('[data-action]');
    if (!button || !container.contains(button)) return;
    const card = button.closest('.game-card');
    if (!card) return;
    if (button.dataset.action === 'favorite') {
      const next = button.getAttribute('aria-pressed') !== 'true';
      button.setAttribute('aria-pressed', String(next));
      button.textContent = next ? 'У вибраному' : 'У вибране';
      favoritesCount += next ? 1 : -1;
      updateFavoritesCounter(counterEl, favoritesCount);
    } else if (button.dataset.action === 'toggle-description') {
      const desc = card.querySelector('.game-card__description');
      if (!desc) return;
      const next = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', String(next));
      button.textContent = next ? 'Сховати опис' : 'Показати опис';
      desc.hidden = !next;
    }
  };
}
