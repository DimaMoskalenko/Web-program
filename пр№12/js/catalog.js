import { createCard } from './card.js';
import { createHighlightedText } from './highlight.js';
import { requireElement } from './dom.js';
export function createEmptyState(state, totalCount) {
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
export function renderCatalog(items, list, template, state, totalCount) {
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
//# sourceMappingURL=catalog.js.map