import type { CatalogQuery, Page } from './types/catalog-query.js';
import type { GameItem, GameItemPatch, NewGameItem } from './types/game-item.js';

export interface MenuService {
  getItems(signal?: AbortSignal): Promise<readonly GameItem[]>;
  getItem(id: string, signal?: AbortSignal): Promise<GameItem>;
  getPage(query: CatalogQuery, signal?: AbortSignal): Promise<Page<GameItem>>;
  createItem(item: NewGameItem, signal?: AbortSignal): Promise<GameItem>;
  updateItem(id: string, patch: GameItemPatch, signal?: AbortSignal): Promise<GameItem>;
  deleteItem(id: string, signal?: AbortSignal): Promise<void>;
}
