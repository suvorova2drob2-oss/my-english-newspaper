/**
 * Все подписи интерфейса на русском — правьте здесь, не рыская по компонентам.
 */
export const uiRu = {
  skipToArticle: 'К основному тексту / Skip to article',
  mastheadMetaLabel: 'Выходные данные выпуска',
  hint:
    'Подчёркнутое слово — глосс по клику. Ниже в колонке текст цельный, без пропусков — для спокойного чтения. Задания Part 1–3 и при необходимости Part 5–7 открываются в Exam mode под текстом.',
  footerNote:
    'Редактируйте текст выпуска в папке content/ (см. content/index.ts). Текущий файл:',
  dialog: {
    close: 'Закрыть',
    phraseLabel: 'Фраза',
    translationLabel: 'Перевод / пояснение',
  },
  /** Выезжающая панель словаря */
  quickLexiconTitle: 'Быстрый словарь',
  /** Кнопка на правом краю экрана */
  quickLexiconTab: 'Словарь',
  quickLexiconClosePanel: 'Свернуть',
  /** Полоска выбора уровня чтения (как «редакции» одного материала) */
  readingEditionLabel: 'Reading edition · версия текста',
  /** Блок «другая сложность» под статьёй */
  levelJump: {
    sectionTitleRu: 'Другая сложность · same story',
    eliteConfusedEn: "I'm confused — show me simpler English",
    eliteConfusedRu: 'Тот же сюжет: Intermediate (B1–B2), проще формулировки.',
    eliteStillDenseEn: 'Still too dense? Elementary + Russian recap',
    eliteStillDenseRu: 'Упрощённый английский и развёрнутая русская сводка ниже.',
    midConfusedEn: "I'm confused — simpler English please",
    midConfusedRu: 'Вариант Elementary: короткие фразы и большая русская сводка.',
    midFullArticleEn: 'I want the full article — hit me with Elite (C1–C2)',
    midFullArticleRu: 'Журнальный Elite — плотный текст, как на обложке.',
    elemLevelUpEn: 'Level up: Intermediate',
    elemLevelUpRu: 'Тот же сюжет, больше деталей и лексики (B1–B2).',
    elemEliteEn: 'I want to be elite (no safety net)',
    elemEliteRu: 'Сразу сложный текст — только для смелых.',
  },
  /** Главная «обложка» */
  homeMastheadEyebrow: 'Учебный журнал',
  /** Главная: главный редакционный тезис (+ Elementary ниже того же блока) */
  homeManifestoAria: 'О журнале: для кого и как читать',
  homeManifestoEn:
    'Master high-level English through authentic media. A strong fit for exam prep and curious minds.',
  homeManifestoRu:
    'Осваивайте английский высокого уровня через аутентичные СМИ. Подойдёт для подготовки к экзаменам и для любознательных умов.',
  homeManifestoBeginnersEn:
    'Same stories in Elementary—short sentences, glosses on tap, full Russian recap—beginners welcome.',
  homeManifestoBeginnersRu:
    'Те же темы адаптированы под Elementary: короче фразы, глоссы по словам, развёрнутая русская сводка — начинающим не страшно.',
  homeFeaturedKicker: 'Сейчас в номере',
  homeLevelsPill: 'Уровень',
  homeReadIssue: 'Читать выпуск',
  homeEmptyTopic:
    'Скоро здесь появятся тексты — пришлите тему или пересказ, добавим выпуск.',
  homeFooterNote:
    'Один материал может быть в трёх «редакциях»: Elementary, Intermediate и Elite (C1–C2) — полоска над текстом выпуска. Словарь справа подстраивается под уровень. День серии чтения на главной добавляется только после таймера внутри выпуска (не от одного перехода по ссылке).',
  issueBackHome: '← На главную',
  skipToFeatured: 'К первому материалу на главной',
  skipToStreak: 'К счётчику серии чтения',
  skipToProficiencyExercises: 'К режиму упражнений · Proficiency',
  skipToCpeExam: 'К exam mode · C2 Reading',
  phraseCloze: {
    gapMark: '[ ··· ]',
    gapAria: 'Пропуск слова · нажмите и выберите вариант',
  },
  grammarGap: {
    blankAria: 'Грамматический пропуск · введите одно слово',
  },
  /** Заголовок exam mode собирается в `NewspaperIssue` как outerKicker + Part 5 · Part 6 · … */
  cpeExamPack: {
    outerKicker: 'Exam mode · C2 Reading · ',
    outerHintPick:
      'Выберите Part 1, Part 2, Part 3, Part 5, Part 6 или Part 7 ниже — раскроется только выбранное задание.',
    pickPart1Summary:
      'Part 1 · multiple cloze · текст слева · варианты A–D в колонке справа',
    pickPart2Summary:
      'Part 2 · open cloze · грамматические пропуски · вписать слово в поле',
    pickPart3Summary:
      'Part 3 · word formation · поле для слова · корень справа от пропуска',
    pickPart5Summary:
      'Part 5 · multiple choice · шесть вопросов (один текст, варианты A–D)',
    pickPart6Summary:
      'Part 6 · gapped text · шесть пропусков, семь фрагментов (перетаскивание)',
    pickPart7Summary:
      'Part 7 · multiple matching · 10 утверждений × секции A–E · scanning · synonyms',
    pickPartSummaryAriaPrefix: 'Показать задание',
    /** Part 6: несовпадение вырезки с телом статьи после правок контента */
    part6RenderErrorRu:
      'Задание Part 6 временно недоступно: рассинхрон текста и вырезок. Сообщите автору или откройте прошлую сборку; проверка `npm run validate` подскажет разработчику место ошибки.',
  },
  /** Reading Part 1: тот же лексический кловз — отрывок в листке, интерфейс как Part 5/6/7 */
  cpeExamPart1: {
    aria: 'Exam mode · Cambridge C2 Reading Part 1 · lexical cloze',
    foldHint:
      'Раскройте Part 1: отметьте варианты справа, затем «Проверить ответы» — счёт и разбор. В основном тексте до проверки остаются номера пропусков.',
    paperLabelEn: 'Cambridge English C2 Proficiency',
    partLabelEn: 'Reading · Part 1 · lexical cloze',
    introRu:
      'Сначала отметьте по одному варианту A–D для каждого пропуска справа, затем нажмите «Проверить ответы» — появится счёт, подсветка в тексте и краткий разбор по коллокациям. Под пунктиром в основном тексте — фразы только для глосса.',
    instructionEn:
      'Choose the answer (A, B, C, or D) which you think fits best according to the text.',
    passageHeading: 'Текст для чтения (Part 1)',
    gapsAsideAria: 'Пропуски Part 1 · варианты A–D',
    gapsHeading: 'Варианты по пропускам · A–D',
    gapsSidebarHintRu:
      'Выберите ответ по каждому номеру; текст слева останется с пропусками до проверки. После отправки ответ менять нельзя — только «Сбросить всё».',
    gapLegendPrefix: 'Пропуск',
    submitAnswers: 'Проверить ответы',
    answerAllGaps: 'Сначала выберите вариант A–D для каждого пропуска.',
    reset: 'Сбросить всё',
    scoreCorrectLabel: 'Верно:',
    scoreOutOfMid: 'из',
    mistakesLabel: 'Ошибок:',
    breakdownTitle: 'Разбор по пропускам',
    yourChoiceRu: 'Ваш выбор',
    answerKeyRu: 'Верная коллокация',
    noteLabelRu: 'Уточнение',
    wrongMarkRu: 'Ошибка',
    correctMarkRu: 'Верно',
  },
  /** Part 2 · Open cloze · Use of English: без вариантов, маленькие слова — в тексте или в этом же блоке экзамена. */
  cpeExamPart2: {
    aria: 'Exam mode · Cambridge C2 · Part 2 · open cloze (grammar gaps)',
    foldHint:
      'В колонках выше текст для чтения — цельный, без «дырок». Пропуски Part 2 с полями ввода только на этом листе: ответьте, нажмите «Проверить» и посмотрите разбор.',
    paperLabelEn: 'Cambridge English C2 Proficiency',
    partLabelEn: 'Reading · Part 2 · grammar gaps (open)',
    introRu:
      'Небольшие функциональные слова (предлоги, частицы, связки) — нужно набрать вручную, без меню подсказок. Регистр и лишний пробел в конце допуски не гонят: сверка мягкая. У каждого пропуска слева от поля указан его номер.',
    instructionEn:
      'Read the passage. Insert one suitable word where each gap opens; there are no prompts — only grammar and context.',
    passageHeading: 'Текст с пропусками (Part 2)',
    gapAriaPrefix: 'Грамматический пропуск',
    gapNumberTitle: 'Номер пропуска (ответ набирайте справа в сером поле)',
    submitAnswers: 'Проверить ответы',
    answerEveryGap: 'Заполните каждый серый пропуск (можно хотя бы набросать).',
    reset: 'Сбросить всё',
    scoreCorrectLabel: 'Верно:',
    scoreOutOfMid: 'из',
    mistakesLabel: 'Ошибок:',
    breakdownTitle: 'Разбор по пропускам',
    keyWordRu: 'Эталон (один из допустимых вариантов)',
    wrongMarkRu: 'Ошибка',
    correctMarkRu: 'Верно',
    noteLabelRu: 'Уточнение',
    filledSuffix: 'пропусков с текстом · Part 2',
    yourTypedRu: 'Вы ввели',
  },
  /** Part 3 · Word formation: корень вынесен вправо от пропуска, в тексте нужна производная форма. */
  cpeExamPart3: {
    aria: 'Exam mode · Cambridge C2 · Part 3 · word formation',
    foldHint:
      'В тексте выпуска выше слова уже в правильной форме — для спокойного чтения. Здесь пропуск + корень CAPS справа: наберите форму как в билете, затем «Проверить».',
    paperLabelEn: 'Cambridge English C2 Proficiency',
    partLabelEn: 'Reading · Part 3 · word formation',
    introRu:
      'У каждого пропуска справа на «полях» дана исходная форма корня — получите нужную по смыслу и грамматике часть речи. Слева от поля указан номер пропуска.',
    instructionEn:
      'Use the word given in CAPITALS next to each gap to form a word that fits the context.',
    passageHeading: 'Текст с пропусками (Part 3)',
    gapAriaPrefix: 'Пропуск словообразования',
    baseWordLabel: 'корень',
    baseWordTitle: 'Исходная форма для словообразования',
    submitAnswers: 'Проверить ответы',
    answerEveryGap: 'Заполните каждый пропуск словообразования.',
    reset: 'Сбросить всё',
    scoreCorrectLabel: 'Верно:',
    scoreOutOfMid: 'из',
    mistakesLabel: 'Ошибок:',
    breakdownTitle: 'Разбор по пропускам',
    baseInTaskRu: 'Корень в задании',
    answerInTextRu: 'Верная форма в тексте',
    wrongMarkRu: 'Ошибка',
    correctMarkRu: 'Верно',
    noteLabelRu: 'Уточнение',
    filledSuffix: 'пропусков с текстом · Part 3',
    yourTypedRu: 'Вы ввели',
  },
  /** Раскладка как в CPE Reading Part 5: один текст + 6 MCQ */
  cpeExamPart5: {
    aria: 'Exam mode · Cambridge C2 Reading Part 5',
    foldSummary: 'Part 5 · множественный выбор · вопросы 1–6',
    foldHint:
      'Один текст в «листочном» виде и шесть вопросов A–D. Чтобы добраться сюда: Exam mode сверху, затем раскройте Part 5.',
    passageHeading: 'Текст для чтения',
    questionsHeading: 'Вопросы 1–6',
    checkAnswers: 'Проверить ответы',
    reset: 'Сбросить выбор',
    scoreLabel: 'Верно:',
    outOf: 'из',
    unanswered: 'Сначала отметьте вариант по каждому вопросу.',
    rationaleLabel: 'Почему так (кратко):',
  },
  cpeExamPart6: {
    aria: 'Exam mode · Reading Part 6 · gapped text',
    foldSummary: 'Part 6 · Gapped text (drag & drop)',
    foldHint:
      'Вырезанные блоки нужно вернуть в узкое место в тексте по связности (that / had they / And where …). Откройте через Exam mode → Part 6.',
    passageHeading: 'Текст с пропусками',
    poolAria: 'Пул фрагментов A–G',
    poolHeading: 'Пул фрагментов текста',
    poolHint:
      'Каждая карточка — вырванное предложение или плотный хвост из статьи. Одна строка здесь ни к одному пропуску не подходит.',
    recycleZone:
      'Отпустите здесь, чтобы убрать фрагмент из пропуска обратно в пул.',
    gapLabel: 'Пропуск',
    dropHint: 'Перетащите сюда подходящий фрагмент.',
    removeFromGap: 'Убрать из пропуска',
    checkLayout: 'Проверить расстановку',
    reset: 'Сбросить пазл',
    scoreLabel: 'Верно по пропускам:',
    outOf: 'из',
    needAllSlots: 'Заполните все шесть пропусков.',
    extraInPoolCorrect:
      'Лишний фрагмент верно остался в пуле — ни одного «чужого» пропуска.',
    extraMisplaced: 'Этот фрагмент в пропуске не уместился по смыслу.',
    perfectBrief:
      'Все шесть на местах, лишний в пуле — отличное чтение структуры текста.',
  },
  cpeExamPart7: {
    foldHint:
      'Тот же текст, но сгруппирован по секциям A–E; формулировки утверждений «переодеты» синонимами и перифразами. Откройте через Exam mode → Part 7.',
    aria: 'Exam mode · Reading Part 7 · multiple matching',
    passageHeading: 'Текст по секциям',
    passageAria: 'Выпуск, разбитый на секции для сопоставления',
    statementsHeading: 'Утверждения · 10',
    listAria: 'Список утверждений и выбор секции',
    listHint:
      'Ищите смысл, а не точные строки — в тексте автор опирается на другую лексику (принцип «financial risk ↔ pecuniary jeopardy»).',
    sectionAriaPrefix: 'Секция',
    selectLabel: 'Секция',
    statementAriaPrefix: 'Утверждение',
    correctPrefix: 'Верно:',
    check: 'Проверить сопоставления',
    reset: 'Сбросить',
    scoreLabel: 'Верно:',
    outOf: 'из',
    needAll: 'Выберите секцию A–E для каждого пункта.',
  },
  /** Цепочка упражнений только в выпуске Elite (ниже лида статьи) */
  proficiencyWorkshop: {
    aria: 'Proficiency · упражнения по абзацам',
    exercisesFoldSummary: 'Режим упражнений · Proficiency Lab',
    exercisesFoldHint:
      'Выше открыта полная статья как раньше. Здесь — по шагам: абзац, пропуски, охота за коллокацией в тексте, пересказ.',
    kicker: 'Proficiency Lab · только Elite',
    stepRead: 'Чтение',
    stepCloze: 'Пропуски',
    stepTreasure: 'Охота в тексте',
    stepRetell: 'Пересказ',
    nextToCloze: 'Дальше: заполните коллокации',
    skipToRetellShort: 'К пересказу',
    checkCloze: 'Проверить коллокации',
    clozeHint: 'Впишите ту же английскую фразу, что была в тексте (допускаем мелкие отличия в кавычках и пробелах).',
    clozePerfect: 'Совпадает с авторским текстом.',
    clozeFix: 'Подсветим поля — поправьте формулировки.',
    revealCloze: 'Показать ответы',
    treasureLead:
      'Простая английская подсказка — найдите в абзаце точную авторскую коллокацию (клик по фразе).',
    paragraphChip: 'Абзац',
    treasureProgress: 'Найдено',
    treasureWrong: 'Не та строка — ориентируйтесь на смысл подсказки.',
    treasureDone: 'Все подсказки отмечены в тексте.',
    toRetell: 'К пересказу',
    retellLead:
      'Остались только ключевые фразы. Перескажите абзац вслух или письменно — связно, опираясь на эти блоки.',
    retellKeywords: 'Опоры',
    timerLabel: 'Таймер',
    timerDone: 'Время вышло — можно продолжать или перейти дальше.',
    nextParagraph: 'Следующий абзац',
    workshopFinish: 'Завершить тренировку',
    workshopDone:
      'Тренировка по абзацам закончена. Полный текст выпуска — выше на этой странице.',
    noPhrasesPara: 'В этом абзаце нет глоссов — кратко перескажите смысл и переходите дальше.',
    audioSoon: 'Аудио · скоро',
    audioAria: 'Воспроизведение записи выпуска (пока недоступно)',
  },
  readingTimer: {
    title: 'Таймер чтения этого выпуска',
    start: 'Старт',
    stop: 'Стоп · зафиксировать время',
    reset: 'Сбросить',
    hint:
      'Нажмите «Старт» перед чтением. После «Стоп» покажем время. День серии добавится только если сессия длилась не менее 20 секунд (защита от случайных нажатий). Один засчитанный день — один раз за календарную дату.',
    running: 'Идёт чтение:',
    resultLabel: 'Время сессии:',
    tooShort:
      'Сессия слишком короткая — день серии не засчитан. Прочитайте чуть дольше и снова нажмите «Стоп».',
    awarded: 'Сегодняшний день серии засчитан. Загляните на главную — счётчик обновился.',
    alreadyToday:
      'Сегодня день уже был засчитан ранее — серия не изменилась. Можно спокойно дочитать без повторного учёта.',
    resetStreakNote:
      'Правила серии и хранение прогресса — в полоске «Серия чтения» на главной.',
  },
} as const

export type CpeExamPackUiCopy = (typeof uiRu)['cpeExamPack']

export type CpeExamPart1UiCopy = (typeof uiRu)['cpeExamPart1']

export type CpeExamPart2UiCopy = (typeof uiRu)['cpeExamPart2']

export type CpeExamPart3UiCopy = (typeof uiRu)['cpeExamPart3']

export type CpeExamPart5UiCopy = (typeof uiRu)['cpeExamPart5']

export type CpeExamPart6UiCopy = (typeof uiRu)['cpeExamPart6']

export type CpeExamPart7MatchingUiCopy = (typeof uiRu)['cpeExamPart7']

export type ProficiencyWorkshopCopy = (typeof uiRu)['proficiencyWorkshop']

