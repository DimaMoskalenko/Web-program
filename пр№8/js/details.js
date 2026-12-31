import { formatDate, formatPrice } from './format.js';

export function findGameById(items, id) {
  if (!id) return null;
  return items.find((item) => item.id === id) ?? null;
}

export function renderNotFound(container, catalogHref = './index.html') {
  const article = document.createElement('article');
  article.className = 'details-grid__full';

  const heading = document.createElement('h1');
  heading.textContent = 'Позицію не знайдено';

  const text = document.createElement('p');
  text.textContent = 'Запитана гра відсутня або в адресі не вказано коректний параметр id.';

  const link = document.createElement('a');
  link.href = catalogHref;
  link.textContent = 'Повернутися до каталогу';

  article.append(heading, text, link);
  container.replaceChildren(article);
}

export function renderGameDetails(game, container) {
  const wrapper = document.createElement('article');
  wrapper.className = 'details-grid';

  const media = document.createElement('img');
  media.src = game.image;
  media.alt = game.imageAlt;
  media.className = 'game-card__media';

  const info = document.createElement('section');
  const title = document.createElement('h1');
  title.textContent = game.title;

  const dl = document.createElement('dl');
  dl.className = 'specs-grid';

  const rows = [
    ['Категорія', game.category],
    ['Платформа', game.platform],
    ['Ціна', formatPrice(game.price)],
    ['Час проходження', game.playtimeHours ? `${game.playtimeHours} год` : 'Не вказано'],
    ['Дата додавання', formatDate(game.addedAt)],
    ['Статус', game.inStock ? 'В наявності' : 'Недоступно']
  ];

  for (const [label, value] of rows) {
    const dt = document.createElement('dt');
    dt.textContent = label;
    const dd = document.createElement('dd');
    dd.textContent = value;
    dl.append(dt, dd);
  }

  const descHeading = document.createElement('h2');
  descHeading.textContent = 'Опис';
  const desc = document.createElement('p');
  desc.textContent = game.description;

  info.append(title, dl, descHeading, desc);

  const reqSection = document.createElement('section');
  reqSection.className = 'details-grid__full';
  const reqHeading = document.createElement('h2');
  reqHeading.textContent = 'Системні вимоги';

  const table = document.createElement('table');
  const thead = document.createElement('thead');
  const headRow = document.createElement('tr');
  for (const col of ['Параметр', 'Мінімальні', 'Рекомендовані']) {
    const th = document.createElement('th');
    th.scope = 'col';
    th.textContent = col;
    headRow.append(th);
  }
  thead.append(headRow);

  const tbody = document.createElement('tbody');
  for (const req of game.requirements ?? []) {
    const tr = document.createElement('tr');
    const th = document.createElement('th');
    th.scope = 'row';
    th.textContent = req.param;

    const tdMin = document.createElement('td');
    tdMin.textContent = req.min;

    const tdRec = document.createElement('td');
    tdRec.textContent = req.recommended;

    tr.append(th, tdMin, tdRec);
    tbody.append(tr);
  }

  table.append(thead, tbody);
  reqSection.append(reqHeading, table);

  wrapper.append(media, info, reqSection);
  container.replaceChildren(wrapper);
}
