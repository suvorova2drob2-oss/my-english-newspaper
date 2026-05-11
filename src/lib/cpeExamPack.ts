import type { Issue } from '../types/issue'
import type { CpeExamPart5Bundle } from '../types/cpeExamPart5'
import type { CpeExamPart6Bundle } from '../types/cpeExamPart6'
import type { CpeExamPart7Bundle } from '../types/cpeExamPart7'
import {
  issueBodyHasGrammarBlank,
  issueBodyHasPhraseCloze,
  issueBodyHasWordFormation,
} from './segment'

/** Опциональные бандлы Reading Part 5–7 из каталога (`CatalogEntry`). */
export type CpeExamCatalogParts = {
  cpeExamPart5?: CpeExamPart5Bundle
  cpeExamPart6?: CpeExamPart6Bundle
  cpeExamPart7?: CpeExamPart7Bundle
}

export type CpeExamPackMeta = {
  hasPart1Cloze: boolean
  hasPart2Grammar: boolean
  hasPart3WordForm: boolean
  catalogPartCount: number
  cpeExamPartCount: number
  cpeHasExam: boolean
  cpeExamNestInner: boolean
  cpeExamTitleSuffix: string
}

/**
 * Одно место для подсчёта «какие части экзамена активны» по телу выпуска и каталогу.
 * Удобно при добавлении новых материалов — логика не дублируется в UI.
 */
export function getCpeExamPackMeta(
  body: Issue['body'],
  catalog: CpeExamCatalogParts,
): CpeExamPackMeta {
  const hasPart1Cloze = issueBodyHasPhraseCloze(body)
  const hasPart2Grammar = issueBodyHasGrammarBlank(body)
  const hasPart3WordForm = issueBodyHasWordFormation(body)

  const catalogPartCount =
    Number(Boolean(catalog.cpeExamPart5)) +
    Number(Boolean(catalog.cpeExamPart6)) +
    Number(Boolean(catalog.cpeExamPart7))

  const cpeExamPartCount =
    catalogPartCount +
    Number(hasPart1Cloze) +
    Number(hasPart2Grammar) +
    Number(hasPart3WordForm)

  const cpeHasExam = cpeExamPartCount > 0
  const cpeExamNestInner = cpeExamPartCount > 1

  const cpeExamTitleSuffix = [
    hasPart1Cloze && 'Part 1',
    hasPart2Grammar && 'Part 2',
    hasPart3WordForm && 'Part 3',
    catalog.cpeExamPart5 && 'Part 5',
    catalog.cpeExamPart6 && 'Part 6',
    catalog.cpeExamPart7 && 'Part 7',
  ]
    .filter((x): x is string => typeof x === 'string' && x.length > 0)
    .join(' · ')

  return {
    hasPart1Cloze,
    hasPart2Grammar,
    hasPart3WordForm,
    catalogPartCount,
    cpeExamPartCount,
    cpeHasExam,
    cpeExamNestInner,
    cpeExamTitleSuffix,
  }
}
