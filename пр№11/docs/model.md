# Модель даних — ЛР№11 (Варіант 7: Відеоігри)

| Поле | Тип TypeScript | Опис |
| :--- | :--- | :--- |
| `id` | `readonly string` | Ідентифікатор гри |
| `title` | `string` | Назва гри |
| `category` | `string` | Категорія |
| `platforms` | `readonly Platform[]` | Платформи (`PC`, `PS5`, `Xbox`, `Switch`) |
| `releaseYear` | `number` | Рік випуску |
| `price` | `number` | Ціна |
| `hoursToBeat` | `number \| null` | Час проходження або `null` |
| `addedAt` | `string` | Дата додавання (`РРРР-ММ-ДД`) |
| `description` | `string` | Опис |
| `inStock` | `boolean` | Наявність |
| `imageAlt` | `string` | Alt обкладинки |
| `requirements` | `readonly Requirement[]` | Системні вимоги |
