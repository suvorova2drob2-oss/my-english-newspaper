/**
 * Быстрый словарь для выпуска **Elite (C1–C2)** — `veniceBiennaleDemo.ts`.
 * Лексика intermediate / elementary — в `veniceLexiconIntermediate.ts`
 * и `veniceLexiconElementary.ts`.
 */

export type LexiconEntry = {
  en: string
  ru: string
}

export type LexiconSection = {
  title: string
  items: LexiconEntry[]
}

export const veniceKeyLexicon: LexiconSection[] = [
  {
    title: 'Образные выражения и метафоры',
    items: [
      { en: 'A sprawling celebration', ru: 'широкомасштабное празднование, «размашистый» фестиваль' },
      { en: 'An orgy of contact and communication', ru: 'оргия контактов и общения (очень плотный нетворкинг)' },
      { en: 'A barometer of taste', ru: 'барометр вкуса' },
      { en: 'A shop window for artists', ru: 'витрина для художников' },
      { en: 'A combustible mix', ru: 'взрывоопасная смесь факторов' },
      { en: 'All the rage', ru: 'писк моды, последний крик' },
      { en: 'Stops you in your tracks', ru: 'заставляет замереть от шока или восторга' },
    ],
  },
  {
    title: 'Искусство и атмосфера',
    items: [
      { en: 'Female nudity was everywhere', ru: 'женская нагота была повсюду' },
      { en: 'Art that stinks (the place out)', ru: 'искусство, от которого «воняет»; и каламбур: и дрянное, и букв. запах' },
      { en: 'Signature topless protest', ru: 'фирменный топлес как визитная карточка акции' },
      { en: 'Devoid of meaning / aesthetic pleasure', ru: 'лишённый смысла / эстетического наслаждения' },
      { en: 'Joylessly plonked', ru: 'безрадостно водружённый' },
      { en: 'Low-key and reflective', ru: 'сдержанный и вдумчивый' },
      { en: 'Added some heft to the show', ru: 'добавило бы экспозиции веса и значимости' },
    ],
  },
  {
    title: 'События и действие',
    items: [
      { en: 'Key takeaways', ru: 'главные выводы из материала' },
      { en: 'Punctuated the preview week', ru: 'прерывали / акцентировали неделю предпоказа' },
      { en: 'The main draw', ru: 'главная точка притяжения' },
      { en: 'Pulling huge crowds', ru: 'собирающий огромные толпы' },
      { en: 'Sloshed around / Submerged', ru: 'плескались в воде / погружённые под воду' },
      { en: 'Rolled out some of his greatest hits', ru: 'выкатил свои хиты прошлых лет' },
      { en: 'Pick up the baton', ru: 'подхватить эстафету' },
      { en: 'Intermittently coming through', ru: 'лишь изредка проступая, проявляясь' },
    ],
  },
  {
    title: 'Журналистский и общий контекст',
    items: [
      { en: 'An unavoidable talking point', ru: 'неизбежная тема для обсуждения' },
      { en: 'Appropriated from old biker mags', ru: 'заимствовано из старых байкерских журналов' },
      {
        en: 'Object to inclusion',
        ru: 'возражать против включения участника / темы в программе',
      },
      { en: 'Sonic weaponry', ru: 'звуковое оружие (в репортажах часто протест и полиция)' },
      { en: 'An air of unfinished business', ru: 'ощущение незавершённости' },
    ],
  },
  {
    title: 'Лексика про запахи',
    items: [
      { en: 'Various pongs', ru: 'разные неприятные запахи' },
      { en: 'Scented by', ru: 'наполненный запахом, «ароматизированный»' },
      { en: 'Fragrances', ru: 'ароматы, благовония' },
      { en: 'Freshly dug grave / rotting flowers', ru: 'свежая могила / гниющие цветы' },
      { en: 'Sewage spill / urine / lavatories', ru: 'разлив сточных вод / моча / туалеты' },
    ],
  },
]
