import type { GameItem } from './types/game-item.js';
import type { FilterState } from './types/filter-state.js';
import { createCard } from './card.js';
import { createHighlightedText } from './highlight.js';
import { requireElement } from './dom.js';

export function createEmptyState(state: FilterState, totalCount: number): HTMLLIElement {
  const li = document.createElement('li');
  li.className = 'catalog-item';
  const p = document.createElement('p');
  if (totalCount === 0) {
    p.textContent = 'Каталог порожній.';
    li.append(p);
    return li;
  }
  p.textContent = `За запитом «${state.query}» для платформи «${state.platform}» нічого не знайдено.`;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.dataset.action = 'reset-filters';
  btn.textContent = 'Скинути фільтри';
  li.append(p, btn);
  return li;
}

export function renderCatalog(
  items: readonly GameItem[],
  list: HTMLUListElement,
  template: HTMLTemplateElement,
  state: FilterState,
  totalCount: number,
): number {
  if (items.length === 0) {
    list.replaceChildren(createEmptyState(state, totalCount));
    return 0;
  }
  const nodes = items.map((item) => {
    const card = createCard(item, template);
    const titleEl = requireElement('.game-card__title', HTMLHeadingElement, card);
    titleEl.replaceChildren(...createHighlightedText(item.title, state.query));
    return card;
  });
  list.replaceChildren(...nodes);
  return items.length;
}
