import { useState, type ReactNode } from 'react'
import type { LexiconSection } from '../content/veniceKeyLexicon'
import type { CpeExamPart5Bundle } from '../types/cpeExamPart5'
import type { CpeExamPart6Bundle } from '../types/cpeExamPart6'
import type { CpeExamPart7Bundle } from '../types/cpeExamPart7'
import type { Issue, PhraseSegment } from '../types/issue'
import type { ReadingLevelId } from '../content/readingLevels'
import type { JumpBarCopy } from './ReadingLevelJumpBar'
import type { EditionStripLink } from './ReadingEditionStrip'
import { uiRu } from '../strings/uiRu'
import { ArticleColumns } from './ArticleColumns'
import { ArticleLead } from './ArticleLead'
import { IssueFooter } from './IssueFooter'
import { IssueHint } from './IssueHint'
import { LexiconDrawer } from './LexiconDrawer'
import { Masthead } from './Masthead'
import { ReadingEditionStrip } from './ReadingEditionStrip'
import { ReadingSessionTimer } from './ReadingSessionTimer'
import { ReadingLevelJumpBar } from './ReadingLevelJumpBar'
import { RussianSummaryBlock } from './RussianSummaryBlock'
import { CpeExamPart1 } from './CpeExamPart1'
import { CpeExamPart2 } from './CpeExamPart2'
import { CpeExamPart3 } from './CpeExamPart3'
import { CpeExamPart5 } from './CpeExamPart5'
import { CpeExamPart6Puzzle } from './CpeExamPart6Puzzle'
import { CpeExamPart6ErrorBoundary } from './CpeExamPart6ErrorBoundary'
import { CpeExamPart7Matching } from './CpeExamPart7Matching'
import { ProficiencyWorkshop } from './ProficiencyWorkshop'
import { SkipToContent } from './SkipToContent'
import { TranslationDialog } from './TranslationDialog'
import { getCpeExamPackMeta } from '../lib/cpeExamPack'

type UiCopy = typeof uiRu

type ReadingJumpNeighbors = {
  easier?: string
  harder?: string
  elementarySkip?: string
  eliteSkip?: string
}

