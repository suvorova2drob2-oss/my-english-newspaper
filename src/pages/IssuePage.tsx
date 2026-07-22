import { Link, Navigate, useParams } from 'react-router-dom'
import {
  getIssueBySlug,
  readingVariantSiblings,
  useCatalogEntries,
  useCatalogReady,
} from '../content/issuesCatalog'
import { readingNeighborSlugs } from '../content/issueReadingNeighbors'
import { uiRu } from '../strings/uiRu'
import { NewspaperIssue } from '../newspaper/NewspaperIssue'

export default function IssuePage() {
  const { slug } = useParams<{ slug: string }>()
  const catalog = useCatalogEntries()
  const catalogReady = useCatalogReady()
  const entry = getIssueBySlug(slug, catalog)
  const ui = uiRu

  if (!entry) {
    // Сюжеты с сервера ещё не подгрузились — рано решать, что материала не существует
    // (иначе прямая ссылка на добавленный через админку сюжет успеет редиректнуть на главную).
    if (!catalogReady) return null
    return <Navigate to="/" replace />
  }

  const siblings = readingVariantSiblings(entry, catalog)
  const edition =
    siblings.length > 1
      ? {
          label: ui.readingEditionLabel,
          links: siblings.map((e) => ({
            slug: e.slug,
            levelId: e.levelId,
            isActive: e.slug === entry.slug,
          })),
        }
      : undefined

  const jump =
    siblings.length > 1
      ? {
          levelId: entry.levelId,
          neighbors: readingNeighborSlugs(entry, catalog),
          copy: ui.levelJump,
        }
      : undefined

  return (
    <NewspaperIssue
      prepend={
        <nav className="np-breadcrumb" aria-label="Навигация">
          <Link to="/" className="np-breadcrumb-link">
            {ui.issueBackHome}
          </Link>
        </nav>
      }
      issue={entry.issue}
      proficiencyWorkshop={entry.levelId === 'elite'}
      cpeExamPart5={entry.cpeExamPart5}
      cpeExamPart6={entry.cpeExamPart6}
      cpeExamPart7={entry.cpeExamPart7}
      sideLexicon={entry.lexicon}
      readingEdition={edition}
      readingLevelJump={jump}
    />
  )
}
