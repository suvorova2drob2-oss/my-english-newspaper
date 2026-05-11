/**
 * CPE Reading Part 6 для elite Venice: шесть вырезанных блоков (= жёсткие связные предложения/хвосты),
 * семь карточек в пуле (одно лишнее). Тексты `removed` — те же цепочки сегментов, что и в выпуске.
 */
import type { CpeExamPart6Bundle } from '../../../types/cpeExamPart6'

export const veniceEliteCpeExamPart6: CpeExamPart6Bundle = {
  paperLabelEn: 'Reading',
  partLabelEn: 'Part 6',
  introRu:
    'Шесть фрагментов вынуто из нашего журнального текста; в пуле семь карточек — одна лишняя. Выбирайте по смысловой связке (this/that/if/had they/And where…) и по грамматике клише: каждый блок вставляется только в одно узкое место.',
  instructionEn:
    'Six sentences or tight sentence-clusters have been removed from the passage. You have seven extracts, A–G, one of which does not belong in any gap. Drag each extract into its correct gap. One extract is irrelevant.',
  gaps: [
    {
      paragraphIndex: 1,
      removed: [
        ' gets a seat at the table. Several groups used the crowd to ',
        {
          phrase: 'object to inclusion',
          ru: 'возражать против участия (кого-либо в программе)',
        },
        `—protesting Russia first, Israel later—with knock-on closures for venues from the UK to France.`,
      ],
    },
    {
      paragraphIndex: 3,
      removed: [
        'Critics compared that flatness with rooms that remained ',
        {
          phrase: 'devoid of meaning or aesthetic pleasure',
          ru: 'лишённый смысла или эстетического удовольствия',
        },
        ', ',
        {
          grammarBlank: { accepted: ['as', 'As'] },
          ru: 'AS · связка as though (как будто).',
        },
        ' though the sculptures had been joylessly ',
        {
          phrase: 'plonked',
          ru: 'коллокация joylessly plonked — безрадостно «брошены» / водружены',
          clozeQuiz: {
            distractors: ['parked', 'perched', 'slotted'],
          },
        },
        ' into polished lobbies—the kind ',
        {
          grammarBlank: {
            accepted: [
              'nobody',
              'Nobody',
              'no-one',
              'No-one',
              'no one',
              'No one',
            ],
          },
          ru: 'NOBODY / NO-ONE · лобби, мимо которых «никто» не останавливается дважды.',
        },
        ' stops to admire twice.',
      ],
    },
    {
      paragraphIndex: 4,
      removed: [
        {
          wordFormation: {
            base: 'MARINE',
            surface: 'maritime',
          },
          ru: 'прилагательное от marine: морские метафоры в тексте журнала.',
        },
        ' metaphors resurfaced pavilion by pavilion: coastlines as identity, tides as mourning, docks as choke points for solidarity.',
      ],
    },
    {
      paragraphIndex: 5,
      removed: [
        '. And where plumbing turned conceptual, captions refused to ',
        {
          wordFormation: {
            base: 'SANITARY',
            surface: 'sanitise',
            aliases: ['sanitize'],
          },
          ru: 'глагол от sanitary (Br: sanitise): «прилизывать» формулировки; Am: sanitize.',
        },
        ' ',
        {
          phrase: 'urine',
          ru: 'моча',
        },
        ', ',
        {
          phrase: 'lavatories',
          ru: 'туалеты',
        },
        ', or even a staged ',
        {
          phrase: 'sewage spill',
          ru: 'разлив сточных вод',
        },
        `—body politics without perfume\u2019s politeness.`,
      ],
    },
    {
      paragraphIndex: 6,
      removed: [
        `Off the beaten path, `,
        {
          phrase: 'luminous video strands',
          ru: 'светящиеся видеополосы сразу нескольких работ',
        },
        '—including work that investigated alleged ',
        {
          phrase: 'sonic weaponry',
          ru: 'звуковое оружие',
        },
        '—might have added some ',
        {
          phrase: 'heft',
          ru: 'коллокация add heft to the show — дать программе веса / серьёзности',
          clozeQuiz: {
            distractors: ['gloss', 'froth', 'fluff'],
          },
        },
        ' to the show ',
        {
          grammarBlank: { accepted: ['had', 'Had'] },
          ru: 'HAD · инверсия (...might have had they sailed ≈ ...if they had sailed).',
        },
        ` they sailed closer to the `,
        {
          phrase: 'mothership',
          ru: 'флагманское место, «материнский корабль»; здесь главный кластер биеннале',
        },
        '.',
      ],
    },
    {
      paragraphIndex: 8,
      removed: [
        'Finally, Kouoh’s colleagues had ',
        {
          grammarBlank: { accepted: ['little', 'Little'] },
          ru: 'LITTLE · had little choice but to…',
        },
        ` choice but to pick up the `,
        {
          phrase: 'baton',
          ru: 'коллокация pick up the baton — подхватить эстафету, продолжить дело',
          clozeQuiz: {
            distractors: ['gavel', 'torch', 'reins'],
          },
        },
        '; many reviews sensed ',
        {
          phrase: 'an air of unfinished business',
          ru: 'атмосфера незавершённости',
        },
        ', as if her curatorial temperament ',
        {
          grammarBlank: { accepted: ['were', 'Were'] },
          ru: 'WERE · сослагательное после as if (формальное были).',
        },
        ` intermittently coming through. If you skim only the `,
        {
          phrase: 'argumentative English',
          ru: 'острый спорный журнальный английский (журнальный, с зачинами и противоречием)',
        },
        ` in `,
        {
          phrase: 'the folds',
          ru: 'между строк; в складках текста',
        },
        ', Venice still yields ',
        {
          phrase: 'key takeaways',
          ru: 'ключевые выводы; главное, что «забираешь» с собой после чтения',
        },
        '—political heat, ',
        {
          wordFormation: {
            base: 'SCENT',
            surface: 'scented',
          },
          ru: 'прилагательное/причастие от scent: scented scandal (= запах/скандал).',
        },
        ' scandal, ',
        {
          phrase: 'stamina art',
          ru: 'искусство на выносливость; работы-триатлоны для зрителей и тел артистов',
        },
        `, and mourning rendered as `,
        {
          phrase: 'mise-en-scène',
          ru: 'постановка сценки; фр. театр./кино',
        },
        '.',
      ],
    },
  ],
  distractor: [
    'Some insiders framed on-chain provenance as the ',
    {
      phrase: 'last word',
      ru: '(дистрактор) последнее слово в споре; отвлекающее от темы нашей рецензии.',
    },
    ' on curatorial honesty; in Venice after dark, ',
    {
      phrase: 'nobody mistook NFT chatter',
      ru: '(дистрактор) NFT-разговоры не воспринимались как что-то прикладное.',
    },
    ' for a workable answer ',
    {
      phrase: 'when the next dock queue',
      ru: '(дистрактор) когда очередь на причале',
    },
    ' had already swallowed your ',
    {
      phrase: 'entire appointment block',
      ru: '(дистрактор) когда одна очередь съела весь временной блок встреч.',
    },
    '.',
  ],
}
