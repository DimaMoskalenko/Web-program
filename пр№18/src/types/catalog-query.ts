export type GenreFilter =
  | 'all'
  | 'RPG'
  | 'Action'
  | 'Metroidvania'
  | 'Roguelike'
  | 'Puzzle'
  | 'Strategy'
  | 'Platformer'
  | 'Simulation'
  | 'Adventure';

export type SortKey = 'title-asc' | 'price-asc' | 'price-desc' | 'year-desc';

export interface CatalogQuery {
  query: string;
  genre: GenreFilter;
  sort: SortKey;
  page: number;
}

export interface Page<T> {
  data: readonly T[];
  page: number;
  pages: number;
  total: number;
}

export const PER_PAGE = 6;

export const DEFAULT_QUERY: CatalogQuery = {
  query: '',
  genre: 'all',
  sort: 'title-asc',
  page: 1,
};
