import { MAGAZINE_TOPICS } from '../content/magazineTopics'
import { CPE_PART7_SECTION_LETTERS, type CpeExamPart7Bundle } from '../types/cpeExamPart7'
import { READING_LEVEL_ORDER, type ReadingLevelId } from '../content/readingLevels'
import type { CatalogEntry } from '../content/catalog/types'
import type { CpeExamPart5Bundle } from '../types/cpeExamPart5'
import type { CpeExamPart6Bundle } from '../types/cpeExamPart6'
import type { ImportedStoryLevelManifest, ImportedStoryManifest, ImportedStoryRecord } from '../types/importedStory'
import type { Issue, Segment } from '../types/issue'
import type { LexiconSection } from '../types/lexicon'
import { getAllCatalogEntries } from '../content/issuesCatalog'
import { loadImportedStories } from './importedStoriesStorage'

type JsonFile = {
  name: string
  json: unknown
}

type ParseContext = {
  errors: string[]
}

type RussianSummaryBlock = NonNullable<Issue['russianSummary']>['blocks'][number]
type LexiconItem = LexiconSection['items'][number]

export type StoryImportRequirement = {
  fileName: string
  required: boolean
  description: string
  requirements: string[]
}

export const STORY_IMPORT_REQUIREMENTS: StoryImportRequirement[] = [
  {
    fileName: 'manifest.json',
    required: true,
    description: 'Главный файл набора: описывает сюжет, уровни и имена остальных файлов.',
    requirements: [
      'Поле `schemaVersion` должно быть равно `1`.',
      'Поля `storyId`, `storyTitle` и `topicId` обязательны.',
      'В `levels[]` должен быть минимум один уровень с уникальными `levelId` и `slug`.',
      'Каждый уровень обязан ссылаться на существующие `issueFile` и `lexiconFile`.',
    ],
  },
  {
    fileName: '<level>-issue.json',
    required: true,
    description: 'Основной текст выпуска уровня `elite`, `intermediate` или `elementary`.',
    requirements: [
      'Должны быть `masthead`, `tagline`, `issueNo`, `dateLabel`, `section`, `headline`, `standfirst`, `body`.',
      '`body` — массив абзацев; каждый абзац — массив сегментов.',
      'Сегмент может быть строкой или объектом `phrase`, `grammarBlank`, `wordFormation`.',
      'Если есть `russianSummary`, у него нужны `title` и массив `blocks`.',
    ],
  },
  {
    fileName: '<level>-lexicon.json',
    required: true,
    description: 'Боковой словарь конкретного уровня.',
    requirements: [
      'Корень файла — массив секций.',
      'У каждой секции нужны `title` и `items`.',
      'Каждый элемент словаря обязан содержать `en` и `ru`.',
    ],
  },
  {
    fileName: '<level>-part5.json',
    required: false,
    description: 'Опциональный Reading Part 5: вопросы с вариантами A–D.',
    requirements: [
      'Нужны `paperLabelEn`, `partLabelEn`, `introRu`, `instructionEn`, `questions`.',
      'У каждого вопроса должен быть `correct` со значением `A`, `B`, `C` или `D`.',
      'В `options` обязаны присутствовать все ключи `A`, `B`, `C`, `D`.',
    ],
  },
  {
    fileName: '<level>-part6.json',
    required: false,
    description: 'Опциональный Reading Part 6: шесть вырезок и один distractor.',
    requirements: [
      'Нужны `paperLabelEn`, `partLabelEn`, `introRu`, `instructionEn`, `gaps`, `distractor`.',
      'В `gaps` должно быть ровно 6 элементов.',
      'Каждый `paragraphIndex` должен указывать на существующий абзац `body` этого же уровня.',
    ],
  },
  {
    fileName: '<level>-part7.json',
    required: false,
    description: 'Опциональный Reading Part 7: секции A–E и statements.',
    requirements: [
      'Нужны `paperLabelEn`, `partLabelEn`, `introRu`, `instructionEn`, `sections`, `statements`.',
      'У секций должны быть уникальные буквы из диапазона `A–E`.',
      'У `statements[].answer` должна быть буква реально существующей секции.',
    ],
  },
]

