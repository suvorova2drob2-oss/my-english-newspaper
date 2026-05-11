import type { Issue } from '../types/issue'

type Props = Pick<Issue, 'masthead' | 'tagline' | 'issueNo' | 'dateLabel' | 'section'> & {
  ariaMetaLabel: string
}

export function Masthead({
  masthead,
  tagline,
  issueNo,
  dateLabel,
  section,
  ariaMetaLabel,
}: Props) {
  return (
    <header className="np-masthead">
      <div className="np-mast-top">
        <div className="np-brand" lang="en">
          <span className="np-mast-title">{masthead}</span>
          <span className="np-mast-rule" aria-hidden />
        </div>
        <p className="np-tagline" lang="ru">
          {tagline}
        </p>
      </div>
      <div className="np-meta" aria-label={ariaMetaLabel}>
        <span>
          № {issueNo} · {dateLabel}
        </span>
        <span lang="en">{section}</span>
      </div>
    </header>
  )
}
