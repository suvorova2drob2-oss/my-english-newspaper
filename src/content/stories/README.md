# Новые материалы (одинаковый движок и дизайн)

Интерфейс газеты, вкладки уровней, режим экзамена (Part 1–7), словарь и вёрстка **не зависят** от темы статьи. Вы добавляете только **данные**: тип `Issue`, строки каталога и опционально бандлы Reading Part 5/6/7.

## Контракт

| Слой | Назначение | Где задаётся |
|------|------------|--------------|
| Оркестрация | slug, рубрика, карточка на главной, «три уровня одной статьи» | `stories/<story-id>/catalogEntries.ts` |
| Текст | `headline`, `standfirst`, `body` (сегменты + `phrase`, `grammarBlank`, `clozeQuiz`, `wordFormation`) | `src/content/<имя>*.ts` |
| Словарь в боковой панели | Секции под уровень сложности | рядом с выпуском: `*Lexicon*.ts` |
| Reading Part 5/6/7 | Отдельные бандлы под **тот же** `issue.body` | `stories/<story-id>/cpe*Part*.ts` |
| Оглавление сайта | Одна строка импорта | `src/content/issuesCatalog.ts` → массив `ISSUES_CATALOG` |

Механика:

- **Part 1** (лексический MCQ) включается автоматически, если в `body` есть сегменты-фразы с полем `clozeQuiz`.
- **Part 2** и **Part 3** — если есть `grammarBlank` и `wordFormation`.
- **Parts 5–7** — только если в `catalogEntries` переданы `cpeExamPart5` / `cpeExamPart6` / `cpeExamPart7`. Без них блоки не показываются.

Дизайн: `src/newspaper/*` и `newspaper.css` — **не копируются** на новый материал.

## Как добавить сюжет (копирование эталона)

1. Скопируйте папку `venice-biennale-2026` → `src/content/stories/<ваш-story-id>/`.
2. Переимпортируйте в `catalogEntries.ts` **свои** файлы выпуска и лексикона (пути к `../../myArticleElite.ts` и т.д.).
3. Вынесите тела статей в `src/content/` (как сейчас `veniceBiennaleDemo.ts` / `Intermediate` / `Elementary`): структура `Issue`, не JSX.
4. Задайте одну строку **`readingVariantGroup`** для всех трёх уровней одной истории (`slug` разные).
5. В **`issuesCatalog.ts`** добавьте в массив: `...yourStoryCatalogEntries`.
6. Ровно **одна** карточка в каталоге с `pinnedToCover: true` (герой обложки).
7. При необходимости добавьте `topicId` в `magazineTopics.ts`.

Подсказки по разметке `body` и неймингу — правило Cursor `.cursor/rules/study-newspaper-content.mdc`. См. **`docs/stability.md`**. Перед коммитом: **`npm run verify`** (= типы + проверка Venice Part 6 + сборка); только типы: **`npm run typecheck`**.

## Что говорить ассистенту при следующей статье

Достаточно одной фразы вида:

- «Добавь новый сюжет **`<story-id>`**: три уровня, эталон как `venice-biennale-2026`; тексты положить в `src/content/`, каталог — `stories/<story-id>/catalogEntries.ts`, подключить в `issuesCatalog.ts`.»

Язык статей и лексики — любой; **типы и поля каталога** должны совпадать с `src/content/catalog/types.ts`.
