import { useMemo, useState } from 'react'
import {
  grammarAnswerMatches,
  grammarGapSlotsInBodyOrder,
  isGrammarGapSegment,
  isPhraseSegment,
  isWordFormationSegment,
} from '../lib/segment'
import type { CpeExamPart2UiCopy } from '../strings/uiRu'
import type { Issue, PhraseSegment } from '../types/issue'
import { GrammarBlankField } from './GrammarBlankField'

type Props = {
  body: Issue['body']
  standfirst: string
  copy: CpeExamPart2UiCopy
  onPhrasePick: (phrase: PhraseSegment) => void
}

function gapPosKey(pi: number, si: number) {
  return `${pi}-${si}`
}

export function CpeExamPart2({ body, standfirst, copy, onPhrasePick }: Props) {
  const slots = useMemo(() => grammarGapSlotsInBodyOrder(body), [body])
  const gapNoBySeg = useMemo(() => {
    const m = new Map<string, number>()
    slots.forEach((s, i) =>
      m.set(gapPosKey(s.paragraphIndex, s.segmentIndex), i + 1),
    )
    return m
  }, [slots])

  const total = slots.length

  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [warnIncomplete, setWarnIncomplete] = useState(false)

  const filledCount = useMemo(
    () => slots.filter((_s, ix) => (answers[ix + 1]?.trim() ?? '').length > 0).length,
    [slots, answers],
  )

  const allNonEmpty =
    total > 0 && slots.every((_s, ix) => (answers[ix + 1]?.trim() ?? '').length > 0)

  const scoreCorrect = useMemo(() => {
    if (!submitted) return null
    let n = 0
    slots.forEach((s, ix) => {
      if (grammarAnswerMatches(s.gap, answers[ix + 1] ?? '')) n += 1
    })
    return n
  }, [submitted, slots, answers])

  const reset = () => {
    setAnswers({})
    setSubmitted(false)
    setWarnIncomplete(false)
  }

  const submit = () => {
    if (!allNonEmpty) {
      setWarnIncomplete(true)
      return
    }
    setWarnIncomplete(false)
    setSubmitted(true)
  }

  const mistakes = submitted && scoreCorrect !== null ? total - scoreCorrect : null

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

      <div className="np-cpe-passage np-cpe-p2-passage">
        {body.map((segments, paragraphIndex) => (
          <p key={`p2-p-${paragraphIndex}`} className="np-p" lang="en">
            {segments.map((segment, segmentIndex) => {
              const kk = gapPosKey(paragraphIndex, segmentIndex)

              if (isWordFormationSegment(segment)) {
                return (
                  <button
                    key={kk}
                    type="button"
                    className="np-phrase"
                    lang="en"
                    onClick={() =>
                      onPhrasePick({
                        phrase: segment.wordFormation.surface,
                        ru: segment.ru,
                        note: segment.note,
                      })
                    }
                  >
                    {segment.wordFormation.surface}
                  </button>
                )
              }

              if (isGrammarGapSegment(segment)) {
                const gNum = gapNoBySeg.get(kk)
                if (gNum === undefined) return null
                const approx = segment.grammarBlank.accepted.reduce(
                  (m, a) => Math.max(m, a.length),
                  1,
                )
                const typed = answers[gNum] ?? ''
                let tone: 'neutral' | 'ok' | 'bad' = 'neutral'
                if (submitted) {
                  tone = grammarAnswerMatches(segment, typed) ? 'ok' : 'bad'
                }
                return (
                  <span
                    key={kk}
                    className="np-cpe-p2-gap-cluster"
                    title={`${copy.gapNumberTitle} (${gNum}/${total})`}
                  >
                    <span className="np-cpe-gap-num" aria-hidden="true">
                      {gNum}
                    </span>
                    <GrammarBlankField
                      ariaLabel={`${copy.gapAriaPrefix} ${gNum} / ${total}. ${copy.passageHeading}. ${copy.partLabelEn}`}
                      approxSize={approx}
                      value={typed}
                      disabled={submitted}
                      tone={tone}
                      className="np-grammar-gap--sheet"
                      onChange={(v) => {
                        setAnswers((prev) => ({ ...prev, [gNum]: v }))
                        setWarnIncomplete(false)
                      }}
                    />
                  </span>
                )
              }

              if (isPhraseSegment(segment)) {
                return (
                  <button
                    key={kk}
                    type="button"
                    className="np-phrase"
                    lang="en"
                    onClick={() => onPhrasePick(segment)}
                  >
                    {segment.phrase}
                  </button>
                )
              }

              return <span key={kk}>{segment}</span>
            })}
          </p>
        ))}
      </div>

      <div className="np-cpe-p2-toolbar">
        <span className="np-cpe-p2-meta" lang="ru">
          {filledCount} / {total} {copy.filledSuffix}
        </span>
        <div className="np-cpe-p2-actions">
          {!submitted ? (
            <button
              type="button"
              className="np-cpe-act np-cpe-act--primary"
              onClick={submit}
            >
              {copy.submitAnswers}
            </button>
          ) : null}
          <button type="button" className="np-cpe-act" onClick={reset}>
            {copy.reset}
          </button>
        </div>
      </div>

      {warnIncomplete && !submitted ? (
        <p className="np-cpe-p2-warn np-cpe-feedback-bad" role="status" lang="ru">
          {copy.answerEveryGap}
        </p>
      ) : null}

      {submitted && scoreCorrect !== null && mistakes !== null ? (
        <div className="np-cpe-p2-results" lang="ru">
          <p className="np-cpe-p1-score" role="status">
            <strong>{copy.scoreCorrectLabel}</strong>{' '}
            <span lang="en">{scoreCorrect}</span> {copy.scoreOutOfMid}{' '}
            <span lang="en">{total}</span>. <strong>{copy.mistakesLabel}</strong>{' '}
            <span lang="en">{mistakes}</span>.
          </p>
          <h3 className="np-cpe-p1-breakdown-title">{copy.breakdownTitle}</h3>
          <ul className="np-cpe-p1-breakdown">
            {slots.map((slot, ix) => {
              const gNum = ix + 1
              const typed = answers[gNum] ?? ''
              const ok = grammarAnswerMatches(slot.gap, typed)

              return (
                <li
                  key={`p2-${gNum}`}
                  className={`np-cpe-p1-break-item${ok ? ' np-cpe-p1-break-item--ok' : ' np-cpe-p1-break-item--bad'}`}
                >
                  <p className="np-cpe-p1-break-head">
                    <span className="np-cpe-p1-break-num">{gNum}</span>{' '}
                    <span className="np-cpe-p1-break-mark">
                      {ok ? copy.correctMarkRu : copy.wrongMarkRu}
                    </span>
                  </p>
                  {!ok ? (
                    <p className="np-cpe-p1-break-line">
                      <span className="np-cpe-p1-break-k">{copy.yourTypedRu}:</span>{' '}
                      <span lang="en">{typed || '—'}</span>
                    </p>
                  ) : null}
                  <p className="np-cpe-p1-break-line">
                    <span className="np-cpe-p1-break-k">{copy.keyWordRu}:</span>{' '}
                    <span lang="en" className="np-cpe-p1-break-en">
                      {slot.gap.grammarBlank.accepted.join(' · ')}
                    </span>
                  </p>
                  <p className="np-cpe-p1-break-gloss">{slot.gap.ru}</p>
                  {slot.gap.note ? (
                    <p className="np-cpe-p1-break-note">
                      <span className="np-cpe-p1-break-k">{copy.noteLabelRu}:</span>{' '}
                      {slot.gap.note}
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
