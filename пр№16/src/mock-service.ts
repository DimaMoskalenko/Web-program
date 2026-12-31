import { PER_PAGE, type CatalogQuery, type Page } from './types/catalog-query.js';
import type { GameItem, GameItemPatch, NewGameItem } from './types/game-item.js';
import { NotFoundError } from './errors.js';
import type { MenuService } from './menu-service.js';
import { paginate } from './paginate.js';

export interface MockOptions {
  initialItems: readonly GameItem[];
  createId?: () => string;
}

export function createMockService(options: MockOptions): MenuService {
  const items: GameItem[] = options.initialItems.map((item) => ({ ...item }));
  const createId = options.createId ?? (() => crypto.randomUUID());

  function sortItems(list: readonly GameItem[], sort: CatalogQuery['sort']): GameItem[] {
    const copy = [...list];
    switch (sort) {
      case 'title-asc': return copy.sort((a, b) => a.title.localeCompare(b.title, 'uk-UA'));
      case 'price-asc': return copy.sort((a, b) => a.price - b.price);
      case 'price-desc': return copy.sort((a, b) => b.price - a.price);
      case 'year-desc': return copy.sort((a, b) => b.releaseYear - a.releaseYear);
    }
  }

  return {
    async getItems(): Promise<readonly GameItem[]> {
      return items.map((item) => ({ ...item }));
    },
    async getItem(id: string): Promise<GameItem> {
      const found = items.find((item) => item.id === id);
      if (found === undefined) throw new NotFoundError(id);
      return { ...found };
    },
    async getPage(query: CatalogQuery): Promise<Page<GameItem>> {
      const needle = query.query.trim().toLowerCase();
      const filtered = items.filter((item) => {
        const genreMatch = query.genre === 'all' || item.genre === query.genre;
        const textMatch =
          needle === '' ||
          item.title.toLowerCase().includes(needle) ||
          item.description.toLowerCase().includes(needle);
        return genreMatch && textMatch;
      });
      return paginate(sortItems(filtered, query.sort), query.page, PER_PAGE);
    },
    async createItem(item: NewGameItem): Promise<GameItem> {
      const created: GameItem = { ...item, id: createId() };
      items.push(created);
      return { ...created };
    },
    async updateItem(id: string, patch: GameItemPatch): Promise<GameItem> {
      const index = items.findIndex((item) => item.id === id);
      if (index === -1) throw new NotFoundError(id);
      const current = items[index];
      if (current === undefined) throw new NotFoundError(id);
      const updated: GameItem = { ...current, ...patch, id: current.id };
      items[index] = updated;
      return { ...updated };
    },
    async deleteItem(id: string): Promise<void> {
      const index = items.findIndex((item) => item.id === id);
      if (index === -1) throw new NotFoundError(id);
      items.splice(index, 1);
    },
  };
}
