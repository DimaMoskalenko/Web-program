import { pluralize } from './format.js';

const GAME_FORMS = {
  one: 'гра',
  few: 'гри',
  many: 'ігор',
  other: 'ігор'
};

export function updateFavoritesCounter(counterEl, count) {
  const word = pluralize(count, GAME_FORMS);
  counterEl.textContent = `У вибраному ${count} ${word}`;
}

export function createCatalogClickHandler(container, counterEl) {
  let favoritesCount = 0;
  updateFavoritesCounter(counterEl, favoritesCount);

  return function handleCatalogClick(event) {
    const button = event.target.closest('[data-action]');
    if (!button || !container.contains(button)) return;

    const card = button.closest('.game-card');
    if (!card) return;

    const action = button.dataset.action;
    if (action === 'favorite') {
      const next = button.getAttribute('aria-pressed') !== 'true';
      button.setAttribute('aria-pressed', String(next));
      button.textContent = next ? 'У вибраному' : 'У вибране';
      favoritesCount += next ? 1 : -1;
      updateFavoritesCounter(counterEl, favoritesCount);
      return;
    }

    if (action === 'toggle-description') {
      const description = card.querySelector('.game-card__description');
      if (!description) return;
      const next = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', String(next));
      button.textContent = next ? 'Сховати опис' : 'Показати опис';
      description.hidden = !next;
    }
  };
}
