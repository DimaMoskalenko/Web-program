import type { GameItem, Platform } from './types/game-item.js';
import type { GameService } from './game-service.js';
import type { Review } from './types/review.js';
import { HttpError, isAbortError, NetworkError, NotFoundError, ParseError } from './errors.js';
import { isGameItem, isReview, parseList, parseOne } from './parse.js';
import { normalize } from './collection.js';

export type FetchFn = typeof fetch;

export function buildUrl(baseUrl: string, path: string, params: Record<string, string> = {}): URL {
  const url = new URL(path, baseUrl);
  for (const [name, value] of Object.entries(params)) {
    url.searchParams.set(name, value);
  }
  return url;
}

export function buildSearchParams(query: string): Record<string, string> {
  const needle = normalize(query);
  if (needle === '') return {};
  const where = {
    or: [
      { title: { contains: needle } },
      { description: { contains: needle } },
    ],
  };
  return { _where: JSON.stringify(where) };
}

export async function requestText(fetchFn: FetchFn, url: URL, signal?: AbortSignal): Promise<string> {
  let response: Response;
  try {
    response = await fetchFn(url, {
      headers: { Accept: 'application/json' },
      signal,
    });
  } catch (error: unknown) {
    if (isAbortError(error)) throw error;
    throw new NetworkError({ cause: error });
  }
  if (!response.ok) {
    throw new HttpError(response.status, url.pathname);
  }
  return response.text();
}

function parseOrThrow<T>(fn: () => T): T {
  try {
    return fn();
  } catch (error: unknown) {
    if (error instanceof NotFoundError) throw error;
    throw new ParseError({ cause: error });
  }
}

export function createHttpService(baseUrl: string, fetchFn: FetchFn = fetch): GameService {
  async function getList<T>(
    path: string,
    params: Record<string, string>,
    isItem: (value: unknown) => value is T,
    signal?: AbortSignal,
  ): Promise<T[]> {
    const url = buildUrl(baseUrl, path, params);
    const text = await requestText(fetchFn, url, signal);
    return parseOrThrow(() => parseList(text, isItem));
  }

  return {
    getItems(signal?: AbortSignal): Promise<readonly GameItem[]> {
      return getList('games', {}, isGameItem, signal);
    },

    async getItem(id: string, signal?: AbortSignal): Promise<GameItem> {
      const url = buildUrl(baseUrl, `games/${encodeURIComponent(id)}`);
      let text: string;
      try {
        text = await requestText(fetchFn, url, signal);
      } catch (error: unknown) {
        if (error instanceof HttpError && error.status === 404) {
          throw new NotFoundError(id);
        }
        throw error;
      }
      return parseOrThrow(() => parseOne(text, isGameItem, id));
    },

    async getItemsByPlatforms(platforms: readonly Platform[], signal?: AbortSignal): Promise<readonly GameItem[]> {
      const all = await getList('games', {}, isGameItem, signal);
      return all.filter((item) => item.platforms.some((p) => platforms.includes(p)));
    },

    searchItems(query: string, signal?: AbortSignal): Promise<readonly GameItem[]> {
      return getList('games', buildSearchParams(query), isGameItem, signal);
    },

    getReviews(gameId: string, signal?: AbortSignal): Promise<readonly Review[]> {
      return getList('reviews', { gameId }, isReview, signal);
    },
  };
}
