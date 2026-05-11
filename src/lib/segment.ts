import type {
  GrammarGapSegment,
  Issue,
  PhraseSegment,
  Segment,
  WordFormationSegment,
} from '../types/issue'

export function isPhraseSegment(segment: Segment): segment is PhraseSegment {
  return typeof segment === 'object' && segment !== null && 'phrase' in segment
}

export function isGrammarGapSegment(segment: Segment): segment is GrammarGapSegment {
  return typeof segment === 'object' && segment !== null && 'grammarBlank' in segment
}

export function isWordFormationSegment(segment: Segment): segment is WordFormationSegment {
  return typeof segment === 'object' && segment !== null && 'wordFormation' in segment
}

/** В теле есть хотя бы один пропуск Part 1 (лексический кловз в основном тексте). */
export function issueBodyHasPhraseCloze(body: Issue['body']): boolean {
  return body.some((para) =>
    para.some((s) => isPhraseSegment(s) && s.clozeQuiz !== undefined),
  )
}

/** В теле есть хотя бы один пропуск Part 2 (грамматический open cloze). */
export function issueBodyHasGrammarBlank(body: Issue['body']): boolean {
  return body.some((para) => para.some(isGrammarGapSegment))
}

/** В теле есть задание Part 3 (`wordFormation`). */
export function issueBodyHasWordFormation(body: Issue['body']): boolean {
  return body.some((para) => para.some(isWordFormationSegment))
}

/** Все глоссируемые фрагменты абзаца по порядку. */
export function phraseSegmentsInParagraph(segments: Segment[]): PhraseSegment[] {
  return segments.filter(isPhraseSegment)
}

/** Позиции сегментов-фраз для стабильных ключей ввода. */
export function phraseSlotsInParagraph(segments: Segment[]): {
  phrase: PhraseSegment
  segmentIndex: number
  phraseIndex: number
}[] {
  const slots: { phrase: PhraseSegment; segmentIndex: number; phraseIndex: number }[] = []
  let p = 0
  segments.forEach((s, segmentIndex) => {
    if (isPhraseSegment(s)) {
      slots.push({ phrase: s, segmentIndex, phraseIndex: p })
      p += 1
    }
  })
  return slots
}

