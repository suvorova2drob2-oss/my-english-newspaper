import type { LexiconSection } from '../content/veniceKeyLexicon'

type Props = {
  title: string
  sections: LexiconSection[]
  onEntryClick: (phrase: string, ru: string) => void
}

export function QuickLexicon({ title, sections, onEntryClick }: Props) {
  return (
    <div
      className="np-lexicon-inner"
      aria-labelledby="np-lexicon-title"
      lang="ru"
    >
      <h2 id="np-lexicon-title" className="np-lexicon-heading">
        {title}
      </h2>
      <p className="np-lexicon-lede">
        Клик по строке откроет то же окно перевода, что и в тексте.
      </p>
      {sections.map((section) => (
        <section key={section.title} className="np-lexicon-block">
          <h3 className="np-lexicon-section-title">{section.title}</h3>
          <ul className="np-lexicon-list">
            {section.items.map((row) => (
              <li
                key={`${section.title}-${row.en.slice(0, 48)}`}
                className="np-lexicon-item"
              >
                <button
                  type="button"
                  className="np-lexicon-btn-en"
                  lang="en"
                  onClick={() => onEntryClick(row.en, row.ru)}
                >
                  {row.en}
                </button>
                <span className="np-lexicon-ru" lang="ru">
                  {row.ru}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
