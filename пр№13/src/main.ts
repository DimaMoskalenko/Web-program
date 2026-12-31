import { GAMES } from './data.js';
import { REVIEWS } from './reviews-data.js';
import { createMockService, readMockOptions } from './mock-service.js';
import { createLatestRequest, withTimeout } from './latest-request.js';
import { isAbortError, NotFoundError } from './errors.js';
import { applyFilters } from './collection.js';
import { pluralize } from './format.js';
import { DEFAULT_STATE, type FilterState } from './types/filter-state.js';
import { requireElement } from './dom.js';
import { readFilterState, readStateFromUrl, syncFormWithState, writeStateToUrl } from './filters.js';
import { debounce } from './debounce.js';
import { renderCatalog } from './catalog.js';
import { renderStats } from './stats.js';
import { createCatalogClickHandler } from './actions.js';
import type { GameService } from './game-service.js';

const form = requireElement('[data-filters-form]', HTMLFormElement);
const list = requireElement('[data-catalog-list]', HTMLUListElement);
const template = requireElement('#game-card-template', HTMLTemplateElement);
const counter = requireElement('[data-favorites-counter]', HTMLElement);
const status = requireElement('[data-results-status]', HTMLElement);
const stats = requireElement('[data-stats-panel]', HTMLElement);

const service: GameService = createMockService(GAMES, REVIEWS, readMockOptions(window.location.search));
const nextSignal = createLatestRequest();
let state: FilterState = readStateFromUrl(window.location.search);
syncFormWithState(form, state);

async function loadCatalog(currentState: FilterState, signal: AbortSignal): Promise<void> {
  status.textContent = 'Завантаження…';
  list.setAttribute('aria-busy', 'true');
  const requestSignal = withTimeout(signal, 5000);
  try {
    const found = await service.searchItems(currentState.query, requestSignal);
    const filtered = applyFilters(found, { ...currentState, query: '' });
    renderCatalog(filtered, list, template, currentState, found.length);
    renderStats(filtered, stats);
    const word = pluralize(filtered.length, { one: 'позиція', few: 'позиції', many: 'позицій', other: 'позицій' });
    status.textContent = `Знайдено ${filtered.length} ${word}`;
    writeStateToUrl(currentState);
  } catch (error: unknown) {
    if (isAbortError(error) && signal.aborted) return;
    status.textContent = error instanceof NotFoundError ? error.message : 'Не вдалося завантажити каталог. Спробуйте ще раз.';
    console.error(error);
  } finally {
    if (!signal.aborted) list.removeAttribute('aria-busy');
  }
}

const triggerLoad = (): void => { void loadCatalog(state, nextSignal()); };
const resetFilters = (): void => { state = { ...DEFAULT_STATE }; syncFormWithState(form, state); triggerLoad(); };
const debounced = debounce(() => { state = readFilterState(new FormData(form)); triggerLoad(); }, 250);

form.addEventListener('input', (e) => { if (e.target instanceof HTMLInputElement && e.target.name === 'query') debounced(); });
form.addEventListener('change', () => { state = readFilterState(new FormData(form)); triggerLoad(); });
form.addEventListener('submit', (e: SubmitEvent) => { e.preventDefault(); state = readFilterState(new FormData(form)); triggerLoad(); });
form.addEventListener('reset', (e) => { e.preventDefault(); resetFilters(); });
list.addEventListener('click', createCatalogClickHandler(list, counter, resetFilters));
triggerLoad();
