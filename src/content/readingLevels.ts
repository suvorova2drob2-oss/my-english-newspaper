/** Ярлыки уровней на карточках и в тексте выпуска. */
export const READING_LEVELS = {
  elite: {
    id: 'elite' as const,
    editionTabEn: 'Elite',
    badgeRu: 'Elite (C1–C2)',
    subtitleRu:
      'Плотный журнальный English (ориентир C1–C2): сложная лексика, длинные фразы, ирония и образность.',
  },
  intermediate: {
    id: 'intermediate' as const,
    editionTabEn: 'Intermediate',
    badgeRu: 'Intermediate (B1–B2)',
    subtitleRu:
      'Ориентир B1–B2: яснее, чем Elite, но богаче, чем Elementary — средняя длина предложений.',
  },
  elementary: {
    id: 'elementary' as const,
    editionTabEn: 'Elementary',
    badgeRu: 'Elementary',
    subtitleRu:
      'Короткий английский в тексте. При наличии блока — развёрнутая русская сводка теми же разделами.',
  },
} as const

export type ReadingLevelId = keyof typeof READING_LEVELS

/** Порядок «проще → сложнее» для полоски редакций и кнопок перехода. */
export const READING_LEVEL_ORDER: ReadingLevelId[] = [
  'elementary',
  'intermediate',
  'elite',
]