export const STORY_IMPORT_TEMPLATE_FILES = [
  {
    fileName: 'manifest.json',
    data: {
      schemaVersion: 1,
      storyId: 'city-night-markets-2026',
      storyTitle: 'City Night Markets 2026',
      topicId: 'lifestyle',
      levels: [
        {
          levelId: 'elite',
          slug: 'city-night-markets-2026',
          cardTitle: 'Night markets are becoming the new cultural salons',
          cardTeaserRu:
            'Тизер для карточки Elite на главной. Кратко объясняет, зачем открывать выпуск.',
          cardHookEn:
            'A sharp, magazine-style hook in English for the same card.',
          issueFile: 'elite-issue.json',
          lexiconFile: 'elite-lexicon.json',
          pinnedToCover: true,
          cpeExamPart5File: 'elite-part5.json',
          cpeExamPart6File: 'elite-part6.json',
          cpeExamPart7File: 'elite-part7.json',
        },
        {
          levelId: 'intermediate',
          slug: 'city-night-markets-2026-intermediate',
          cardTitle: 'Why city night markets are changing',
          cardTeaserRu:
            'Упрощённый B1–B2 вариант того же материала для главной.',
          cardHookEn: 'Clearer English, same story, easier rhythm.',
          issueFile: 'intermediate-issue.json',
          lexiconFile: 'intermediate-lexicon.json',
        },
        {
          levelId: 'elementary',
          slug: 'city-night-markets-2026-elementary',
          cardTitle: 'Night Markets (Easy Version)',
          cardTeaserRu:
            'Самый простой вариант: короткие фразы и, при желании, русская сводка.',
          cardHookEn: 'Short sentences, gentle vocabulary, same topic.',
          issueFile: 'elementary-issue.json',
          lexiconFile: 'elementary-lexicon.json',
        },
      ],
    },
  },
  {
    fileName: 'elite-issue.json',
    data: {
      masthead: 'The Study Herald',
      tagline: 'English by reading',
      issueNo: 2,
      dateLabel: 'July 2026',
      section: 'Culture',
      headline: 'Night markets are becoming the new cultural salons',
      standfirst:
        'A short standfirst in English that introduces the idea of the article.',
      body: [
        [
          'Plain text works as a normal segment. ',
          {
            phrase: 'Clickable phrase',
            ru: 'Русская подсказка по клику',
            note: 'Необязательное примечание',
          },
          ' Continue the paragraph with more text.',
        ],
      ],
    },
  },
  {
    fileName: 'elite-lexicon.json',
    data: [
      {
        title: 'Core vocabulary',
        items: [
          { en: 'night market', ru: 'ночной рынок' },
          { en: 'vendors', ru: 'продавцы' },
        ],
      },
    ],
  },
]

type ParseImportedStoryResult =
  | { ok: true; record: ImportedStoryRecord; warnings: string[] }
  | { ok: false; errors: string[]; warnings: string[] }

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0
}

function normalizeFileName(name: string): string {
  return name.trim()
}

function isTopicId(value: string): value is (typeof MAGAZINE_TOPICS)[number]['id'] {
  return MAGAZINE_TOPICS.some((topic) => topic.id === value)
}

function isReadingLevelId(value: string): value is ReadingLevelId {
  return READING_LEVEL_ORDER.includes(value as ReadingLevelId)
}

function isPart7Letter(
  value: string,
): value is (typeof CPE_PART7_SECTION_LETTERS)[number] {
  return CPE_PART7_SECTION_LETTERS.includes(
    value as (typeof CPE_PART7_SECTION_LETTERS)[number],
  )
}

function readString(
  obj: Record<string, unknown>,
  key: string,
  path: string,
  ctx: ParseContext,
): string {
  const value = obj[key]
  if (!isNonEmptyString(value)) {
    ctx.errors.push(`${path}.${key}: ожидается непустая строка`)
    return ''
  }
  return value.trim()
}

function readOptionalString(
  obj: Record<string, unknown>,
  key: string,
  path: string,
  ctx: ParseContext,
): string | undefined {
  const value = obj[key]
  if (value === undefined) return undefined
  if (!isNonEmptyString(value)) {
    ctx.errors.push(`${path}.${key}: ожидается строка`)
    return undefined
  }
  return value.trim()
}

function readBoolean(
  obj: Record<string, unknown>,
  key: string,
  path: string,
  ctx: ParseContext,
): boolean | undefined {
  const value = obj[key]
  if (value === undefined) return undefined
  if (typeof value !== 'boolean') {
    ctx.errors.push(`${path}.${key}: ожидается boolean`)
    return undefined
  }
  return value
}

function readInteger(
  obj: Record<string, unknown>,
  key: string,
  path: string,
  ctx: ParseContext,
): number {
  const value = obj[key]
  if (typeof value !== 'number' || !Number.isInteger(value)) {
    ctx.errors.push(`${path}.${key}: ожидается целое число`)
    return 0
  }
  return value
}

function readStringArray(
  value: unknown,
  path: string,
  ctx: ParseContext,
): string[] {
  if (!Array.isArray(value) || value.length === 0) {
    ctx.errors.push(`${path}: ожидается непустой массив строк`)
    return []
  }

  const arr = value.map((item, index) => {
    if (!isNonEmptyString(item)) {
      ctx.errors.push(`${path}[${index}]: ожидается непустая строка`)
      return ''
    }
    return item.trim()
  })

  return arr.filter((item) => item.length > 0)
}

