export const DEFAULT_STATE = { query: '', category: 'all', sort: 'title-asc' };
const ALLOWED_CATEGORIES = new Set(['all', 'RPG', 'Action', 'Indie', 'DLC']);
const ALLOWED_SORTS = new Set(['title-asc', 'price-asc', 'price-desc', 'date-desc', 'playtime-desc']);
export function readFilterState(form) {
  const data = new FormData(form);
  const category = String(data.get('category') ?? DEFAULT_STATE.category);
  const sort = String(data.get('sort') ?? DEFAULT_STATE.sort);
  return {
    query: String(data.get('query') ?? DEFAULT_STATE.query),
    category: ALLOWED_CATEGORIES.has(category) ? category : DEFAULT_STATE.category,
    sort: ALLOWED_SORTS.has(sort) ? sort : DEFAULT_STATE.sort
  };
}
export function readStateFromUrl(search = window.location.search) {
  const params = new URLSearchParams(search);
  const category = params.get('category') ?? DEFAULT_STATE.category;
  const sort = params.get('sort') ?? DEFAULT_STATE.sort;
  return {
    query: params.get('query') ?? DEFAULT_STATE.query,
    category: ALLOWED_CATEGORIES.has(category) ? category : DEFAULT_STATE.category,
    sort: ALLOWED_SORTS.has(sort) ? sort : DEFAULT_STATE.sort
  };
}
export function writeStateToUrl(state) {
  const url = new URL(window.location.href);
  state.query ? url.searchParams.set('query', state.query) : url.searchParams.delete('query');
  state.category !== DEFAULT_STATE.category ? url.searchParams.set('category', state.category) : url.searchParams.delete('category');
  state.sort !== DEFAULT_STATE.sort ? url.searchParams.set('sort', state.sort) : url.searchParams.delete('sort');
  history.replaceState(null, '', url.toString());
}
export function syncFormWithState(form, state) {
  const q = form.elements.namedItem('query'); if (q) q.value = state.query;
  const s = form.elements.namedItem('sort'); if (s) s.value = state.sort;
  for (const r of form.querySelectorAll('input[type="radio"][name="category"]')) r.checked = r.value === state.category;
}
