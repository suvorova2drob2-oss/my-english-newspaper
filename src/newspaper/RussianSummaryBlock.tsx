import type { RussianSummary as RussianSummaryModel } from '../types/issue'

type Props = {
  summary: RussianSummaryModel
}

/** Русский пересказ после английского текста (обычно Elementary). */
export function RussianSummaryBlock({ summary }: Props) {
  return (
    <aside className="np-summary" lang="ru" aria-labelledby="np-summary-title">
      <div className="np-summary-rule-top" aria-hidden />
      <h2 id="np-summary-title" className="np-summary-heading">
        {summary.title}
      </h2>
      {summary.blocks.map((block) => (
        <section key={block.title} className="np-summary-section">
          <h3 className="np-summary-section-title">{block.title}</h3>
          <p className="np-summary-body">{block.body}</p>
        </section>
      ))}
    </aside>
  )
}