function parseSegment(
  value: unknown,
  path: string,
  ctx: ParseContext,
): Segment | null {
  if (typeof value === 'string') return value
  if (!isObject(value)) {
    ctx.errors.push(`${path}: сегмент должен быть строкой или объектом`)
    return null
  }

  const discriminants = [
    'phrase' in value,
    'grammarBlank' in value,
    'wordFormation' in value,
  ].filter(Boolean).length

  if (discriminants !== 1) {
    ctx.errors.push(
      `${path}: сегмент должен иметь ровно один тип: phrase / grammarBlank / wordFormation`,
    )
    return null
  }

  if ('phrase' in value) {
    const phrase = readString(value, 'phrase', path, ctx)
    const ru = readString(value, 'ru', path, ctx)
    const note = readOptionalString(value, 'note', path, ctx)
    const treasureHint = readOptionalString(value, 'treasureHint', path, ctx)
    const clozeQuizRaw = value.clozeQuiz
    let clozeQuiz: { distractors: readonly [string, string, string] } | undefined
    if (clozeQuizRaw !== undefined) {
      if (!isObject(clozeQuizRaw) || !Array.isArray(clozeQuizRaw.distractors)) {
        ctx.errors.push(`${path}.clozeQuiz: ожидается объект с distractors[3]`)
      } else if (clozeQuizRaw.distractors.length !== 3) {
        ctx.errors.push(`${path}.clozeQuiz.distractors: должно быть ровно 3 варианта`)
      } else {
        const distractors = clozeQuizRaw.distractors.map((item, index) => {
          if (!isNonEmptyString(item)) {
            ctx.errors.push(
              `${path}.clozeQuiz.distractors[${index}]: ожидается строка`,
            )
            return ''
          }
          return item.trim()
        }) as [string, string, string]
        if (distractors.every(Boolean)) {
          clozeQuiz = { distractors }
        }
      }
    }

    return {
      phrase,
      ru,
      note,
      treasureHint,
      clozeQuiz,
    }
  }

  if ('grammarBlank' in value) {
    if (!isObject(value.grammarBlank)) {
      ctx.errors.push(`${path}.grammarBlank: ожидается объект`)
      return null
    }
    const accepted = readStringArray(
      value.grammarBlank.accepted,
      `${path}.grammarBlank.accepted`,
      ctx,
    )
    const ru = readString(value, 'ru', path, ctx)
    const note = readOptionalString(value, 'note', path, ctx)
    return {
      grammarBlank: {
        accepted,
      },
      ru,
      note,
    }
  }

  if (!isObject(value.wordFormation)) {
    ctx.errors.push(`${path}.wordFormation: ожидается объект`)
    return null
  }
  const base = readString(value.wordFormation, 'base', `${path}.wordFormation`, ctx)
  const surface = readString(
    value.wordFormation,
    'surface',
    `${path}.wordFormation`,
    ctx,
  )
  const aliasesRaw = value.wordFormation.aliases
  const aliases =
    aliasesRaw === undefined
      ? undefined
      : readStringArray(aliasesRaw, `${path}.wordFormation.aliases`, ctx)
  const ru = readString(value, 'ru', path, ctx)
  const note = readOptionalString(value, 'note', path, ctx)
  return {
    wordFormation: {
      base,
      surface,
      aliases,
    },
    ru,
    note,
  }
}

function parseIssue(value: unknown, path: string, ctx: ParseContext): Issue | null {
  if (!isObject(value)) {
    ctx.errors.push(`${path}: issue-файл должен быть JSON-объектом`)
    return null
  }

  const bodyRaw = value.body
  if (!Array.isArray(bodyRaw) || bodyRaw.length === 0) {
    ctx.errors.push(`${path}.body: ожидается непустой массив абзацев`)
    return null
  }

  const body = bodyRaw.map((paragraph, paragraphIndex) => {
    if (!Array.isArray(paragraph) || paragraph.length === 0) {
      ctx.errors.push(
        `${path}.body[${paragraphIndex}]: абзац должен быть непустым массивом сегментов`,
      )
      return []
    }
    return paragraph
      .map((segment, segmentIndex) =>
        parseSegment(
          segment,
          `${path}.body[${paragraphIndex}][${segmentIndex}]`,
          ctx,
        ),
      )
      .filter((segment): segment is Segment => segment !== null)
  })

  let russianSummary: Issue['russianSummary']
  if (value.russianSummary !== undefined) {
    if (!isObject(value.russianSummary)) {
      ctx.errors.push(`${path}.russianSummary: ожидается объект`)
    } else {
      const blocksRaw = value.russianSummary.blocks
      if (!Array.isArray(blocksRaw) || blocksRaw.length === 0) {
        ctx.errors.push(
          `${path}.russianSummary.blocks: ожидается непустой массив блоков`,
        )
      } else {
        russianSummary = {
          title: readString(value.russianSummary, 'title', `${path}.russianSummary`, ctx),
          blocks: blocksRaw
            .map((block, index) => {
              if (!isObject(block)) {
                ctx.errors.push(
                  `${path}.russianSummary.blocks[${index}]: ожидается объект`,
                )
                return null
              }
              return {
                title: readString(
                  block,
                  'title',
                  `${path}.russianSummary.blocks[${index}]`,
                  ctx,
                ),
                body: readString(
                  block,
                  'body',
                  `${path}.russianSummary.blocks[${index}]`,
                  ctx,
                ),
              }
            })
            .filter(
              (block): block is RussianSummaryBlock => block !== null,
            ),
        }
      }
    }
  }

  return {
    masthead: readString(value, 'masthead', path, ctx),
    tagline: readString(value, 'tagline', path, ctx),
    issueNo: readInteger(value, 'issueNo', path, ctx),
    dateLabel: readString(value, 'dateLabel', path, ctx),
    section: readString(value, 'section', path, ctx),
    headline: readString(value, 'headline', path, ctx),
    standfirst: readString(value, 'standfirst', path, ctx),
    russianSummary,
    body,
  }
}

