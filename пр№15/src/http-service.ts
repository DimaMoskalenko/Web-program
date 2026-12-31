import { PER_PAGE, type CatalogQuery, type Page } from './types/catalog-query.js';
import type { GameItem, GameItemPatch, NewGameItem } from './types/game-item.js';
import { HttpError, NetworkError, NotFoundError, ParseError, isAbortError } from './errors.js';
import { buildCatalogParams } from './catalog-query.js';
import type { MenuService } from './menu-service.js';

export type HttpMethod = 'GET' | 'POST' | 'PATCH' | 'DELETE';
export type FetchFn = (input: URL | string, init?: RequestInit) => Promise<Response>;

export function createRequestInit(
  method: HttpMethod,
  body: unknown,
  signal?: AbortSignal,
): RequestInit {
  const headers: Record<string, string> = { Accept: 'application/json' };
  const init: RequestInit = { method, headers };
  if (signal !== undefined) init.signal = signal;
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
    init.body = JSON.stringify(body);
  }
  return init;
}

function buildUrl(baseUrl: string, path: string, params: Record<string, string> = {}): URL {
  const url = new URL(path, baseUrl);
  for (const [k, v] of Object.entries(params)) {
    url.searchParams.set(k, v);
  }
  return url;
}

function isGameItem(value: unknown): value is GameItem {
  if (typeof value !== 'object' || value === null) return false;
  const obj = value as Record<string, unknown>;
  return (
    typeof obj.id === 'string' &&
    typeof obj.title === 'string' &&
    typeof obj.genre === 'string' &&
    typeof obj.price === 'number' &&
    Number.isFinite(obj.price) &&
    typeof obj.releaseYear === 'number' &&
    typeof obj.completionHours === 'number' &&
    typeof obj.addedAt === 'string' &&
    Array.isArray(obj.platforms) &&
    typeof obj.description === 'string' &&
    typeof obj.inStock === 'boolean'
  );
}

function parseJson(raw: string): unknown {
  try {
    return JSON.parse(raw);
  } catch (error: unknown) {
    throw new ParseError({ cause: error });
  }
}

function parseGameItem(raw: string): GameItem {
  const parsed = parseJson(raw);
  if (!isGameItem(parsed)) throw new ParseError();
  return parsed;
}

function parseGameList(raw: string): GameItem[] {
  const parsed = parseJson(raw);
  if (!Array.isArray(parsed)) throw new ParseError();
  return parsed.filter(isGameItem);
}

export function parsePageResponse(raw: string, requestedPage: number): Page<GameItem> | null {
  const parsed = parseJson(raw);
  if (Array.isArray(parsed) || typeof parsed !== 'object' || parsed === null) return null;
  const obj = parsed as Record<string, unknown>;
  if (!Array.isArray(obj.data)) return null;

  const data = obj.data.filter(isGameItem);
  const pages = typeof obj.pages === 'number' && obj.pages >= 1 ? obj.pages : 1;
  const total = typeof obj.items === 'number' && obj.items >= 0 ? obj.items : data.length;
  const prev = typeof obj.prev === 'number' ? obj.prev : null;
  const first = typeof obj.first === 'number' ? obj.first : 1;
  const page = prev !== null ? prev + 1 : first || requestedPage;

  return { data, page, pages, total };
}

export async function requestText(fetchFn: FetchFn, url: URL, init: RequestInit): Promise<string> {
  let response: Response;
  try {
    response = await fetchFn(url, init);
  } catch (error: unknown) {
    if (isAbortError(error)) throw error;
    throw new NetworkError({ cause: error });
  }
  if (!response.ok) throw new HttpError(response.status, url.pathname);
  return response.text();
}

export function createHttpService(baseUrl: string, fetchFn: FetchFn = fetch): MenuService {
  return {
    async getItems(signal?: AbortSignal): Promise<readonly GameItem[]> {
      const text = await requestText(fetchFn, buildUrl(baseUrl, 'games'), createRequestInit('GET', undefined, signal));
      return parseGameList(text);
    },

    async getItem(id: string, signal?: AbortSignal): Promise<GameItem> {
      const url = buildUrl(baseUrl, `games/${encodeURIComponent(id)}`);
      try {
        const text = await requestText(fetchFn, url, createRequestInit('GET', undefined, signal));
        return parseGameItem(text);
      } catch (error: unknown) {
        if (error instanceof HttpError && error.status === 404) throw new NotFoundError(id);
        throw error;
      }
    },

    async getPage(query: CatalogQuery, signal?: AbortSignal): Promise<Page<GameItem>> {
      const url = buildUrl(baseUrl, 'games', buildCatalogParams(query, PER_PAGE));
      const text = await requestText(fetchFn, url, createRequestInit('GET', undefined, signal));
      const page = parsePageResponse(text, query.page);
      if (page === null) throw new ParseError();
      return page;
    },

    async createItem(item: NewGameItem, signal?: AbortSignal): Promise<GameItem> {
      const text = await requestText(fetchFn, buildUrl(baseUrl, 'games'), createRequestInit('POST', item, signal));
      return parseGameItem(text);
    },

    async updateItem(id: string, patch: GameItemPatch, signal?: AbortSignal): Promise<GameItem> {
      const url = buildUrl(baseUrl, `games/${encodeURIComponent(id)}`);
      try {
        const text = await requestText(fetchFn, url, createRequestInit('PATCH', patch, signal));
        return parseGameItem(text);
      } catch (error: unknown) {
        if (error instanceof HttpError && error.status === 404) throw new NotFoundError(id);
        throw error;
      }
    },

    async deleteItem(id: string, signal?: AbortSignal): Promise<void> {
      const url = buildUrl(baseUrl, `games/${encodeURIComponent(id)}`);
      try {
        await requestText(fetchFn, url, createRequestInit('DELETE', undefined, signal));
      } catch (error: unknown) {
        if (error instanceof HttpError && error.status === 404) throw new NotFoundError(id);
        throw error;
      }
    },
  };
}
