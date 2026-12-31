import { requireElement } from './dom.js';
import { FEEDBACK_RULES, validateField } from './validators.js';
import { clearFieldError, showFieldError, validateForm } from './form-validation.js';

const form = document.querySelector('[data-feedback-form]');
if (form) {
  const summaryEl = requireElement(document, '[data-feedback-summary]');
  const statusEl = requireElement(document, '[data-feedback-status]');
  form.noValidate = true;

  const shownErrors = new Set();
  const buildContext = (f) => ({
    consent: Boolean(f.elements.namedItem('consent')?.checked)
  });

  form.addEventListener('focusout', (e) => {
    if (!e.target?.name) return;
    const msg = validateField(e.target, FEEDBACK_RULES, buildContext(form));
    if (msg) { shownErrors.add(e.target.name); showFieldError(form, e.target.name, msg); }
    else { shownErrors.delete(e.target.name); clearFieldError(form, e.target.name); }
  });

  form.addEventListener('input', (e) => {
    if (e.target?.name && shownErrors.has(e.target.name)) {
      const msg = validateField(e.target, FEEDBACK_RULES, buildContext(form));
      if (msg) showFieldError(form, e.target.name, msg);
      else { shownErrors.delete(e.target.name); clearFieldError(form, e.target.name); }
    }
  });

  form.addEventListener('change', (e) => {
    if (!e.target?.name) return;
    const msg = validateField(e.target, FEEDBACK_RULES, buildContext(form));
    if (msg) { shownErrors.add(e.target.name); showFieldError(form, e.target.name, msg); }
    else { shownErrors.delete(e.target.name); clearFieldError(form, e.target.name); }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateForm(form, FEEDBACK_RULES, buildContext, summaryEl)) return;
    statusEl.textContent = 'Дякуємо! Відгук успішно перевірено та надіслано.';
    shownErrors.clear();
    form.reset();
  });
}
