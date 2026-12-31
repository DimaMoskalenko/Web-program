import { normalize } from './collection.js';
export function validateTrimmedLength(min) {
    return (value) => (normalize(value).length < min ? `Мінімум ${min} символів.` : '');
}
export function validateTitleUnique(value, context) {
    const needle = normalize(value);
    if (!needle)
        return '';
    return context.items.some((item) => item.id !== context.currentId && normalize(item.title) === needle)
        ? 'Назва вже існує.'
        : '';
}
export function validateNotInFuture(value, context) {
    return value && value > context.today ? 'Дата не може бути в майбутньому.' : '';
}
export const RULES = {
    title: [validateTrimmedLength(2), validateTitleUnique],
    addedAt: [validateNotInFuture],
    description: [validateTrimmedLength(10)],
};
//# sourceMappingURL=validators.js.map