import { GAMES } from './data.js';
import { requireElement } from './dom.js';
import { createCard } from './card.js';
import { ADMIN_RULES, validateAtLeastOnePlatform, validateField } from './validators.js';
import { clearFieldError, showFieldError, validateForm } from './form-validation.js';
import { formDataToItem } from './form-data.js';

const form = requireElement(document, '[data-admin-form]');
const summaryEl = requireElement(document, '[data-error-summary]');
const previewCardEl = requireElement(document, '[data-preview-card]');
const previewJsonEl = requireElement(document, '[data-preview-json]');
const cardTemplate = requireElement(document, '#game-card-template');

form.noValidate = true;

const shownErrors = new Set();
const allRules = { ...ADMIN_RULES, platforms: [validateAtLeastOnePlatform] };

function getTodayIso() {
  return new Date().toISOString().slice(0, 10);
}

function buildContext(f) {
  const fd = new FormData(f);
  return {
    items: GAMES,
    currentId: String(fd.get('id') || '') || null,
    today: getTodayIso(),
    maxYear: new Date().getFullYear() + 1,
    platforms: fd.getAll('platforms').map(String)
  };
}

function checkSingle(target) {
  if (!target?.name) return;
  const ctx = buildContext(form);
  const msg = validateField(target, allRules, ctx);
  if (msg) {
    shownErrors.add(target.name);
    showFieldError(form, target.name, msg);
  } else {
    shownErrors.delete(target.name);
    clearFieldError(form, target.name);
  }
}

form.addEventListener('focusout', (e) => {
  if (e.target?.name) checkSingle(e.target);
});

form.addEventListener('input', (e) => {
  if (e.target?.name && shownErrors.has(e.target.name)) checkSingle(e.target);
});

form.addEventListener('change', (e) => {
  if (e.target?.name === 'platforms') {
    const msg = validateAtLeastOnePlatform('', buildContext(form));
    if (msg) showFieldError(form, 'platforms', msg);
    else clearFieldError(form, 'platforms');
    return;
  }
  if (e.target?.name) checkSingle(e.target);
});

form.addEventListener('reset', () => {
  shownErrors.clear();
  summaryEl.hidden = true;
  for (const el of form.querySelectorAll('[data-error-for]')) el.textContent = '';
  for (const el of form.querySelectorAll('[aria-invalid]')) el.removeAttribute('aria-invalid');
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const ok = validateForm(form, allRules, buildContext, summaryEl);
  if (!ok) return;

  const item = formDataToItem(new FormData(form));
  previewCardEl.replaceChildren(createCard(item, cardTemplate));
  previewJsonEl.textContent = JSON.stringify(item, null, 2);
});
