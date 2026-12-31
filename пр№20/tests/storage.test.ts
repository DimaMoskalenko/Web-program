import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  FAVORITES_KEY,
  loadFavorites,
  loadGameStatuses,
  parseFavorites,
  parseGameStatuses,
  saveFavorites,
  saveGameStatuses,
  serializeFavorites,
  serializeGameStatuses,
  toggleFavorite,
} from '../src/storage.js';
import { applyTheme, loadTheme, parseTheme, saveAndApplyTheme } from '../src/theme.js';
import { calculateStats, filterByGenre, requireElement } from '../src/catalog-logic.js';

afterEach(() => {
  vi.restoreAllMocks();
  window.localStorage.clear();
});

describe('storage & parsing', () => {
  it.each([
    ['null', null],
    ['broken json', '{broken'],
    ['object', '{"a":1}'],
    ['non-strings', '[1,2]'],
  ])('повертає порожній набір для некоректних даних: %s', (_label, raw) => {
    expect(parseFavorites(raw).size).toBe(0);
  });

  it('серіалізує вибране у відсортованому вигляді', () => {
    expect(serializeFavorites(new Set(['g3', 'g1']))).toBe('["g1","g3"]');
  });

  it('перемикає вибране як чиста функція', () => {
    const initial = new Set(['g1']);
    const next = toggleFavorite(initial, 'g2');
    expect(initial.has('g2')).toBe(false);
    expect(next.has('g1')).toBe(true);
    expect(next.has('g2')).toBe(true);
  });

  it('зберігає та читає вибране з localStorage', () => {
    expect(saveFavorites(window.localStorage, new Set(['g2', 'g1']))).toBe(true);
    expect(window.localStorage.getItem(FAVORITES_KEY)).toBe('["g1","g2"]');
    expect([...loadFavorites(window.localStorage)]).toEqual(['g1', 'g2']);
  });

  it('повертає false при переповненні сховища', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Quota exceeded', 'QuotaExceededError');
    });
    expect(saveFavorites(window.localStorage, new Set(['g1']))).toBe(false);
  });

  it.each([
    ['playing', 'playing'],
    ['completed', 'completed'],
    ['backlog', 'backlog'],
    ['invalid', 'playing'],
  ])('розбирає статуси ігор (%s)', (status, expected) => {
    const raw = JSON.stringify({ g1: status, g2: 'unknown' });
    const map = parseGameStatuses(raw);
    expect(map.get('g1')).toBe(expected);
    expect(map.has('g2')).toBe(false);
  });

  it('серіалізує та зберігає статуси ігор', () => {
    const map = new Map([
      ['g2', 'completed' as const],
      ['g1', 'playing' as const],
    ]);
    expect(saveGameStatuses(window.localStorage, map)).toBe(true);
    expect(serializeGameStatuses(loadGameStatuses(window.localStorage))).toBe(
      '{"g1":"playing","g2":"completed"}',
    );
  });
});

describe('theme & catalog logic', () => {
  it.each([
    ['light', 'light'],
    ['dark', 'dark'],
    ['system', 'system'],
    ['purple', 'system'],
    [null, 'system'],
  ])('нормалізує тему %s -> %s', (input, expected) => {
    expect(parseTheme(input)).toBe(expected);
  });

  it('застосовує та зберігає тему', () => {
    const root = document.createElement('html');
    expect(saveAndApplyTheme(window.localStorage, root, 'dark')).toBe(true);
    expect(root.dataset.theme).toBe('dark');
    expect(loadTheme(window.localStorage)).toBe('dark');
    applyTheme(root, 'system');
    expect(root.dataset.theme).toBeUndefined();
  });

  it('рахує статистику та фільтрує за жанром', () => {
    const items = [
      { id: '1', title: 'A', genre: 'RPG', price: 100 },
      { id: '2', title: 'B', genre: 'Action', price: 200 },
    ];
    expect(calculateStats(items)).toEqual({ count: 2, average: 150 });
    expect(calculateStats([]).average).toBeNull();
    expect(filterByGenre(items, 'RPG')).toHaveLength(1);
    expect(filterByGenre(items, 'all')).toHaveLength(2);
  });

  it('кидає зрозумілу помилку для відсутнього елемента в jsdom', () => {
    document.body.innerHTML = '<div></div>';
    expect(() => requireElement(document, '#missing', HTMLButtonElement)).toThrow('Відсутній');
  });
});
