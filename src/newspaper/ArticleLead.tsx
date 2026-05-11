import type { Issue } from '../types/issue'

type Props = Pick<Issue, 'headline' | 'standfirst'> & {
  /** Показать примечание, что ниже будет русская сводка. */
  russianSummary?: boolean
}

export function ArticleLead({
  headline,
  standfirst,
  russianSummary,
}: Props) {
  return (
    <>
      <h1 className="np-headline" lang="en">
        {headline}
      </h1>
      <p className="np-standfirst" lang="en">
        {standfirst}
      </p>
      {russianSummary ? (
        <p className="np-summary-hint" lang="ru">
          После английского текста ниже — развёрнутая русская «Сводка из Венеции»
          в четырёх блоках по тому же сюжету.
        </p>
      ) : null}
      <div className="np-rule-thick" aria-hidden />
    </>
  )
}
