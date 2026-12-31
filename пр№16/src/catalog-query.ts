import {
  DEFAULT_QUERY,
  type CatalogQuery,
  type GenreFilter,
  type SortKey,
} from './types/catalog-query.js';

const GENRES: readonly GenreFilter[] = [
  'all', 'RPG', 'Action', 'Metroidvania', 'Roguelike',
  'Puzzle', 'Strategy', 'Platformer', 'Simulation', 'Adventure',
];
const SORT_KEYS: readonly SortKey[] = ['title-asc', 'price-asc', 'price-desc', 'year-desc'];

const SORT_PARAMS = {
  'title-asc': 'title',
  'price-asc': 'price',
  'price-desc': '-price',
  'year-desc': '-releaseYear',
} satisfies Record<SortKey, string>;

function isGenreFilter(value: string): value is GenreFilter {
  return (GENRES as readonly string[]).includes(value);
}

function isSortKey(value: string): value is SortKey {
  return (SORT_KEYS as readonly string[]).includes(value);
}

function parsePage(raw: string | null): number {
  if (raw === null) return DEFAULT_QUERY.page;
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isFinite(parsed) || parsed < 1) return DEFAULT_QUERY.page;
  return parsed;
}

export function readCatalogQuery(params: URLSearchParams): CatalogQuery {
  const genre = params.get('genre') ?? '';
  const sort = params.get('sort') ?? '';
  return {
    query: (params.get('q') ?? DEFAULT_QUERY.query).trim(),
    genre: isGenreFilter(genre) ? genre : DEFAULT_QUERY.genre,
    sort: isSortKey(sort) ? sort : DEFAULT_QUERY.sort,
    page: parsePage(params.get('page')),
  };
}

export function writeCatalogQuery(query: CatalogQuery): string {
  const params = new URLSearchParams();
  const q = query.query.trim();
  if (q !== '') params.set('q', q);
  if (query.genre !== DEFAULT_QUERY.genre) params.set('genre', query.genre);
  if (query.sort !== DEFAULT_QUERY.sort) params.set('sort', query.sort);
  if (query.page !== DEFAULT_QUERY.page) params.set('page', String(query.page));
  const serialized = params.toString();
  return serialized === '' ? '' : `?${serialized}`;
}

export function buildWhere(query: CatalogQuery): Record<string, unknown> | null {
  const where: Record<string, unknown> = {};
  if (query.genre !== 'all') where.genre = { eq: query.genre };
  const needle = query.query.trim().toLowerCase();
  if (needle !== '') {
    where.or = [
      { title: { contains: needle } },
      { description: { contains: needle } },
    ];
  }
  return Object.keys(where).length === 0 ? null : where;
}

export function buildCatalogParams(query: CatalogQuery, perPage: number): Record<string, string> {
  const params: Record<string, string> = {
    _sort: SORT_PARAMS[query.sort],
    _page: String(query.page),
    _per_page: String(perPage),
  };
  const where = buildWhere(query);
  if (where !== null) params._where = JSON.stringify(where);
  return params;
}
