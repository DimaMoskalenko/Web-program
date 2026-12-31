import type { CatalogQuery, Page } from './types/catalog-query.js';
import { writeCatalogQuery } from './catalog-query.js';

export function readLinkTarget(event: MouseEvent): string | null {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return null;
  }
  const target = event.target;
  if (!(target instanceof Element)) return null;
  const link = target.closest('a');
  if (!(link instanceof HTMLAnchorElement)) return null;
  return link.getAttribute('href');
}

export function renderPagination<T>(container: HTMLElement, pageInfo: Page<T>, query: CatalogQuery): void {
  if (pageInfo.pages <= 1) {
    container.hidden = true;
    container.replaceChildren();
    return;
  }
  container.hidden = false;
  const list = document.createElement('ul');
  const makeItem = (label: string, targetPage: number, isCurrent = false): HTMLLIElement => {
    const li = document.createElement('li');
    if (isCurrent) {
      const span = document.createElement('span');
      span.textContent = label;
      span.setAttribute('aria-current', 'page');
      li.append(span);
      return li;
    }
    const a = document.createElement('a');
    a.textContent = label;
    a.href = writeCatalogQuery({ ...query, page: targetPage }) || '?page=1';
    a.dataset.page = String(targetPage);
    li.append(a);
    return li;
  };
  if (pageInfo.page > 1) list.append(makeItem('Попередня', pageInfo.page - 1));
  for (let p = 1; p <= pageInfo.pages; p += 1) list.append(makeItem(String(p), p, p === pageInfo.page));
  if (pageInfo.page < pageInfo.pages) list.append(makeItem('Наступна', pageInfo.page + 1));
  container.replaceChildren(list);
}
