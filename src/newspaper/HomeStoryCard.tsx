import { Link } from 'react-router-dom'
import type { CatalogEntry } from '../content/catalog/types'
import {
  readingVariantSiblings,
  useCatalogEntries,
} from '../content/issuesCatalog'
import { MAGAZINE_TOPICS } from '../content/magazineTopics'
import { READING_LEVELS } from '../content/readingLevels'
import { ReadingEditionStrip } from './ReadingEditionStrip'

type Props = {
  primary: CatalogEntry
  kicker?: string
  readIssueLabel: string
  levelsPillLabel: string
  stripLabel: string
  stripVariant?: 'home'
  /** Уплотнённая карточка сразу под шапкой на главной. */
  layout?: 'default' | 'heroFold'
}

/** Карточка материала на главной (обложка или список рубрики): тизер, полоска редакций, CTA. */
export function HomeStoryCard({
  primary,
  kicker,
  readIssueLabel,
  levelsPillLabel,
  stripLabel,
  stripVariant,
  layout = 'default',
}: Props) {
  const topic = MAGAZINE_TOPICS.find((x) => x.id === primary.topicId)
  const levelBadges = READING_LEVELS[primary.levelId]
  const catalog = useCatalogEntries()
  const siblings = readingVariantSiblings(primary, catalog)
  const showStrip = siblings.length > 1

  const foldCls = layout === 'heroFold' ? ' np-home-hero--fold' : ''

  return (
    <section
      className={`np-home-story-card np-home-hero${foldCls}`}
      aria-labelledby={`np-home-story-${primary.slug}`}
    >
      {kicker ? <p className="np-home-kicker">{kicker}</p> : null}
      <div className="np-home-badges">
        <span className="np-home-chip" lang="en">
          {topic?.labelEn ?? 'Culture'}
        </span>
        {!showStrip ? (
          <span className="np-home-chip np-home-chip--level" lang="ru">
            {levelsPillLabel}: {levelBadges.badgeRu}
          </span>
        ) : null}
      </div>
      {showStrip ? (
        <ReadingEditionStrip
          label={stripLabel}
          links={siblings.map((e) => ({
            slug: e.slug,
            levelId: e.levelId,
            isActive: e.slug === primary.slug,
          }))}
          variant={stripVariant}
        />
      ) : null}
      <h2
        id={`np-home-story-${primary.slug}`}
        className="np-home-hero-title"
        lang="en"
      >
        {primary.cardTitle}
      </h2>
      <p className="np-home-hero-level-note" lang="ru">
        {levelBadges.subtitleRu}
      </p>
      <p className="np-home-hero-teaser" lang="ru">
        {primary.cardTeaserRu}
      </p>
      <p className="np-home-hero-hook" lang="en">
        {primary.cardHookEn}
      </p>
      <Link className="np-home-cta" to={`/issue/${primary.slug}`}>
        {readIssueLabel}
      </Link>
    </section>
  )
}
