import type { ReadingLevelId } from './readingLevels'
import { READING_LEVEL_ORDER } from './readingLevels'
import type { CatalogEntry } from './issuesCatalog'
import { readingVariantSiblings } from './issuesCatalog'

/** Соседние уровни одного материала — для ссылок «проще / сложнее». */
export function readingNeighborSlugs(
  entry: CatalogEntry,
  catalog?: CatalogEntry[],
): {
  easier?: string
  harder?: string
  /** С Elite сразу на самый простой вариант (Elementary). */
  elementarySkip?: string
  /** С Elementary сразу на Elite. */
  eliteSkip?: string
} {
  const sibs = readingVariantSiblings(entry, catalog)
  if (sibs.length <= 1) return {}

  const byLevel = (id: ReadingLevelId) =>
    sibs.find((x) => x.levelId === id)?.slug

  const idx = READING_LEVEL_ORDER.indexOf(entry.levelId)
  const easier =
    idx > 0 ? byLevel(READING_LEVEL_ORDER[idx - 1]!) : undefined
  const harder =
    idx >= 0 && idx < READING_LEVEL_ORDER.length - 1
      ? byLevel(READING_LEVEL_ORDER[idx + 1]!)
      : undefined

  return {
    easier,
    harder,
    elementarySkip:
      entry.levelId === 'elite' ? byLevel('elementary') : undefined,
    eliteSkip:
      entry.levelId === 'elementary' ? byLevel('elite') : undefined,
  }
}
