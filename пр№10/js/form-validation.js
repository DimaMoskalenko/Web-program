import { getNativeMessage } from './messages.js';

export function showFieldError(form, name, message) {
  const errorEl = form.querySelector(`[data-error-for="${name}"]`);
  if (errorEl) errorEl.textContent = message;

  const field = form.elements.namedItem(name);
  if (!field) return;

  if (field instanceof RadioNodeList) {
    for (const el of field) el.setAttribute('aria-invalid', 'true');
  } else {
    field.setAttribute('aria-invalid', 'true');
  }
}

export function clearFieldError(form, name) {
  const errorEl = form.querySelector(`[data-error-for="${name}"]`);
  if (errorEl) errorEl.textContent = '';

  const field = form.elements.namedItem(name);
  if (!field) return;

  if (field instanceof RadioNodeList) {
    for (const el of field) el.removeAttribute('aria-invalid');
  } else {
    field.removeAttribute('aria-invalid');
  }
}

export function validateField(field, rules, context) {
  const name = field.name;
  if (!name) return '';

  if (typeof field.setCustomValidity === 'function') {
    field.setCustomValidity('');
  }

  let message = '';
  if (typeof field.checkValidity === 'function' && !field.checkValidity()) {
    message = getNativeMessage(field);
  }

  if (!message) {
    const fieldRules = rules[name] ?? [];
    for (const rule of fieldRules) {
      const res = rule(field.value, context);
      if (res) {
        message = res;
        if (typeof field.setCustomValidity === 'function') {
          field.setCustomValidity(message);
        }
        break;
      }
    }
  }

  return message;
}

export function renderErrorSummary(summaryEl, errors) {
  if (!errors.length) {
    summaryEl.hidden = true;
    summaryEl.replaceChildren();
    return;
  }

  const heading = document.createElement('h2');
  heading.textContent = `У формі є помилки: ${errors.length}`;

  const list = document.createElement('ul');
  for (const err of errors) {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = `#${err.id}`;
    a.textContent = `${err.label}: ${err.message}`;
    li.append(a);
    list.append(li);
  }

  summaryEl.replaceChildren(heading, list);
  summaryEl.hidden = false;
  summaryEl.tabIndex = -1;
  summaryEl.focus();
}

export function validateForm(form, rules, buildContext, summaryEl) {
  const context = buildContext(form);
  const errors = [];
  const seenGroups = new Set();

  for (const el of Array.from(form.elements)) {
    if (!el.name || el.disabled || el.type === 'submit' || el.type === 'reset' || el.type === 'button') {
      continue;
    }

    if (el.type === 'radio' && el.name === 'category') {
      if (seenGroups.has('category')) continue;
      seenGroups.add('category');
    }

    const msg = validateField(el, rules, context);
    if (msg) {
      showFieldError(form, el.name, msg);
      const labelText = form.querySelector(`label[for="${el.id}"]`)?.textContent?.trim() || el.name;
      errors.push({ id: el.id || el.name, name: el.name, label: labelText, message: msg });
    } else {
      clearFieldError(form, el.name);
    }
  }

  const platformMsg = rules.platforms
    ? rules.platforms.map((fn) => fn('', context)).find(Boolean) ?? ''
    : '';
  if (platformMsg) {
    showFieldError(form, 'platforms', platformMsg);
    errors.push({ id: 'platforms-group', name: 'platforms', label: 'Платформи', message: platformMsg });
  } else if (form.querySelector('[data-error-for="platforms"]')) {
    clearFieldError(form, 'platforms');
  }

  if (summaryEl) renderErrorSummary(summaryEl, errors);
  return errors.length === 0;
}
