import type { TopicId } from '../magazineTopics'
import type { ReadingLevelId } from '../readingLevels'
import type { Issue } from '../../types/issue'
import type { CpeExamPart5Bundle } from '../../types/cpeExamPart5'
import type { CpeExamPart6Bundle } from '../../types/cpeExamPart6'
import type { CpeExamPart7Bundle } from '../../types/cpeExamPart7'
import type { LexiconSection } from '../veniceKeyLexicon'

/** Одна строка оглавления: URL, карточка на главной, ссылка на тело выпуска. */
export type CatalogEntry = {
  slug: string
  topicId: TopicId
  levelId: ReadingLevelId
  /**
   * Один материал в трёх уровнях: одна строка группы для всех вариантов
   * (полоска Elementary / Intermediate / Elite и переключатели под статьёй).
   */
  readingVariantGroup?: string
  cardTitle: string
  cardTeaserRu: string
  cardHookEn: string
  /** Путь для подсказки в подвале выпуска; должен совпадать с реальным файлом `Issue`. */
  contentSourcePath: string
  issue: Issue
  /** Быстрый словарь уровня; не задавайте — вкладку «Словарь» скрывает `NewspaperIssue`. */
  lexicon?: LexiconSection[]
  /** Reading Part 5: MCQ по полному тексту. */
  cpeExamPart5?: CpeExamPart5Bundle
  /** Reading Part 6: семь карточек (шесть вырезанных предложений + дистрактор), вставки в текст `issue.body`. */
  cpeExamPart6?: CpeExamPart6Bundle
  /** Reading Part 7: секции текста с буквами + утверждения для множественного сопоставления. */
  cpeExamPart7?: CpeExamPart7Bundle
  /** Ровно один выпуск во всём каталоге с `true` остаётся героем главной обложки. */
  pinnedToCover?: boolean
}
