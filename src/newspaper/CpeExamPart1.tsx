import { useMemo, useState } from 'react'
import {
  buildClozeMcqRows,
  clozeQuizSlotsInBodyOrder,
  isGrammarGapSegment,
  isPhraseSegment,
  isWordFormationSegment,
  segmentPlainText,
} from '../lib/segment'
import type { CpeExamPart1UiCopy } from '../strings/uiRu'
import type { Issue, PhraseSegment } from '../types/issue'

type Props = {
  body: Issue['body']
  standfirst: string
  copy: CpeExamPart1UiCopy
  onPhrasePick: (phrase: PhraseSegment) => void
}

function gapMapKey(pi: number, si: number) {
  return `${pi}-${si}`
}

export function CpeExamPart1({ body, standfirst, copy, onPhrasePick }: Props) {
  const slots = useMemo(() => clozeQuizSlotsInBodyOrder(body), [body])
  const gapNoByPos = useMemo(() => {
    const m = new Map<string, number>()
    slots.forEach((s, i) => {
      m.set(gapMapKey(s.paragraphIndex, s.segmentIndex), i + 1)
    })
    return m
  }, [slots])

  const totalGaps = slots.length

  const [pick, setPick] = useState<Partial<Record<number, string>>>({})
  const [submitted, setSubmitted] = useState(false)
  const [submitIncompleteWarn, setSubmitIncompleteWarn] = useState(false)

  const correctLetterByGap = useMemo(() => {
    const out: Partial<Record<number, string>> = {}
    slots.forEach((slot, ix) => {
      const gapNo = ix + 1
      const q = slot.phrase.clozeQuiz
      if (!q) return
      const rows = buildClozeMcqRows(
        slot.phrase.phrase,
        q.distractors,
        `cloze-cpe1-p${slot.paragraphIndex}-s${slot.segmentIndex}`,
      )
      const hit = rows.find((r) => r.correct)
      if (hit) out[gapNo] = hit.letter
    })
    return out
  }, [slots])

  const allAnswered = useMemo(
    () => totalGaps > 0 && slots.every((_s, ix) => pick[ix + 1] !== undefined),
    [slots, pick, totalGaps],
  )

  const scoreCorrect = useMemo(() => {
    if (!submitted) return null
    let n = 0
    slots.forEach((_slot, ix) => {
      const g = ix + 1
      if (pick[g] === correctLetterByGap[g]) n += 1
    })
    return n
  }, [submitted, slots, pick, correctLetterByGap])

  const handleReset = () => {
    setPick({})
    setSubmitted(false)
    setSubmitIncompleteWarn(false)
  }

  const handleSubmit = () => {
    if (!allAnswered) {
      setSubmitIncompleteWarn(true)
      return
    }
    setSubmitIncompleteWarn(false)
    setSubmitted(true)
  }

  const scoreWrong =
    submitted && scoreCorrect !== null ? totalGaps - scoreCorrect : null

  return (
    <section className="np-cpe-exam" aria-label={copy.aria}>
      <header className="np-cpe-exam-sheethead">
        <p className="np-cpe-exam-sheetmeta" lang="en">
          {copy.paperLabelEn}
          {' · '}
          {copy.partLabelEn}
        </p>
        <p className="np-cpe-intro" lang="ru">
          {copy.introRu}
        </p>
      </header>
      <p className="np-cpe-inst" lang="en">
        {copy.instructionEn}
      </p>
      <h2 className="np-cpe-passage-meta" lang="ru">
        {copy.passageHeading}
      </h2>
      <p className="np-cpe-passage-dek" lang="en">
        {standfirst}
      </p>

      <div className="np-cpe-p1-layout">
        <div className="np-cpe-p1-passage-pack">
          <div className="np-cpe-passage np-cpe-p1-passage" aria-label={copy.passageHeading}>
            {body.map((segments, paragraphIndex) => (
              <p key={`p1-p-${paragraphIndex}`} className="np-p" lang="en">
                {segments.map((segment, segmentIndex) => {
                  const k = gapMapKey(paragraphIndex, segmentIndex)

                  /** Part 1 shows only lexical MCQ gaps; grammar / WF belong to other papers — render as continuous text here. */
                  if (isWordFormationSegment(segment)) {
                    return (
                      <span key={k} className="np-cpe-p1-readthrough" lang="en">
                        {segmentPlainText(segment)}
                      </span>
                    )
                  }

                  if (isGrammarGapSegment(segment)) {
                    return (
                      <span key={k} className="np-cpe-p1-readthrough" lang="en">
                        {segmentPlainText(segment)}
                      </span>
                    )
                  }

                  if (isPhraseSegment(segment) && segment.clozeQuiz !== undefined) {
                    const n = gapNoByPos.get(k)
                    if (n === undefined) return null
                    if (!submitted) {
                      return (
                        <button
                          key={k}
                          type="button"
                          className="np-cpe-p1-gap-anchor"
                          aria-label={`${copy.gapLegendPrefix} ${n}`}
                          onClick={() => {
                            document.getElementById(`np-cpe-p1-q-${n}`)?.scrollIntoView({
                              behavior: 'smooth',
                              block: 'nearest',
                            })
                          }}
                        >
                          <span className="np-cpe-p1-gap-num" aria-hidden>
                            {n}
                          </span>
                        </button>
                      )
                    }
                    const chosen = pick[n]
                    const right = chosen === correctLetterByGap[n]
                    const wrapCls =
                      `np-cpe-p1-gap-reveal${right ? ' np-cpe-p1-gap-reveal--ok' : ''}${!right ? ' np-cpe-p1-gap-reveal--wrong' : ''}`
                    return (
                      <span key={k} className={wrapCls}>
                        <button
                          type="button"
                          className="np-phrase"
                          lang="en"
                          onClick={() => onPhrasePick(segment)}
                        >
                          {segment.phrase}
                        </button>
                      </span>
                    )
                  }

                  if (isPhraseSegment(segment)) {
                    return (
                      <button
                        key={k}
                        type="button"
                        className="np-phrase"
                        lang="en"
                        onClick={() => onPhrasePick(segment)}
                      >
                        {segment.phrase}
                      </button>
                    )
                  }

                  return <span key={k}>{segment}</span>
                })}
              </p>
            ))}
          </div>
        </div>

        <aside className="np-cpe-p1-aside" aria-label={copy.gapsAsideAria}>
          <h3 className="np-cpe-p1-aside-head" lang="ru">
            {copy.gapsHeading}
          </h3>
          <p className="np-cpe-p1-aside-hint" lang="ru">
            {copy.gapsSidebarHintRu}
          </p>
          {slots.map((slot, ix) => {
            const gapNo = ix + 1
            const { phrase, clozeQuiz } = slot.phrase
            if (!clozeQuiz) return null
            const seed = `cloze-cpe1-p${slot.paragraphIndex}-s${slot.segmentIndex}`
            const rows = buildClozeMcqRows(phrase, clozeQuiz.distractors, seed)
            const chosen = pick[gapNo]
            return (
              <div
                key={gapNo}
                id={`np-cpe-p1-q-${gapNo}`}
                className="np-cpe-p1-gap-scroll"
              >
                <fieldset className="np-cpe-p1-field">
                  <legend className="np-cpe-p1-field-leg">
                    <span className="np-cpe-p1-field-no">{gapNo}</span>{' '}
                    <span className="np-cpe-p1-field-leg-txt">{copy.gapLegendPrefix}</span>
                  </legend>
                  <div
                    className="np-cpe-p1-opts"
                    role="group"
                    aria-label={`${copy.gapLegendPrefix} ${gapNo}`}
                  >
                    {rows.map((row) => {
                      const oid = `cpe-p1-g${gapNo}-${row.letter}`
                      const pickedHere = chosen === row.letter
                      let rowClass = 'np-cpe-p1-opt'
                      if (!submitted) {
                        if (pickedHere) rowClass += ' np-cpe-p1-opt--draft-chosen'
                      } else if (pickedHere && row.correct) {
                        rowClass += ' np-cpe-p1-opt--picked-right'
                      } else if (pickedHere && !row.correct) {
                        rowClass += ' np-cpe-p1-opt--picked-wrong'
                      } else if (row.correct) {
                        rowClass += ' np-cpe-p1-opt--key'
                      } else {
                        rowClass += ' np-cpe-p1-opt--dim'
                      }

                      return (
                        <button
                          key={row.letter + row.text}
                          id={oid}
                          type="button"
                          role="radio"
                          aria-checked={pickedHere}
                          className={rowClass}
                          disabled={submitted}
                          onClick={() => {
                            if (submitted) return
                            setPick((p) => ({ ...p, [gapNo]: row.letter }))
                            setSubmitIncompleteWarn(false)
                          }}
                        >
                          <span className="np-cpe-p1-opt-letter">{row.letter}</span>
                          <span className="np-cpe-p1-opt-body" lang="en">
                            {row.text}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </fieldset>
              </div>
            )
          })}
          <div className="np-cpe-p1-aside-actions">
            {!submitted ? (
              <button
                type="button"
                className="np-cpe-act np-cpe-act--primary"
                onClick={handleSubmit}
              >
                {copy.submitAnswers}
              </button>
            ) : null}
            <button type="button" className="np-cpe-act" onClick={handleReset}>
              {copy.reset}
            </button>
          </div>
        </aside>
      </div>

      {submitIncompleteWarn && !submitted ? (
        <p className="np-cpe-p1-inline-warn np-cpe-feedback-bad" role="status" lang="ru">
          {copy.answerAllGaps}
        </p>
      ) : null}

      {submitted && scoreCorrect !== null && scoreWrong !== null ? (
        <div className="np-cpe-p1-results" lang="ru">
          <p className="np-cpe-p1-score" role="status">
            <strong>{copy.scoreCorrectLabel}</strong>{' '}
            <span lang="en">{scoreCorrect}</span> {copy.scoreOutOfMid}{' '}
            <span lang="en">{totalGaps}</span>. <strong>{copy.mistakesLabel}</strong>{' '}
            <span lang="en">{scoreWrong}</span>.
          </p>

          <h3 className="np-cpe-p1-breakdown-title">{copy.breakdownTitle}</h3>
          <ul className="np-cpe-p1-breakdown">
            {slots.map((slot, ix) => {
              const gapNo = ix + 1
              const cq = slot.phrase.clozeQuiz
              if (!cq) return null
              const seed = `cloze-cpe1-p${slot.paragraphIndex}-s${slot.segmentIndex}`
              const rows = buildClozeMcqRows(slot.phrase.phrase, cq.distractors, seed)
              const chosenLetter = pick[gapNo]
              const chosenRow = chosenLetter
                ? rows.find((r) => r.letter === chosenLetter)
                : undefined
              const ok = chosenLetter === correctLetterByGap[gapNo]

              return (
                <li
                  key={gapNo}
                  className={`np-cpe-p1-break-item${ok ? ' np-cpe-p1-break-item--ok' : ' np-cpe-p1-break-item--bad'}`}
                >
                  <p className="np-cpe-p1-break-head">
                    <span className="np-cpe-p1-break-num">{gapNo}</span>{' '}
                    <span className="np-cpe-p1-break-mark">
                      {ok ? copy.correctMarkRu : copy.wrongMarkRu}
                    </span>
                  </p>
                  {!ok && chosenRow ? (
                    <p className="np-cpe-p1-break-line">
                      <span className="np-cpe-p1-break-k">{copy.yourChoiceRu}:</span>{' '}
                      <span lang="en">
                        ({chosenLetter}) {chosenRow.text}
                      </span>
                    </p>
                  ) : null}
                  <p className="np-cpe-p1-break-line">
                    <span className="np-cpe-p1-break-k">{copy.answerKeyRu}:</span>{' '}
                    <span lang="en" className="np-cpe-p1-break-en">
                      {slot.phrase.phrase}
                    </span>
                  </p>
                  <p className="np-cpe-p1-break-gloss">{slot.phrase.ru}</p>
                  {slot.phrase.note ? (
                    <p className="np-cpe-p1-break-note">
                      <span className="np-cpe-p1-break-k">{copy.noteLabelRu}:</span>{' '}
                      {slot.phrase.note}
                    </p>
                  ) : null}
                </li>
              )
            })}
          </ul>
        </div>
      ) : null}
    </section>
  )
}
