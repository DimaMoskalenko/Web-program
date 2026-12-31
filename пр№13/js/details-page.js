import { GAMES } from './data.js';
import { REVIEWS } from './reviews-data.js';
import { createMockService, readMockOptions } from './mock-service.js';
import { withTimeout } from './latest-request.js';
import { loadDetails } from './details-loader.js';
import { NotFoundError } from './errors.js';
import { requireElement } from './dom.js';
import { createCard } from './card.js';
import { formatDate, formatPrice } from './format.js';
const container = requireElement('[data-details-container]', HTMLElement);
const template = requireElement('#game-card-template', HTMLTemplateElement);
const id = new URLSearchParams(window.location.search).get('id') ?? '';
const service = createMockService(GAMES, REVIEWS, readMockOptions(window.location.search));
async function initDetails() {
    const start = performance.now();
    container.setAttribute('aria-busy', 'true');
    container.textContent = 'Завантаження…';
    const controller = new AbortController();
    const signal = withTimeout(controller.signal, 5000);
    try {
        const data = await loadDetails(service, id, signal);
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
        for (const rel of data.related)
            relatedList.append(createCard(rel, template));
        relatedSection.append(relatedHeading, relatedList);
        container.replaceChildren(title, meta, desc, reviewsSection, relatedSection);
    }
    catch (error) {
        if (error instanceof NotFoundError) {
            const h1 = document.createElement('h1');
            h1.textContent = 'Позицію не знайдено';
            const p = document.createElement('p');
            p.textContent = error.message;
            const a = document.createElement('a');
            a.href = './index.html';
            a.textContent = 'Повернутися до каталогу';
            container.replaceChildren(h1, p, a);
        }
        else {
            const p = document.createElement('p');
            p.textContent = 'Не вдалося завантажити сторінку деталей.';
            container.replaceChildren(p);
            console.error(error);
        }
    }
    finally {
        container.removeAttribute('aria-busy');
        console.log(`Details page loaded in ${Math.round(performance.now() - start)} ms`);
    }
}
void initDetails();
//# sourceMappingURL=details-page.js.map