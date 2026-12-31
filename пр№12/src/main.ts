import { GAMES } from './data.js';
import { applyFilters } from './collection.js';
import { DEFAULT_STATE, type FilterState } from './types/filter-state.js';
import { requireElement } from './dom.js';
import { readFilterState, readStateFromUrl, syncFormWithState, writeStateToUrl } from './filters.js';
import { debounce } from './debounce.js';
import { renderCatalog } from './catalog.js';
import { renderStats } from './stats.js';
import { createCatalogClickHandler } from './actions.js';

const form = requireElement('[data-filters-form]', HTMLFormElement);
const list = requireElement('[data-catalog-list]', HTMLUListElement);
const template = requireElement('#game-card-template', HTMLTemplateElement);
const counter = requireElement('[data-favorites-counter]', HTMLElement);
const status = requireElement('[data-results-status]', HTMLElement);
const stats = requireElement('[data-stats-panel]', HTMLElement);

let state: FilterState = readStateFromUrl(window.location.search);
syncFormWithState(form, state);

const update = (): void => {
  const filtered = applyFilters(GAMES, state);
  renderCatalog(filtered, list, template, state, GAMES.length);
  renderStats(filtered, stats);
  status.textContent = `Знайдено позицій: ${filtered.length}`;
  writeStateToUrl(state);
};

const resetFilters = (): void => {
  state = { ...DEFAULT_STATE };
  syncFormWithState(form, state);
  update();
};

const clickHandler = createCatalogClickHandler(list, counter, resetFilters);
const debounced = debounce(() => { state = readFilterState(new FormData(form)); update(); }, 250);

form.addEventListener('input', (e) => { if (e.target instanceof HTMLInputElement && e.target.name === 'query') debounced(); });
form.addEventListener('change', () => { state = readFilterState(new FormData(form)); update(); });
form.addEventListener('submit', (e: SubmitEvent) => { e.preventDefault(); state = readFilterState(new FormData(form)); update(); });
form.addEventListener('reset', (e) => { e.preventDefault(); resetFilters(); });
list.addEventListener('click', clickHandler);

update();
