import { Link } from 'react-router-dom'
import type { ReadingLevelId } from '../content/readingLevels'
import { READING_LEVELS } from '../content/readingLevels'

export type EditionStripLink = {
  slug: string
  levelId: ReadingLevelId
  isActive: boolean
}

type Props = {
  /** Подпись над полоской — обычно из `uiRu.readingEditionLabel`. */
  label: string
  links: EditionStripLink[]
  /** Вариант для главной: чуть компактнее. */
  variant?: 'default' | 'home'
}

/** Газетная полоска «редакций»: Elementary · Intermediate · Elite */
export function ReadingEditionStrip({
  label,
  links,
  variant = 'default',
}: Props) {
  const scope = variant === 'home' ? 'np-strip--home' : ''

  return (
    <nav
      className={`np-reading-strip ${scope}`.trim()}
      aria-label={label}
      lang="en"
    >
      <p className="np-reading-strip-label">{label}</p>
      <ul className="np-reading-strip-list">
        {links.map(({ slug, levelId, isActive }) => (
          <li key={slug} className="np-reading-strip-item">
            {isActive ? (
              <span
                className="np-reading-strip-link np-reading-strip-link--active"
                aria-current="page"
              >
                {READING_LEVELS[levelId].editionTabEn}
              </span>
            ) : (
              <Link className="np-reading-strip-link" to={`/issue/${slug}`}>
                {READING_LEVELS[levelId].editionTabEn}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}
