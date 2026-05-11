/**
 * Публикационные метаданные сюжета «Венеция 2026»: три выпуска (Elite / Intermediate / Elementary).
 * Сами тексты и словари лежат в `src/content/venice*.ts`; сюда только сборка каталога.
 */
import type { CatalogEntry } from '../../catalog/types'
import { veniceEliteCpeExamPart5 } from './cpeVeniceElitePart5'
import { veniceEliteCpeExamPart6 } from './cpeVeniceElitePart6'
import { veniceEliteCpeExamPart7 } from './cpeVeniceElitePart7'
import { veniceBiennaleDemo } from '../../veniceBiennaleDemo'
import { veniceBiennaleElementary } from '../../veniceBiennaleElementary'
import { veniceBiennaleIntermediate } from '../../veniceBiennaleIntermediate'
import { veniceLexiconElementary } from '../../veniceLexiconElementary'
import { veniceLexiconIntermediate } from '../../veniceLexiconIntermediate'
import { veniceKeyLexicon } from '../../veniceKeyLexicon'

const GROUP_ID = 'venice-biennale-2026' as const

export const veniceBiennale2026CatalogEntries: CatalogEntry[] = [
  {
    slug: 'venice-biennale-2026',
    topicId: 'culture',
    levelId: 'elite',
    readingVariantGroup: GROUP_ID,
    pinnedToCover: true,
    cardTitle:
      'Female nudity and art that stinks: key takeaways from Venice Biennale 2026',
    cardTeaserRu:
      'Шумная неделя превью во дворце «шёпота и толпы»: вода как сцена, запах как аргумент, павильоны на грани сарказма и восторга. Текст уровня Elite (C1–C2) — глоссы по клику и словарь под этот уровень.',
    cardHookEn:
      'If Venice is a sentence, this year’s clause is scented, soaked, and impossible to skim.',
    contentSourcePath: 'src/content/veniceBiennaleDemo.ts',
    issue: veniceBiennaleDemo,
    lexicon: veniceKeyLexicon,
    cpeExamPart5: veniceEliteCpeExamPart5,
    cpeExamPart6: veniceEliteCpeExamPart6,
    cpeExamPart7: veniceEliteCpeExamPart7,
  },
  {
    slug: 'venice-biennale-2026-intermediate',
    topicId: 'culture',
    levelId: 'intermediate',
    readingVariantGroup: GROUP_ID,
    cardTitle: 'Venice Biennale 2026 — what everyone was talking about',
    cardTeaserRu:
      'Та же тема, что в выпуске Elite, но проще: B1–B2. Быстрый словарь — лексика Intermediate, не «элитный» C1–C2.',
    cardHookEn:
      'Same Biennale story in clearer English — still sharp, just easier to read.',
    contentSourcePath: 'src/content/veniceBiennaleIntermediate.ts',
    issue: veniceBiennaleIntermediate,
    lexicon: veniceLexiconIntermediate,
  },
  {
    slug: 'venice-biennale-2026-elementary',
    topicId: 'culture',
    levelId: 'elementary',
    readingVariantGroup: GROUP_ID,
    cardTitle: 'Venice Art Show (Easy Version)',
    cardTeaserRu:
      'Четыре короткие части простым английским (Elementary). Быстрый словарь — слова этого уровня; ниже — развёрнутая русская сводка «Сводка из Венеции».',
    cardHookEn:
      'The gentlest pass at the same Venice story — then the recap in Russian.',
    contentSourcePath: 'src/content/veniceBiennaleElementary.ts',
    issue: veniceBiennaleElementary,
    lexicon: veniceLexiconElementary,
  },
]
