/**
 * Общее оглавление сайта: склейка встроенных экспортов и материалов,
 * загруженных администратором через веб-интерфейс.
 */
import { useSyncExternalStore } from 'react'
import type { TopicId } from './magazineTopics'
import type { ReadingLevelId } from './readingLevels'
import type { CatalogEntry } from './catalog/types'
import { READING_LEVEL_ORDER } from './readingLevels'
import { veniceBiennale2026CatalogEntries } from './stories/venice-biennale-2026/catalogEntries'
import {
  loadImportedStories,
  subscribeImportedStories,
  useImportedStoriesReady,
} from '../lib/importedStoriesStorage'

export type { CatalogEntry }
export { READING_LEVEL_ORDER }

/** Встроенный каталог репозитория. */
export const STATIC_ISSUES_CATALOG: CatalogEntry[] = [
  ...veniceBiennale2026CatalogEntries,
]

/** Историческое имя: оставляем как снимок встроенного каталога для совместимости. */
export const ISSUES_CATALOG = STATIC_ISSUES_CATALOG

function importedCatalogEntries(): CatalogEntry[] {
  return loadImportedStories().flatMap((record) => record.entries)
}

let cachedCatalogFromImports: ReturnType<typeof loadImportedStories> | null = null
let cachedAllCatalogEntries: CatalogEntry[] = STATIC_ISSUES_CATALOG

export function getAllCatalogEntries(): CatalogEntry[] {
  const importedStories = loadImportedStories()
  if (importedStories === cachedCatalogFromImports) {
    return cachedAllCatalogEntries
  }
  cachedCatalogFromImports = importedStories
  cachedAllCatalogEntries = [...importedCatalogEntries(), ...STATIC_ISSUES_CATALOG]
  return cachedAllCatalogEntries
}

export function useCatalogEntries(): CatalogEntry[] {
  return useSyncExternalStore(
    subscribeImportedStories,
    getAllCatalogEntries,
    () => STATIC_ISSUES_CATALOG,
  )
}

/**
 * true — сюжеты с сервера подгружены хотя бы раз. Пока false, `useCatalogEntries()`
 * содержит только встроенные статьи — «сюжет не найден» рано считать финальным
 * (см. использование в IssuePage.tsx).
 */
export function useCatalogReady(): boolean {
  return useImportedStoriesReady()
}

const levelOrderIndex = (id: ReadingLevelId) => {
  const i = READING_LEVEL_ORDER.indexOf(id)
  return i === -1 ? 999 : i
}

/**
 * Материалы рубрики для списка на главной: одна карточка на `readingVariantGroup`,
 * без дублирования материала, уже закреплённого на обложке.
 */
export function topicListingGroups(
  topicId: TopicId,
  catalog: CatalogEntry[] = getAllCatalogEntries(),
): CatalogEntry[][] {
  const cover = getCoverIssue(catalog)
  const coverGroup = cover?.readingVariantGroup ?? null
  const list = catalog.filter((e) => {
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

export function getIssueBySlug(
  slug: string | undefined,
  catalog: CatalogEntry[] = getAllCatalogEntries(),
) {
  if (!slug) return undefined
  return catalog.find((e) => e.slug === slug)
}

/** Варианты одного материала, от Elementary к Elite. */
export function readingVariantSiblings(
  entry: CatalogEntry,
  catalog: CatalogEntry[] = getAllCatalogEntries(),
): CatalogEntry[] {
  const g = entry.readingVariantGroup
  if (!g) return [entry]
  const ix = (id: ReadingLevelId) =>
    READING_LEVEL_ORDER.indexOf(id) === -1 ? 999 : READING_LEVEL_ORDER.indexOf(id)
  return catalog
    .filter((e) => e.readingVariantGroup === g)
    .sort((a, b) => ix(a.levelId) - ix(b.levelId))
}

export function getCoverIssue(
  catalog: CatalogEntry[] = getAllCatalogEntries(),
): CatalogEntry | undefined {
  const pinned = catalog.find((e) => e.pinnedToCover)
  return pinned ?? catalog[0]
}

export function issuesInTopic(
  topicId: TopicId,
  catalog: CatalogEntry[] = getAllCatalogEntries(),
) {
  return catalog.filter((e) => e.topicId === topicId)
}

/** В рубрике на главной; закреплённый «герой» не дублируется в списке той же рубрики. */
export function issuesInTopicListing(
  topicId: TopicId,
  catalog: CatalogEntry[] = getAllCatalogEntries(),
) {
  const cover = getCoverIssue(catalog)
  return catalog.filter((e) => {
    if (e.topicId !== topicId) return false
    if (cover?.pinnedToCover && e.slug === cover.slug) return false
    return true
  })
}
