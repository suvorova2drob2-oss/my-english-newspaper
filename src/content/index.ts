/** Публичное API папки content: каталог, рубрики, текущий учебный файл. */
export const activeIssueSourcePath = 'src/content/veniceBiennaleDemo.ts'

export { veniceBiennaleDemo as activeIssue } from './veniceBiennaleDemo'

export { veniceKeyLexicon } from './veniceKeyLexicon'

export { MAGAZINE_TOPICS } from './magazineTopics'
export { READING_LEVEL_ORDER, READING_LEVELS } from './readingLevels'
export {
  ISSUES_CATALOG,
  STATIC_ISSUES_CATALOG,
  getAllCatalogEntries,
  getIssueBySlug,
  getCoverIssue,
  issuesInTopic,
  issuesInTopicListing,
  useCatalogEntries,
  type CatalogEntry,
} from './issuesCatalog'

export type { Issue } from '../types/issue'