export function normalizeClozeAnswer(s: string): string {
  return s
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/[’']/g, "'")
    .toLowerCase()
}

function mulberry32(seed: number) {
  return function next() {
    let t = (seed += 0x6d2b79f5)
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Плоский текст одного сегмента (для сборки строк и Part 6). */
export function segmentPlainText(segment: Segment): string {
  if (typeof segment === 'string') return segment
  if (isGrammarGapSegment(segment)) return segment.grammarBlank.accepted[0] ?? ''
  if (isWordFormationSegment(segment)) return segment.wordFormation.surface
  if (isPhraseSegment(segment)) return segment.phrase
  return ''
}

/** Плоский текст абзаца для превью карточек (без русских глоссов). */
export function segmentsToPlainString(segments: Segment[]): string {
  return segments.map(segmentPlainText).join('')
}

/** Совпадающий текст при поиске вырезания в режиме gapped puzzle. */
export function normalizeGapPlain(s: string): string {
  return s.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim()
}

/**
 * Первая под-последовательность сегментов с тем же текстом, что у `removed` (по порядку).
 * Предполагается, что в абзаце нет второго тривиально идентичного блока.
 */
export function locateContiguousRemoval(
  paragraph: Segment[],
  removed: Segment[],
): { begin: number; endExclusive: number } | null {
  const needle = normalizeGapPlain(segmentsToPlainString(removed))
  if (!needle) return null

  const nRm = removed.length
  if (nRm < 1) return null
  for (let i = 0; i <= paragraph.length - nRm; i += 1) {
    const slice = paragraph.slice(i, i + nRm)
    if (normalizeGapPlain(segmentsToPlainString(slice)) === needle)
      return { begin: i, endExclusive: i + nRm }
  }
  return null
}

/** Детерминированное перемешивание (тот же RNG, что и для treasure hunt). */
export function seededShuffle<T>(items: readonly T[], seed: string): T[] {
  if (items.length <= 1) return [...items]
  let h = 2166136261
  for (let i = 0; i < seed.length; i += 1) {
    h ^= seed.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  const rand = mulberry32(h >>> 0)
  const a = [...items]
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1))
    ;[a[i], a[j]] = [a[j]!, a[i]!]
  }
  return a
}

export type ClozeMcqRow = { letter: string; text: string; correct: boolean }

/** Четыре варианта A–D для лексического кловза (один верный + три дистрактора), порядок стабилен по `seed`. */
export function buildClozeMcqRows(
  correctPhrase: string,
  distractors: readonly [string, string, string],
  seed: string,
): ClozeMcqRow[] {
  const items = seededShuffle(
    [
      { text: correctPhrase, correct: true },
      { text: distractors[0]!, correct: false },
      { text: distractors[1]!, correct: false },
      { text: distractors[2]!, correct: false },
    ],
    seed,
  )
  return items.map((x, i) => ({ letter: String.fromCharCode(65 + i), ...x }))
}

/** Пропуски Part 1 (сегменты с `clozeQuiz`) в порядке чтения текста. */
export function clozeQuizSlotsInBodyOrder(body: Issue['body']): {
  paragraphIndex: number
  segmentIndex: number
  phrase: PhraseSegment
}[] {
  const slots: {
    paragraphIndex: number
    segmentIndex: number
    phrase: PhraseSegment
  }[] = []
  body.forEach((paragraph, paragraphIndex) => {
    paragraph.forEach((segment, segmentIndex) => {
      if (isPhraseSegment(segment) && segment.clozeQuiz !== undefined) {
        slots.push({ paragraphIndex, segmentIndex, phrase: segment })
      }
    })
  })
  return slots
}

export function grammarAnswerMatches(gap: GrammarGapSegment, typed: string): boolean {
  const t = normalizeClozeAnswer(typed)
  if (!t) return false
  return gap.grammarBlank.accepted.some((a) => normalizeClozeAnswer(a) === t)
}

/** Пропуски Part 2 (grammarBlank) в порядке чтения. */
export function grammarGapSlotsInBodyOrder(body: Issue['body']): {
  paragraphIndex: number
  segmentIndex: number
  gap: GrammarGapSegment
}[] {
  const slots: {
    paragraphIndex: number
    segmentIndex: number
    gap: GrammarGapSegment
  }[] = []
  body.forEach((paragraph, paragraphIndex) => {
    paragraph.forEach((segment, segmentIndex) => {
      if (isGrammarGapSegment(segment)) {
        slots.push({ paragraphIndex, segmentIndex, gap: segment })
      }
    })
  })
  return slots
}

export function wordFormationAnswerMatches(
  wf: WordFormationSegment,
  typed: string,
): boolean {
  const t = normalizeClozeAnswer(typed)
  if (!t) return false
  const canonical = normalizeClozeAnswer(wf.wordFormation.surface)
  if (t === canonical) return true
  const aliases = wf.wordFormation.aliases ?? []
  return aliases.some((a) => normalizeClozeAnswer(a) === t)
}

/** Часть Part 3 (словообразование): сегменты `wordFormation` по порядку в тексте. */
export function wordFormationSlotsInBodyOrder(body: Issue['body']): {
  paragraphIndex: number
  segmentIndex: number
  wf: WordFormationSegment
}[] {
  const slots: {
    paragraphIndex: number
    segmentIndex: number
    wf: WordFormationSegment
  }[] = []
  body.forEach((paragraph, paragraphIndex) => {
    paragraph.forEach((segment, segmentIndex) => {
      if (isWordFormationSegment(segment)) {
        slots.push({ paragraphIndex, segmentIndex, wf: segment })
      }
    })
  })
  return slots
}

/** Порядок подсказок в охоте: стабилен для одного абзаца между рендерами. */
export function shuffledTreasurePhrases(
  phrases: PhraseSegment[],
  seed: string,
): PhraseSegment[] {
  return seededShuffle(phrases, seed)
}