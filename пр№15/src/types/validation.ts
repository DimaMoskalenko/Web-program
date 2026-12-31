import type { GameItem } from './game-item.js';

export interface ValidationContext {
  readonly items: readonly GameItem[];
  readonly currentId: string | null;
  readonly today: string;
  readonly maxYear: number;
  readonly selectedPlatforms: readonly string[];
}

export type Validator = (value: string, context: ValidationContext) => string;
