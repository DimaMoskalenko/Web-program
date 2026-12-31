import type { ValidationContext, Validator } from './types/validation.js';
import { RULES } from './validators.js';
import { getFields, type FormField } from './form-fields.js';
import { getNativeMessage } from './messages.js';

const RULE_MAP: ReadonlyMap<string, readonly Validator[]> = new Map(Object.entries(RULES));

export function getRules(name: string): readonly Validator[] {
  return RULE_MAP.get(name) ?? [];
}

export function showFieldError(form: HTMLFormElement, name: string, message: string): void {
  const errEl = form.querySelector(`[data-error-for="${name}"]`);
  if (errEl instanceof HTMLElement) errEl.textContent = message;
  const field = form.elements.namedItem(name);
  if (field instanceof RadioNodeList) {
    for (const el of field) el.setAttribute('aria-invalid', 'true');
  } else if (field instanceof Element) {
    field.setAttribute('aria-invalid', 'true');
  }
}

export function clearFieldError(form: HTMLFormElement, name: string): void {
  const errEl = form.querySelector(`[data-error-for="${name}"]`);
  if (errEl instanceof HTMLElement) errEl.textContent = '';
  const field = form.elements.namedItem(name);
  if (field instanceof RadioNodeList) {
    for (const el of field) el.removeAttribute('aria-invalid');
  } else if (field instanceof Element) {
    field.removeAttribute('aria-invalid');
  }
}

export function validateField(field: FormField, context: ValidationContext): string {
  field.setCustomValidity('');
  if (!field.checkValidity()) return getNativeMessage(field);
  for (const rule of getRules(field.name)) {
    const msg = rule(field.value, context);
    if (msg) {
      field.setCustomValidity(msg);
      return msg;
    }
  }
  return '';
}

export interface ErrorSummaryItem {
  readonly id: string;
  readonly label: string;
  readonly message: string;
}

export function renderErrorSummary(summaryEl: HTMLElement, errors: readonly ErrorSummaryItem[]): void {
  if (errors.length === 0) {
    summaryEl.hidden = true;
    summaryEl.replaceChildren();
    return;
  }
  const h2 = document.createElement('h2');
  h2.textContent = `У формі є помилки: ${errors.length}`;
  const ul = document.createElement('ul');
  for (const err of errors) {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = `#${err.id}`;
    a.textContent = `${err.label}: ${err.message}`;
    li.append(a);
    ul.append(li);
  }
  summaryEl.replaceChildren(h2, ul);
  summaryEl.hidden = false;
  summaryEl.tabIndex = -1;
  summaryEl.focus();
}

export function validateForm(
  form: HTMLFormElement,
  buildContext: (f: HTMLFormElement) => ValidationContext,
  summaryEl: HTMLElement,
): boolean {
  const context = buildContext(form);
  const errors: ErrorSummaryItem[] = [];
  for (const field of getFields(form)) {
    if (!field.name || field.disabled) continue;
    const msg = validateField(field, context);
    if (msg) {
      showFieldError(form, field.name, msg);
      const label = form.querySelector(`label[for="${field.id}"]`)?.textContent?.trim() || field.name;
      errors.push({ id: field.id || field.name, label, message: msg });
    } else {
      clearFieldError(form, field.name);
    }
  }
  if (context.selectedPlatforms.length === 0) {
    const msg = 'Оберіть щонайменше одну платформу.';
    showFieldError(form, 'platforms', msg);
    errors.push({ id: 'platforms-group', label: 'Платформи', message: msg });
  } else {
    clearFieldError(form, 'platforms');
  }
  renderErrorSummary(summaryEl, errors);
  return errors.length === 0;
}
