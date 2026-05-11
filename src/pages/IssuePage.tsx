import { Link, Navigate, useParams } from 'react-router-dom'
import {
  getIssueBySlug,
  readingVariantSiblings,
} from '../content/issuesCatalog'
import { readingNeighborSlugs } from '../content/issueReadingNeighbors'
import { uiRu } from '../strings/uiRu'
import { NewspaperIssue } from '../newspaper/NewspaperIssue'

export default function IssuePage() {
  const { slug } = useParams<{ slug: string }>()
  const entry = getIssueBySlug(slug)
  const ui = uiRu

  if (!entry) return <Navigate to="/" replace />

  const siblings = readingVariantSiblings(entry)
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
          neighbors: readingNeighborSlugs(entry),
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
      contentFileHint={entry.contentSourcePath}
      sideLexicon={entry.lexicon}
      readingEdition={edition}
      readingLevelJump={jump}
    />
  )
}
