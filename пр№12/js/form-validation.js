import { RULES } from './validators.js';
import { getFields } from './form-fields.js';
import { getNativeMessage } from './messages.js';
const RULE_MAP = new Map(Object.entries(RULES));
export function getRules(name) {
    return RULE_MAP.get(name) ?? [];
}
export function showFieldError(form, name, message) {
    const errEl = form.querySelector(`[data-error-for="${name}"]`);
    if (errEl instanceof HTMLElement)
        errEl.textContent = message;
    const field = form.elements.namedItem(name);
    if (field instanceof RadioNodeList) {
        for (const el of field)
            el.setAttribute('aria-invalid', 'true');
    }
    else if (field instanceof Element) {
        field.setAttribute('aria-invalid', 'true');
    }
}
export function clearFieldError(form, name) {
    const errEl = form.querySelector(`[data-error-for="${name}"]`);
    if (errEl instanceof HTMLElement)
        errEl.textContent = '';
    const field = form.elements.namedItem(name);
    if (field instanceof RadioNodeList) {
        for (const el of field)
            el.removeAttribute('aria-invalid');
    }
    else if (field instanceof Element) {
        field.removeAttribute('aria-invalid');
    }
}
export function validateField(field, context) {
    field.setCustomValidity('');
    if (!field.checkValidity())
        return getNativeMessage(field);
    for (const rule of getRules(field.name)) {
        const msg = rule(field.value, context);
        if (msg) {
            field.setCustomValidity(msg);
            return msg;
        }
    }
    return '';
}
export function renderErrorSummary(summaryEl, errors) {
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
export function validateForm(form, buildContext, summaryEl) {
    const context = buildContext(form);
    const errors = [];
    for (const field of getFields(form)) {
        if (!field.name || field.disabled)
            continue;
        const msg = validateField(field, context);
        if (msg) {
            showFieldError(form, field.name, msg);
            const label = form.querySelector(`label[for="${field.id}"]`)?.textContent?.trim() || field.name;
            errors.push({ id: field.id || field.name, label, message: msg });
        }
        else {
            clearFieldError(form, field.name);
        }
    }
    if (context.selectedPlatforms.length === 0) {
        const msg = 'Оберіть щонайменше одну платформу.';
        showFieldError(form, 'platforms', msg);
        errors.push({ id: 'platforms-group', label: 'Платформи', message: msg });
    }
    else {
        clearFieldError(form, 'platforms');
    }
    renderErrorSummary(summaryEl, errors);
    return errors.length === 0;
}
//# sourceMappingURL=form-validation.js.map