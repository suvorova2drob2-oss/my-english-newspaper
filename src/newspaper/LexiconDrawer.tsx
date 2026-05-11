import { useEffect } from 'react'
import type { LexiconSection } from '../content/veniceKeyLexicon'
import { QuickLexicon } from './QuickLexicon'

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  sections: LexiconSection[]
  title: string
  tabLabel: string
  closeLabel: string
  onEntryPick: (en: string, ru: string) => void
}

export function LexiconDrawer({
  open,
  onOpenChange,
  sections,
  title,
  tabLabel,
  closeLabel,
  onEntryPick,
}: Props) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onOpenChange])

  return (
    <>
      <button
        type="button"
        className={`np-lexicon-tab${open ? ' np-lexicon-tab--active' : ''}`}
        aria-expanded={open}
        aria-controls="np-lexicon-panel"
        onClick={() => onOpenChange(!open)}
      >
        {tabLabel}
      </button>

      <div
        className={`np-lexicon-backdrop${open ? ' is-visible' : ''}`}
        role="presentation"
        aria-hidden={!open}
        onPointerDown={(e) => {
          if (e.target === e.currentTarget) onOpenChange(false)
        }}
      />

      <div
        id="np-lexicon-panel"
        className={`np-lexicon-panel${open ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="np-lexicon-title"
        aria-hidden={!open}
      >
        <div className="np-lexicon-panel-toolbar">
          <button
            type="button"
            className="np-lexicon-panel-close"
            onClick={() => onOpenChange(false)}
          >
            {closeLabel}
          </button>
        </div>
        <QuickLexicon
          title={title}
          sections={sections}
          onEntryClick={onEntryPick}
        />
      </div>
    </>
  )
}
