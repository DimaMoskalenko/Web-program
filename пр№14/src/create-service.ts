import { API_BASE_URL, type DataSource } from './config.js';
import type { GameService } from './game-service.js';
import { createHttpService } from './http-service.js';
import { createMockService, DEFAULT_MOCK_OPTIONS } from './mock-service.js';
import { GAMES } from './data.js';
import { REVIEWS } from './reviews-data.js';

export function createService(source: DataSource): GameService {
  switch (source) {
    case 'api':
      return createHttpService(API_BASE_URL);
    case 'mock':
      return createMockService(GAMES, REVIEWS, DEFAULT_MOCK_OPTIONS);
    default: {
      const _exhaustive: never = source;
      return _exhaustive;
    }
  }
}
