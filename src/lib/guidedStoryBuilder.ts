import { MAGAZINE_TOPICS, type TopicId } from '../content/magazineTopics'
import { READING_LEVEL_ORDER, type ReadingLevelId } from '../content/readingLevels'
import { getAllCatalogEntries } from '../content/issuesCatalog'
import type { CatalogEntry } from '../content/catalog/types'
import type {
  ImportedStoryLevelManifest,
  ImportedStoryManifest,
  ImportedStoryRecord,
} from '../types/importedStory'
import type { Issue, PhraseSegment, Segment } from '../types/issue'
import type { LexiconEntry, LexiconSection } from '../types/lexicon'

export type GuidedLevelInput = {
  levelId: ReadingLevelId
  headline: string
  standfirst: string
  text: string
  keywords: string
  cardTeaserRu: string
  cardHookEn: string
}

export type GuidedLevelDraft = GuidedLevelInput & {
  issue: Issue
  lexicon: LexiconSection[]
  issueJson: Issue
  lexiconJson: LexiconSection[]
}

export type GuidedStoryBuildResult = {
  record: ImportedStoryRecord
  manifestJson: ImportedStoryManifest
  previews: {
    manifestJson: ImportedStoryManifest
    levels: {
      levelId: ReadingLevelId
      issueJson: Issue
      lexiconJson: LexiconSection[]
    }[]
  }
}

const DEFAULT_MASTHEAD = 'The Study Herald'
const DEFAULT_TAGLINE = 'English by reading'

/** Абзацев не меньше этого числа нужно для сбалансированной 2-колоночной вёрстки (см. `.np-columns` / `break-inside: avoid-column`). */
const MIN_PARAGRAPHS_FOR_COLUMNS = 3

function slugify(input: string): string {
  const basic = input
    .toLowerCase()
    .replace(/['’"]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-')
  return basic || 'story'
}

function dedupeSlug(base: string, used: Set<string>): string {
  if (!used.has(base)) {
    used.add(base)
    return base
  }
  let i = 2
  while (used.has(`${base}-${i}`)) i += 1
  const next = `${base}-${i}`
  used.add(next)
  return next
}

function currentIssueNo(): number {
  const catalog = getAllCatalogEntries()
  const maxIssueNo = catalog.reduce((max, entry) => {
    return Math.max(max, entry.issue.issueNo)
  }, 0)
  return maxIssueNo + 1
}

function buildDateLabel(now: Date = new Date()): string {
  return now.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  })
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function normalizeWhitespace(value: string): string {
  return value.replace(/\s+/g, ' ').trim()
}

function splitIntoSentences(text: string): string[] {
  const matches = text.match(/[^.!?]+[.!?]+(\s+|$)|[^.!?]+$/g)
  return (matches ?? [text]).map((sentence) => sentence.trim()).filter(Boolean)
}

function chunkSentences(sentences: string[], sentencesPerParagraph: number): string[] {
  const chunks: string[] = []
  for (let i = 0; i < sentences.length; i += sentencesPerParagraph) {
    chunks.push(sentences.slice(i, i + sentencesPerParagraph).join(' '))
  }
  return chunks
}

/**
 * Делит введённый текст на абзацы. Если автор вставил текст без пустых строк
 * между абзацами, получился бы один длинный `<p>` — `break-inside: avoid-column`
 * в CSS не даёт такому абзацу перетечь во вторую колонку, и статья выглядит
 * как один столбец текста. Поэтому при нехватке абзацев перегруппировываем
 * текст по предложениям, чтобы колонки могли сбалансироваться.
 */
