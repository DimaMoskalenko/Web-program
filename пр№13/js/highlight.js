import { normalize } from './collection.js';
export function createHighlightedText(text, query) {
    const needle = normalize(query);
    if (!needle)
        return [text];
    const idx = text.toLocaleLowerCase('uk-UA').indexOf(needle);
    if (idx === -1)
        return [text];
    const mark = document.createElement('mark');
    mark.textContent = text.slice(idx, idx + needle.length);
    return [text.slice(0, idx), mark, text.slice(idx + needle.length)];
}
//# sourceMappingURL=highlight.js.map