function parseLexicon(
  value: unknown,
  path: string,
  ctx: ParseContext,
): LexiconSection[] | null {
  if (!Array.isArray(value) || value.length === 0) {
    ctx.errors.push(`${path}: словарь должен быть непустым массивом секций`)
    return null
  }

  return value
    .map((section, sectionIndex) => {
      if (!isObject(section)) {
        ctx.errors.push(`${path}[${sectionIndex}]: ожидается объект секции`)
        return null
      }
      const itemsRaw = section.items
      if (!Array.isArray(itemsRaw) || itemsRaw.length === 0) {
        ctx.errors.push(`${path}[${sectionIndex}].items: ожидается непустой массив`)
        return null
      }
      return {
        title: readString(section, 'title', `${path}[${sectionIndex}]`, ctx),
        items: itemsRaw
          .map((item, itemIndex) => {
            if (!isObject(item)) {
              ctx.errors.push(
                `${path}[${sectionIndex}].items[${itemIndex}]: ожидается объект`,
              )
              return null
            }
            return {
              en: readString(
                item,
                'en',
                `${path}[${sectionIndex}].items[${itemIndex}]`,
                ctx,
              ),
              ru: readString(
                item,
                'ru',
                `${path}[${sectionIndex}].items[${itemIndex}]`,
                ctx,
              ),
            }
          })
          .filter(
            (item): item is LexiconItem => item !== null,
          ),
      }
    })
    .filter((section): section is LexiconSection => section !== null)
}

function parsePart5(
  value: unknown,
  path: string,
  ctx: ParseContext,
): CpeExamPart5Bundle | null {
  if (!isObject(value)) {
    ctx.errors.push(`${path}: Part 5 должен быть объектом`)
    return null
  }
  const questionsRaw = value.questions
  if (!Array.isArray(questionsRaw) || questionsRaw.length === 0) {
    ctx.errors.push(`${path}.questions: ожидается непустой массив вопросов`)
    return null
  }

  const questionNos = new Set<number>()
  const questions: CpeExamPart5Bundle['questions'][number][] = []
  for (let index = 0; index < questionsRaw.length; index += 1) {
    const question = questionsRaw[index]
    if (!isObject(question)) {
      ctx.errors.push(`${path}.questions[${index}]: ожидается объект`)
      continue
    }
    const questionNo = readInteger(
      question,
      'questionNo',
      `${path}.questions[${index}]`,
      ctx,
    )
    if (questionNos.has(questionNo)) {
      ctx.errors.push(
        `${path}.questions[${index}].questionNo: номер вопроса должен быть уникальным`,
      )
    }
    questionNos.add(questionNo)
    const options = question.options
    if (!isObject(options)) {
      ctx.errors.push(`${path}.questions[${index}].options: ожидается объект A-D`)
    }
    const correct = readString(
      question,
      'correct',
      `${path}.questions[${index}]`,
      ctx,
    )
    if (!['A', 'B', 'C', 'D'].includes(correct)) {
      ctx.errors.push(
        `${path}.questions[${index}].correct: ожидается одно из A/B/C/D`,
      )
    }

    const rationaleRu = readOptionalString(
      question,
      'rationaleRu',
      `${path}.questions[${index}]`,
      ctx,
    )

    const nextQuestion: CpeExamPart5Bundle['questions'][number] = {
      questionNo,
      stem: readString(question, 'stem', `${path}.questions[${index}]`, ctx),
      options: {
        A: isObject(options)
          ? readString(options, 'A', `${path}.questions[${index}].options`, ctx)
          : '',
        B: isObject(options)
          ? readString(options, 'B', `${path}.questions[${index}].options`, ctx)
          : '',
        C: isObject(options)
          ? readString(options, 'C', `${path}.questions[${index}].options`, ctx)
          : '',
        D: isObject(options)
          ? readString(options, 'D', `${path}.questions[${index}].options`, ctx)
          : '',
      },
      correct: (['A', 'B', 'C', 'D'].includes(correct) ? correct : 'A') as
        | 'A'
        | 'B'
        | 'C'
        | 'D',
    }
    if (rationaleRu !== undefined) {
      nextQuestion.rationaleRu = rationaleRu
    }
    questions.push(nextQuestion)
  }

  return {
    paperLabelEn: readString(value, 'paperLabelEn', path, ctx),
    partLabelEn: readString(value, 'partLabelEn', path, ctx),
    introRu: readString(value, 'introRu', path, ctx),
    instructionEn: readString(value, 'instructionEn', path, ctx),
    questions,
  }
}

