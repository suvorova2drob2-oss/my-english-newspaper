import type { CpeExamPart7Bundle } from '../../../types/cpeExamPart7'

/**
 * Part 7 multiple matching для Venice Elite: те же абзацы, разбиты на A–E;
 * утверждения с парафразом (synonym-heavy scanning).
 */
export const veniceEliteCpeExamPart7: CpeExamPart7Bundle = {
  paperLabelEn: 'Reading',
  partLabelEn: 'Part 7',
  introRu:
    'Текст этого выпуска разбит на пять блоков с буквами A–E. Справа — десять утверждений в перефразе: нужно указать, в какой секции автор поднимает эту тему. Ищите синонимы и переформулировки, не дословные цитаты.',
  instructionEn:
    'The article is reorganised into five sections (A–E). You have ten statements describing ideas that occur in the text. For each statement choose the section (A–E) where that idea is mainly discussed. You may need to match paraphrases and synonyms rather than identical wording.',
  sections: [
    {
      letter: 'A',
      dekEn:
        'Opening frame: the lagoon as an argument about what matters now, with Alloway’s barbed line on networking.',
      paragraphIndices: [0],
    },
    {
      letter: 'B',
      dekEn:
        'Programme optics: Kouoh’s death and an “enhancement” brief set against preview-week politics and protest.',
      paragraphIndices: [1],
    },
    {
      letter: 'C',
      dekEn: 'Picture-desk turbulence: timelines, flesh, voyeuristic argument.',
      paragraphIndices: [2],
    },
    {
      letter: 'D',
      dekEn: 'Reined-in rooms vs past spectacle; aqueous choreography in the gardens.',
      paragraphIndices: [3, 4],
    },
    {
      letter: 'E',
      dekEn:
        'Olfactory gambits, subdued core programme, luminous margins, marquee video, argumentative close.',
      paragraphIndices: [5, 6, 7, 8],
    },
  ],
  statements: [
    {
      id: 'venice-p7-01',
      promptEn:
        'Where is Venice framed as an ongoing argument about what still “matters now” in art’s professional bubble, not as neutral scenery?',
      answer: 'A',
    },
    {
      id: 'venice-p7-02',
      promptEn:
        'Which section links curatorial mourning with reputational pressure framed under a single euphemistic theme?',
      answer: 'B',
    },
    {
      id: 'venice-p7-03',
      promptEn:
        'Which section tracks how preview-week politics and protest across pavilions punctuated the schedule before the public opening?',
      answer: 'B',
    },
    {
      id: 'venice-p7-04',
      promptEn:
        'Where does anecdote hinge on voyeuristic feed culture rather than on academic wall-text debate?',
      answer: 'C',
    },
    {
      id: 'venice-p7-05',
      promptEn:
        'Where are present rooms contrasted unfavourably with a prior pavilion’s flashy public energy?',
      answer: 'D',
    },
    {
      id: 'venice-p7-06',
      promptEn:
        'Which excerpt treats tidal metaphors almost as scripted crowd engineering on open water?',
      answer: 'D',
    },
    {
      id: 'venice-p7-07',
      promptEn:
        'Where do captions stubbornly dodge polite euphemisms about bodily fluids and staged waste?',
      answer: 'E',
    },
    {
      id: 'venice-p7-08',
      promptEn:
        'Which segment suggests the conspicuous absence of clickbait-era tech gimmicks becomes conversational news in itself?',
      answer: 'E',
    },
    {
      id: 'venice-p7-09',
      promptEn:
        'Where does craft that privileges editorial rhythm outweigh arguments about immaculate resolution?',
      answer: 'E',
    },
    {
      id: 'venice-p7-10',
      promptEn:
        'Which lines invite excavation between polemical seams while insisting payoffs remain perceptible?',
      answer: 'E',
    },
  ],
}
