import type { Issue } from '../types/issue'

/**
 * Учебный конспект по теме Venice Biennale 2026: формулировка своя,
 * ключевые английские фразы — в оригинальном виде для уровней Advanced+.
 *
 * Абзац = строки и объекты { phrase, ru, note? }; клик по фразе открывает глосс.
 */
export const veniceBiennaleDemo: Issue = {
  masthead: 'The Study Herald',
  tagline: 'English by reading · Английский через чтение',
  issueNo: 1,
  dateLabel: 'Saturday, 9 May 2026',
  section: 'Culture',
  headline: 'Sensory Overload in Venice',
  standfirst:
    'Learner’s summary for vocabulary practice — not a reproduction of any single article. Named artists, pavilions, and programme details are reported here as widely discussed public facts; phrasing is condensed and rewritten.',
  body: [
    [
      'Every two years, Venice stages ',
      {
        phrase: 'a sprawling celebration',
        ru: 'широкомасштабное, «размашистое» празднование; здесь о масштабной арт-сцене',
        treasureHint: 'a huge art festival that spreads everywhere',
      },
      ' that turns the lagoon into an argument about what matters now. For insiders ',
      {
        grammarBlank: { accepted: ['it', 'It'] },
        ru: 'IT · местоимение: продолжает тему биеннале — для инсайдеров она «служит ещё и» барометром и витриной.',
      },
      ' doubles as a ',
      {
        phrase: 'barometer',
        ru: 'коллокация a barometer of taste — судит вкусы инсайдеров',
        treasureHint: 'metaphor borrowed from measuring weather',
        clozeQuiz: {
          distractors: ['thermometer', 'ledger', 'gauge'],
        },
      },
      ' of taste, ',
      {
        phrase: 'a shop window for artists',
        ru: 'витрина для художников; место, где их видят кураторы, коллекционеры и пресса',
        treasureHint: 'where artists become visible to the art world',
      },
      ', and a festival so thick ',
      {
        grammarBlank: { accepted: ['with', 'With'] },
        ru: 'WITH · коллокация thick with (букв. «густой от», перен.: переполнен встречами).',
      },
      ` meetings that Lawrence Alloway once called it `,
      {
        phrase: 'an orgy of contact and communication',
        ru: '«оргия контактов и общения»; иронично о бесконечном нетворкинге',
        treasureHint: 'Alloway-style joke about obsessive networking',
      },
      '.',
    ],
    [
      'This round reportedly gathers 99 countries, with newcomers among them as the programme proceeds ',
      {
        grammarBlank: { accepted: ['under', 'Under'] },
        ru: 'UNDER · устойчивое under the shadow of.',
      },
      ` the shadow of curator Koyo Kouoh’s death and a central exhibition pitched around “enhancement”. `,
      'Despite the call for calm, a ',
      {
        phrase: 'combustible',
        ru: 'коллокация combustible mix — взрывоопасная смесь факторов',
        note: 'Дословнее: «несмотря на зов к спокойствию — взрывоопасная смесь …».',
        clozeQuiz: {
          distractors: ['volatile', 'sporadic', 'benign'],
        },
      },
      ' mix of politics and protest ',
      {
        phrase: 'punctuated the preview week',
        ru: 'прерывали / отмечали неделю предпоказа (вносили резкие акценты)',
      },
      ' across the national pavilions: street-level activism, shut doors, and arguments about ',
      {
        grammarBlank: { accepted: ['who', 'Who'] },
        ru: 'WHO · вопрос о том, кому место за столом переговоров.',
      },
      ' gets a seat at the table. Several groups used the crowd to ',
      {
        phrase: 'object to inclusion',
        ru: 'возражать против участия (кого-либо в программе)',
      },
      `—protesting Russia first, Israel later—with knock-on closures for venues from the UK to France.`,
    ],
    [
      'On the ',
      {
        phrase: 'picture desk',
        ru: 'букв. «визуальный отдел» в газете; здесь шутливо: лента/поток картинок в соцсетях',
      },
      ' of social media, one theme became ',
      {
        phrase: 'an unavoidable talking point',
        ru: 'неизбежная тема для обсуждения',
      },
      ': headlines insisted that ',
      {
        phrase: 'Female nudity was everywhere',
        ru: 'женская нагота была повсюду',
      },
      ', from stunt-like spectacles borrowed from nightlife to archival imagery ',
      {
        phrase: 'appropriated from old biker mags',
        ru: 'заимствовано из старых «байкерских» журналов',
      },
      '. Activist choreography linked up with ',
      {
        phrase: 'signature topless protest',
        ru: 'фирменный топлес-протест как «визитная карточка» действия',
      },
      ', sharpening the blunt question spectators kept asking louder than critics dared—',
      {
        grammarBlank: { accepted: ['who', 'Who'] },
        ru: 'WHO · риторический повтор для параллельных вопросов о зрителе.',
      },
      ' is ',
      {
        phrase: 'spectacle',
        ru: 'коллокация who is spectacle for (= для кого зрелище / чей интерес обслуживается)',
        clozeQuiz: {
          distractors: ['pageant', 'tableau', 'synopsis'],
        },
      },
      ' for, and who is asked to disappear?',
    ],
    [
      {
        phrase: "Strenuous attempts to avoid 'woke' work",
        ru: 'отчаянные попытки избежать «повесточного» / условно woke-искусства',
      },
      ' sometimes produced pavilions that felt deliberately drained of colour after the ',
      {
        phrase: 'riotous opening-week euphoria',
        ru: 'бурное, почти безумное подъёмное настроение стартовой недели того цикла',
      },
      ' of the previous cycle’s American outing. ',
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
    [
      'Water choreography became ',
      {
        phrase: 'the main draw',
        ru: 'главная приманка; то, ради чего приходят толпы',
      },
      ' in parts of the ',
      {
        phrase: 'Giardini',
        ru: 'исторический парк павильонов биеннале во Венеции (Giardini della Biennale)',
      },
      ', with one ',
      {
        wordFormation: {
          base: 'ORCHESTRA',
          surface: 'orchestrated',
        },
        ru: 'причастие от orchestra / orchestrate: заранее срежиссированный эпизод',
      },
      ' maritime episode allegedly ',
      {
        phrase: 'pulling huge crowds',
        ru: 'собирающий огромные толпы',
      },
      ' as performers ',
      {
        phrase: 'sloshed around',
        ru: 'плескались, шлёпались (о воде, движении)',
      },
      ' on jet skis or were ',
      {
        phrase: 'submerged',
        ru: 'коллокация were submerged for marathon stretches — долго под водой',
        clozeQuiz: {
          distractors: ['surfaced', 'becalmed', 'beached'],
        },
      },
      ' for marathon stretches. ',
      {
        wordFormation: {
          base: 'MARINE',
          surface: 'maritime',
        },
        ru: 'прилагательное от marine: морские метафоры в тексте журнала.',
      },
      ' metaphors resurfaced pavilion by pavilion: coastlines as identity, tides as mourning, docks as choke points for solidarity.',
    ],
    [
      {
        phrase: 'Smell-led installations',
        ru: 'инсталляции «на запахе»; ведущая роль отдана обонянию',
      },
      ` proved all the `,
      {
        phrase: 'rage',
        ru: 'коллокация all the rage — писк моды, последний крик',
        clozeQuiz: {
          distractors: ['fad', 'whim', 'slump'],
        },
      },
      '; reporters reached for blunt verbs and admitted that patches of ',
      {
        phrase: 'art that stinks the place out',
        ru: 'искусство, от которого всё «провоняло» вокруг; и каламбур: и «дешёвое», и букв. запах',
      },
      '. Fair-goers bumped into ',
      {
        phrase: 'various pongs',
        ru: 'разные резкие запахи, простореч. «вонючки»',
      },
      ' sold as realism—',
      {
        phrase: 'a freshly dug grave',
        ru: 'свежевыкопанная могила',
      },
      ' imagined in late-August countryside, layered with ',
      {
        phrase: 'rotting flowers',
        ru: 'гниющие цветы',
      },
      '. One show stayed ',
      {
        phrase: 'scented by',
        ru: 'пропитанный запахом; «ароматизированный» художественно',
      },
      ' bubbling stockpots; neighbouring rooms traded in bolder ',
      {
        wordFormation: {
          base: 'FRAGRANT',
          surface: 'fragrances',
          aliases: ['fragrance'],
        },
        ru: 'существительное во множ. числе от fragrant.',
      },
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
      '—body politics without perfume’s politeness.',
    ],
    [
      'Inside the restrained central programme, Kouoh’s team steered exhibitors toward moods that stayed ',
      {
        phrase: 'low-key and reflective',
        ru: 'сдержанный и вдумчивый',
      },
      ', which made the dearth of headline-grabbing tech or AI pieces read as ',
      {
        grammarBlank: { accepted: ['its', 'Its'] },
        ru: 'ITS · притяжательное к pieces / dearth как «явление» программы.',
      },
      ` own controversy. `,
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
    [
      'At the Prada Foundation, Arthur Jafa ',
      {
        phrase: 'rolled out some of his greatest hits',
        ru: 'выкатил свои «золотые хиты» из прошлых лет',
      },
      '; one ',
      {
        phrase: 'signature loop',
        ru: 'фирменная зацикленная видеофраза; loop = закольцованный ролик',
      },
      ` still stops you in your `,
      {
        phrase: 'tracks',
        ru: 'коллокация stop someone in their tracks — заставить замереть на месте',
        clozeQuiz: {
          distractors: ['heels', 'bearings', 'steps'],
        },
      },
      ` even ten years deep into meme time—proof that `,
      {
        phrase: 'pacing and archive',
        ru: 'ритм монтажа и архивные кадры / материал из архива',
      },
      ` can `,
      {
        phrase: 'outweigh resolution',
        ru: 'перевесить «разрешение» картинки; игра слов про видеохарактер против чёткости HD',
      },
      '.',
    ],
    [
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
  ],
}
