# Admin import format

Админка ожидает **набор JSON-файлов** одного сюжета. Проверка и сборка файлов (и в мастере из текста, и при загрузке готового JSON-набора) происходит в браузере, а сохранённый результат уходит на бэкенд (`POST /api/stories`) и оттуда отдаётся всем посетителям сайта через `GET /api/stories` — см. [docs/deployment.md](./deployment.md). Материалы больше не привязаны к браузеру/устройству администратора.

## Обязательные файлы

- `manifest.json`
  - `schemaVersion` должен быть `1`
  - `storyId`, `storyTitle`, `topicId` обязательны
  - `levels[]` должен содержать хотя бы один уровень
  - у каждого уровня обязательны `levelId`, `slug`, `cardTitle`, `cardTeaserRu`, `cardHookEn`, `issueFile`, `lexiconFile`

- `<level>-issue.json`
  - корень файла: объект `Issue`
  - обязательны `masthead`, `tagline`, `issueNo`, `dateLabel`, `section`, `headline`, `standfirst`, `body`
  - `body` — массив абзацев, каждый абзац — массив сегментов
  - сегмент может быть строкой или объектом `phrase`, `grammarBlank`, `wordFormation`

- `<level>-lexicon.json`
  - корень файла: массив секций
  - у секции обязательны `title` и `items`
  - у элемента словаря обязательны `en` и `ru`

## Опциональные файлы

- `<level>-part5.json`
  - `paperLabelEn`, `partLabelEn`, `introRu`, `instructionEn`, `questions`
  - в `options` должны быть все ключи `A`, `B`, `C`, `D`

- `<level>-part6.json`
  - `paperLabelEn`, `partLabelEn`, `introRu`, `instructionEn`, `gaps`, `distractor`
  - `gaps` должен содержать ровно 6 вырезок
  - каждый `paragraphIndex` должен указывать на существующий абзац `issue.body`

- `<level>-part7.json`
  - `paperLabelEn`, `partLabelEn`, `introRu`, `instructionEn`, `sections`, `statements`
  - буквы секций должны быть уникальны и попадать в диапазон `A–E`
  - `statements[].answer` должен ссылаться на существующую секцию

## Замечания

- `topicId` должен совпадать с одной из рубрик из `src/content/magazineTopics.ts`
- `slug` должен быть уникален во всём каталоге
- только один уровень в одном импортируемом сюжете может иметь `pinnedToCover: true`
- встроенные выпуски остаются в коде, а импортированные накладываются поверх них
