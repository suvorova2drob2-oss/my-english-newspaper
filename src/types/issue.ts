/** A paragraph is a sequence of plain text runs and clickable phrases. */
export type PhraseSegment = {
  phrase: string
  /** Russian gloss for learners */
  ru: string
  /** Optional extra context in Russian */
  note?: string
  /**
   * Подсказка «простым английским» для режима охоты: найти авторскую формулировку в абзаце.
   * Если не задано — фраза не участвует в шаге treasure.
   */
  treasureHint?: string
  /**
   * Лексический cloze (как Part 1): в тексте — пропуск; по клику выбор одного из четырёх
   * вариантов (правильный = `phrase`; три ложных строки из `distractors`).
   */
  clozeQuiz?: {
    distractors: readonly [string, string, string]
  }
}

/** Пропуск Part 2 (Use of English · open cloze): одно маленькое слово — без вариантов, ввод вручную. */
export type GrammarGapSegment = {
  grammarBlank: {
    /** Равнозначные ответы после нормализации (регистр, пробелы, апостроф ’/'). */
    accepted: readonly string[]
  }
  ru: string
  note?: string
}

/** Part 3 · Word formation: в тексте — контекстная форма; в задании — корень на «поле» справа от пропуска. */
export type WordFormationSegment = {
  wordFormation: {
    /** Корень / инфинитив / форма «как в задании» (часто CAPS). */
    base: string
    /** Слово в потоке чтения (в колонке показывается целиком). */
    surface: string
    /** Доп. допустимые написания после нормализации. */
    aliases?: readonly string[]
  }
  ru: string
  note?: string
}

export type Segment = string | PhraseSegment | GrammarGapSegment | WordFormationSegment

export type Issue = {
  masthead: string
  tagline: string
  issueNo: number
  dateLabel: string
  section: string
  headline: string
  standfirst: string
  /** Краткая сводка по-русски (обычно для Elementary). Не задавайте — блок не показывается. */
  russianSummary?: RussianSummary
  /** Каждый элемент — один абзац тела статьи (массив сегментов). */
  body: Segment[][]
}

/** Русский пересказ с подзаголовками блоков — для поддержки понимания простого текста. */
export type RussianSummary = {
  title: string
  blocks: { title: string; body: string }[]
}
