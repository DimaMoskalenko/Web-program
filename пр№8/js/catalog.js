import { createCard } from './card.js';

export function createEmptyState(message = 'Позицій каталогу немає.') {
  const li = document.createElement('li');
  li.className = 'catalog__empty';
  li.textContent = message;
  return li;
}

export function renderCatalog(items, container, template) {
  if (!Array.isArray(items) || items.length === 0) {
    container.replaceChildren(createEmptyState('Каталог порожній.'));
    return 0;
  }

  const nodes = items.map((item) => {
    const li = document.createElement('li');
    li.className = 'catalog-item';
    li.append(createCard(item, template));
    return li;
  });

  container.replaceChildren(...nodes);
  return items.length;
}
