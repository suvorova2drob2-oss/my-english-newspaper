/** Cambridge CPE / C2 Reading Paper 1 — Part 5 style (single text · 6 MCQ). */

export type CpeMcqLetter = 'A' | 'B' | 'C' | 'D'

export type CpeExamPart5Question = {
  /** 1 … 6 in order of appearance in the passage */
  questionNo: number
  /** Question stem — English examination style */
  stem: string
  options: Record<CpeMcqLetter, string>
  correct: CpeMcqLetter
  /** Краткий комментарий после проверки (по желанию). */
  rationaleRu?: string
}

/** Набор вопросов к уже существующему элитному тексту выпуска. */
export type CpeExamPart5Bundle = {
  /** Например "Reading Paper 1" */
  paperLabelEn: string
  partLabelEn: string
  /** Подстрочное пояснение на русском */
  introRu: string
  /** Инструкция кандидату — английский, как на листке */
  instructionEn: string
  questions: readonly CpeExamPart5Question[]
}
