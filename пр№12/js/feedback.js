import { requireElement } from './dom.js';
import { validateForm } from './form-validation.js';
const form = document.querySelector('[data-feedback-form]');
if (form instanceof HTMLFormElement) {
    const summary = requireElement('[data-feedback-summary]', HTMLElement);
    const status = requireElement('[data-feedback-status]', HTMLElement);
    form.noValidate = true;
    const buildContext = () => ({
        items: [],
        currentId: null,
        today: new Date().toISOString().slice(0, 10),
        maxYear: new Date().getFullYear() + 1,
        selectedPlatforms: ['PC'],
    });
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!validateForm(form, buildContext, summary))
            return;
        status.textContent = 'Дякуємо! Відгук перевірено та надіслано.';
        form.reset();
    });
}
//# sourceMappingURL=feedback.js.map