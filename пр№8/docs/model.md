# Словник моделі даних — Варіант 7 (Відеоігри)

| Поле | Тип | Опис |
| :--- | :--- | :--- |
| `id` | `string` | Унікальний ідентифікатор гри |
| `title` | `string` | Назва гри |
| `category` | `string` | Жанр / категорія |
| `platform` | `string` | Платформа |
| `price` | `number` | Ціна в UAH |
| `playtimeHours` | `number \| null` | Орієнтовний час проходження |
| `addedAt` | `string` | Дата додавання (`РРРР-ММ-ДД`) |
| `inStock` | `boolean` | Наявність |
| `image` | `string` | Шлях до зображення |
| `imageAlt` | `string` | Альтернативний текст зображення |
| `shortSummary` | `string` | Короткий опис картки |
| `description` | `string` | Повний опис |
| `requirements` | `Array<object>` | Таблиця системних вимог (`param`, `min`, `recommended`) |
