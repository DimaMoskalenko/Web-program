import { normalize } from './collection.js';
export function createHighlightedText(text, query) {
  const needle = normalize(query);
  const source = String(text ?? '');
  if (!needle) return [source];
  const idx = source.toLocaleLowerCase('uk-UA').indexOf(needle);
  if (idx === -1) return [source];
  const mark = document.createElement('mark');
  mark.textContent = source.slice(idx, idx + needle.length);
  return [source.slice(0, idx), mark, source.slice(idx + needle.length)];
}
