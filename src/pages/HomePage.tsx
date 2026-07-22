import type { MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  getCoverIssue,
  primaryCatalogEntry,
  topicListingGroups,
  useCatalogEntries,
} from '../content/issuesCatalog'
import { MAGAZINE_TOPICS, type TopicId } from '../content/magazineTopics'
import { HomeStoryCard } from '../newspaper/HomeStoryCard'
import { StreakTracker } from '../newspaper/StreakTracker'
import { uiRu } from '../strings/uiRu'
import { SkipToContent } from '../newspaper/SkipToContent'

/** Главная «обложка»: рубрики, герой-статья, оглавление по темам. */
export default function HomePage() {
  const ui = uiRu
  const catalog = useCatalogEntries()
  const cover = getCoverIssue(catalog)

  /**
   * `HashRouter` использует `#` для маршрутов: обычный `href="#topic-x"` меняет
   * `location.hash` и роутер пытается открыть несуществующий путь `/topic-x`
   * (пустая страница) вместо прокрутки к разделу. Перехватываем клик и скроллим сами.
   */
  const handleRubricClick = (event: MouseEvent<HTMLAnchorElement>, topicId: TopicId) => {
    event.preventDefault()
    document
      .getElementById(`topic-${topicId}`)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="np-scope np-scope--home">
      <SkipToContent label={ui.skipToFeatured} href="#np-home-featured" />
      <SkipToContent label={ui.skipToStreak} href="#np-home-streak" />

      {/* Компактная шапка — не забирает весь экран; материал сразу ниже */}
      <div className="np-home-fold">
        <div className="np-home-strap">
          <header className="np-home-brand np-home-brand--compact">
            <p className="np-home-eyebrow">{ui.homeMastheadEyebrow}</p>
            <h1 className="np-home-title" lang="en">
              The Study Herald
            </h1>
            <p className="np-home-dek" lang="ru">
              English by reading · Английский через чтение
            </p>
          </header>
          <div className="np-home-strap-streak">
            <StreakTracker variant="homeCompact" />
          </div>
        </div>

        <section
          className="np-home-manifesto-wrap"
          aria-label={ui.homeManifestoAria}
        >
          <div
            className="np-home-manifesto np-home-manifesto--above-fold"
            role="note"
          >
            <span className="np-home-manifesto-rule" aria-hidden />
            <div className="np-home-manifesto-pairs">
              <div className="np-home-manifesto-pair">
                <p className="np-home-manifesto-en" lang="en">
                  {ui.homeManifestoEn}
                </p>
                <span className="np-home-manifesto-dot" aria-hidden />
                <p className="np-home-manifesto-ru" lang="ru">
                  {ui.homeManifestoRu}
                </p>
              </div>
              <div className="np-home-manifesto-divider" aria-hidden />
              <div className="np-home-manifesto-pair np-home-manifesto-pair--beginners">
                <p className="np-home-manifesto-beginners-en" lang="en">
                  {ui.homeManifestoBeginnersEn}
                </p>
                <p className="np-home-manifesto-beginners-ru" lang="ru">
                  {ui.homeManifestoBeginnersRu}
                </p>
              </div>
            </div>
          </div>
        </section>

        <nav className="np-home-rubrics np-home-rubrics--dense" aria-label="Рубрики журнала">
          {MAGAZINE_TOPICS.map((t) => (
            <a
              key={t.id}
              className="np-home-rubric np-home-rubric--dense"
              href={`#topic-${t.id}`}
              onClick={(event) => handleRubricClick(event, t.id)}
            >
              <span className="np-home-rubric-en" lang="en">
                {t.labelEn}
              </span>
              <span className="np-home-rubric-ru" lang="ru">
                {t.labelRu}
              </span>
            </a>
          ))}
        </nav>
      </div>

      <main id="np-home-main" className="np-home-main">
        {cover ? (
          <div id="np-home-featured" className="np-home-featured-shell" tabIndex={-1}>
            <HomeStoryCard
              primary={cover}
              kicker={ui.homeFeaturedKicker}
              readIssueLabel={ui.homeReadIssue}
              levelsPillLabel={ui.homeLevelsPill}
              stripLabel={ui.readingEditionLabel}
              stripVariant="home"
              layout="heroFold"
            />
          </div>
        ) : (
          <div id="np-home-featured" tabIndex={-1} />
        )}

        <div className="np-home-topics">
          {MAGAZINE_TOPICS.map((topic) => {
            const groups = topicListingGroups(topic.id, catalog)
            return (
              <section
                key={topic.id}
                id={`topic-${topic.id}`}
                className="np-home-topic"
                aria-labelledby={`topic-head-${topic.id}`}
              >
                <h3 id={`topic-head-${topic.id}`} className="np-home-topic-head">
                  <span lang="en">{topic.labelEn}</span>
                  <span className="np-home-topic-dot" aria-hidden>
                    ·
                  </span>
                  <span lang="ru">{topic.labelRu}</span>
                </h3>
                <p className="np-home-topic-blurb" lang="ru">
                  {topic.blurbRu}
                </p>
                {groups.length > 0 ? (
                  <ul className="np-home-topic-cards">
                    {groups.map((group) => {
                      const primary = primaryCatalogEntry(group)
                      return (
                        <li key={primary.readingVariantGroup ?? primary.slug}>
                          <HomeStoryCard
                            primary={primary}
                            readIssueLabel={ui.homeReadIssue}
                            levelsPillLabel={ui.homeLevelsPill}
                            stripLabel={ui.readingEditionLabel}
                          />
                        </li>
                      )
                    })}
                  </ul>
                ) : cover &&
                  cover.topicId === topic.id &&
                  cover.pinnedToCover ? (
                  <p className="np-home-topic-empty" lang="ru">
                    Главный материал этой рубрики — на обложке выше.
                  </p>
                ) : (
                  <p className="np-home-topic-empty" lang="ru">
                    {ui.homeEmptyTopic}
                  </p>
                )}
              </section>
            )
          })}
        </div>

        <p className="np-home-levels-footnote np-home-levels-footnote--below-topics" lang="ru">
          {ui.homeFooterNote}
        </p>
      </main>

      <footer className="np-home-bottom">
        <p>
          <Link to="/admin/login" className="np-breadcrumb-link">
            Вход
          </Link>
        </p>
      </footer>
    </div>
  )
}
