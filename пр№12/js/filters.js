import { DEFAULT_STATE } from './types/filter-state.js';
import { isPlatformFilter, isSortKey } from './guards.js';
import { readText } from './form-values.js';
export function readFilterState(data) {
    const platform = readText(data, 'platform');
    const sort = readText(data, 'sort');
    return {
        query: readText(data, 'query'),
        platform: isPlatformFilter(platform) ? platform : DEFAULT_STATE.platform,
        sort: isSortKey(sort) ? sort : DEFAULT_STATE.sort,
    };
}
export function readStateFromUrl(search) {
    const params = new URLSearchParams(search);
    const platform = params.get('platform') ?? '';
    const sort = params.get('sort') ?? '';
    return {
        query: params.get('query') ?? '',
        platform: isPlatformFilter(platform) ? platform : DEFAULT_STATE.platform,
        sort: isSortKey(sort) ? sort : DEFAULT_STATE.sort,
    };
}
export function writeStateToUrl(state) {
    const url = new URL(window.location.href);
    state.query ? url.searchParams.set('query', state.query) : url.searchParams.delete('query');
    state.platform !== DEFAULT_STATE.platform ? url.searchParams.set('platform', state.platform) : url.searchParams.delete('platform');
    state.sort !== DEFAULT_STATE.sort ? url.searchParams.set('sort', state.sort) : url.searchParams.delete('sort');
    history.replaceState(null, '', url.toString());
}
export function syncFormWithState(form, state) {
    const q = form.elements.namedItem('query');
    if (q instanceof HTMLInputElement)
        q.value = state.query;
    const s = form.elements.namedItem('sort');
    if (s instanceof HTMLSelectElement)
        s.value = state.sort;
    for (const el of form.elements) {
        if (el instanceof HTMLInputElement && el.type === 'radio' && el.name === 'platform') {
            el.checked = el.value === state.platform;
        }
    }
}
//# sourceMappingURL=filters.js.map