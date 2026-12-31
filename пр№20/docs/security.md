# Аналіз безпеки клієнта — Каталог відеоігор (Варіант 7)

## 1. Джерела даних ззовні

- API / seed-дані, URL-параметри, `localStorage`, форми користувача, посилання магазинів.

## 2. CSP та аудит Lighthouse

- Плагін `contentSecurityPolicy` (`apply: build`, `order: post`) додає `<meta http-equiv="Content-Security-Policy">` із `sha256`-хешами.
- Зауваження Lighthouse: `unsafe-inline` свідомо відхилено; перенесення у HTTP-заголовок неможливе на GitHub Pages.
