import { delay } from './delay.js';
import { NotFoundError, ServiceError } from './errors.js';
import { isGameItem, isReview, parseList, parseOne } from './parse.js';
import { normalize } from './collection.js';
export const DEFAULT_MOCK_OPTIONS = {
    minDelayMs: 300,
    maxDelayMs: 1200,
    failureRate: 0,
    random: () => Math.random(),
};
export function readMockOptions(search) {
    const params = new URLSearchParams(search);
    const rawDelay = params.get('delay');
    const rawFailure = params.get('failureRate');
    let minDelayMs = DEFAULT_MOCK_OPTIONS.minDelayMs;
    let maxDelayMs = DEFAULT_MOCK_OPTIONS.maxDelayMs;
    if (rawDelay !== null) {
        const parsedDelay = Number(rawDelay);
        if (Number.isFinite(parsedDelay) && parsedDelay >= 0) {
            minDelayMs = parsedDelay;
            maxDelayMs = parsedDelay;
        }
    }
    let failureRate = DEFAULT_MOCK_OPTIONS.failureRate;
    if (rawFailure !== null) {
        const parsedFailure = Number(rawFailure);
        if (Number.isFinite(parsedFailure) && parsedFailure >= 0 && parsedFailure <= 1) {
            failureRate = parsedFailure;
        }
    }
    return { minDelayMs, maxDelayMs, failureRate, random: DEFAULT_MOCK_OPTIONS.random };
}
function pickDelay(options) {
    if (options.maxDelayMs <= options.minDelayMs)
        return options.minDelayMs;
    return options.minDelayMs + options.random() * (options.maxDelayMs - options.minDelayMs);
}
async function respond(body, options, signal) {
    await delay(pickDelay(options), signal);
    if (options.random() < options.failureRate)
        throw new ServiceError('Сервіс тимчасово недоступний');
    return JSON.stringify(body);
}
export function createMockService(items, reviews, options = DEFAULT_MOCK_OPTIONS) {
    return {
        async getItems(signal) {
            return parseList(await respond(items, options, signal), isGameItem);
        },
        async getItem(id, signal) {
            const found = items.find((item) => item.id === id);
            await delay(pickDelay(options), signal);
            if (options.random() < options.failureRate)
                throw new ServiceError('Сервіс тимчасово недоступний');
            if (!found)
                throw new NotFoundError(id);
            return parseOne(JSON.stringify(found), isGameItem, id);
        },
        async getItemsByPlatforms(platforms, signal) {
            const filtered = items.filter((item) => item.platforms.some((p) => platforms.includes(p)));
            return parseList(await respond(filtered, options, signal), isGameItem);
        },
        async searchItems(query, signal) {
            const needle = normalize(query);
            const filtered = !needle
                ? items
                : items.filter((item) => normalize(item.title).includes(needle) || normalize(item.description).includes(needle));
            return parseList(await respond(filtered, options, signal), isGameItem);
        },
        async getReviews(gameId, signal) {
            const filtered = reviews.filter((r) => r.gameId === gameId);
            return parseList(await respond(filtered, options, signal), isReview);
        },
    };
}
//# sourceMappingURL=mock-service.js.map