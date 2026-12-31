export const FAVORITES_KEY = 'video-games:favorites:v1';
export const THEME_KEY = 'video-games:theme:v1';
export const GAME_STATUSES_KEY = 'video-games:statuses:v1';

export const GAME_STATUSES = ['playing', 'completed', 'backlog'] as const;
export type GameStatus = (typeof GAME_STATUSES)[number];

export function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

export function parseFavorites(text: string | null): ReadonlySet<string> {
  if (text === null) return new Set();
  try {
    const parsed: unknown = JSON.parse(text);
    return isStringArray(parsed) ? new Set(parsed) : new Set();
  } catch {
    return new Set();
  }
}

export function serializeFavorites(ids: ReadonlySet<string>): string {
  return JSON.stringify([...ids].toSorted());
}

export function toggleFavorite(ids: ReadonlySet<string>, id: string): ReadonlySet<string> {
  const next = new Set(ids);
  if (next.has(id)) next.delete(id);
  else next.add(id);
  return next;
}

export function isGameStatus(value: unknown): value is GameStatus {
  return typeof value === 'string' && (GAME_STATUSES as readonly string[]).includes(value);
}

export function parseGameStatuses(text: string | null): ReadonlyMap<string, GameStatus> {
  if (text === null) return new Map();
  try {
    const parsed: unknown = JSON.parse(text);
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
      return new Map();
    }
    const result = new Map<string, GameStatus>();
    for (const [key, val] of Object.entries(parsed)) {
      if (isGameStatus(val)) result.set(key, val);
    }
    return result;
  } catch {
    return new Map();
  }
}

export function serializeGameStatuses(statuses: ReadonlyMap<string, GameStatus>): string {
  const entries = [...statuses.entries()].sort(([a], [b]) => a.localeCompare(b));
  return JSON.stringify(Object.fromEntries(entries));
}

export function readItem(storage: Storage, key: string): string | null {
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

export function writeItem(storage: Storage, key: string, value: string): boolean {
  try {
    storage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

export function loadFavorites(storage: Storage): ReadonlySet<string> {
  return parseFavorites(readItem(storage, FAVORITES_KEY));
}

export function saveFavorites(storage: Storage, ids: ReadonlySet<string>): boolean {
  return writeItem(storage, FAVORITES_KEY, serializeFavorites(ids));
}

export function loadGameStatuses(storage: Storage): ReadonlyMap<string, GameStatus> {
  return parseGameStatuses(readItem(storage, GAME_STATUSES_KEY));
}

export function saveGameStatuses(
  storage: Storage,
  statuses: ReadonlyMap<string, GameStatus>,
): boolean {
  return writeItem(storage, GAME_STATUSES_KEY, serializeGameStatuses(statuses));
}
