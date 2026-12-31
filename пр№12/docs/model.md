# Модель даних — ЛР№12 (Варіант 7: Відеоігри)

| Поле | Тип TypeScript | Примітка |
| :--- | :--- | :--- |
| `id` | `readonly string` | Ідентифікатор гри |
| `title` | `string` | Назва (`2..100` після `trim`) |
| `category` | `string` | Категорія |
| `platforms` | `readonly Platform[]` | `PC`, `PS5`, `Xbox`, `Switch` |
| `releaseYear` | `number` | `1970..(рік+1)` |
| `price` | `number` | `> 0` |
| `hoursToBeat` | `number \| null` | Години або `null` |
| `addedAt` | `string` | `РРРР-ММ-ДД` |
| `description` | `string` | Опис (`>= 10` після `trim`) |
| `inStock` | `boolean` | `data.has('inStock')` |
| `imageAlt` | `string` | Alt обкладинки |
| `requirements` | `readonly Requirement[]` | Вкладений масив |
