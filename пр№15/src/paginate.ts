import type { Page } from './types/catalog-query.js';

export function paginate<T>(items: readonly T[], page: number, perPage: number): Page<T> {
  const safePerPage = Math.max(1, perPage);
  const total = items.length;
  const pages = Math.max(1, Math.ceil(total / safePerPage));
  const safePage = Math.min(Math.max(1, page), pages);
  const start = (safePage - 1) * safePerPage;
  return {
    data: items.slice(start, start + safePerPage),
    page: safePage,
    pages,
    total,
  };
}