function parsePart6(
  value: unknown,
  issue: Issue,
  path: string,
  ctx: ParseContext,
): CpeExamPart6Bundle | null {
  if (!isObject(value)) {
    ctx.errors.push(`${path}: Part 6 должен быть объектом`)
    return null
  }
  const gapsRaw = value.gaps
  if (!Array.isArray(gapsRaw) || gapsRaw.length !== 6) {
    ctx.errors.push(`${path}.gaps: ожидается массив из ровно 6 элементов`)
    return null
  }
  const gaps = gapsRaw.map((gap, gapIndex) => {
    if (!isObject(gap)) {
      ctx.errors.push(`${path}.gaps[${gapIndex}]: ожидается объект`)
      return null
    }
    const paragraphIndex = readInteger(gap, 'paragraphIndex', `${path}.gaps[${gapIndex}]`, ctx)
    if (paragraphIndex < 0 || paragraphIndex >= issue.body.length) {
      ctx.errors.push(
        `${path}.gaps[${gapIndex}].paragraphIndex: индекс абзаца выходит за пределы issue.body`,
      )
    }
    const removedRaw = gap.removed
    if (!Array.isArray(removedRaw) || removedRaw.length === 0) {
      ctx.errors.push(
        `${path}.gaps[${gapIndex}].removed: ожидается непустой массив сегментов`,
      )
      return null
    }
    return {
      paragraphIndex,
      removed: removedRaw
        .map((segment, index) =>
          parseSegment(
            segment,
            `${path}.gaps[${gapIndex}].removed[${index}]`,
            ctx,
          ),
        )
        .filter((segment): segment is Segment => segment !== null),
    }
  })

  const distractorRaw = value.distractor
  if (!Array.isArray(distractorRaw) || distractorRaw.length === 0) {
    ctx.errors.push(`${path}.distractor: ожидается непустой массив сегментов`)
  }

  const parsedDistractor = Array.isArray(distractorRaw)
    ? distractorRaw
        .map((segment, index) =>
          parseSegment(segment, `${path}.distractor[${index}]`, ctx),
        )
        .filter((segment): segment is Segment => segment !== null)
    : []

  if (gaps.some((gap) => gap === null) || parsedDistractor.length === 0) {
    return null
  }

  const gapTuple = gaps as [
    { paragraphIndex: number; removed: Segment[] },
    { paragraphIndex: number; removed: Segment[] },
    { paragraphIndex: number; removed: Segment[] },
    { paragraphIndex: number; removed: Segment[] },
    { paragraphIndex: number; removed: Segment[] },
    { paragraphIndex: number; removed: Segment[] },
  ]

  return {
    paperLabelEn: readString(value, 'paperLabelEn', path, ctx),
    partLabelEn: readString(value, 'partLabelEn', path, ctx),
    introRu: readString(value, 'introRu', path, ctx),
    instructionEn: readString(value, 'instructionEn', path, ctx),
    gaps: gapTuple,
    distractor: parsedDistractor,
  }
}

