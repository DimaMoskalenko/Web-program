export function normalize(text) {
  return String(text ?? '').trim().toLocaleLowerCase('uk-UA');
}
