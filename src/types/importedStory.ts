import type { CatalogEntry } from '../content/catalog/types'
import type { TopicId } from '../content/magazineTopics'
import type { ReadingLevelId } from '../content/readingLevels'

export type ImportedStoryLevelManifest = {
  levelId: ReadingLevelId
  slug: string
  cardTitle: string
  cardTeaserRu: string
  cardHookEn: string
  issueFile: string
  lexiconFile: string
  pinnedToCover?: boolean
  cpeExamPart5File?: string
  cpeExamPart6File?: string
  cpeExamPart7File?: string
}

export type ImportedStoryManifest = {
  schemaVersion: 1
  storyId: string
  storyTitle: string
  topicId: TopicId
  levels: ImportedStoryLevelManifest[]
}

export type ImportedStoryRecord = {
  id: string
  importedAt: string
  manifest: ImportedStoryManifest
  entries: CatalogEntry[]
}