function parsePart7(
  value: unknown,
  issue: Issue,
  path: string,
  ctx: ParseContext,
): CpeExamPart7Bundle | null {
  if (!isObject(value)) {
    ctx.errors.push(`${path}: Part 7 должен быть объектом`)
    return null
  }
  const sectionsRaw = value.sections
  const statementsRaw = value.statements
  if (!Array.isArray(sectionsRaw) || sectionsRaw.length === 0) {
    ctx.errors.push(`${path}.sections: ожидается непустой массив секций`)
    return null
  }
  if (!Array.isArray(statementsRaw) || statementsRaw.length === 0) {
    ctx.errors.push(`${path}.statements: ожидается непустой массив утверждений`)
    return null
  }

  const sectionLetters = new Set<string>()
  const parsedSections: CpeExamPart7Bundle['sections'][number][] = []
  for (let sectionIndex = 0; sectionIndex < sectionsRaw.length; sectionIndex += 1) {
    const section = sectionsRaw[sectionIndex]
    if (!isObject(section)) {
      ctx.errors.push(`${path}.sections[${sectionIndex}]: ожидается объект`)
      continue
    }
    const letter = readString(
      section,
      'letter',
      `${path}.sections[${sectionIndex}]`,
      ctx,
    )
    if (!isPart7Letter(letter)) {
      ctx.errors.push(
        `${path}.sections[${sectionIndex}].letter: допустимы только ${CPE_PART7_SECTION_LETTERS.join(', ')}`,
      )
    }
    if (sectionLetters.has(letter)) {
      ctx.errors.push(
        `${path}.sections[${sectionIndex}].letter: буквы секций должны быть уникальными`,
      )
    }
    sectionLetters.add(letter)
    const paragraphIndicesRaw = section.paragraphIndices
    if (!Array.isArray(paragraphIndicesRaw) || paragraphIndicesRaw.length === 0) {
      ctx.errors.push(
        `${path}.sections[${sectionIndex}].paragraphIndices: ожидается непустой массив индексов`,
      )
      continue
    }
    const paragraphIndices = paragraphIndicesRaw.map((paragraphIndex, index) => {
      if (typeof paragraphIndex !== 'number' || !Number.isInteger(paragraphIndex)) {
        ctx.errors.push(
          `${path}.sections[${sectionIndex}].paragraphIndices[${index}]: ожидается целое число`,
        )
        return -1
      }
      if (paragraphIndex < 0 || paragraphIndex >= issue.body.length) {
        ctx.errors.push(
          `${path}.sections[${sectionIndex}].paragraphIndices[${index}]: индекс выходит за пределы issue.body`,
        )
      }
      return paragraphIndex
    })
    const dekEn = readOptionalString(
      section,
      'dekEn',
      `${path}.sections[${sectionIndex}]`,
      ctx,
    )
    const nextSection: CpeExamPart7Bundle['sections'][number] = {
      letter: isPart7Letter(letter) ? letter : 'A',
      paragraphIndices,
    }
    if (dekEn !== undefined) {
      nextSection.dekEn = dekEn
    }
    parsedSections.push(nextSection)
  }

  const availableLetters = new Set(parsedSections.map((section) => section.letter))
  const statementIds = new Set<string>()
  const statements: CpeExamPart7Bundle['statements'][number][] = []
  for (let statementIndex = 0; statementIndex < statementsRaw.length; statementIndex += 1) {
    const statement = statementsRaw[statementIndex]
    if (!isObject(statement)) {
      ctx.errors.push(`${path}.statements[${statementIndex}]: ожидается объект`)
      continue
    }
    const id = readString(
      statement,
      'id',
      `${path}.statements[${statementIndex}]`,
      ctx,
    )
    if (statementIds.has(id)) {
      ctx.errors.push(`${path}.statements[${statementIndex}].id: id должен быть уникальным`)
    }
    statementIds.add(id)
    const answer = readString(
      statement,
      'answer',
      `${path}.statements[${statementIndex}]`,
      ctx,
    )
    if (!availableLetters.has(answer as (typeof CPE_PART7_SECTION_LETTERS)[number])) {
      ctx.errors.push(
        `${path}.statements[${statementIndex}].answer: секция с такой буквой не найдена`,
      )
    }
    statements.push({
      id,
      promptEn: readString(
        statement,
        'promptEn',
        `${path}.statements[${statementIndex}]`,
        ctx,
      ),
      answer: availableLetters.has(answer as (typeof CPE_PART7_SECTION_LETTERS)[number])
        ? (answer as (typeof CPE_PART7_SECTION_LETTERS)[number])
        : 'A',
    })
  }

  return {
    paperLabelEn: readString(value, 'paperLabelEn', path, ctx),
    partLabelEn: readString(value, 'partLabelEn', path, ctx),
    introRu: readString(value, 'introRu', path, ctx),
    instructionEn: readString(value, 'instructionEn', path, ctx),
    sections: parsedSections,
    statements,
  }
}

