import { HttpError, isAbortError, NetworkError, NotFoundError, ParseError } from './errors.js';
import { isGameItem, isReview, parseList, parseOne } from './parse.js';
import { normalize } from './collection.js';
export function buildUrl(baseUrl, path, params = {}) {
    const url = new URL(path, baseUrl);
    for (const [name, value] of Object.entries(params)) {
        url.searchParams.set(name, value);
    }
    return url;
}
export function buildSearchParams(query) {
    const needle = normalize(query);
    if (needle === '')
        return {};
    const where = {
        or: [
            { title: { contains: needle } },
            { description: { contains: needle } },
        ],
    };
    return { _where: JSON.stringify(where) };
}
export async function requestText(fetchFn, url, signal) {
    let response;
    try {
        response = await fetchFn(url, {
            headers: { Accept: 'application/json' },
            signal,
        });
    }
    catch (error) {
        if (isAbortError(error))
            throw error;
        throw new NetworkError({ cause: error });
    }
    if (!response.ok) {
        throw new HttpError(response.status, url.pathname);
    }
    return response.text();
}
function parseOrThrow(fn) {
    try {
        return fn();
    }
    catch (error) {
        if (error instanceof NotFoundError)
            throw error;
        throw new ParseError({ cause: error });
    }
}
export function createHttpService(baseUrl, fetchFn = fetch) {
    async function getList(path, params, isItem, signal) {
        const url = buildUrl(baseUrl, path, params);
        const text = await requestText(fetchFn, url, signal);
        return parseOrThrow(() => parseList(text, isItem));
    }
    return {
        getItems(signal) {
            return getList('games', {}, isGameItem, signal);
        },
        async getItem(id, signal) {
            const url = buildUrl(baseUrl, `games/${encodeURIComponent(id)}`);
            let text;
            try {
                text = await requestText(fetchFn, url, signal);
            }
            catch (error) {
                if (error instanceof HttpError && error.status === 404) {
                    throw new NotFoundError(id);
                }
                throw error;
            }
            return parseOrThrow(() => parseOne(text, isGameItem, id));
        },
        async getItemsByPlatforms(platforms, signal) {
            const all = await getList('games', {}, isGameItem, signal);
            return all.filter((item) => item.platforms.some((p) => platforms.includes(p)));
        },
        searchItems(query, signal) {
            return getList('games', buildSearchParams(query), isGameItem, signal);
        },
        getReviews(gameId, signal) {
            return getList('reviews', { gameId }, isReview, signal);
        },
    };
}
//# sourceMappingURL=http-service.js.map