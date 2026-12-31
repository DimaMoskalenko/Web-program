import { GAMES } from './data.js';
import { requireElement } from './dom.js';
import { createCard } from './card.js';
import { validateForm } from './form-validation.js';
import { formDataToItem } from './form-data.js';
import type { ValidationContext } from './types/validation.js';

const form = requireElement('[data-admin-form]', HTMLFormElement);
const summary = requireElement('[data-error-summary]', HTMLElement);
const previewCard = requireElement('[data-preview-card]', HTMLElement);
const previewJson = requireElement('[data-preview-json]', HTMLElement);
const template = requireElement('#game-card-template', HTMLTemplateElement);

form.noValidate = true;

const buildContext = (f: HTMLFormElement): ValidationContext => {
  const fd = new FormData(f);
  const selectedPlatforms = fd.getAll('platforms').filter((v): v is string => typeof v === 'string');
  return {
    items: GAMES,
    currentId: null,
    today: new Date().toISOString().slice(0, 10),
    maxYear: new Date().getFullYear() + 1,
    selectedPlatforms,
  };
};

form.addEventListener('submit', (e: SubmitEvent) => {
  e.preventDefault();
  if (!validateForm(form, buildContext, summary)) return;
  const parsed = formDataToItem(new FormData(form));
  if (!parsed.ok) {
    summary.hidden = false;
    summary.textContent = `Помилка у полі: ${parsed.field}`;
    return;
  }
  const card = createCard({ id: crypto.randomUUID(), ...parsed.item }, template);
  previewCard.replaceChildren(card);
  previewJson.textContent = JSON.stringify(parsed.item, null, 2);
});
