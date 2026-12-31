export function requireElement(root, selector) {
  const element = root.querySelector(selector);
  if (!element) {
    throw new Error(`Обов'язковий елемент не знайдено: ${selector}`);
  }
  return element;
}
