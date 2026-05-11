import { useEffect, useRef } from 'react'
import type { PhraseSegment } from '../types/issue'

export type TranslationLabels = {
  close: string
  phraseLabel: string
  translationLabel: string
}

type Props = {
  open: boolean
  phrase: PhraseSegment | null
  labels: TranslationLabels
  onClose: () => void
}

export function TranslationDialog({
  open,
  phrase,
  labels,
  onClose,
}: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    closeRef.current?.focus()
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open || !phrase) return null

  return (
    <div
      className="tdim-backdrop"
      role="presentation"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        className="tdim-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tdim-phrase-title"
      >
        <p className="tdim-kicker">{labels.phraseLabel}</p>
        <h2 id="tdim-phrase-title" className="tdim-en" lang="en">
          {phrase.phrase}
        </h2>
        <p className="tdim-kicker tdim-mt">{labels.translationLabel}</p>
        <p className="tdim-ru" lang="ru">
          {phrase.ru}
        </p>
        {phrase.note ? (
          <p className="tdim-note" lang="ru">
            {phrase.note}
          </p>
        ) : null}
        <button
          ref={closeRef}
          type="button"
          className="tdim-close"
          onClick={onClose}
        >
          {labels.close}
        </button>
      </div>
    </div>
  )
}
