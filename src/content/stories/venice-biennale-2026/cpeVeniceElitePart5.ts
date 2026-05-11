/**
 * Шесть вопросов в духе CPE Reading Part 5 к тексту `veniceBiennaleDemo` (elite).
 * Акцент на тоне, импликации, метафорах — не фактической викторине.
 */
import type { CpeExamPart5Bundle } from '../../../types/cpeExamPart5'

export const veniceEliteCpeExamPart5: CpeExamPart5Bundle = {
  paperLabelEn: 'Reading',
  partLabelEn: 'Part 5',
  introRu:
    'Один непрерывный текст выпуска (как в Reading Paper 1), затем шесть вопросов с вариантами A–D. Порядок вопросов следует порядку абзацев материала.',
  instructionEn:
    'Read the passage below which is reproduced from your digital edition without cuts. Choose the answer (A, B, C or D) which you think fits best according to the text. There are six questions.',
  questions: [
    {
      questionNo: 1,
      stem: 'Lawrence Alloway’s remark about Venice as “an orgy of contact and communication” is woven into the opening mainly in order to',
      options: {
        A: 'prove that insiders no longer recognise what counts as serious art.',
        B: 'locate Venice biennial buzz within an older genealogy of obsessive networking rituals.',
        C: 'suggest critics have exaggerated the logistical chaos of preview week.',
        D: 'lend scientific authority to the claim that rumours spread faster nowadays.',
      },
      correct: 'B',
      rationaleRu:
        'Ставит фестиваль в традицию бесконечных встреч и «нетворка» без отмены авторской иронии — не доказательство про serious art или «научную» авторитетность.',
    },
    {
      questionNo: 2,
      stem: 'The vignette describing groups mobilising crowds to protest “who gets a seat at the table”—with ripple closures down country lines—functions mainly as',
      options: {
        A: 'a neutral museum guide to queue etiquette.',
        B: 'evidence that preview politics can escalate from symbolic protest to logistical consequences for venues.',
        C: 'praise for consensual diplomacy across all pavilions.',
        D: 'proof that biennale organizers have banned contested national booths outright.',
      },
      correct: 'B',
      rationaleRu:
        'Связка object to inclusion / knock-on closures — не гид по очередям и не запрет стендов, а эскалация от символики к последствиям.',
    },
    {
      questionNo: 3,
      stem: 'The picture-desk portrait of activist choreography amid “Female nudity was everywhere” headlines is used to stress that discourse has become',
      options: {
        A: 'wholly academic, routed through catalogue footnotes.',
        B: 'a fast, voyeuristic argument about whom spectacle serves and whom it sidelines.',
        C: 'indifferent to visual rhetoric compared with budget rows.',
        D: 'hostile to archival photography on principle.',
      },
      correct: 'B',
      rationaleRu:
        'Акцент на ленте и «честном» вопросе who is spectacle for — не про сноски каталога и не про бюджеты.',
    },
    {
      questionNo: 4,
      stem: 'The juxtaposition between pavilions “drained of colour” after the earlier cycle’s “lively spectacle” conveys the criticism that efforts to “play it safe”',
      options: {
        A: 'can feel like a punitive bleaching-out of exuberance mistaken for conscientious seriousness.',
        B: 'successfully tame American maximalism once and for all.',
        C: 'were dictated solely by dwindling pigment budgets.',
        D: 'align curators morally with monochrome photography traditions.',
      },
      correct: 'A',
      rationaleRu:
        'Контраст «яркое прежнее шоу» vs «выцветшее после осторожной политики» — оттенок критики, а не бюджеты или «монохром традиций».',
    },
    {
      questionNo: 5,
      stem: 'The writer’s treatment of captions that refuse to “sanitise urine, lavatories… sewage spill” most closely suggests',
      options: {
        A: 'anxiety that vulgar diction lowers international prestige.',
        B: 'an appreciation when language mirrors art’s corporeal bluntness.',
        C: 'indifference, since explanatory panels rarely influence visitor flow.',
        D: 'scepticism toward translators incapable of euphemisms.',
      },
      correct: 'B',
      rationaleRu:
        'Подчёркивается отказ «причесать» тело как тему и материальный запах — как связка текст↔работа без морализаторства только ради престижа.',
    },
    {
      questionNo: 6,
      stem: 'The closing cluster—mourning rendered as mise-en-scène alongside “political heat… stamina art”—serves to underscore that Venice this year oscillates between',
      options: {
        A: 'erasure of grief through pure entertainment.',
        B: 'staged mourning, sensory scandal, and argument that still survives between the folds of language.',
        C: 'a mandate to skim argumentative English wherever it peaks.',
        D: 'a rejection of critical vocabulary in mainstream reviews.',
      },
      correct: 'B',
      rationaleRu:
        'Итоговый микс связывает траур как сцену, сенсационность и сохранённый аргумент в языке — не «удаление траура» ни лозунг «листай быстрее».',
    },
  ],
}
