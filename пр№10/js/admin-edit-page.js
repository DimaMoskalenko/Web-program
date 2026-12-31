import { GAMES } from './data.js';
import { requireElement } from './dom.js';
import { findGameById } from './details.js';
import { createCard } from './card.js';
import { ADMIN_RULES, validateAtLeastOnePlatform, validateField } from './validators.js';
import { clearFieldError, showFieldError, validateForm } from './form-validation.js';
import { fillForm, formDataToItem } from './form-data.js';

const container = requireElement(document, '[data-edit-container]');
const id = new URLSearchParams(window.location.search).get('id');
const game = findGameById(GAMES, id);

if (!game) {
  const wrap = document.createElement('article');
  const h1 = document.createElement('h1'); h1.textContent = 'Позицію не знайдено';
  const p = document.createElement('p'); p.textContent = 'Неможливо відкрити форму редагування: некоректний або відсутній параметр id.';
  const a = document.createElement('a'); a.href = './admin.html'; a.textContent = 'Повернутися до адміністрування';
  wrap.append(h1, p, a);
  container.replaceChildren(wrap);
} else {
  const form = requireElement(container, '[data-edit-form]');
  const summaryEl = requireElement(container, '[data-error-summary]');
  const previewCardEl = requireElement(container, '[data-preview-card]');
  const previewJsonEl = requireElement(container, '[data-preview-json]');
  const cardTemplate = requireElement(document, '#game-card-template');

  form.noValidate = true;
  fillForm(form, game);

  const shownErrors = new Set();
  const allRules = { ...ADMIN_RULES, platforms: [validateAtLeastOnePlatform] };

  const buildContext = (f) => {
    const fd = new FormData(f);
    return {
      items: GAMES,
      currentId: game.id,
      today: new Date().toISOString().slice(0, 10),
      maxYear: new Date().getFullYear() + 1,
      platforms: fd.getAll('platforms').map(String)
    };
  };

  form.addEventListener('focusout', (e) => {
    if (!e.target?.name) return;
    const msg = validateField(e.target, allRules, buildContext(form));
    if (msg) { shownErrors.add(e.target.name); showFieldError(form, e.target.name, msg); }
    else { shownErrors.delete(e.target.name); clearFieldError(form, e.target.name); }
  });

  form.addEventListener('input', (e) => {
    if (e.target?.name && shownErrors.has(e.target.name)) {
      const msg = validateField(e.target, allRules, buildContext(form));
      if (msg) showFieldError(form, e.target.name, msg);
      else { shownErrors.delete(e.target.name); clearFieldError(form, e.target.name); }
    }
  });

  form.addEventListener('reset', (e) => {
    e.preventDefault();
    shownErrors.clear();
    summaryEl.hidden = true;
    for (const el of form.querySelectorAll('[data-error-for]')) el.textContent = '';
    for (const el of form.querySelectorAll('[aria-invalid]')) el.removeAttribute('aria-invalid');
    fillForm(form, game);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateForm(form, allRules, buildContext, summaryEl)) return;
    const updated = formDataToItem(new FormData(form), game.id);
    previewCardEl.replaceChildren(createCard(updated, cardTemplate));
    previewJsonEl.textContent = JSON.stringify(updated, null, 2);
  });
}
