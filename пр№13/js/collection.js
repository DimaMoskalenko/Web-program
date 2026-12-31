import { PLATFORMS } from './types/game-item.js';
const collator = new Intl.Collator('uk-UA');
export function normalize(text) { return text.trim().toLocaleLowerCase('uk-UA'); }
export function filterByQuery(items, query) {
    const needle = normalize(query);
    if (!needle)
        return [...items];
    return items.filter((item) => normalize(item.title).includes(needle) || normalize(item.description).includes(needle));
}
export function filterByPlatform(items, platform) {
    if (platform === 'all')
        return [...items];
    return items.filter((item) => item.platforms.includes(platform));
}
export function compareByTitle(a, b) { return collator.compare(a.title, b.title); }
export function compareByPriceAsc(a, b) { return a.price - b.price; }
export function compareByDateDesc(a, b) { return b.addedAt.localeCompare(a.addedAt); }
const COMPARATORS = {
    'title-asc': compareByTitle,
    'price-asc': compareByPriceAsc,
    'price-desc': (a, b) => compareByPriceAsc(b, a),
    'date-desc': compareByDateDesc,
};
export function getComparator(sortKey) { return COMPARATORS[sortKey]; }
export function applyFilters(items, state) {
    return filterByPlatform(filterByQuery(items, state.query), state.platform).toSorted(getComparator(state.sort));
}
export function calculateStats(items) {
    const acc = items.reduce((r, item) => ({
        count: r.count + 1,
        totalPrice: r.totalPrice + item.price,
        minPrice: Math.min(r.minPrice, item.price),
        maxPrice: Math.max(r.maxPrice, item.price),
        inStock: r.inStock + (item.inStock ? 1 : 0),
    }), { count: 0, totalPrice: 0, minPrice: Infinity, maxPrice: -Infinity, inStock: 0 });
    return {
        count: acc.count,
        averagePrice: acc.count === 0 ? null : acc.totalPrice / acc.count,
        minPrice: acc.count === 0 ? null : acc.minPrice,
        maxPrice: acc.count === 0 ? null : acc.maxPrice,
        inStock: acc.inStock,
    };
}
export function countByPlatform(items) {
    const counts = { PC: 0, PS5: 0, Xbox: 0, Switch: 0 };
    for (const item of items) {
        for (const p of item.platforms) {
            if (PLATFORMS.includes(p))
                counts[p] += 1;
        }
    }
    return counts;
}
export function findById(items, id) {
    return items.find((item) => item.id === id);
}
export function lookupItem(items, id) {
    const found = id === null ? undefined : findById(items, id);
    return found === undefined ? { status: 'not-found', id } : { status: 'found', item: found };
}
//# sourceMappingURL=collection.js.map