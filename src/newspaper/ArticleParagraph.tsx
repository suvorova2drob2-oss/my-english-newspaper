import { isGrammarGapSegment, isPhraseSegment, isWordFormationSegment } from '../lib/segment'
import type { GrammarGapSegment, PhraseSegment, Segment, WordFormationSegment } from '../types/issue'

type Props = {
  segments: Segment[]
  paragraphIndex: number
  onPhrasePick: (phrase: PhraseSegment) => void
}

function grammarGapAsPhraseSeg(gap: GrammarGapSegment): PhraseSegment {
  const phrase = gap.grammarBlank.accepted[0] ?? ''
  return {
    phrase,
    ru: gap.ru,
    note: gap.note,
  }
}

function wordFormationAsPhraseSeg(wf: WordFormationSegment): PhraseSegment {
  return {
    phrase: wf.wordFormation.surface,
    ru: wf.ru,
    note: wf.note,
  }
}

/**
 * Основной текст для чтения: без пропусков и полей — слова показаны полностью, глосс по клику.
 * Интерактивные задания (Part 1 / Part 2 / Part 3) только в блоке Exam mode.
 */
export function ArticleParagraph({
  segments,
  paragraphIndex,
  onPhrasePick,
}: Props) {
  return (
    <p className="np-p" lang="en">
      {segments.map((segment, i) => {
        const key = `p${paragraphIndex}-s${i}`

        if (isWordFormationSegment(segment)) {
          const synth = wordFormationAsPhraseSeg(segment)
          return (
            <button
              key={key}
              type="button"
              className="np-phrase"
              lang="en"
              onClick={() => onPhrasePick(synth)}
            >
              {synth.phrase}
            </button>
          )
        }

        if (isGrammarGapSegment(segment)) {
          const synth = grammarGapAsPhraseSeg(segment)
          return (
            <button
              key={key}
              type="button"
              className="np-phrase"
              lang="en"
              onClick={() => onPhrasePick(synth)}
            >
              {synth.phrase}
            </button>
          )
        }

        if (isPhraseSegment(segment)) {
          return (
            <button
              key={key}
              type="button"
              className="np-phrase"
              lang="en"
              onClick={() => onPhrasePick(segment)}
            >
              {segment.phrase}
            </button>
          )
        }
        return <span key={key}>{segment}</span>
      })}
    </p>
  )
}
