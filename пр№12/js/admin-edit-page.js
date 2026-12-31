import { GAMES } from './data.js';
import { lookupItem } from './collection.js';
import { requireElement } from './dom.js';
import { createCard } from './card.js';
import { validateForm } from './form-validation.js';
import { fillForm, formDataToItem } from './form-data.js';
const container = requireElement('[data-edit-container]', HTMLElement);
const id = new URLSearchParams(window.location.search).get('id');
const found = lookupItem(GAMES, id);
if (found.status === 'not-found') {
    const h1 = document.createElement('h1');
    h1.textContent = 'Позицію не знайдено';
    const a = document.createElement('a');
    a.href = './admin.html';
    a.textContent = 'Повернутися до адміністрування';
    container.replaceChildren(h1, a);
}
else {
    const form = requireElement('[data-edit-form]', HTMLFormElement, container);
    const summary = requireElement('[data-error-summary]', HTMLElement, container);
    const previewCard = requireElement('[data-preview-card]', HTMLElement, container);
    const previewJson = requireElement('[data-preview-json]', HTMLElement, container);
    const template = requireElement('#game-card-template', HTMLTemplateElement);
    form.noValidate = true;
    fillForm(form, found.item);
    const buildContext = (f) => {
        const fd = new FormData(f);
        const selectedPlatforms = fd.getAll('platforms').filter((v) => typeof v === 'string');
        return {
            items: GAMES,
            currentId: found.item.id,
            today: new Date().toISOString().slice(0, 10),
            maxYear: new Date().getFullYear() + 1,
            selectedPlatforms,
        };
    };
    form.addEventListener('reset', (e) => {
        e.preventDefault();
        fillForm(form, found.item);
    });
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!validateForm(form, buildContext, summary))
            return;
        const parsed = formDataToItem(new FormData(form));
        if (!parsed.ok)
            return;
        previewCard.replaceChildren(createCard({ id: found.item.id, ...parsed.item }, template));
        previewJson.textContent = JSON.stringify(parsed.item, null, 2);
    });
}
//# sourceMappingURL=admin-edit-page.js.map