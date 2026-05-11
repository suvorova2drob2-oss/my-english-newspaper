import type { Issue, PhraseSegment } from '../types/issue'
import { ArticleParagraph } from './ArticleParagraph'

type Props = Pick<Issue, 'body'> & {
  onPhrasePick: (phrase: PhraseSegment) => void
}

export function ArticleColumns({ body, onPhrasePick }: Props) {
  return (
    <div id="np-article-text" className="np-columns" aria-describedby="np-hint">
      {body.map((segments, i) => (
        <ArticleParagraph
          key={`para-${i}`}
          segments={segments}
          paragraphIndex={i}
          onPhrasePick={onPhrasePick}
        />
      ))}
    </div>
  )
}
