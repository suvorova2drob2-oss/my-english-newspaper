export const CPE_PART7_SECTION_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const

export type CpeExamPart7SectionLetter = (typeof CPE_PART7_SECTION_LETTERS)[number]

export type CpeExamPart7Section = {
  letter: CpeExamPart7SectionLetter
  /** Краткая подпись блока над абзацами (англ.). */
  dekEn?: string
  /** Индексы абзацев `issue.body`, входящих в секцию. */
  paragraphIndices: readonly number[]
}

export type CpeExamPart7Statement = {
  id: string
  promptEn: string
  answer: CpeExamPart7SectionLetter
}

export type CpeExamPart7Bundle = {
  paperLabelEn: string
  partLabelEn: string
  introRu: string
  instructionEn: string
  /** Обычно 4–5 секций на латинские буквы. */
  sections: readonly CpeExamPart7Section[]
  /** Идеально 10 утверждений в духе CPE (парафразы / синонимы к тексту). */
  statements: readonly CpeExamPart7Statement[]
}
