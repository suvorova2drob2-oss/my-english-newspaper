import { useState } from 'react'

export type GrammarTone = 'neutral' | 'ok' | 'bad'

type Props = {
  ariaLabel: string
  /** Длина поля (приближённо в символах). */
  approxSize: number
  value?: string
  defaultValue?: string
  onChange?: (v: string) => void
  disabled?: boolean
  tone?: GrammarTone
  className?: string
}

/** Инлайн-пустое поле для Part 2 · open cloze (предлог, артикль, союз). */
export function GrammarBlankField({
  ariaLabel,
  approxSize,
  value,
  defaultValue = '',
  onChange,
  disabled = false,
  tone = 'neutral',
  className = '',
}: Props) {
  const [internal, setInternal] = useState(defaultValue)
  const controlled = value !== undefined
  const v = controlled ? value : internal

  function apply(next: string) {
    if (!controlled) setInternal(next)
    onChange?.(next)
  }

  const toneClass =
    tone === 'ok'
      ? ' np-grammar-gap--ok'
      : tone === 'bad'
        ? ' np-grammar-gap--bad'
        : ''

  return (
    <input
      type="text"
      className={`np-grammar-gap${toneClass}${className ? ` ${className}` : ''}`.trim()}
      lang="en"
      aria-label={ariaLabel}
      autoComplete="off"
      spellCheck={false}
      size={Math.min(Math.max(approxSize + 1, 3), 14)}
      disabled={disabled}
      value={v}
      onChange={(e) => apply(e.target.value)}
    />
  )
}
