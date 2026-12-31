import type { GameItem, Platform } from './types/game-item.js';
import type { Review } from './types/review.js';

export interface GameService {
  getItems(signal?: AbortSignal): Promise<readonly GameItem[]>;
  getItem(id: string, signal?: AbortSignal): Promise<GameItem>;
  getItemsByPlatforms(platforms: readonly Platform[], signal?: AbortSignal): Promise<readonly GameItem[]>;
  searchItems(query: string, signal?: AbortSignal): Promise<readonly GameItem[]>;
  getReviews(gameId: string, signal?: AbortSignal): Promise<readonly Review[]>;
}
