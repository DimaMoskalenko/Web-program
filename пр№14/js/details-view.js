import { createCard } from './card.js';
import { formatDate, formatPrice } from './format.js';
export function renderDetailsState(view, state) {
    switch (state.status) {
        case 'loading': {
            view.container.setAttribute('aria-busy', 'true');
            view.container.textContent = 'Завантаження…';
            break;
        }
        case 'empty': {
            view.container.removeAttribute('aria-busy');
            const h1 = document.createElement('h1');
            h1.textContent = 'Позицію не знайдено';
            const a = document.createElement('a');
            a.href = './index.html';
            a.textContent = 'Повернутися до каталогу';
            view.container.replaceChildren(h1, a);
            break;
        }
        case 'error': {
            view.container.removeAttribute('aria-busy');
            const box = document.createElement('section');
            box.className = 'state-box state-box--error';
            box.setAttribute('role', 'alert');
            const p = document.createElement('p');
            p.textContent = state.message;
            box.append(p);
            if (state.canRetry) {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.textContent = 'Спробувати ще раз';
                btn.addEventListener('click', () => view.onRetry());
                box.append(btn);
            }
            else {
                const a = document.createElement('a');
                a.href = './index.html';
                a.textContent = 'Повернутися до каталогу';
                box.append(a);
            }
            view.container.replaceChildren(box);
            break;
        }
        case 'success': {
            view.container.removeAttribute('aria-busy');
            const data = state.data;
            const title = document.createElement('h1');
            title.textContent = data.item.title;
            const meta = document.createElement('p');
            meta.textContent = `${data.item.category} • ${data.item.platforms.join(' / ')} • ${formatPrice(data.item.price)} • ${formatDate(data.item.addedAt)}`;
            const desc = document.createElement('p');
            desc.textContent = data.item.description;
            const reviewsSection = document.createElement('section');
            const reviewsHeading = document.createElement('h2');
            reviewsHeading.textContent = 'Відгуки гравців';
            reviewsSection.append(reviewsHeading);
            if (data.reviews === null) {
                const p = document.createElement('p');
                p.textContent = 'Відгуки тимчасово недоступні';
                reviewsSection.append(p);
            }
            else if (data.reviews.length === 0) {
                const p = document.createElement('p');
                p.textContent = 'Відгуків поки немає';
                reviewsSection.append(p);
            }
            else {
                const ul = document.createElement('ul');
                for (const rev of data.reviews) {
                    const li = document.createElement('li');
                    li.textContent = `${rev.author} (${rev.rating}/5): ${rev.comment}`;
                    ul.append(li);
                }
                reviewsSection.append(ul);
            }
            const relatedSection = document.createElement('section');
            const relatedHeading = document.createElement('h2');
            relatedHeading.textContent = 'Схожі позиції';
            const relatedList = document.createElement('ul');
            relatedList.className = 'catalog-list';
            for (const rel of data.related)
                relatedList.append(createCard(rel, view.template));
            relatedSection.append(relatedHeading, relatedList);
            view.container.replaceChildren(title, meta, desc, reviewsSection, relatedSection);
            break;
        }
        default: {
            const _exhaustive = state;
            void _exhaustive;
        }
    }
}
//# sourceMappingURL=details-view.js.map