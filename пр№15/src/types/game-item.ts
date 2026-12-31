export const PLATFORMS = ['PC', 'PS5', 'Xbox', 'Switch'] as const;
export type Platform = (typeof PLATFORMS)[number];

export interface GameItem {
  id: string;
  title: string;
  genre: string;
  price: number;
  releaseYear: number;
  completionHours: number;
  addedAt: string;
  platforms: readonly Platform[];
  description: string;
  inStock: boolean;
}

export type NewGameItem = Omit<GameItem, 'id'>;
export type GameItemPatch = Partial<NewGameItem>;