type Props = {
  issue: Issue
  /** Подписи интерфейса; по умолчанию `strings/uiRu.ts`. */
  ui?: UiCopy
  /** Блок упражнений Proficiency под полным текстом (только Elite; страница передаёт). */
  proficiencyWorkshop?: boolean
  /** Режим экзамена C2 Reading Part 5 (полный текст колонкой + 6 MCQ), если задан в каталоге. */
  cpeExamPart5?: CpeExamPart5Bundle
  /** Режим Part 6: текст с пробелами внутри абзацев + семь карточек-предложений (перетаскивание). */
  cpeExamPart6?: CpeExamPart6Bundle
  /** Reading Part 7: секции A–E + 10 утверждений (multiple matching). */
  cpeExamPart7?: CpeExamPart7Bundle
  /** Показать в подвале путь к файлу контента (удобно при нескольких выпусках). */
  contentFileHint?: string
  /** Опциональный боковой словарь (секции с EN/RU). */
  sideLexicon?: LexiconSection[]
  /** Блок перед шапкой выпуска (например ссылка «На главную»). */
  prepend?: ReactNode
  /** Газетная полоска Elementary / Intermediate / Elite */
  readingEdition?: {
    label: string
    links: EditionStripLink[]
  }
  /** Кнопки «I'm confused» / «I want to be elite» */
  readingLevelJump?: {
    levelId: ReadingLevelId
    neighbors: ReadingJumpNeighbors
    copy: JumpBarCopy
  }
}
export function NewspaperIssue({
  issue,
  ui = uiRu,
  proficiencyWorkshop = false,
  cpeExamPart5,
  cpeExamPart6,
  cpeExamPart7,
  contentFileHint,
  sideLexicon,
  prepend,
  readingEdition,
  readingLevelJump,
}: Props) {
  const [active, setActive] = useState<PhraseSegment | null>(null)
  const [lexiconOpen, setLexiconOpen] = useState(false)

  const pickFromLexicon = (phrase: string, ru: string) => {
    setActive({ phrase, ru })
  }

  const {
    hasPart1Cloze,
    hasPart2Grammar,
    hasPart3WordForm,
    catalogPartCount,
    cpeHasExam,
    cpeExamNestInner,
    cpeExamTitleSuffix,
  } = getCpeExamPackMeta(issue.body, { cpeExamPart5, cpeExamPart6, cpeExamPart7 })

  return (
    <div className="np-scope">
      <SkipToContent label={ui.skipToArticle} />
      {proficiencyWorkshop ? (
        <SkipToContent label={ui.skipToProficiencyExercises} href="#np-proficiency-lab" />
      ) : null}
      {cpeHasExam ? (
        <SkipToContent label={ui.skipToCpeExam} href="#np-cpe-exam" />
      ) : null}

      {prepend ? <div className="np-prepend">{prepend}</div> : null}

      <Masthead
        masthead={issue.masthead}
        tagline={issue.tagline}
        issueNo={issue.issueNo}
        dateLabel={issue.dateLabel}
        section={issue.section}
        ariaMetaLabel={ui.mastheadMetaLabel}
      />

      <IssueHint text={ui.hint} />

      <ReadingSessionTimer copy={ui.readingTimer} />

      {readingEdition ? (
        <ReadingEditionStrip
          label={readingEdition.label}
          links={readingEdition.links}
        />
      ) : null}

      <main id="np-main">
        <article className="np-article">
          <ArticleLead
            headline={issue.headline}
            standfirst={issue.standfirst}
            russianSummary={Boolean(issue.russianSummary)}
          />
          <ArticleColumns body={issue.body} onPhrasePick={setActive} />
          {cpeHasExam ? (
            <details id="np-cpe-exam" className="np-proficiency-fold np-cpe-exam-pack">
              <summary className="np-proficiency-fold-sum">
                {ui.cpeExamPack.outerKicker}
                {cpeExamTitleSuffix}
              </summary>
              <p className="np-proficiency-fold-hint" lang="ru">
                {cpeExamNestInner
                  ? ui.cpeExamPack.outerHintPick
                  : hasPart1Cloze && catalogPartCount === 0 && !hasPart2Grammar && !hasPart3WordForm
                    ? ui.cpeExamPart1.foldHint
                    : hasPart2Grammar &&
                        catalogPartCount === 0 &&
                        !hasPart1Cloze &&
                        !hasPart3WordForm
                      ? ui.cpeExamPart2.foldHint
                      : hasPart3WordForm &&
                          catalogPartCount === 0 &&
                          !hasPart1Cloze &&
                          !hasPart2Grammar
                        ? ui.cpeExamPart3.foldHint
                        : cpeExamPart5 !== undefined
                      ? ui.cpeExamPart5.foldHint
                      : cpeExamPart6 !== undefined
                        ? ui.cpeExamPart6.foldHint
                        : ui.cpeExamPart7.foldHint}
              </p>
              {hasPart1Cloze &&
                (cpeExamNestInner ? (
                  <details className="np-cpe-nested-details">
                    <summary
                      className="np-cpe-nested-sum"
                      aria-label={`${ui.cpeExamPack.pickPartSummaryAriaPrefix}: ${ui.cpeExamPack.pickPart1Summary}`}
                    >
                      {ui.cpeExamPack.pickPart1Summary}
                    </summary>
                    <CpeExamPart1
                      body={issue.body}
                      standfirst={issue.standfirst}
                      copy={ui.cpeExamPart1}
                      onPhrasePick={setActive}
                    />
                  </details>
                ) : (
                  <CpeExamPart1
                    body={issue.body}
                    standfirst={issue.standfirst}
                    copy={ui.cpeExamPart1}
                    onPhrasePick={setActive}
                  />
                ))}
              {hasPart2Grammar &&
                (cpeExamNestInner ? (
                  <details className="np-cpe-nested-details">
                    <summary
                      className="np-cpe-nested-sum"
                      aria-label={`${ui.cpeExamPack.pickPartSummaryAriaPrefix}: ${ui.cpeExamPack.pickPart2Summary}`}
                    >
                      {ui.cpeExamPack.pickPart2Summary}
                    </summary>
                    <CpeExamPart2
                      body={issue.body}
                      standfirst={issue.standfirst}
                      copy={ui.cpeExamPart2}
                      onPhrasePick={setActive}
                    />
                  </details>
                ) : (
                  <CpeExamPart2
                    body={issue.body}
                    standfirst={issue.standfirst}
                    copy={ui.cpeExamPart2}
                    onPhrasePick={setActive}
                  />
                ))}
              {hasPart3WordForm &&
                (cpeExamNestInner ? (
                  <details className="np-cpe-nested-details">
                    <summary
                      className="np-cpe-nested-sum"
                      aria-label={`${ui.cpeExamPack.pickPartSummaryAriaPrefix}: ${ui.cpeExamPack.pickPart3Summary}`}
                    >
                      {ui.cpeExamPack.pickPart3Summary}
                    </summary>
                    <CpeExamPart3
                      body={issue.body}
                      standfirst={issue.standfirst}
                      copy={ui.cpeExamPart3}
                      onPhrasePick={setActive}
                    />
                  </details>
                ) : (
                  <CpeExamPart3
                    body={issue.body}
                    standfirst={issue.standfirst}
                    copy={ui.cpeExamPart3}
                    onPhrasePick={setActive}
                  />
                ))}
              {cpeExamPart5 !== undefined &&
                (cpeExamNestInner ? (
                  <details className="np-cpe-nested-details">
                    <summary
                      className="np-cpe-nested-sum"
                      aria-label={`${ui.cpeExamPack.pickPartSummaryAriaPrefix}: ${ui.cpeExamPack.pickPart5Summary}`}
                    >
                      {ui.cpeExamPack.pickPart5Summary}
                    </summary>
                    <CpeExamPart5
                      body={issue.body}
                      standfirst={issue.standfirst}
                      exam={cpeExamPart5}
                      copy={ui.cpeExamPart5}
                      onPhrasePick={setActive}
                    />
                  </details>
                ) : (
                  <CpeExamPart5
                    body={issue.body}
                    standfirst={issue.standfirst}
                    exam={cpeExamPart5}
                    copy={ui.cpeExamPart5}
                    onPhrasePick={setActive}
                  />
                ))}
              {cpeExamPart6 !== undefined &&
                (cpeExamNestInner ? (
                  <details className="np-cpe-nested-details">
                    <summary
                      className="np-cpe-nested-sum"
                      aria-label={`${ui.cpeExamPack.pickPartSummaryAriaPrefix}: ${ui.cpeExamPack.pickPart6Summary}`}
                    >
                      {ui.cpeExamPack.pickPart6Summary}
                    </summary>
                    <CpeExamPart6ErrorBoundary
                      fallback={ui.cpeExamPack.part6RenderErrorRu}
                    >
                      <CpeExamPart6Puzzle
                        body={issue.body}
                        exam={cpeExamPart6}
                        copy={ui.cpeExamPart6}
                        onPhrasePick={setActive}
                      />
                    </CpeExamPart6ErrorBoundary>
                  </details>
                ) : (
                  <CpeExamPart6ErrorBoundary
                    fallback={ui.cpeExamPack.part6RenderErrorRu}
                  >
                    <CpeExamPart6Puzzle
                      body={issue.body}
                      exam={cpeExamPart6}
                      copy={ui.cpeExamPart6}
                      onPhrasePick={setActive}
                    />
                  </CpeExamPart6ErrorBoundary>
                ))}
              {cpeExamPart7 !== undefined &&
                (cpeExamNestInner ? (
                  <details className="np-cpe-nested-details">
                    <summary
                      className="np-cpe-nested-sum"
                      aria-label={`${ui.cpeExamPack.pickPartSummaryAriaPrefix}: ${ui.cpeExamPack.pickPart7Summary}`}
                    >
                      {ui.cpeExamPack.pickPart7Summary}
                    </summary>
                    <CpeExamPart7Matching
                      body={issue.body}
                      exam={cpeExamPart7}
                      copy={ui.cpeExamPart7}
                      onPhrasePick={setActive}
                    />
                  </details>
                ) : (
                  <CpeExamPart7Matching
                    body={issue.body}
                    exam={cpeExamPart7}
                    copy={ui.cpeExamPart7}
                    onPhrasePick={setActive}
                  />
                ))}
            </details>
          ) : null}
          {proficiencyWorkshop ? (
            <details id="np-proficiency-lab" className="np-proficiency-fold">
              <summary className="np-proficiency-fold-sum">
                {ui.proficiencyWorkshop.exercisesFoldSummary}
              </summary>
              <p className="np-proficiency-fold-hint" lang="ru">
                {ui.proficiencyWorkshop.exercisesFoldHint}
              </p>
              <ProficiencyWorkshop
                body={issue.body}
                copy={ui.proficiencyWorkshop}
                onPhrasePick={setActive}
              />
            </details>
          ) : null}
          {issue.russianSummary ? (
            <RussianSummaryBlock summary={issue.russianSummary} />
          ) : null}
          {readingLevelJump ? (
            <ReadingLevelJumpBar
              levelId={readingLevelJump.levelId}
              neighbors={readingLevelJump.neighbors}
              copy={readingLevelJump.copy}
            />
          ) : null}
        </article>
      </main>

      {sideLexicon?.length ? (
        <LexiconDrawer
          open={lexiconOpen}
          onOpenChange={setLexiconOpen}
          sections={sideLexicon}
          title={ui.quickLexiconTitle}
          tabLabel={ui.quickLexiconTab}
          closeLabel={ui.quickLexiconClosePanel}
          onEntryPick={pickFromLexicon}
        />
      ) : null}

      <IssueFooter
        noteBeforePath={ui.footerNote}
        contentFileHint={contentFileHint}
      />

      <TranslationDialog
        open={Boolean(active)}
        phrase={active}
        labels={ui.dialog}
        onClose={() => setActive(null)}
      />
    </div>
  )
}
