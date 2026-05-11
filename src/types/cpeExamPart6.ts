import type { Segment } from './issue'

/** Карточка в пуле; `slot:N` — корректный ответ только для соответствующего пропуска. */
export type CpePart6PoolId =
  | 'slot:0'
  | 'slot:1'
  | 'slot:2'
  | 'slot:3'
  | 'slot:4'
  | 'slot:5'
  | 'distractor'

export type CpeExamPart6Gap = {
  paragraphIndex: number
  removed: Segment[]
}

export type CpeExamPart6Bundle = {
  paperLabelEn: string
  partLabelEn: string
  introRu: string
  instructionEn: string
  /**
   * Ровно шесть вырезок в порядке чтения: ответом слота k считается `gaps[k].removed`.
   */
  gaps: readonly [
    CpeExamPart6Gap,
    CpeExamPart6Gap,
    CpeExamPart6Gap,
    CpeExamPart6Gap,
    CpeExamPart6Gap,
    CpeExamPart6Gap,
  ]
  distractor: Segment[]
}
