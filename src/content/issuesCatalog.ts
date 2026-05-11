/**
 * Общее оглавление сайта: склейка экспортов из `src/content/stories/<storyId>/catalogEntries.ts`.
 */
import type { TopicId } from './magazineTopics'
import type { ReadingLevelId } from './readingLevels'
import type { CatalogEntry } from './catalog/types'
import { READING_LEVEL_ORDER } from './readingLevels'
import { veniceBiennale2026CatalogEntries } from './stories/venice-biennale-2026/catalogEntries'

export type { CatalogEntry }
export { READING_LEVEL_ORDER }

/** Новый материал: добавляйте `…CatalogEntries` и подключайте в массив ниже. См. `src/content/stories/README.md`. */
export const ISSUES_CATALOG: CatalogEntry[] = [
  ...veniceBiennale2026CatalogEntries,
]

const levelOrderIndex = (id: ReadingLevelId) => {
  const i = READING_LEVEL_ORDER.indexOf(id)
  return i === -1 ? 999 : i
}

/**
 * Материалы рубрики для списка на главной: одна карточка на `readingVariantGroup`,
 * без дублирования материала, уже закреплённого на обложке.
 */
export function topicListingGroups(topicId: TopicId): CatalogEntry[][] {
  const cover = getCoverIssue()
  const coverGroup = cover?.readingVariantGroup ?? null
  const list = ISSUES_CATALOG.filter((e) => {
    if (e.topicId !== topicId) return false
    if (cover?.pinnedToCover && e.slug === cover.slug) return false
    if (
      cover?.pinnedToCover &&
      coverGroup &&
      e.readingVariantGroup === coverGroup
    ) {
      return false
    }
    return true
  })

  const byKey = new Map<string, CatalogEntry[]>()
  for (const e of list) {
    const key = e.readingVariantGroup ?? `__single__${e.slug}`
    const g = byKey.get(key) ?? []
    g.push(e)
    byKey.set(key, g)
  }

  return Array.from(byKey.values()).map((group) =>
    [...group].sort(
      (a, b) => levelOrderIndex(a.levelId) - levelOrderIndex(b.levelId),
    ),
  )
}

/** Заголовок и тизер карточки — как на обложке: приоритет Elite внутри группы. */
export function primaryCatalogEntry(group: CatalogEntry[]): CatalogEntry {
  const elite = group.find((x) => x.levelId === 'elite')
  return elite ?? group[group.length - 1]!
}

export function getIssueBySlug(slug: string | undefined) {
  if (!slug) return undefined
  return ISSUES_CATALOG.find((e) => e.slug === slug)
}

/** Варианты одного материала, от Elementary к Elite. */
export function readingVariantSiblings(entry: CatalogEntry): CatalogEntry[] {
  const g = entry.readingVariantGroup
  if (!g) return [entry]
  const ix = (id: ReadingLevelId) =>
    READING_LEVEL_ORDER.indexOf(id) === -1 ? 999 : READING_LEVEL_ORDER.indexOf(id)
  return ISSUES_CATALOG.filter((e) => e.readingVariantGroup === g).sort(
    (a, b) => ix(a.levelId) - ix(b.levelId),
  )
}

export function getCoverIssue(): CatalogEntry | undefined {
  const pinned = ISSUES_CATALOG.find((e) => e.pinnedToCover)
  return pinned ?? ISSUES_CATALOG[0]
}

export function issuesInTopic(topicId: TopicId) {
  return ISSUES_CATALOG.filter((e) => e.topicId === topicId)
}

/** В рубрике на главной; закреплённый «герой» не дублируется в списке той же рубрики. */
export function issuesInTopicListing(topicId: TopicId) {
  const cover = getCoverIssue()
  return ISSUES_CATALOG.filter((e) => {
    if (e.topicId !== topicId) return false
    if (cover?.pinnedToCover && e.slug === cover.slug) return false
    return true
  })
}
