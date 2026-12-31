const priceFormatter = new Intl.NumberFormat('uk-UA', { style: 'currency', currency: 'UAH', maximumFractionDigits: 0 });
const dateFormatter = new Intl.DateTimeFormat('uk-UA', { dateStyle: 'long', timeZone: 'UTC' });
const pluralRules = new Intl.PluralRules('uk-UA');
export function formatPrice(amount) { return priceFormatter.format(amount); }
export function formatDate(isoDate) { return dateFormatter.format(new Date(`${isoDate}T00:00:00Z`)); }
export function pluralize(count, forms) {
    const rule = pluralRules.select(count);
    switch (rule) {
        case 'one':
        case 'few':
        case 'many':
            return forms[rule];
        default:
            return forms.other;
    }
}
export function platformLabel(platform) {
    switch (platform) {
        case 'PC': return 'ПК';
        case 'PS5': return 'PlayStation 5';
        case 'Xbox': return 'Xbox Series X|S';
        case 'Switch': return 'Nintendo Switch';
        default: {
            const _exhaustive = platform;
            return _exhaustive;
        }
    }
}
//# sourceMappingURL=format.js.map