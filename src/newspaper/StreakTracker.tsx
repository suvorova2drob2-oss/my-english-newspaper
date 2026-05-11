import { isLocalStorageLikelyWritable, milestoneForStreak, STREAK_TARGET_DAYS } from '../lib/streakStorage'
import { useStreak } from '../streak/StreakContext'

type StreakTrackerProps = {
  /** Узкая полоса для главной: не занимает по высоте весь экран. */
  variant?: 'default' | 'homeCompact'
}

/** Ч/б газетная полоса прогресса «День X из 365» + статус-сюжет. */
export function StreakTracker({ variant = 'default' }: StreakTrackerProps) {
  const { hydrated, streak, openCertificate, copy } = useStreak()

  const compact = variant === 'homeCompact'

  if (!hydrated) {
    return (
      <div
        className={`np-streak np-streak--skeleton${compact ? ' np-streak--skeleton-compact' : ''}`}
        aria-hidden
      />
    )
  }

  const n = streak.streakCount
  const pct = Math.min(100, (n / STREAK_TARGET_DAYS) * 100)
  const m = milestoneForStreak(n)
  const canCert = n >= STREAK_TARGET_DAYS
  const lsOk = isLocalStorageLikelyWritable()

  return (
    <section
      className={`np-streak${compact ? ' np-streak--home-compact' : ''}`}
      id={compact ? 'np-home-streak' : undefined}
      aria-label={copy.trackerEyebrow}
    >
      {!compact ? <div className="np-streak-rules" aria-hidden /> : null}
      <p className="np-streak-eyebrow">{copy.trackerEyebrow}</p>
      <div className="np-streak-main">
        <div className="np-streak-dayline" lang="en">
          <span className="np-streak-word">{copy.dayLabel}</span>
          <span className="np-streak-num">{n}</span>
          <span className="np-streak-of">{copy.of365}</span>
        </div>
        <div
          className="np-streak-meter"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={STREAK_TARGET_DAYS}
          aria-valuenow={n}
          aria-label={`${copy.dayLabel} ${n} ${copy.of365}`}
        >
          <div className="np-streak-meter-fill" style={{ width: `${pct}%` }} />
        </div>
      </div>
      <div className="np-streak-meta" lang="ru">
        <span className="np-streak-meta-k">{copy.milestoneRu}:</span>
        <span className="np-streak-meta-v" lang="en">
          {m.titleEn}
        </span>
        {!compact ? (
          <>
            <span className="np-streak-meta-dash" aria-hidden>
              —
            </span>
            <span className="np-streak-meta-ru">{m.titleRu}</span>
          </>
        ) : null}
      </div>
      {canCert ? (
        <button
          type="button"
          className="np-streak-certlink"
          onClick={openCertificate}
        >
          {copy.viewCertificate}
        </button>
      ) : null}
      {compact && !lsOk ? (
        <p className="np-streak-warn np-streak-warn--compact" role="status" lang="ru">
          {copy.storageUnavailableRu}
        </p>
      ) : null}
      {!compact ? (
        <>
          <div className="np-streak-rules np-streak-rules--thin" aria-hidden />
          {lsOk ? null : (
            <p className="np-streak-warn" role="status" lang="ru">
              {copy.storageUnavailableRu}
            </p>
          )}
          <p className="np-streak-foot" lang="ru">
            {copy.resetStreakRu}
          </p>
        </>
      ) : null}
    </section>
  )
}
