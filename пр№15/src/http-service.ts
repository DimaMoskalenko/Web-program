import { PER_PAGE, type CatalogQuery, type Page } from './types/catalog-query.js';
import type { GameItem, GameItemPatch, NewGameItem } from './types/game-item.js';
import { HttpError, NetworkError, NotFoundError, ParseError, isAbortError } from './errors.js';
import { buildCatalogParams } from './catalog-query.js';
import type { MenuService } from './menu-service.js';
export type HttpMethod = 'GET' | 'POST' | 'PATCH' | 'DELETE';
export type FetchFn = (input: URL | string, init?: RequestInit) => Promise<Response>;
export function createRequestInit(method: HttpMethod, body: unknown, signal?: AbortSignal): RequestInit {
  const headers: Record<string, string> = { Accept: 'application/json' };
  const init: RequestInit = { method, headers };
  if (signal !== undefined) init.signal = signal;
  if (body !== undefined) { headers['Content-Type'] = 'application/json'; init.body = JSON.stringify(body); }
  return init;
}
function buildUrl(baseUrl: string, path: string, params: Record<string, string> = {}): URL {
  const url = new URL(path, baseUrl);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  return url;
}
function isGameItem(value: unknown): value is GameItem {
  if (typeof value !== 'object' || value === null) return false;
  const o = value as Record<string, unknown>;
  return typeof o.id === 'string' && typeof o.title === 'string' && typeof o.genre === 'string' && typeof o.price === 'number' && Number.isFinite(o.price) && typeof o.releaseYear === 'number' && typeof o.completionHours === 'number' && typeof o.addedAt === 'string' && Array.isArray(o.platforms) && typeof o.description === 'string' && typeof o.inStock === 'boolean';
}
function parseJson(raw: string): unknown {
  try { return JSON.parse(raw); } catch (e: unknown) { throw new ParseError({ cause: e }); }
}
function parseGameItem(raw: string): GameItem {
  const p = parseJson(raw);
  if (!isGameItem(p)) throw new ParseError();
  return p;
}
function parseGameList(raw: string): GameItem[] {
  const p = parseJson(raw);
  if (!Array.isArray(p)) throw new ParseError();
  return p.filter(isGameItem);
}
export function parsePageResponse(raw: string, requestedPage: number): Page<GameItem> | null {
  const p = parseJson(raw);
  if (Array.isArray(p) || typeof p !== 'object' || p === null) return null;
  const o = p as Record<string, unknown>;
  if (!Array.isArray(o.data)) return null;
  const data = o.data.filter(isGameItem);
  const pages = typeof o.pages === 'number' && o.pages >= 1 ? o.pages : 1;
  const total = typeof o.items === 'number' && o.items >= 0 ? o.items : data.length;
  const prev = typeof o.prev === 'number' ? o.prev : null;
  const first = typeof o.first === 'number' ? o.first : 1;
  return { data, page: prev !== null ? prev + 1 : first || requestedPage, pages, total };
}
export async function requestText(fetchFn: FetchFn, url: URL, init: RequestInit): Promise<string> {
  let response: Response;
  try { response = await fetchFn(url, init); } catch (e: unknown) { if (isAbortError(e)) throw e; throw new NetworkError({ cause: e }); }
  if (!response.ok) throw new HttpError(response.status, url.pathname);
  return response.text();
}
export function createHttpService(baseUrl: string, fetchFn: FetchFn = fetch): MenuService {
  return {
    async getItems(signal?: AbortSignal) { return parseGameList(await requestText(fetchFn, buildUrl(baseUrl, 'games'), createRequestInit('GET', undefined, signal))); },
    async getItem(id: string, signal?: AbortSignal) {
      try { return parseGameItem(await requestText(fetchFn, buildUrl(baseUrl, `games/${encodeURIComponent(id)}`), createRequestInit('GET', undefined, signal))); }
      catch (e: unknown) { if (e instanceof HttpError && e.status === 404) throw new NotFoundError(id); throw e; }
    },
    async getPage(query: CatalogQuery, signal?: AbortSignal) {
      const page = parsePageResponse(await requestText(fetchFn, buildUrl(baseUrl, 'games', buildCatalogParams(query, PER_PAGE)), createRequestInit('GET', undefined, signal)), query.page);
      if (page === null) throw new ParseError();
      return page;
    },
    async createItem(item: NewGameItem, signal?: AbortSignal) { return parseGameItem(await requestText(fetchFn, buildUrl(baseUrl, 'games'), createRequestInit('POST', item, signal))); },
    async updateItem(id: string, patch: GameItemPatch, signal?: AbortSignal) {
      try { return parseGameItem(await requestText(fetchFn, buildUrl(baseUrl, `games/${encodeURIComponent(id)}`), createRequestInit('PATCH', patch, signal))); }
      catch (e: unknown) { if (e instanceof HttpError && e.status === 404) throw new NotFoundError(id); throw e; }
    },
    async deleteItem(id: string, signal?: AbortSignal) {
      try { await requestText(fetchFn, buildUrl(baseUrl, `games/${encodeURIComponent(id)}`), createRequestInit('DELETE', undefined, signal)); }
      catch (e: unknown) { if (e instanceof HttpError && e.status === 404) throw new NotFoundError(id); throw e; }
    },
  };
}
