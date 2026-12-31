# Модель даних і правила валідації — Варіант 7 (Відеоігри)

| Поле | Вбудовані обмеження (HTML) | Власні правила (JS) |
| :--- | :--- | :--- |
| `title` | `required minlength="2" maxlength="100"` | `validateTrimMinLength(2)`, `validateTitleUnique(items, currentId)` |
| `category` | `required` | Перевірка допустимого значення |
| `platforms` | група чекбоксів у `<fieldset>` | `validateAtLeastOnePlatform` (хоча б 1 платформа) |
| `releaseYear` | `type="number" min="1970" max="2027" step="1"` | `validateReleaseYear(nextYear)` |
| `price` | `type="number" min="1" max="10000" step="0.01" required` | Число > 0 |
| `playtimeHours` | `type="number" min="1" max="500" step="1"` | Порожнє -> `null` |
| `addedAt` | `type="date" required` | `validateNotInFuture(today)` |
| `code` | `pattern="[A-Z]{2}-[0-9]{3}"` | Пояснення формату `VG-007` |
| `inStock` | `type="checkbox"` | Булеве значення (`formData.has('inStock')`) |
| `description` | `required minlength="10" maxlength="1000"` | `validateTrimMinLength(10)` |