function parseManifest(
  value: unknown,
  ctx: ParseContext,
): ImportedStoryManifest | null {
  if (!isObject(value)) {
    ctx.errors.push('manifest.json: должен быть JSON-объектом')
    return null
  }

  const schemaVersion = value.schemaVersion
  if (schemaVersion !== 1) {
    ctx.errors.push('manifest.json.schemaVersion: поддерживается только версия 1')
  }

  const topicId = readString(value, 'topicId', 'manifest.json', ctx)
  if (!isTopicId(topicId)) {
    ctx.errors.push(
      `manifest.json.topicId: допустимы только ${MAGAZINE_TOPICS.map((topic) => topic.id).join(', ')}`,
    )
  }

  const levelsRaw = value.levels
  if (!Array.isArray(levelsRaw) || levelsRaw.length === 0) {
    ctx.errors.push('manifest.json.levels: ожидается непустой массив уровней')
    return null
  }

  const seenLevels = new Set<string>()
  const seenSlugs = new Set<string>()
  const levels: ImportedStoryLevelManifest[] = []
  for (let index = 0; index < levelsRaw.length; index += 1) {
    const level = levelsRaw[index]
    if (!isObject(level)) {
      ctx.errors.push(`manifest.json.levels[${index}]: ожидается объект`)
      continue
    }
    const levelId = readString(level, 'levelId', `manifest.json.levels[${index}]`, ctx)
    if (!isReadingLevelId(levelId)) {
      ctx.errors.push(
        `manifest.json.levels[${index}].levelId: допустимы ${READING_LEVEL_ORDER.join(', ')}`,
      )
    }
    if (seenLevels.has(levelId)) {
      ctx.errors.push(
        `manifest.json.levels[${index}].levelId: уровень не должен повторяться`,
      )
    }
    seenLevels.add(levelId)

    const slug = readString(level, 'slug', `manifest.json.levels[${index}]`, ctx)
    if (seenSlugs.has(slug)) {
      ctx.errors.push(`manifest.json.levels[${index}].slug: slug должен быть уникальным`)
    }
    seenSlugs.add(slug)

    levels.push({
      levelId: isReadingLevelId(levelId) ? levelId : 'elite',
      slug,
      cardTitle: readString(level, 'cardTitle', `manifest.json.levels[${index}]`, ctx),
      cardTeaserRu: readString(
        level,
        'cardTeaserRu',
        `manifest.json.levels[${index}]`,
        ctx,
      ),
      cardHookEn: readString(
        level,
        'cardHookEn',
        `manifest.json.levels[${index}]`,
        ctx,
      ),
      issueFile: readString(level, 'issueFile', `manifest.json.levels[${index}]`, ctx),
      lexiconFile: readString(
        level,
        'lexiconFile',
        `manifest.json.levels[${index}]`,
        ctx,
      ),
      pinnedToCover: readBoolean(
        level,
        'pinnedToCover',
        `manifest.json.levels[${index}]`,
        ctx,
      ),
      cpeExamPart5File: readOptionalString(
        level,
        'cpeExamPart5File',
        `manifest.json.levels[${index}]`,
        ctx,
      ),
      cpeExamPart6File: readOptionalString(
        level,
        'cpeExamPart6File',
        `manifest.json.levels[${index}]`,
        ctx,
      ),
      cpeExamPart7File: readOptionalString(
        level,
        'cpeExamPart7File',
        `manifest.json.levels[${index}]`,
        ctx,
      ),
    })
  }

  const pinnedCount = levels.filter((level) => level.pinnedToCover).length
  if (pinnedCount > 1) {
    ctx.errors.push(
      'manifest.json.levels: только один уровень в наборе может иметь pinnedToCover=true',
    )
  }

  return {
    schemaVersion: 1,
    storyId: readString(value, 'storyId', 'manifest.json', ctx),
    storyTitle: readString(value, 'storyTitle', 'manifest.json', ctx),
    topicId: isTopicId(topicId) ? topicId : MAGAZINE_TOPICS[0]!.id,
    levels,
  }
}

function findFile(files: Map<string, JsonFile>, fileName: string): JsonFile | undefined {
  return files.get(normalizeFileName(fileName))
}

function buildCatalogEntry(
  manifest: ImportedStoryManifest,
  level: ImportedStoryLevelManifest,
  issue: Issue,
  lexicon: LexiconSection[],
  extras: {
    part5?: CpeExamPart5Bundle
    part6?: CpeExamPart6Bundle
    part7?: CpeExamPart7Bundle
  },
): CatalogEntry {
  return {
    slug: level.slug,
    topicId: manifest.topicId,
    levelId: level.levelId,
    readingVariantGroup: manifest.storyId,
    pinnedToCover: level.pinnedToCover,
    cardTitle: level.cardTitle,
    cardTeaserRu: level.cardTeaserRu,
    cardHookEn: level.cardHookEn,
    issue,
    lexicon,
    cpeExamPart5: extras.part5,
    cpeExamPart6: extras.part6,
    cpeExamPart7: extras.part7,
  }
}