function splitIntoParagraphs(text: string): string[] {
  const byBlankLine = text
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
  if (byBlankLine.length >= MIN_PARAGRAPHS_FOR_COLUMNS) return byBlankLine

  const byLine = text
    .split(/\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
  const best = byLine.length > byBlankLine.length ? byLine : byBlankLine
  if (best.length >= MIN_PARAGRAPHS_FOR_COLUMNS) return best

  const sentences = best.flatMap((paragraph) => splitIntoSentences(paragraph))
  if (sentences.length <= 1) return best.length > 0 ? best : [text.trim()].filter(Boolean)

  const sentencesPerParagraph = Math.max(
    1,
    Math.ceil(sentences.length / MIN_PARAGRAPHS_FOR_COLUMNS),
  )
  return chunkSentences(sentences, sentencesPerParagraph)
}

function parseKeywordEntries(raw: string): LexiconEntry[] {
  const lines = raw
    .split(/\n|;/)
    .map((line) => line.trim())
    .filter(Boolean)

  const entries: LexiconEntry[] = []
  for (const line of lines) {
    const parts = line.split(/\s+[—–-]\s+|:\s+|\s+\|\s+/)
    if (parts.length >= 2) {
      const [en, ...rest] = parts
      const ru = rest.join(' — ').trim()
      if (en && ru) {
        entries.push({ en: en.trim(), ru })
        continue
      }
    }
    entries.push({
      en: line,
      ru: 'Перевод не указан',
    })
  }
  return entries
}

function buildLexicon(levelId: ReadingLevelId, rawKeywords: string): LexiconSection[] {
  const entries = parseKeywordEntries(rawKeywords)
  if (entries.length === 0) return []
  return [
    {
      title:
        levelId === 'elementary'
          ? 'Быстрый словарь'
          : levelId === 'intermediate'
            ? 'Key vocabulary'
            : 'Quick lexicon',
      items: entries,
    },
  ]
}

function buildKeywordRegex(entries: LexiconEntry[]): RegExp | null {
  const terms = entries
    .map((entry) => normalizeWhitespace(entry.en))
    .filter(Boolean)
    .sort((a, b) => b.length - a.length)
  if (terms.length === 0) return null
  return new RegExp(terms.map(escapeRegExp).join('|'), 'gi')
}

function buildSegmentsForParagraph(
  paragraph: string,
  lexiconMap: Map<string, string>,
  keywordRegex: RegExp | null,
): Segment[] {
  const text = paragraph.trim()
  if (!text) return []
  if (!keywordRegex) return [text]

  const segments: Segment[] = []
  let cursor = 0
  keywordRegex.lastIndex = 0

  for (const match of text.matchAll(keywordRegex)) {
    const phrase = match[0]
    const index = match.index ?? -1
    if (index < 0 || index < cursor) continue
    if (index > cursor) {
      segments.push(text.slice(cursor, index))
    }
    const translation =
      lexiconMap.get(normalizeWhitespace(phrase).toLowerCase()) ?? 'Перевод не указан'
    segments.push({
      phrase,
      ru: translation,
    } satisfies PhraseSegment)
    cursor = index + phrase.length
  }

  if (cursor < text.length) {
    segments.push(text.slice(cursor))
  }

  return segments.length > 0 ? segments : [text]
}

function buildIssueBody(text: string, lexicon: LexiconSection[]): Segment[][] {
  const paragraphs = splitIntoParagraphs(text)

  const entries = lexicon.flatMap((section) => section.items)
  const lexiconMap = new Map(
    entries.map((entry) => [normalizeWhitespace(entry.en).toLowerCase(), entry.ru]),
  )
  const keywordRegex = buildKeywordRegex(entries)

  return paragraphs
    .map((paragraph) => buildSegmentsForParagraph(paragraph, lexiconMap, keywordRegex))
    .filter((segments) => segments.length > 0)
}

function buildIssue(
  headline: string,
  standfirst: string,
  text: string,
  topicId: TopicId,
  issueNo: number,
  lexicon: LexiconSection[],
): Issue {
  const topic = MAGAZINE_TOPICS.find((item) => item.id === topicId) ?? MAGAZINE_TOPICS[0]
  const body = buildIssueBody(text, lexicon)
  return {
    masthead: DEFAULT_MASTHEAD,
    tagline: DEFAULT_TAGLINE,
    issueNo,
    dateLabel: buildDateLabel(),
    section: topic.labelEn,
    headline: headline.trim(),
    standfirst: standfirst.trim(),
    body,
  }
}

function buildStoryTitle(drafts: GuidedLevelDraft[]): string {
  const elite = drafts.find((draft) => draft.levelId === 'elite')?.headline.trim()
  const intermediate = drafts.find((draft) => draft.levelId === 'intermediate')?.headline.trim()
  const elementary = drafts.find((draft) => draft.levelId === 'elementary')?.headline.trim()
  return elite || intermediate || elementary || 'Untitled Story'
}

function buildStoryId(drafts: GuidedLevelDraft[]): string {
  const usedStoryIds = new Set(
    getAllCatalogEntries()
      .map((entry) => entry.readingVariantGroup)
      .filter((value): value is string => typeof value === 'string' && value.length > 0),
  )
  return dedupeSlug(slugify(buildStoryTitle(drafts)), usedStoryIds)
}

function buildLevelsManifest(
  drafts: GuidedLevelDraft[],
  storyId: string,
  usedSlugs: Set<string>,
): ImportedStoryLevelManifest[] {
  return drafts
    .slice()
    .sort(
      (a, b) =>
        READING_LEVEL_ORDER.indexOf(a.levelId) - READING_LEVEL_ORDER.indexOf(b.levelId),
    )
    .map((draft) => {
      const baseSlug =
        draft.levelId === 'elite' ? storyId : `${storyId}-${draft.levelId}`
      const slug = dedupeSlug(baseSlug, usedSlugs)
      return {
        levelId: draft.levelId,
        slug,
        cardTitle: draft.headline.trim(),
        cardTeaserRu: draft.cardTeaserRu.trim(),
        cardHookEn: draft.cardHookEn.trim(),
        issueFile: `${draft.levelId}-issue.generated.json`,
        lexiconFile: `${draft.levelId}-lexicon.generated.json`,
      }
    })
}

function buildCatalogEntries(
  drafts: GuidedLevelDraft[],
  manifest: ImportedStoryManifest,
): CatalogEntry[] {
  return manifest.levels.map((levelManifest) => {
    const draft = drafts.find((item) => item.levelId === levelManifest.levelId)!
    return {
      slug: levelManifest.slug,
      topicId: manifest.topicId,
      levelId: levelManifest.levelId,
      readingVariantGroup: manifest.storyId,
      cardTitle: levelManifest.cardTitle,
      cardTeaserRu: levelManifest.cardTeaserRu,
      cardHookEn: levelManifest.cardHookEn,
      issue: draft.issue,
      lexicon: draft.lexicon,
    }
  })
}

export function buildGuidedLevelDraft(
  input: GuidedLevelInput,
  topicId: TopicId,
  issueNo: number,
): GuidedLevelDraft {
  const lexicon = buildLexicon(input.levelId, input.keywords)
  const issue = buildIssue(
    input.headline,
    input.standfirst,
    input.text,
    topicId,
    issueNo,
    lexicon,
  )
  return {
    ...input,
    issue,
    lexicon,
    issueJson: issue,
    lexiconJson: lexicon,
  }
}

export function buildGuidedStoryRecord(
  topicId: TopicId,
  drafts: GuidedLevelDraft[],
): GuidedStoryBuildResult {
  const storyId = buildStoryId(drafts)
  const existingSlugs = new Set(getAllCatalogEntries().map((entry) => entry.slug))
  const manifest: ImportedStoryManifest = {
    schemaVersion: 1,
    storyId,
    storyTitle: buildStoryTitle(drafts),
    topicId,
    levels: buildLevelsManifest(drafts, storyId, existingSlugs),
  }
  const entries = buildCatalogEntries(drafts, manifest)
  const record: ImportedStoryRecord = {
    id: manifest.storyId,
    importedAt: new Date().toISOString(),
    manifest,
    entries,
  }
  return {
    record,
    manifestJson: manifest,
    previews: {
      manifestJson: manifest,
      levels: drafts.map((draft) => ({
        levelId: draft.levelId,
        issueJson: draft.issueJson,
        lexiconJson: draft.lexiconJson,
      })),
    },
  }
}

export function getNextGeneratedIssueNo(): number {
  return currentIssueNo()
}
