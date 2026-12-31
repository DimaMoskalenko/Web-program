import { GAMES } from './data.js';
import { requireElement } from './dom.js';
import { renderCatalog } from './catalog.js';
import { createCatalogClickHandler } from './actions.js';

const listEl = requireElement(document, '[data-catalog-list]');
const templateEl = requireElement(document, '#game-card-template');
const counterEl = requireElement(document, '[data-favorites-counter]');

renderCatalog(GAMES, listEl, templateEl);
listEl.addEventListener('click', createCatalogClickHandler(listEl, counterEl));
