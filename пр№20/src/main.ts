import './styles/main.css';
import { FAVORITES_KEY, loadFavorites, saveFavorites, toggleFavorite } from './storage.js';
import { applyTheme, loadTheme, saveAndApplyTheme, type ThemeMode } from './theme.js';

function initThemeSwitcher(): void {
  const theme = loadTheme(window.localStorage);
  applyTheme(document.documentElement, theme);

  const radios = document.querySelectorAll<HTMLInputElement>('input[name="theme"]');
  for (const radio of radios) {
    radio.checked = radio.value === theme;
    radio.addEventListener('change', () => {
      const value = radio.value;
      const mode: ThemeMode = value === 'light' || value === 'dark' ? value : 'system';
      const ok = saveAndApplyTheme(window.localStorage, document.documentElement, mode);
      const status = document.getElementById('status-message');
      if (!ok && status !== null) {
        status.textContent = 'Не вдалося зберегти тему в localStorage.';
      }
    });
  }
}

function renderFavoritesCounter(count: number): void {
  const counter = document.querySelector('[data-favorites-count]');
  if (counter !== null) {
    counter.textContent = String(count);
  }
}

function initFavorites(): void {
  let favorites = loadFavorites(window.localStorage);
  renderFavoritesCounter(favorites.size);

  const favBtn = document.getElementById('toggle-fav-g1');
  if (favBtn instanceof HTMLButtonElement) {
    favBtn.setAttribute('aria-pressed', String(favorites.has('g1')));
    favBtn.addEventListener('click', () => {
      favorites = toggleFavorite(favorites, 'g1');
      renderFavoritesCounter(favorites.size);
      favBtn.setAttribute('aria-pressed', String(favorites.has('g1')));
      const ok = saveFavorites(window.localStorage, favorites);
      const status = document.getElementById('status-message');
      if (!ok && status !== null) {
        status.textContent = 'Не вдалося зберегти вибране в сховищі.';
      }
    });
  }

  window.addEventListener('storage', (event) => {
    if (event.key !== FAVORITES_KEY) return;
    favorites = loadFavorites(window.localStorage);
    renderFavoritesCounter(favorites.size);
    if (favBtn instanceof HTMLButtonElement) {
      favBtn.setAttribute('aria-pressed', String(favorites.has('g1')));
    }
  });
}

initThemeSwitcher();
initFavorites();
