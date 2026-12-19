# Енциклопедія персонажів

[![CI/CD](https://github.com/Roma56533/rick-morty-encyclopedia/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/Roma56533/rick-morty-encyclopedia/actions/workflows/ci-cd.yml)

Екзаменаційний проєкт. Застосунок показує персонажів з Rick and Morty API, можна шукати за ім'ям, фільтрувати за статусом і гортати сторінки.

Сайт: https://Roma56533.github.io/rick-morty-encyclopedia/

## Як запустити

```
npm install
npm run dev
```

Тести:

```
npm run test:run
```

Ще є `npm run lint` і `npm run build`.

## Що використано

React + Vite, для тестів Vitest і React Testing Library. Деплой на GitHub Pages через GitHub Actions.

## Структура

- `src/api/characters.js` - запити до API
- `src/hooks/useCharacters.js` - завантаження даних, повтор запиту
- `src/components/` - картка, список, пошук, пагінація
- `src/utils/` - buildQuery, formatStatus, getPageRange

## CI/CD

При push або pull request у main запускається перевірка: lint, тести, збірка. Якщо все пройшло і це push у main, сайт публікується на GitHub Pages. Для PR деплою немає.