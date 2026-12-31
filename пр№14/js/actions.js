import { pluralize } from './format.js';
export const CARD_ACTIONS = ['favorite', 'toggle-description', 'mark-completed'];
export function isCardAction(value) {
    return CARD_ACTIONS.some((action) => action === value);
}
function toggleFavorite(button, counter, state) {
    const next = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(next));
    button.textContent = next ? 'У вибраному' : 'У вибране';
    state.count += next ? 1 : -1;
    counter.textContent = `У вибраному ${state.count} ${pluralize(state.count, { one: 'гра', few: 'гри', many: 'ігор', other: 'ігор' })}`;
}
function toggleDescription(button, card) {
    const desc = card.querySelector('.game-card__description');
    if (!(desc instanceof HTMLElement))
        return;
    const next = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(next));
    button.textContent = next ? 'Сховати опис' : 'Показати опис';
    desc.hidden = !next;
}
function markCompleted(button) {
    const next = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(next));
    button.textContent = next ? 'Пройдено' : 'Позначити пройденою';
}
function runAction(action, button, card, counter, state) {
    switch (action) {
        case 'favorite':
            toggleFavorite(button, counter, state);
            break;
        case 'toggle-description':
            toggleDescription(button, card);
            break;
        case 'mark-completed':
            markCompleted(button);
            break;
        default: {
            const unreachable = action;
            throw new Error(`Невідома дія ${String(unreachable)}`);
        }
    }
}
export function createCatalogClickHandler(list, counter, onResetFilters) {
    const state = { count: 0 };
    counter.textContent = 'У вибраному 0 ігор';
    return (event) => {
        if (!(event.target instanceof Element))
            return;
        const button = event.target.closest('[data-action]');
        if (!(button instanceof HTMLButtonElement))
            return;
        if (!list.contains(button))
            return;
        if (button.dataset.action === 'reset-filters') {
            onResetFilters();
            return;
        }
        const card = button.closest('.game-card');
        const action = button.dataset.action;
        if (card === null || !isCardAction(action))
            return;
        runAction(action, button, card, counter, state);
    };
}
//# sourceMappingURL=actions.js.map