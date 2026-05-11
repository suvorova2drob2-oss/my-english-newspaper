# Стабильность и отсутствие «подвисаний»

## Архитектура и проверки

- Подсчёт активных частей CPE: `getCpeExamPackMeta` в `src/lib/cpeExamPack.ts`.
- **Part 6 ↔ текст:** `npm run validate` (скрипт `scripts/validateVenicePart6.ts`) — до сборки проверяется, что каждая вырезка Part 6 есть в `veniceBiennaleDemo.body`. Входит в **`npm run verify`**.
- **Рантайм Part 6:** `CpeExamPart6ErrorBoundary` — при рассинхроне сообщение вместо падения всего экрана.
- **`useMemo` в Part 6:** зависимости только от `body` и бандла; не раздувать deps без нужды.
- **Серия чтения:** если браузер не даёт писать в `localStorage`, под трекером показывается предупреждение (приватное окно и т.п.).

## Команды

- `npm run dev` — верстка.
- `npm run typecheck` — только TypeScript (быстро при правках текста).
- `npm run validate` — согласованность Venice Part 6 и тела статьи.
- `npm run verify` — типы + validate + production-сборка перед коммитом.

## Среда (Windows / агенты)

- Первый запуск `npx` может долго ждать сеть — это не обязательно ошибка приложения.
- Странности Vite: удалить `node_modules/.vite`.

## Новые статьи

Добавив второй материал с своим Part 6, скопируйте шаблон `scripts/validateVenicePart6.ts` под новый бандл или обобщите один скрипт под несколько историй.

Контракт данных — `src/content/catalog/types.ts`; гид по материалам — `src/content/stories/README.md`.
