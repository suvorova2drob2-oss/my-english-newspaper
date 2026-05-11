/** Подписи трекера чтения / gamification — вынесены отдельно от общего uiRu. */
export type UiStreakStrings = {
  trackerEyebrow: string
  dayLabel: string
  of365: string
  milestoneRu: string
  viewCertificate: string
  certTitleEn: string
  certSubtitleRu: string
  certBodyRu: string
  certSeal: string
  certClose: string
  certDismissNote: string
  resetStreakRu: string
  /** Показ под трекером, если localStorage недоступен (приватное окно и т.п.) */
  storageUnavailableRu: string
}

export const streakUiRu: UiStreakStrings = {
  trackerEyebrow: 'Серия чтения · reading streak',
  dayLabel: 'День',
  of365: 'из 365',
  milestoneRu: 'Статус',
  viewCertificate: 'Золотой сертификат',
  certTitleEn: 'Certificate of the Intellectual Elite',
  certSubtitleRu: 'Вы завершили годовую серию ежедневных возвращений к тексту.',
  certBodyRu:
    'Этот журнал заносит вас в почётный список читателей, завершивших 365 засчитанных дней чтения: каждый день фиксируется завершением сессии таймера на странице выпуска; между засчитанными днями допускается окно до 48 часов.',
  certSeal: 'PEERAGE OF PRINT',
  certClose: 'Закрыть',
  certDismissNote:
    'Больше не показывать при заходе (сертификат можно открыть кнопкой на главной)',
  resetStreakRu:
    'Засчитывается день серии только после кнопки «Стоп» на таймере чтения внутри выпуска (простого захода на сайт недостаточно). Серия хранится в браузере на этом устройстве.',
  storageUnavailableRu:
    'Хранилище браузера недоступно — серия не сохранится между визитами (часто так в приватном режиме). Откройте сайт в обычном окне.',
}
