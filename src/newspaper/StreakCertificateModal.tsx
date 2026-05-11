import { useStreak } from '../streak/StreakContext'

export function StreakCertificateModal() {
  const {
    certificateOpen,
    closeCertificateModal,
    dismissCertificateAndSave,
    streak,
    copy,
  } = useStreak()

  if (!certificateOpen || streak.streakCount < 365) return null

  return (
    <div
      className="np-cert-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="np-cert-heading"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) closeCertificateModal()
      }}
    >
      <div className="np-cert-sheet">
        <div className="np-cert-ornament np-cert-ornament--tl" aria-hidden />
        <div className="np-cert-ornament np-cert-ornament--tr" aria-hidden />
        <div className="np-cert-ornament np-cert-ornament--bl" aria-hidden />
        <div className="np-cert-ornament np-cert-ornament--br" aria-hidden />

        <p className="np-cert-kicker">{copy.trackerEyebrow}</p>
        <h2 id="np-cert-heading" className="np-cert-title-en" lang="en">
          {copy.certTitleEn}
        </h2>
        <p className="np-cert-band" aria-hidden />

        <p className="np-cert-lead" lang="ru">
          {copy.certSubtitleRu}
        </p>
        <p className="np-cert-body" lang="ru">
          {copy.certBodyRu}
        </p>

        <div className="np-cert-seal" aria-hidden>
          <span className="np-cert-seal-ring" />
          <span className="np-cert-seal-text">{copy.certSeal}</span>
        </div>

        <div className="np-cert-actions">
          <button
            type="button"
            className="np-cert-btn np-cert-btn--ghost"
            onClick={closeCertificateModal}
          >
            {copy.certClose}
          </button>
          <button
            type="button"
            className="np-cert-btn np-cert-btn--gold"
            onClick={dismissCertificateAndSave}
          >
            {copy.certDismissNote}
          </button>
        </div>
      </div>
    </div>
  )
}
