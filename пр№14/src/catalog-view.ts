import type { GameItem } from './types/game-item.js';
import type { FilterState } from './types/filter-state.js';
import type { LoadState } from './load-state.js';
import { renderCatalog } from './catalog.js';
import { renderStats } from './stats.js';
import { pluralize } from './format.js';

export interface CatalogView {
  readonly list: HTMLUListElement;
  readonly template: HTMLTemplateElement;
  readonly status: HTMLElement;
  readonly stats: HTMLElement;
  readonly errorBox: HTMLElement;
  readonly errorMessage: HTMLElement;
  readonly retryButton: HTMLButtonElement;
  readonly emptyBox: HTMLElement;
  readonly emptyMessage: HTMLElement;
}

function createSkeletonCard(): HTMLLIElement {
  const li = document.createElement('li');
  li.className = 'skeleton-card';
  li.setAttribute('aria-hidden', 'true');
  for (const mod of ['media', 'title', 'text', 'text', 'price'] as const) {
    const div = document.createElement('div');
    div.className = `skeleton-block skeleton-block--${mod}`;
    li.append(div);
  }
  return li;
}

export function renderCatalogState(
  view: CatalogView,
  loadState: LoadState<readonly GameItem[]>,
  filterState: FilterState,
): void {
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
      const _exhaustive: never = loadState;
      void _exhaustive;
    }
  }
}
