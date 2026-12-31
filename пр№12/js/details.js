import { formatDate, formatPrice } from './format.js';
export function renderDetails(result, container) {
    if (result.status === 'not-found') {
        const h1 = document.createElement('h1');
        h1.textContent = 'Позицію не знайдено';
        const p = document.createElement('p');
        p.textContent = `Гру з ідентифікатором «${result.id ?? 'не вказано'}» не знайдено.`;
        const a = document.createElement('a');
        a.href = './index.html';
        a.textContent = 'Повернутися до каталогу';
        container.replaceChildren(h1, p, a);
        return;
    }
    const { item } = result;
    const h1 = document.createElement('h1');
    h1.textContent = item.title;
    const p = document.createElement('p');
    p.textContent = `${item.category} • ${item.platforms.join(' / ')} • ${formatPrice(item.price)} • ${formatDate(item.addedAt)}`;
    const desc = document.createElement('p');
    desc.textContent = item.description;
    container.replaceChildren(h1, p, desc);
}
//# sourceMappingURL=details.js.map