import { GAMES } from './data.js';
import { requireElement } from './dom.js';
import { applyFilters, calculateStats, countByCategory } from './collection.js';
import { DEFAULT_STATE, readFilterState, readStateFromUrl, syncFormWithState, writeStateToUrl } from './filters.js';
import { debounce } from './debounce.js';
import { renderCatalog } from './catalog.js';
import { renderStats } from './stats.js';
import { createCatalogClickHandler } from './actions.js';

const formEl = requireElement(document, '[data-filters-form]');
const listEl = requireElement(document, '[data-catalog-list]');
const templateEl = requireElement(document, '#game-card-template');
const counterEl = requireElement(document, '[data-favorites-counter]');
const statusEl = requireElement(document, '[data-results-status]');
const statsEl = requireElement(document, '[data-stats-panel]');

let state = readStateFromUrl();
syncFormWithState(formEl, state);
const catalogClickHandler = createCatalogClickHandler(listEl, counterEl);

function updatePage() {
  const filtered = applyFilters(GAMES, state);
  renderCatalog(filtered, listEl, templateEl, state, GAMES.length);
  renderStats(calculateStats(filtered), countByCategory(filtered), statsEl);
  statusEl.textContent = `Знайдено позицій: ${filtered.length}`;
  writeStateToUrl(state);
}

const debouncedSearch = debounce(() => { state = readFilterState(formEl); updatePage(); }, 250);
formEl.addEventListener('input', (e) => { if (e.target.name === 'query') debouncedSearch(); });
formEl.addEventListener('change', () => { state = readFilterState(formEl); updatePage(); });
formEl.addEventListener('submit', (e) => { e.preventDefault(); state = readFilterState(formEl); updatePage(); });
formEl.addEventListener('reset', (e) => { e.preventDefault(); state = { ...DEFAULT_STATE }; syncFormWithState(formEl, state); updatePage(); });
listEl.addEventListener('click', (e) => {
  if (e.target.closest('[data-action="reset-filters"]')) {
    state = { ...DEFAULT_STATE }; syncFormWithState(formEl, state); updatePage(); return;
  }
  catalogClickHandler(e);
});
updatePage();
