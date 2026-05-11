import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  isGrammarGapSegment,
  isPhraseSegment,
  isWordFormationSegment,
  normalizeClozeAnswer,
  phraseSegmentsInParagraph,
  phraseSlotsInParagraph,
  shuffledTreasurePhrases,
} from '../lib/segment'
import type { ProficiencyWorkshopCopy } from '../strings/uiRu'
import type { PhraseSegment, Segment } from '../types/issue'
import { ArticleParagraph } from './ArticleParagraph'

type Step = 'read' | 'cloze' | 'treasure' | 'retell' | 'done'

const RETELL_SECONDS = 90

type Props = {
  body: Segment[][]
  copy: ProficiencyWorkshopCopy
  onPhrasePick: (phrase: PhraseSegment) => void
}

export function ProficiencyWorkshop({
  body,
  copy,
  onPhrasePick,
}: Props) {
  const [paraIx, setParaIx] = useState(0)
  const [step, setStep] = useState<Step>('read')
  const [clozeAnswers, setClozeAnswers] = useState<Record<number, string>>({})
  const [clozeChecked, setClozeChecked] = useState(false)
  const [clozeOk, setClozeOk] = useState<boolean | null>(null)
  const [clozeReveal, setClozeReveal] = useState(false)
  const [treasurePos, setTreasurePos] = useState(0)
  const [treasureWrong, setTreasureWrong] = useState(false)
  const [retellRemain, setRetellRemain] = useState(RETELL_SECONDS)

  const totalParas = body.length
  const paragraph = body[paraIx] ?? []

  const phrases = useMemo(
    () => phraseSegmentsInParagraph(paragraph),
    [paragraph],
  )

  const slots = useMemo(
    () => phraseSlotsInParagraph(paragraph),
    [paragraph],
  )

  const treasureTargets = useMemo(
    () => phrases.filter((p) => Boolean(p.treasureHint?.trim())),
    [phrases],
  )

  const treasureOrder = useMemo(() => {
    const t = phrases.filter((p) => Boolean(p.treasureHint?.trim()))
    return shuffledTreasurePhrases(
      t,
      `tw-${paraIx}-${t.map((p) => p.phrase).join('|')}`,
    )
  }, [paraIx, phrases])

  const treasurePhraseSet = useMemo(() => {
    const s = new Set<string>()
    treasureTargets.forEach((p) => s.add(p.phrase))
    return s
  }, [treasureTargets])

  useEffect(() => {
    setClozeAnswers({})
    setClozeChecked(false)
    setClozeOk(null)
    setClozeReveal(false)
    setTreasurePos(0)
    setTreasureWrong(false)
  }, [paraIx])

  useEffect(() => {
    if (step !== 'retell') return
    setRetellRemain(RETELL_SECONDS)
    const id = window.setInterval(() => {
      setRetellRemain((s) => (s <= 1 ? 0 : s - 1))
    }, 1000)
    return () => clearInterval(id)
  }, [step, paraIx])

  const goAfterRead = useCallback(() => {
    setStep(phrases.length ? 'cloze' : 'retell')
  }, [phrases.length])

  const goAfterCloze = useCallback(() => {
    setStep(treasureTargets.length ? 'treasure' : 'retell')
  }, [treasureTargets.length])

  const checkCloze = () => {
    let all = true
    for (const { phrase, phraseIndex } of slots) {
      const got = normalizeClozeAnswer(clozeAnswers[phraseIndex] ?? '')
      const want = normalizeClozeAnswer(phrase.phrase)
      if (got !== want) all = false
    }
    setClozeChecked(true)
    setClozeOk(all)
  }

  const onTreasurePhraseClick = (seg: PhraseSegment) => {
    if (!treasurePhraseSet.has(seg.phrase)) return
    const target = treasureOrder[treasurePos]
    if (!target) return
    if (seg.phrase === target.phrase) {
      setTreasureWrong(false)
      setTreasurePos((n) => n + 1)
    } else {
      setTreasureWrong(true)
    }
  }

  const finishParagraph = () => {
    if (paraIx >= totalParas - 1) setStep('done')
    else {
      setParaIx((i) => i + 1)
      setStep('read')
    }
  }

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60)
    const r = s % 60
    return `${m}:${r.toString().padStart(2, '0')}`
  }

  const stepLabels: { id: Step; label: string }[] = [
    { id: 'read', label: copy.stepRead },
    ...(phrases.length ? [{ id: 'cloze' as const, label: copy.stepCloze }] : []),
    ...(treasureTargets.length
      ? [{ id: 'treasure' as const, label: copy.stepTreasure }]
      : []),
    { id: 'retell', label: copy.stepRetell },
  ]

  const stepRank = (s: Step) => {
    const order = stepLabels.map((x) => x.id)
    const i = order.indexOf(s)
    return i === -1 ? -1 : i
  }

  if (step === 'done') {
    return (
      <section
        className="np-proficiency np-proficiency--done"
        aria-label={copy.aria}
        lang="ru"
      >
        <p className="np-prof-done">{copy.workshopDone}</p>
        <button type="button" className="np-prof-audio np-prof-audio--inline" disabled>
          {copy.audioSoon}
        </button>
      </section>
    )
  }

  const treasureComplete = treasurePos >= treasureOrder.length

  return (
    <section className="np-proficiency" aria-label={copy.aria} lang="ru">
      <div className="np-prof-toolbar">
        <p className="np-prof-kicker">{copy.kicker}</p>
        <div className="np-prof-steps" role="list">
          {stepLabels.map(({ id, label }) => {
            const cur = stepRank(step)
            const mine = stepRank(id)
            const past = cur > mine
            const current = step === id
            return (
              <span
                key={id}
                role="listitem"
                className={`np-prof-step-dot${current ? ' np-prof-step-dot--current' : ''}${past ? ' np-prof-step-dot--past' : ''}`}
              >
                {label}
              </span>
            )
          })}
        </div>
        <p className="np-prof-para-meta">
          {copy.paragraphChip}{' '}
          <span lang="en">
            {paraIx + 1} / {totalParas}
          </span>
        </p>
        <button type="button" className="np-prof-audio" disabled title={copy.audioAria}>
          {copy.audioSoon}
        </button>
      </div>

      {step === 'read' ? (
        <div className="np-prof-panel">
          <div className="np-columns np-columns--single-focus">
            <ArticleParagraph
              segments={paragraph}
              paragraphIndex={paraIx}
              onPhrasePick={onPhrasePick}
            />
          </div>
          <div className="np-prof-actions">
            <button type="button" className="np-prof-btn np-prof-btn--primary" onClick={goAfterRead}>
              {!phrases.length ? copy.skipToRetellShort : copy.nextToCloze}
            </button>
          </div>
          {!phrases.length ? (
            <p className="np-prof-muted">{copy.noPhrasesPara}</p>
          ) : null}
        </div>
      ) : null}

      {step === 'cloze' ? (
        <div className="np-prof-panel">
          <p className="np-prof-muted">{copy.clozeHint}</p>
          <div className="np-columns np-columns--single-focus">
            <p className="np-p np-prof-cloze-para" lang="en">
              {paragraph.map((segment, i) => {
                const key = `c-${paraIx}-s-${i}`
                if (typeof segment === 'string') {
                  return <span key={key}>{segment}</span>
                }
                if (isGrammarGapSegment(segment)) {
                  return (
                    <span key={key} className="np-prof-treasure-plain" lang="en">
                      ______
                    </span>
                  )
                }
                if (isWordFormationSegment(segment)) {
                  return (
                    <span key={key} className="np-prof-treasure-plain" lang="en">
                      ______
                    </span>
                  )
                }
                const slot = slots.find((s) => s.segmentIndex === i)
                const pi = slot?.phraseIndex ?? 0
                const mismatch =
                  clozeChecked &&
                  normalizeClozeAnswer(clozeAnswers[pi] ?? '') !==
                    normalizeClozeAnswer(segment.phrase)

                return (
                  <span key={key} className="np-prof-cloze-slot">
                    <input
                      type="text"
                      className={`np-prof-cloze-input${mismatch ? ' np-prof-cloze-input--bad' : ''}${clozeChecked && !mismatch ? ' np-prof-cloze-input--ok' : ''}`}
                      name={`cloze-${paraIx}-${pi}`}
                      aria-label={`Collocation ${pi + 1}`}
                      value={
                        clozeReveal ? segment.phrase : clozeAnswers[pi] ?? ''
                      }
                      onChange={(e) =>
                        setClozeAnswers((prev) => ({
                          ...prev,
                          [pi]: e.target.value,
                        }))
                      }
                      readOnly={clozeReveal}
                      autoComplete="off"
                      spellCheck={false}
                      size={Math.max(
                        Math.min(segment.phrase.length + 2, 52),
                        10,
                      )}
                    />
                  </span>
                )
              })}
            </p>
          </div>
          {clozeChecked ? (
            <p
              className={
                clozeOk
                  ? 'np-prof-feedback np-prof-feedback--ok'
                  : 'np-prof-feedback np-prof-feedback--bad'
              }
            >
              {clozeOk ? copy.clozePerfect : copy.clozeFix}
            </p>
          ) : null}
          <div className="np-prof-actions np-prof-actions--wrap">
            <button type="button" className="np-prof-btn" onClick={checkCloze}>
              {copy.checkCloze}
            </button>
            <button
              type="button"
              className="np-prof-btn np-prof-btn--ghost"
              onClick={() => {
                setClozeReveal(true)
                setClozeChecked(true)
                setClozeOk(true)
              }}
            >
              {copy.revealCloze}
            </button>
            <button
              type="button"
              className="np-prof-btn np-prof-btn--primary"
              onClick={() => {
                setClozeReveal(false)
                goAfterCloze()
              }}
            >
              {treasureTargets.length ? `${copy.stepTreasure} →` : `${copy.stepRetell} →`}
            </button>
          </div>
        </div>
      ) : null}

      {step === 'treasure' ? (
        <div className="np-prof-panel">
          <p className="np-prof-muted">{copy.treasureLead}</p>
          {!treasureComplete ? (
            <div className="np-prof-treasure-card" aria-live="polite">
              <p className="np-prof-treasure-hint" lang="en">
                {treasureOrder[treasurePos]?.treasureHint}
              </p>
              <p className="np-prof-treasure-count">
                {copy.treasureProgress}:{' '}
                <span lang="en">
                  {treasurePos} / {treasureOrder.length}
                </span>
              </p>
            </div>
          ) : (
            <p className="np-prof-feedback np-prof-feedback--ok">{copy.treasureDone}</p>
          )}
          {treasureWrong ? (
            <p className="np-prof-feedback np-prof-feedback--bad">{copy.treasureWrong}</p>
          ) : null}
          <div className="np-columns np-columns--single-focus">
            <p className="np-p np-prof-treasure-para" lang="en">
              {paragraph.map((segment, i) => {
                const key = `t-${paraIx}-s-${i}`
                if (typeof segment === 'string') {
                  return <span key={key}>{segment}</span>
                }
                if (isGrammarGapSegment(segment)) {
                  return (
                    <span key={key} className="np-prof-treasure-plain" lang="en">
                      ______
                    </span>
                  )
                }
                if (isWordFormationSegment(segment)) {
                  return (
                    <span key={key} className="np-prof-treasure-plain" lang="en">
                      ______
                    </span>
                  )
                }
                if (!isPhraseSegment(segment)) {
                  return null
                }
                const clickable = treasurePhraseSet.has(segment.phrase)
                if (!clickable || treasureComplete) {
                  return (
                    <span key={key} className="np-prof-treasure-plain">
                      {segment.phrase}
                    </span>
                  )
                }
                const isFound =
                  treasurePos > 0 &&
                  treasureOrder
                    .slice(0, treasurePos)
                    .some((p) => p.phrase === segment.phrase)

                return (
                  <button
                    key={key}
                    type="button"
                    className={`np-prof-treasure-pick${isFound ? ' np-prof-treasure-pick--found' : ''}`}
                    lang="en"
                    onClick={() => onTreasurePhraseClick(segment)}
                  >
                    {segment.phrase}
                  </button>
                )
              })}
            </p>
          </div>
          <div className="np-prof-actions">
            <button
              type="button"
              className="np-prof-btn np-prof-btn--primary"
              disabled={!treasureComplete}
              onClick={() => setStep('retell')}
            >
              {copy.toRetell}
            </button>
          </div>
        </div>
      ) : null}

      {step === 'retell' ? (
        <div className="np-prof-panel">
          <p className="np-prof-muted">{copy.retellLead}</p>
          <div className="np-prof-retell-head">
            <span className="np-prof-timer-badge" aria-live="polite">
              {copy.timerLabel}:{' '}
              <strong lang="en">{formatTime(retellRemain)}</strong>
              {retellRemain === 0 ? (
                <span className="np-prof-muted"> · {copy.timerDone}</span>
              ) : null}
            </span>
          </div>
          {phrases.length ? (
            <ul className="np-prof-keywords">
              <li className="np-prof-keywords-label">{copy.retellKeywords}:</li>
              {phrases.map((ph) => (
                <li key={`${paraIx}-${ph.phrase}`} lang="en">
                  {ph.phrase}
                </li>
              ))}
            </ul>
          ) : (
            <p className="np-prof-muted">{copy.noPhrasesPara}</p>
          )}
          <div className="np-prof-actions">
            <button
              type="button"
              className="np-prof-btn np-prof-btn--primary"
              onClick={finishParagraph}
            >
              {paraIx >= totalParas - 1 ? copy.workshopFinish : copy.nextParagraph}
            </button>
          </div>
        </div>
      ) : null}
    </section>
  )
}
