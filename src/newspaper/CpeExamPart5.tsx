import { useMemo, useState } from 'react'
import type { CpeExamPart5UiCopy } from '../strings/uiRu'
import type { CpeExamPart5Bundle, CpeMcqLetter } from '../types/cpeExamPart5'
import type { PhraseSegment, Segment } from '../types/issue'
import { ArticleParagraph } from './ArticleParagraph'

const LETTERS: CpeMcqLetter[] = ['A', 'B', 'C', 'D']

type Props = {
  body: Segment[][]
  standfirst: string
  exam: CpeExamPart5Bundle
  copy: CpeExamPart5UiCopy
  onPhrasePick: (phrase: PhraseSegment) => void
}

export function CpeExamPart5({
  body,
  standfirst,
  exam,
  copy,
  onPhrasePick,
}: Props) {
  const [chosen, setChosen] = useState<
    Partial<Record<number, CpeMcqLetter>>
  >({})
  const [checked, setChecked] = useState(false)
  const [clickedCheckIncomplete, setClickedCheckIncomplete] = useState(false)

  const allAnswered = useMemo(
    () => exam.questions.every((q) => chosen[q.questionNo] !== undefined),
    [exam.questions, chosen],
  )

  const score = useMemo(() => {
    if (!checked) return null
    let n = 0
    for (const q of exam.questions) {
      if (chosen[q.questionNo] === q.correct) n += 1
    }
    return n
  }, [checked, chosen, exam.questions])

  function pick(qno: number, letter: CpeMcqLetter) {
    if (checked) return
    setChosen((c) => ({ ...c, [qno]: letter }))
    setClickedCheckIncomplete(false)
  }

  function handleCheck() {
    if (!allAnswered) {
      setClickedCheckIncomplete(true)
      return
    }
    setClickedCheckIncomplete(false)
    setChecked(true)
  }

  function handleReset() {
    setChosen({})
    setChecked(false)
    setClickedCheckIncomplete(false)
  }

  const radioId = (qno: number, letter: CpeMcqLetter) =>
    `cpe-q${qno}-${letter}`

  return (
    <section className="np-cpe-exam" aria-label={copy.aria}>
      <header className="np-cpe-exam-sheethead">
        <p className="np-cpe-exam-sheetmeta" lang="en">
          {exam.paperLabelEn}
          {' · '}
          {exam.partLabelEn}
        </p>
        <p className="np-cpe-intro" lang="ru">
          {exam.introRu}
        </p>
      </header>
      <p className="np-cpe-inst" lang="en">
        {exam.instructionEn}
      </p>
      <h2 className="np-cpe-passage-meta" lang="ru">
        {copy.passageHeading}
      </h2>
      <p className="np-cpe-passage-dek" lang="en">
        {standfirst}
      </p>
      <div className="np-cpe-passage" aria-label={copy.passageHeading}>
        {body.map((segments, paragraphIndex) => (
          <ArticleParagraph
            key={`cpe-passage-${paragraphIndex}`}
            segments={segments}
            paragraphIndex={paragraphIndex}
            onPhrasePick={onPhrasePick}
          />
        ))}
      </div>

      <div className="np-cpe-questions-region">
        <h2 className="np-cpe-q-section-title" lang="ru">
          {copy.questionsHeading}
        </h2>
        {exam.questions.map((q) => (
          <fieldset key={q.questionNo} className="np-cpe-q">
            <legend className="np-cpe-q-legend">
              <span className="np-cpe-q-no">{q.questionNo}</span>
            </legend>
            <p className="np-cpe-q-stem">{q.stem}</p>
            <div className="np-cpe-q-opts">
              {LETTERS.map((letter) => {
                const id = radioId(q.questionNo, letter)
                const sel = chosen[q.questionNo] === letter
                let rowClass = 'np-cpe-opt-row'
                if (checked) {
                  if (letter === q.correct)
                    rowClass += ' np-cpe-opt-row--correct'
                  else if (sel) rowClass += ' np-cpe-opt-row--wrong'
                  else rowClass += ' np-cpe-opt-row--faded'
                } else if (sel) rowClass += ' np-cpe-opt-row--chosen'
                return (
                  <label key={letter} className={rowClass} htmlFor={id}>
                    <input
                      id={id}
                      type="radio"
                      name={`cpe-q-${q.questionNo}`}
                      className="np-cpe-radio"
                      checked={sel}
                      disabled={checked}
                      onChange={() => pick(q.questionNo, letter)}
                    />
                    <span className="np-cpe-opt-letter">{letter}</span>
                    <span className="np-cpe-opt-body">{q.options[letter]}</span>
                  </label>
                )
              })}
            </div>
            {checked && q.rationaleRu ? (
              <p className="np-cpe-rationale" lang="ru">
                <span className="np-cpe-rationale-k">{copy.rationaleLabel}</span>{' '}
                {q.rationaleRu}
              </p>
            ) : null}
          </fieldset>
        ))}
      </div>

      {clickedCheckIncomplete && !checked ? (
        <p className="np-cpe-feedback-bad" role="status" lang="ru">
          {copy.unanswered}
        </p>
      ) : null}
      {checked && score !== null ? (
        <p className="np-cpe-score" role="status" lang="ru">
          <strong>{copy.scoreLabel}</strong>{' '}
          <span lang="en">{score}</span> {copy.outOf}{' '}
          <span lang="en">{exam.questions.length}</span>
        </p>
      ) : null}
      <div className="np-cpe-actions">
        <button type="button" className="np-cpe-act np-cpe-act--primary" onClick={handleCheck}>
          {copy.checkAnswers}
        </button>
        <button type="button" className="np-cpe-act" onClick={handleReset}>
          {copy.reset}
        </button>
      </div>
    </section>
  )
}
