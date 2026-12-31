import { renderCatalog } from './catalog.js';
import { renderStats } from './stats.js';
import { pluralize } from './format.js';
function createSkeletonCard() {
    const li = document.createElement('li');
    li.className = 'skeleton-card';
    li.setAttribute('aria-hidden', 'true');
    for (const mod of ['media', 'title', 'text', 'text', 'price']) {
        const div = document.createElement('div');
        div.className = `skeleton-block skeleton-block--${mod}`;
        li.append(div);
    }
    return li;
}
export function renderCatalogState(view, loadState, filterState) {
    view.errorBox.hidden = true;
    view.emptyBox.hidden = true;
    switch (loadState.status) {
        case 'loading': {
            view.list.setAttribute('aria-busy', 'true');
            view.status.textContent = 'Завантаження…';
            view.list.replaceChildren(...Array.from({ length: 6 }, () => createSkeletonCard()));
            break;
        }
        case 'success': {
            view.list.removeAttribute('aria-busy');
            renderCatalog(loadState.data, view.list, view.template, filterState, loadState.data.length);
            renderStats(loadState.data, view.stats);
            const word = pluralize(loadState.data.length, { one: 'позиція', few: 'позиції', many: 'позицій', other: 'позицій' });
            view.status.textContent = `Знайдено ${loadState.data.length} ${word}`;
            break;
        }
        case 'empty': {
            view.list.removeAttribute('aria-busy');
            view.list.replaceChildren();
            renderStats([], view.stats);
            view.status.textContent = 'Нічого не знайдено';
            view.emptyMessage.textContent = filterState.query
                ? `Нічого не знайдено за запитом «${filterState.query}».`
                : 'За вибраними фільтрами нічого не знайдено.';
            view.emptyBox.hidden = false;
            break;
        }
        case 'error': {
            view.list.removeAttribute('aria-busy');
            view.list.replaceChildren();
            view.status.textContent = 'Помилка завантаження';
            view.errorMessage.textContent = loadState.message;
            view.retryButton.hidden = !loadState.canRetry;
            view.errorBox.hidden = false;
            break;
        }
        default: {
            const _exhaustive = loadState;
            void _exhaustive;
        }
    }
}
//# sourceMappingURL=catalog-view.js.map