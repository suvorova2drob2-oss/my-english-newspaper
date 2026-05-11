import { Link } from 'react-router-dom'
import type { ReadingLevelId } from '../content/readingLevels'

export type JumpBarCopy = {
  sectionTitleRu: string
  eliteConfusedEn: string
  eliteConfusedRu: string
  eliteStillDenseEn: string
  eliteStillDenseRu: string
  midConfusedEn: string
  midConfusedRu: string
  midFullArticleEn: string
  midFullArticleRu: string
  elemLevelUpEn: string
  elemLevelUpRu: string
  elemEliteEn: string
  elemEliteRu: string
}

type Neighbors = {
  easier?: string
  harder?: string
  elementarySkip?: string
  eliteSkip?: string
}

type Props = {
  levelId: ReadingLevelId
  neighbors: Neighbors
  copy: JumpBarCopy
}

/**
 * Кнопки смены уровня внизу статьи: «I'm confused», «I want to be elite» и т.д.
 */
export function ReadingLevelJumpBar({ levelId, neighbors, copy }: Props) {
  const hasAny =
    (levelId === 'elite' &&
      (neighbors.easier || neighbors.elementarySkip)) ||
    (levelId === 'intermediate' &&
      (neighbors.easier || neighbors.harder)) ||
    (levelId === 'elementary' && (neighbors.harder || neighbors.eliteSkip))

  if (!hasAny) return null

  return (
    <section className="np-level-jump" aria-labelledby="np-level-jump-title">
      <div className="np-level-jump-rule" aria-hidden />
      <h2 id="np-level-jump-title" className="np-level-jump-title" lang="ru">
        {copy.sectionTitleRu}
      </h2>
      <div className="np-level-jump-grid">
        {levelId === 'elite' ? (
          <>
            {neighbors.easier ? (
              <Link
                className="np-level-jump-btn"
                to={`/issue/${neighbors.easier}`}
                lang="en"
              >
                <span className="np-level-jump-btn-en">{copy.eliteConfusedEn}</span>
                <span className="np-level-jump-btn-ru" lang="ru">
                  {copy.eliteConfusedRu}
                </span>
              </Link>
            ) : null}
            {neighbors.elementarySkip &&
            neighbors.elementarySkip !== neighbors.easier ? (
              <Link
                className="np-level-jump-btn np-level-jump-btn--ghost"
                to={`/issue/${neighbors.elementarySkip}`}
                lang="en"
              >
                <span className="np-level-jump-btn-en">
                  {copy.eliteStillDenseEn}
                </span>
                <span className="np-level-jump-btn-ru" lang="ru">
                  {copy.eliteStillDenseRu}
                </span>
              </Link>
            ) : null}
          </>
        ) : null}

        {levelId === 'intermediate' ? (
          <>
            {neighbors.easier ? (
              <Link
                className="np-level-jump-btn"
                to={`/issue/${neighbors.easier}`}
                lang="en"
              >
                <span className="np-level-jump-btn-en">{copy.midConfusedEn}</span>
                <span className="np-level-jump-btn-ru" lang="ru">
                  {copy.midConfusedRu}
                </span>
              </Link>
            ) : null}
            {neighbors.harder ? (
              <Link
                className="np-level-jump-btn np-level-jump-btn--accent"
                to={`/issue/${neighbors.harder}`}
                lang="en"
              >
                <span className="np-level-jump-btn-en">
                  {copy.midFullArticleEn}
                </span>
                <span className="np-level-jump-btn-ru" lang="ru">
                  {copy.midFullArticleRu}
                </span>
              </Link>
            ) : null}
          </>
        ) : null}

        {levelId === 'elementary' ? (
          <>
            {neighbors.harder ? (
              <Link
                className="np-level-jump-btn"
                to={`/issue/${neighbors.harder}`}
                lang="en"
              >
                <span className="np-level-jump-btn-en">{copy.elemLevelUpEn}</span>
                <span className="np-level-jump-btn-ru" lang="ru">
                  {copy.elemLevelUpRu}
                </span>
              </Link>
            ) : null}
            {neighbors.eliteSkip &&
            neighbors.eliteSkip !== neighbors.harder ? (
              <Link
                className="np-level-jump-btn np-level-jump-btn--fun"
                to={`/issue/${neighbors.eliteSkip}`}
                lang="en"
              >
                <span className="np-level-jump-btn-en">{copy.elemEliteEn}</span>
                <span className="np-level-jump-btn-ru" lang="ru">
                  {copy.elemEliteRu}
                </span>
              </Link>
            ) : null}
          </>
        ) : null}
      </div>
    </section>
  )
}
