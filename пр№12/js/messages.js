export function getNativeMessage(field) {
    const v = field.validity;
    if (v.valueMissing)
        return 'Заповніть це поле.';
    if (v.typeMismatch)
        return field.type === 'email' ? 'Введіть адресу у форматі name@example.com.' : 'Некоректний формат.';
    if (v.patternMismatch)
        return field.dataset.patternMessage || 'Значення не відповідає формату.';
    if (field instanceof HTMLInputElement) {
        if (v.tooShort)
            return `Введіть щонайменше ${field.minLength} символів.`;
        if (v.tooLong)
            return `Введіть не більше ${field.maxLength} символів.`;
        if (v.rangeUnderflow)
            return `Значення має бути не менше ${field.min}.`;
        if (v.rangeOverflow)
            return `Значення має бути не більше ${field.max}.`;
        if (v.stepMismatch)
            return `Значення має відповідати кроку ${field.step}.`;
    }
    else if (field instanceof HTMLTextAreaElement) {
        if (v.tooShort)
            return `Введіть щонайменше ${field.minLength} символів.`;
        if (v.tooLong)
            return `Введіть не більше ${field.maxLength} символів.`;
    }
    if (v.badInput)
        return 'Введіть коректне значення.';
    return '';
}
//# sourceMappingURL=messages.js.map