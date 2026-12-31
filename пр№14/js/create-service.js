import { API_BASE_URL } from './config.js';
import { createHttpService } from './http-service.js';
import { createMockService, DEFAULT_MOCK_OPTIONS } from './mock-service.js';
import { GAMES } from './data.js';
import { REVIEWS } from './reviews-data.js';
export function createService(source) {
    switch (source) {
        case 'api':
            return createHttpService(API_BASE_URL);
        case 'mock':
            return createMockService(GAMES, REVIEWS, DEFAULT_MOCK_OPTIONS);
        default: {
            const _exhaustive = source;
            return _exhaustive;
        }
    }
}
//# sourceMappingURL=create-service.js.map