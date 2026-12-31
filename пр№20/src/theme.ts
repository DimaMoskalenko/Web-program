import { readItem, THEME_KEY, writeItem } from './storage.js';

export type ThemeMode = 'system' | 'light' | 'dark';

export function parseTheme(raw: string | null): ThemeMode {
  if (raw === 'light' || raw === 'dark') return raw;
  return 'system';
}

export function loadTheme(storage: Storage): ThemeMode {
  return parseTheme(readItem(storage, THEME_KEY));
}

export function applyTheme(root: HTMLElement, mode: ThemeMode): void {
  if (mode === 'system') {
    delete root.dataset.theme;
  } else {
    root.dataset.theme = mode;
  }
}

export function saveAndApplyTheme(storage: Storage, root: HTMLElement, mode: ThemeMode): boolean {
  applyTheme(root, mode);
  return writeItem(storage, THEME_KEY, mode);
}
