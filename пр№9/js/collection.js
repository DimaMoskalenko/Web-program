const titleCollator = new Intl.Collator('uk-UA');
export function normalize(text) { return String(text ?? '').trim().toLocaleLowerCase('uk-UA'); }
export function matchesQuery(item, query) {
  const needle = normalize(query);
  if (needle === '') return true;
  return normalize(item.title).includes(needle) || normalize(item.description).includes(needle);
}
export function filterByQuery(items, query) { return items.filter((item) => matchesQuery(item, query)); }
export function filterByCategory(items, category) {
  if (!category || category === 'all') return [...items];
  return items.filter((item) => item.category === category);
}
export function compareByTitle(a, b) { return titleCollator.compare(a.title, b.title); }
export function compareByPriceAsc(a, b) { return a.price - b.price; }
export function compareByDateDesc(a, b) { return b.addedAt.localeCompare(a.addedAt); }
export function compareByPlaytimeDesc(a, b) { return (b.playtimeHours ?? 0) - (a.playtimeHours ?? 0); }
const COMPARATORS = {
  'title-asc': compareByTitle,
  'price-asc': compareByPriceAsc,
  'price-desc': (a, b) => compareByPriceAsc(b, a),
  'date-desc': compareByDateDesc,
  'playtime-desc': compareByPlaytimeDesc
};
export function getComparator(sortKey) { return COMPARATORS[sortKey] ?? compareByTitle; }
export function applyFilters(items, state) {
  return filterByCategory(filterByQuery(items, state.query), state.category).toSorted(getComparator(state.sort));
}
export function calculateStats(items) {
  const acc = items.reduce((r, item) => ({
    count: r.count + 1,
    totalPrice: r.totalPrice + item.price,
    totalPlaytime: r.totalPlaytime + (item.playtimeHours ?? 0),
    minPrice: Math.min(r.minPrice, item.price),
    maxPrice: Math.max(r.maxPrice, item.price),
    inStock: r.inStock + (item.inStock ? 1 : 0)
  }), { count: 0, totalPrice: 0, totalPlaytime: 0, minPrice: Infinity, maxPrice: -Infinity, inStock: 0 });
  return {
    count: acc.count,
    averagePrice: acc.count === 0 ? null : acc.totalPrice / acc.count,
    minPrice: acc.count === 0 ? null : acc.minPrice,
    maxPrice: acc.count === 0 ? null : acc.maxPrice,
    totalPlaytime: acc.totalPlaytime,
    inStock: acc.inStock
  };
}
export function countByCategory(items) {
  return items.reduce((acc, item) => { acc[item.category] = (acc[item.category] ?? 0) + 1; return acc; }, {});
}
