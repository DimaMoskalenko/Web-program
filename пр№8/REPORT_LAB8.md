# Звіт з лабораторної роботи № 8

**Сумський державний університет (СумДУ)**  
**Дисципліна:** Клієнтські технології Web-програмування  
**Лабораторна робота № 8:** Динамічні сторінки на JavaScript: рендер каталогу з даних і обробка дій користувача  
**Варіант:** 7 (Відеоігри)  
**Виконавець:** Москаленко Дмитро, група ін-41\2  
**Викладач:** Шутилєва Ольга Вікторівна  
**Репозиторій:** https://github.com/DimaMoskalenko/Web-program (каталог пр№8, коміт 1e1a734)

## 1. Мета та предметна область
Реалізовано динамічний каталог і сторінку деталей для Варіанта 7 («Відеоігри») на ES-модулях за шаблоном `<template>` без `innerHTML`, без медіазапитів адаптації та без власного збереження стану між перезавантаженнями.

## 2. Теоретичні відомості (власними словами)
- Динамічна сторінка відділяє масив даних (`GAMES`) від шаблону розмітки; для ситуації вимкненого JS додано `<noscript>`.
- ES-модулі ділять відповідальність: точки входу (`main.js`, `details-page.js`) лише знаходять елементи, викликають функції та реєструють обробники.
- Чисті функції (`formatPrice`, `formatDate`, `pluralize`, `buildDetailsUrl`, `findGameById`) не змінюють DOM і аргументи; DOM-функції (`createCard`, `renderCatalog`, `renderGameDetails`) отримують усе через параметри.
- Форматування `Intl` (`NumberFormat`, `DateTimeFormat` з `timeZone: 'UTC'`, `PluralRules('uk-UA')`) забезпечує локалізацію без зсуву дат.
- Делегування на списку через `closest('[data-action]')` обробляє дії «У вибране» та «Показати опис» і оновлює лічильник у `aria-live="polite"`.

## 3. Оновлений словник моделі (`docs/model.md`)
Додано поля `platform`, `playtimeHours`, `imageAlt`, `shortSummary` та вкладений масив `requirements` (`param`, `min`, `recommended`).

## 4. Схема модулів
- `js/data.js` → `GAMES` (8 позицій)
- `js/dom.js` → `requireElement`
- `js/format.js` → `formatPrice`, `formatDate`, `pluralize`, `buildDetailsUrl`
- `js/card.js` → `createCard`
- `js/catalog.js` → `createEmptyState`, `renderCatalog`
- `js/actions.js` → `updateFavoritesCounter`, `createCatalogClickHandler`
- `js/details.js` → `findGameById`, `renderNotFound`, `renderGameDetails`
- `js/main.js` → точка входу каталогу
- `js/details-page.js` → точка входу сторінки деталей

## 5. Перевірка та налагодження
- Усі 9 модулів перевірено на відсутність `innerHTML` / `insertAdjacentHTML`.
- Сервер запущено на `http://localhost:5508` (`index.html`, `details.html?id=g1`, `details.html?id=unknown`).
- Під час налагодження перевірено чисті функції (`pluralize` для 1, 2, 5, 11, 21, 22, 111, `formatDate`, `formatPrice`, `buildDetailsUrl`, `findGameById`).

## 6. Висновки
При переході на REST API без змін залишаються `format.js`, `card.js`, `catalog.js`, `actions.js` і `details.js`.
