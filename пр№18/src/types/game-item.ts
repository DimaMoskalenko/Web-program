export const PLATFORMS = ['PC', 'PS5', 'Xbox', 'Switch'] as const;
export type Platform = (typeof PLATFORMS)[number];

export interface Requirement {
  label: string;
  value: string;
}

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
  requirements?: readonly Requirement[];
}

export type NewGameItem = Omit<GameItem, 'id'>;
export type GameItemPatch = Partial<NewGameItem>;
