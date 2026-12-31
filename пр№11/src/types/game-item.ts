export const PLATFORMS = ['PC', 'PS5', 'Xbox', 'Switch'] as const;
export type Platform = (typeof PLATFORMS)[number];

export interface Requirement {
  readonly parameter: string;
  readonly minimum: string;
  readonly recommended: string;
}

export interface GameItem {
  readonly id: string;
  title: string;
  category: string;
  platforms: readonly Platform[];
  releaseYear: number;
  price: number;
  hoursToBeat: number | null;
  addedAt: string;
  description: string;
  inStock: boolean;
  imageAlt: string;
  requirements: readonly Requirement[];
}

export type NewGameItem = Omit<GameItem, 'id'>;
