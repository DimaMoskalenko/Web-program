import { createCard } from './card.js';
import { createHighlightedText } from './highlight.js';
export function createEmptyState(state, totalItemsCount) {
  const li = document.createElement('li');
  li.className = 'catalog__empty';
  const p = document.createElement('p');
  if (totalItemsCount === 0) { p.textContent = 'Каталог порожній.'; li.append(p); return li; }
  p.textContent = `За запитом «${state.query}» у категорії «${state.category}» нічого не знайдено.`;
  const btn = document.createElement('button');
  btn.type = 'button'; btn.dataset.action = 'reset-filters'; btn.textContent = 'Скинути фільтри';
  li.append(p, btn);
  return li;
}
export function renderCatalog(items, container, template, state = { query: '' }, totalItemsCount = items.length) {
  if (!Array.isArray(items) || items.length === 0) {
    container.replaceChildren(createEmptyState(state, totalItemsCount));
    return 0;
  }
  const nodes = items.map((item) => {
    const li = document.createElement('li');
    li.className = 'catalog-item';
    const card = createCard(item, template);
    const titleEl = card.querySelector('.game-card__title');
    if (titleEl) titleEl.replaceChildren(...createHighlightedText(item.title, state.query));
    li.append(card);
    return li;
  });
  container.replaceChildren(...nodes);
  return items.length;
}
