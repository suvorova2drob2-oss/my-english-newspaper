import { useMemo, useState } from 'react'
import type { CpeExamPart7MatchingUiCopy } from '../strings/uiRu'
import type {
  CpeExamPart7Bundle,
  CpeExamPart7SectionLetter,
} from '../types/cpeExamPart7'
import type { PhraseSegment, Segment } from '../types/issue'
import { ArticleParagraph } from './ArticleParagraph'

const EXPECTED_STMT = 10

type Props = {
  body: Segment[][]
  exam: CpeExamPart7Bundle
  copy: CpeExamPart7MatchingUiCopy
  onPhrasePick: (phrase: PhraseSegment) => void
}

export function CpeExamPart7Matching({
  body,
  exam,
  copy,
  onPhrasePick,
}: Props) {
  const letters = useMemo(
    () => exam.sections.map((s) => s.letter),
    [exam.sections],
  )

  const [choices, setChoices] = useState<
    Partial<Record<string, CpeExamPart7SectionLetter | ''>>
  >({})
  const [checked, setChecked] = useState(false)

  if (exam.statements.length !== EXPECTED_STMT) {
    console.warn(
      `CPE Part 7: ожидалось ${EXPECTED_STMT} утверждений, есть ${exam.statements.length}`,
    )
  }

  const allChosen = exam.statements.every(
    (s) => choices[s.id] !== undefined && choices[s.id] !== '',
  )

  const correctCount = exam.statements.reduce(
    (n, s) => (choices[s.id] === s.answer ? n + 1 : n),
    0,
  )

  function setChoice(id: string, value: string) {
    if (checked) return
    const v = value as CpeExamPart7SectionLetter | ''
    setChoices((prev) => ({ ...prev, [id]: v }))
  }

  function handleReset() {
    setChoices({})
    setChecked(false)
  }

  return (
    <section className="np-cpe-p7" aria-label={copy.aria}>
      <header className="np-cpe-p7-head">
        <p className="np-cpe-p7-meta" lang="en">
          {exam.paperLabelEn} · {exam.partLabelEn}
        </p>
        <p className="np-cpe-p7-intro" lang="ru">
          {exam.introRu}
        </p>
        <p className="np-cpe-p7-inst" lang="en">
          {exam.instructionEn}
        </p>
      </header>

      <div className="np-cpe-p7-layout">
        <div
          className="np-cpe-p7-passage-pack"
          aria-label={copy.passageAria}
        >
          <h3 className="np-cpe-p7-pass-title">{copy.passageHeading}</h3>
          {exam.sections.map((sec, si) => (
            <div key={`${sec.letter}-${si}`} className="np-cpe-p7-section">
              <div
                className="np-cpe-p7-section-head"
                aria-label={`${copy.sectionAriaPrefix} ${sec.letter}`}
              >
                <span className="np-cpe-p7-section-letter" lang="en">
                  {sec.letter}
                </span>
                <div>
                  {sec.dekEn ? (
                    <p className="np-cpe-p7-section-dek" lang="en">
                      {sec.dekEn}
                    </p>
                  ) : null}
                </div>
              </div>
              <div className="np-cpe-p7-section-inner">
                {sec.paragraphIndices.map((pi) => {
                  const segs = body[pi]
                  return segs ? (
                    <ArticleParagraph
                      key={`s${si}-p${pi}`}
                      segments={segs}
                      paragraphIndex={pi}
                      onPhrasePick={onPhrasePick}
                    />
                  ) : null
                })}
              </div>
            </div>
          ))}
        </div>

        <aside className="np-cpe-p7-list" aria-label={copy.listAria}>
          <h3 className="np-cpe-p7-list-title">{copy.statementsHeading}</h3>
          <p className="np-cpe-p7-list-hint" lang="ru">
            {copy.listHint}
          </p>
          <ol className="np-cpe-p7-ol">
            {exam.statements.map((s, idx) => {
              const pick = choices[s.id] ?? ''
              const isOk = checked && pick === s.answer
              const isBad = checked && pick !== '' && pick !== s.answer
              return (
                <li
                  key={s.id}
                  className={`np-cpe-p7-li${checked ? (isOk ? ' np-cpe-p7-li--ok' : isBad ? ' np-cpe-p7-li--bad' : '') : ''}`}
                >
                  <span className="np-cpe-p7-li-no" lang="en">
                    {idx + 1}.{' '}
                  </span>
                  <p lang="en" className="np-cpe-p7-prompt">
                    {s.promptEn}
                  </p>
                  <label className="np-cpe-p7-select-wrap">
                    <span className="np-cpe-p7-select-label">
                      {copy.selectLabel}
                    </span>
                    <select
                      className="np-cpe-p7-select"
                      disabled={checked}
                      value={pick}
                      aria-label={`${copy.selectLabel}: ${copy.statementAriaPrefix} ${idx + 1}`}
                      onChange={(e) => setChoice(s.id, e.target.value)}
                    >
                      <option value="">—</option>
                      {letters.map((ltr) => (
                        <option key={ltr} value={ltr}>
                          {ltr}
                        </option>
                      ))}
                    </select>
                  </label>
                  {checked && pick !== '' && pick !== s.answer ? (
                    <p className="np-cpe-p7-reveal" lang="en">
                      {copy.correctPrefix} {s.answer}
                    </p>
                  ) : null}
                </li>
              )
            })}
          </ol>
        </aside>
      </div>

      {checked ? (
        <p className="np-cpe-p7-score" role="status" lang="ru">
          <strong>{copy.scoreLabel}</strong>{' '}
          <span lang="en">{correctCount}</span> {copy.outOf}{' '}
          <span lang="en">{exam.statements.length}</span>
        </p>
      ) : null}

      <div className="np-cpe-p7-actions">
        {!allChosen && !checked ? (
          <p className="np-cpe-p7-warn">{copy.needAll}</p>
        ) : null}
        <button
          type="button"
          className="np-cpe-act np-cpe-act--primary"
          disabled={!allChosen || checked}
          onClick={() => setChecked(true)}
        >
          {copy.check}
        </button>
        <button type="button" className="np-cpe-act" onClick={handleReset}>
          {copy.reset}
        </button>
      </div>
    </section>
  )
}