export async function parseImportedStoryBundle(
  files: readonly File[],
): Promise<ParseImportedStoryResult> {
  const warnings: string[] = []
  if (files.length === 0) {
    return {
      ok: false,
      errors: ['Не выбраны JSON-файлы для импорта.'],
      warnings,
    }
  }

  const errors: string[] = []
  const ctx: ParseContext = { errors }

  const jsonFiles = new Map<string, JsonFile>()

  for (const file of files) {
    const name = normalizeFileName(file.name)
    if (!name.endsWith('.json')) {
      warnings.push(`Файл ${name} пропущен: поддерживаются только .json`)
      continue
    }
    try {
      const text = await file.text()
      jsonFiles.set(name, { name, json: JSON.parse(text) })
    } catch (error) {
      errors.push(
        `Файл ${name}: не удалось прочитать JSON (${error instanceof Error ? error.message : String(error)})`,
      )
    }
  }

  const manifestFile = findFile(jsonFiles, 'manifest.json')
  if (!manifestFile) {
    errors.push('Обязательный файл manifest.json не найден в выбранном наборе.')
    return { ok: false, errors, warnings }
  }

  const manifest = parseManifest(manifestFile.json, ctx)
  if (!manifest) {
    return { ok: false, errors, warnings }
  }

  const existingImportedStories = loadImportedStories()
  const currentImportedStory = existingImportedStories.find(
    (story) => story.manifest.storyId === manifest.storyId,
  )
  const currentStorySlugs = new Set(
    currentImportedStory?.entries.map((entry) => entry.slug) ?? [],
  )
  const existingSlugs = new Set(
    getAllCatalogEntries()
      .filter((entry) => !currentStorySlugs.has(entry.slug))
      .map((entry) => entry.slug),
  )

  for (const level of manifest.levels) {
    if (existingSlugs.has(level.slug)) {
      errors.push(
        `manifest.json: slug "${level.slug}" уже занят другим выпуском. Выберите уникальный slug.`,
      )
    }
  }

  const referencedFiles = new Set<string>(['manifest.json'])
  const entries: CatalogEntry[] = []

  for (const level of manifest.levels) {
    referencedFiles.add(level.issueFile)
    referencedFiles.add(level.lexiconFile)
    if (level.cpeExamPart5File) referencedFiles.add(level.cpeExamPart5File)
    if (level.cpeExamPart6File) referencedFiles.add(level.cpeExamPart6File)
    if (level.cpeExamPart7File) referencedFiles.add(level.cpeExamPart7File)

    const issueFile = findFile(jsonFiles, level.issueFile)
    if (!issueFile) {
      errors.push(
        `manifest.json.levels (${level.levelId}): не найден файл issue ${level.issueFile}`,
      )
      continue
    }
    const lexiconFile = findFile(jsonFiles, level.lexiconFile)
    if (!lexiconFile) {
      errors.push(
        `manifest.json.levels (${level.levelId}): не найден файл lexicon ${level.lexiconFile}`,
      )
      continue
    }

    const issue = parseIssue(
      issueFile.json,
      `${level.issueFile}`,
      ctx,
    )
    const lexicon = parseLexicon(
      lexiconFile.json,
      `${level.lexiconFile}`,
      ctx,
    )
    if (!issue || !lexicon) continue

    const part5File = level.cpeExamPart5File
      ? findFile(jsonFiles, level.cpeExamPart5File)
      : undefined
    const part6File = level.cpeExamPart6File
      ? findFile(jsonFiles, level.cpeExamPart6File)
      : undefined
    const part7File = level.cpeExamPart7File
      ? findFile(jsonFiles, level.cpeExamPart7File)
      : undefined

    if (level.cpeExamPart5File && !part5File) {
      errors.push(
        `manifest.json.levels (${level.levelId}): не найден файл ${level.cpeExamPart5File}`,
      )
    }
    if (level.cpeExamPart6File && !part6File) {
      errors.push(
        `manifest.json.levels (${level.levelId}): не найден файл ${level.cpeExamPart6File}`,
      )
    }
    if (level.cpeExamPart7File && !part7File) {
      errors.push(
        `manifest.json.levels (${level.levelId}): не найден файл ${level.cpeExamPart7File}`,
      )
    }

    const part5 =
      part5File !== undefined
        ? parsePart5(part5File.json, level.cpeExamPart5File!, ctx)
        : undefined
    const part6 =
      part6File !== undefined
        ? parsePart6(part6File.json, issue, level.cpeExamPart6File!, ctx)
        : undefined
    const part7 =
      part7File !== undefined
        ? parsePart7(part7File.json, issue, level.cpeExamPart7File!, ctx)
        : undefined

    entries.push(
      buildCatalogEntry(manifest, level, issue, lexicon, {
        part5: part5 ?? undefined,
        part6: part6 ?? undefined,
        part7: part7 ?? undefined,
      }),
    )
  }

  for (const fileName of jsonFiles.keys()) {
    if (!referencedFiles.has(fileName)) {
      warnings.push(
        `Файл ${fileName} не описан в manifest.json и будет проигнорирован.`,
      )
    }
  }

  if (errors.length > 0) {
    return {
      ok: false,
      errors,
      warnings,
    }
  }

  return {
    ok: true,
    record: {
      id: manifest.storyId,
      importedAt: new Date().toISOString(),
      manifest,
      entries,
    },
    warnings,
  }
}
