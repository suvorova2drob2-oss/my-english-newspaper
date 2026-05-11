/**
 * Рубрики «журнала» на главной. Можно добавлять темы по мере выпусков.
 */
export const MAGAZINE_TOPICS = [
  {
    id: 'culture',
    labelEn: 'Culture',
    labelRu: 'Культура',
    blurbRu: 'Выставки, театр, музыка, книжные тренды',
  },
  {
    id: 'lifestyle',
    labelEn: 'Lifestyle',
    labelRu: 'Образ жизни',
    blurbRu: 'Путешествия, город, еда, быт',
  },
  {
    id: 'films',
    labelEn: 'Films',
    labelRu: 'Кино',
    blurbRu: 'Премьеры, фестивали, разговор о кадре',
  },
  {
    id: 'games',
    labelEn: 'Games',
    labelRu: 'Игры',
    blurbRu: 'Видеоигры, инди, нарратив и дизайн',
  },
  {
    id: 'science',
    labelEn: 'Science & ideas',
    labelRu: 'Наука и идеи',
    blurbRu: 'Исследования, климат, технологии простым языком',
  },
  {
    id: 'business',
    labelEn: 'Business',
    labelRu: 'Бизнес и работа',
    blurbRu: 'Офис, карьера, экономика без занудства',
  },
] as const

export type TopicId = (typeof MAGAZINE_TOPICS)[number]['id']
