const MESSAGES = {
  valueMissing: () => 'Заповніть це поле.',
  tooShort: (field) => `Введіть щонайменше ${field.minLength} символів.`,
  tooLong: (field) => `Введіть не більше ${field.maxLength} символів.`,
  rangeUnderflow: (field) => `Значення має бути не менше ${field.min}.`,
  rangeOverflow: (field) => `Значення має бути не більше ${field.max}.`,
  stepMismatch: (field) => `Значення має відповідати кроку ${field.step}.`,
  typeMismatch: (field) => field.type === 'email'
    ? 'Введіть адресу у форматі name@example.com.'
    : 'Введіть значення у коректному форматі.',
  patternMismatch: (field) => field.dataset.patternMessage || 'Значення не відповідає очікуваному формату.',
  badInput: () => 'Введіть коректне значення.'
};

export function getNativeMessage(field) {
  const failed = Object.keys(MESSAGES).find((key) => field.validity?.[key]);
  return failed ? MESSAGES[failed](field) : '';
}
