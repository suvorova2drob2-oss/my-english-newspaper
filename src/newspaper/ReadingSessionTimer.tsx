import { useEffect, useState } from 'react'
import { useStreak } from '../streak/StreakContext'
import type { VisitOutcome } from '../lib/streakStorage'

const MIN_SECONDS = 20
const TICK_MS = 250

function formatDuration(ms: number): string {
  const s = Math.max(0, Math.floor(ms / 1000))
  const m = Math.floor(s / 60)
  const r = s % 60
  if (m <= 0) return `${r}s`
  return `${m}m ${String(r).padStart(2, '0')}s`
}

type Copy = {
  title: string
  start: string
  stop: string
  reset: string
  hint: string
  running: string
  resultLabel: string
  tooShort: string
  awarded: string
  alreadyToday: string
  resetStreakNote: string
}

type Props = {
  copy: Copy
}

export function ReadingSessionTimer({ copy }: Props) {
  const { hydrated, awardStreakFromReadingSession } = useStreak()
  const [running, setRunning] = useState(false)
  /** Метка старта для расчёта длительности при «Стоп». */
  const [startedAtMs, setStartedAtMs] = useState<number | null>(null)
  /** Живое отображение во время отсчёта; обновляется только из интервала (не ref/Date.now в render). */
  const [runningElapsedMs, setRunningElapsedMs] = useState(0)
  const [finishedMs, setFinishedMs] = useState<number | null>(null)
  const [awardInfo, setAwardInfo] = useState<VisitOutcome | null>(null)
  const [tooShort, setTooShort] = useState(false)

  useEffect(() => {
    if (!running || startedAtMs == null) return
    const tick = () => setRunningElapsedMs(Date.now() - startedAtMs)
    const id = window.setInterval(tick, TICK_MS)
    return () => window.clearInterval(id)
  }, [running, startedAtMs])

  if (!hydrated) {
    return <div className="np-reading-timer np-reading-timer--skeleton" aria-hidden />
  }

  const handleStart = () => {
    setAwardInfo(null)
    setTooShort(false)
    setFinishedMs(null)
    const t = Date.now()
    setStartedAtMs(t)
    setRunningElapsedMs(0)
    setRunning(true)
  }

  const handleStop = () => {
    if (!running || startedAtMs == null) return
    const ms = Date.now() - startedAtMs
    setStartedAtMs(null)
    setRunning(false)
    setFinishedMs(ms)
    if (ms < MIN_SECONDS * 1000) {
      setTooShort(true)
      setAwardInfo(null)
      return
    }
    setTooShort(false)
    const outcome = awardStreakFromReadingSession()
    setAwardInfo(outcome)
  }

  const handleReset = () => {
    setRunning(false)
    setStartedAtMs(null)
    setRunningElapsedMs(0)
    setFinishedMs(null)
    setAwardInfo(null)
    setTooShort(false)
  }

  return (
    <section className="np-reading-timer" aria-label={copy.title}>
      <p className="np-reading-timer-title" lang="ru">
        {copy.title}
      </p>
      <p className="np-reading-timer-hint" lang="ru">
        {copy.hint}
      </p>
      <div className="np-reading-timer-row">
        {!running ? (
          <button
            type="button"
            className="np-reading-timer-btn np-reading-timer-btn--accent"
            onClick={handleStart}
          >
            {copy.start}
          </button>
        ) : (
          <button
            type="button"
            className="np-reading-timer-btn np-reading-timer-btn--accent"
            onClick={handleStop}
          >
            {copy.stop}
          </button>
        )}
        <button type="button" className="np-reading-timer-btn" onClick={handleReset}>
          {copy.reset}
        </button>
      </div>
      {running ? (
        <p className="np-reading-timer-live" aria-live="polite" lang="en">
          {copy.running} {formatDuration(runningElapsedMs)}
        </p>
      ) : null}
      {finishedMs != null ? (
        <p className="np-reading-timer-result" lang="ru">
          <span className="np-reading-timer-result-k">{copy.resultLabel}</span>{' '}
          <span lang="en">{formatDuration(finishedMs)}</span>
        </p>
      ) : null}
      {tooShort ? (
        <p className="np-reading-timer-msg np-reading-timer-msg--warn" role="status">
          {copy.tooShort}
        </p>
      ) : null}
      {awardInfo?.justAwarded ? (
        <p className="np-reading-timer-msg np-reading-timer-msg--ok" role="status">
          {copy.awarded}
        </p>
      ) : null}
      {awardInfo && !awardInfo.justAwarded ? (
        <p className="np-reading-timer-msg" role="status">
          {copy.alreadyToday}
        </p>
      ) : null}
      <p className="np-reading-timer-foot" lang="ru">
        {copy.resetStreakNote}
      </p>
    </section>
  )
}
