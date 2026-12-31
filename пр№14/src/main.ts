import { readDataSource, REQUEST_TIMEOUT_MS } from './config.js';
import { createService } from './create-service.js';
import { createLatestRequest, withTimeout } from './latest-request.js';
import { retry } from './retry.js';
import { describeError, toListState } from './load-state.js';
import { isAbortError } from './errors.js';
import { applyFilters } from './collection.js';
import { DEFAULT_STATE, type FilterState } from './types/filter-state.js';
import { requireElement } from './dom.js';
import { readFilterState, readStateFromUrl, syncFormWithState, writeStateToUrl } from './filters.js';
import { debounce } from './debounce.js';
import { createCatalogClickHandler } from './actions.js';
import { renderCatalogState, type CatalogView } from './catalog-view.js';

const form = requireElement('[data-filters-form]', HTMLFormElement);
const list = requireElement('[data-catalog-list]', HTMLUListElement);
const template = requireElement('#game-card-template', HTMLTemplateElement);
const counter = requireElement('[data-favorites-counter]', HTMLElement);
const status = requireElement('[data-results-status]', HTMLElement);
const stats = requireElement('[data-stats-panel]', HTMLElement);
const errorBox = requireElement('[data-error-box]', HTMLElement);
const errorMessage = requireElement('[data-error-message]', HTMLElement);
const retryButton = requireElement('[data-retry-button]', HTMLButtonElement);
const emptyBox = requireElement('[data-empty-box]', HTMLElement);
const emptyMessage = requireElement('[data-empty-message]', HTMLElement);
const emptyResetButton = requireElement('[data-empty-reset]', HTMLButtonElement);

const view: CatalogView = { list, template, status, stats, errorBox, errorMessage, retryButton, emptyBox, emptyMessage };
const service = createService(readDataSource(new URL(window.location.href)));
const nextSignal = createLatestRequest();
let state: FilterState = readStateFromUrl(window.location.search);
syncFormWithState(form, state);

async function loadCatalog(currentState: FilterState, signal: AbortSignal): Promise<void> {
  renderCatalogState(view, { status: 'loading' }, currentState);
  try {
    const found = await retry(
      () => service.searchItems(currentState.query, withTimeout(signal, REQUEST_TIMEOUT_MS)),
      { attempts: 3, baseDelayMs: 500, signal },
    );
    const filtered = applyFilters(found, { ...currentState, query: '' });
    renderCatalogState(view, toListState(filtered), currentState);
    writeStateToUrl(currentState);
  } catch (error: unknown) {
    if (isAbortError(error) && signal.aborted) return;
    const info = describeError(error);
    renderCatalogState(view, { status: 'error', message: info.message, canRetry: info.canRetry }, currentState);
    console.error(error);
  }
}

const triggerLoad = (): void => { void loadCatalog(state, nextSignal()); };
const resetFilters = (): void => { state = { ...DEFAULT_STATE }; syncFormWithState(form, state); triggerLoad(); };
const debounced = debounce(() => { state = readFilterState(new FormData(form)); triggerLoad(); }, 250);

form.addEventListener('input', (e) => { if (e.target instanceof HTMLInputElement && e.target.name === 'query') debounced(); });
form.addEventListener('change', () => { state = readFilterState(new FormData(form)); triggerLoad(); });
form.addEventListener('submit', (e: SubmitEvent) => { e.preventDefault(); state = readFilterState(new FormData(form)); triggerLoad(); });
form.addEventListener('reset', (e) => { e.preventDefault(); resetFilters(); });
retryButton.addEventListener('click', () => triggerLoad());
emptyResetButton.addEventListener('click', () => resetFilters());
list.addEventListener('click', createCatalogClickHandler(list, counter, resetFilters));
triggerLoad();
