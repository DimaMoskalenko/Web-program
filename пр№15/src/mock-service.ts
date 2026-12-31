import { PER_PAGE, type CatalogQuery, type Page } from './types/catalog-query.js';
import type { GameItem, GameItemPatch, NewGameItem } from './types/game-item.js';
import { NotFoundError } from './errors.js';
import type { MenuService } from './menu-service.js';
import { paginate } from './paginate.js';
export function createMockService(options: { initialItems: readonly GameItem[]; createId?: () => string }): MenuService {
  const items: GameItem[] = options.initialItems.map((i) => ({ ...i }));
  const createId = options.createId ?? (() => crypto.randomUUID());
  return {
    async getItems() { return items.map((i) => ({ ...i })); },
    async getItem(id: string) { const f = items.find((i) => i.id === id); if (!f) throw new NotFoundError(id); return { ...f }; },
    async getPage(q: CatalogQuery): Promise<Page<GameItem>> {
      const needle = q.query.trim().toLowerCase();
      const filtered = items.filter((i) => (q.genre === 'all' || i.genre === q.genre) && (needle === '' || i.title.toLowerCase().includes(needle) || i.description.toLowerCase().includes(needle)));
      return paginate(filtered, q.page, PER_PAGE);
    },
    async createItem(item: NewGameItem) { const created: GameItem = { ...item, id: createId() }; items.push(created); return { ...created }; },
    async updateItem(id: string, patch: GameItemPatch) {
      const idx = items.findIndex((i) => i.id === id); const cur = items[idx]; if (!cur) throw new NotFoundError(id);
      const updated: GameItem = { ...cur, ...patch, id: cur.id }; items[idx] = updated; return { ...updated };
    },
    async deleteItem(id: string) { const idx = items.findIndex((i) => i.id === id); if (idx === -1) throw new NotFoundError(id); items.splice(idx, 1); },
  };
}
