import type { GameItem } from './types/game-item.js';
import type { Review } from './types/review.js';
import type { GameService } from './game-service.js';

export interface DetailsData {
  readonly item: GameItem;
  readonly reviews: readonly Review[] | null;
  readonly related: readonly GameItem[];
}

export async function loadDetails(service: GameService, id: string, signal?: AbortSignal): Promise<DetailsData> {
  const [itemResult, reviewsResult] = await Promise.allSettled([
    service.getItem(id, signal),
    service.getReviews(id, signal),
  ]);
  if (itemResult.status === 'rejected') throw itemResult.reason;
  const item = itemResult.value;
  const samePlatforms = await service.getItemsByPlatforms(item.platforms, signal);
  return {
    item,
    reviews: reviewsResult.status === 'fulfilled' ? reviewsResult.value : null,
    related: samePlatforms.filter((other) => other.id !== item.id).slice(0, 3),
  };
}
