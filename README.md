# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
Структура:
src— весь код приложения
src/newspaper — “движок газеты”: вёрстка статьи, карточки на главной, словарь, таймер чтения, полоска уровней, экзаменационные блоки Part 1–7, футер и общие UI-компоненты.
src/content — данные. Здесь лежат сами тексты выпусков, словари, рубрики, уровни чтения и каталог всех материалов.
src/content/stories — метаданные конкретных сюжетов.

## API

Новая папка server/ в этом же репозитории, зависимости — в корневом package.json (отдельный workspace не нужен: src/ их не импортирует, во frontend-бандл не попадут).
Запуск через уже имеющийся tsx (и в dev, и в проде — tsx server/src/index.ts), без отдельного шага сборки сервера.
tsconfig.node.json (уже Node-таргетированный, уже используется для vite.config.ts/scripts/**/*.ts) — просто добавить server/**/*.ts в include.
Хранилище: server/data/stories/<storyId>.json — один файл на ImportedStoryRecord (тип уже существует в src/types/importedStory.ts), запись через tmp-файл + rename. Папка server/data/ — в .gitignore.
Авторизация: один админ. Пароль — только на сервере, в .env (гитигнор), хешированный через встроенный node:crypto.scrypt (без нативных зависимостей типа bcrypt). Сессия — случайный токен в httpOnly; sameSite=lax куке, хранится в памяти процесса (Map). CSRF отдельно не закрываем — sameSite=lax уже не пускает куку на кросс-сайтовые POST/DELETE, а CORS не настроен ни на один чужой origin.
API:
POST /api/admin/login, POST /api/admin/logout, GET /api/admin/session
GET /api/stories — публично, отдаёт все сохранённые сюжеты (то, что раньше читалось из localStorage)
POST /api/stories — только с валидной сессией, сохраняет уже готовый ImportedStoryRecord
DELETE /api/stories/:storyId — только с валидной сессией
Валидация на сервере — лёгкая, «конверт», не полная переproверка контента: вся логика сборки/валидации текста (guidedStoryBuilder.ts, importStoryBundle.ts) остаётся клиентской и без изменений, она уже готовит валидный ImportedStoryRecord в браузере. Сервер отдельно проверяет, что storyId матчится ^[a-zA-Z0-9_-]{1,128}$ (иначе он идёт в путь файла — иначе возможен path traversal через ../../ в ручном JSON-аплоаде).
Dev: прокси /api → бэкенд через vite.config.ts (server.proxy), чтобы fetch('/api/...') работал одинаково в dev и в проде без хардкода адреса.
Прод: Node-процесс за Nginx на VPS — Nginx отдаёт dist/ статикой и проксирует /api/* на Node. Короткая инструкция в docs/deployment.md.
vite-plugin-singlefile не трогаем — оффлайн-режим (file://) у встроенной статьи Venice Biennale продолжит работать, просто админка/подгружаемые сюжеты в нём ожидаемо не подгрузятся (fetch с file:// не работает) — это надо аккуратно обработать как штатный кейс (см. ниже), не как краш.