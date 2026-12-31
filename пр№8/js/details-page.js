import { GAMES } from './data.js';
import { requireElement } from './dom.js';
import { findGameById, renderGameDetails, renderNotFound } from './details.js';

const containerEl = requireElement(document, '[data-details-container]');
const breadcrumbCurrentEl = document.querySelector('[data-breadcrumb-current]');
const id = new URLSearchParams(window.location.search).get('id');
const game = findGameById(GAMES, id);

if (!game) {
  document.title = 'Позицію не знайдено — Каталог відеоігор';
  if (breadcrumbCurrentEl) breadcrumbCurrentEl.textContent = 'Не знайдено';
  renderNotFound(containerEl);
} else {
  document.title = `${game.title} — Каталог відеоігор`;
  if (breadcrumbCurrentEl) breadcrumbCurrentEl.textContent = game.title;
  renderGameDetails(game, containerEl);
}
