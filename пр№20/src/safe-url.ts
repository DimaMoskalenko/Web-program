export const ALLOWED_PROTOCOLS = ['https:', 'http:'] as const;

export const ALLOWED_STORE_HOSTS = [
  'store.steampowered.com',
  '[www.epicgames.com](https://www.epicgames.com)',
  '[www.gog.com](https://www.gog.com)',
  '[www.nintendo.com](https://www.nintendo.com)',
  'store.playstation.com',
  '[www.xbox.com](https://www.xbox.com)',
] as const;

export function toSafeUrl(value: string, base: string): string | null {
  const trimmed = value.trim();
  if (trimmed === '') return null;

  let url: URL;
  try {
    url = new URL(trimmed, base);
  } catch {
    return null;
  }

  if (!ALLOWED_PROTOCOLS.some((protocol) => protocol === url.protocol)) {
    return null;
  }

  return url.href;
}

export function toSafeStoreUrl(value: string, base: string): string | null {
  const safeHref = toSafeUrl(value, base);
  if (safeHref === null) return null;

  const url = new URL(safeHref);
  const host = url.hostname.toLowerCase();
  const isAllowedStore = ALLOWED_STORE_HOSTS.some(
    (allowed) => host === allowed || host.endsWith(`.${allowed}`),
  );
  return isAllowedStore ? url.href : null;
}
