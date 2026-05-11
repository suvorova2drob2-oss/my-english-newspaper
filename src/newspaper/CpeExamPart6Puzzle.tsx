import {
  Fragment,
  useCallback,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  locateContiguousRemoval,
  seededShuffle,
  segmentsToPlainString,
} from '../lib/segment'
import type { CpeExamPart6UiCopy } from '../strings/uiRu'
import type { CpeExamPart6Bundle, CpePart6PoolId } from '../types/cpeExamPart6'
import type { PhraseSegment, Segment } from '../types/issue'
import { ArticleParagraph } from './ArticleParagraph'

const DND = 'application/x-np-cpe-p6'

const SLOT_IDS: readonly CpePart6PoolId[] = [
  'slot:0',
  'slot:1',
  'slot:2',
  'slot:3',
  'slot:4',
  'slot:5',
]

type Payload = { id: CpePart6PoolId; fromGap?: number }

type Props = {
  body: Segment[][]
  exam: CpeExamPart6Bundle
  copy: CpeExamPart6UiCopy
  onPhrasePick: (phrase: PhraseSegment) => void
}

type LocatedGap = {
  slotIndex: number
  paragraphIndex: number
  begin: number
  endExclusive: number
}

function poolLetterMap(ids: readonly CpePart6PoolId[]): Map<CpePart6PoolId, string> {
  const sorted = [...ids].sort((a, b) => {
    if (a === 'distractor') return 1
    if (b === 'distractor') return -1
    const na = Number((a as string).slice('slot:'.length))
    const nb = Number((b as string).slice('slot:'.length))
    return na - nb
  })
  const letters = 'ABCDEFG'.split('')
  const m = new Map<CpePart6PoolId, string>()
  sorted.forEach((id, i) => m.set(id, letters[i] ?? String(i)))
  return m
}

function parsePoolId(id: string): CpePart6PoolId | null {
  if (id === 'distractor') return 'distractor'
  if ((SLOT_IDS as readonly string[]).includes(id)) return id as CpePart6PoolId
  return null
}

function readPayload(e: React.DragEvent): Payload | null {
  try {
    const raw = e.dataTransfer.getData(DND)
    if (!raw) return null
    const o = JSON.parse(raw) as { id?: string; fromGap?: number }
    const id = o.id ? parsePoolId(o.id) : null
    if (!id) return null
    return {
      id,
      fromGap:
        typeof o.fromGap === 'number' && Number.isFinite(o.fromGap)
          ? o.fromGap
          : undefined,
    }
  } catch {
    return null
  }
}

function truncatePreview(s: string, max = 200): string {
  const t = s.replace(/\s+/g, ' ').trim()
  if (t.length <= max) return t
  return `${t.slice(0, max - 1)}…`
}

function slotAnswerId(slotIdx: number): CpePart6PoolId {
  return `slot:${slotIdx}` as CpePart6PoolId
}

export function CpeExamPart6Puzzle({
  body,
  exam,
  copy,
  onPhrasePick,
}: Props) {
  const numSlots = exam.gaps.length
  if (numSlots !== 6) {
    console.warn('CPE Part 6 Venice: expected exactly 6 gaps')
  }

  const locatedGaps = useMemo((): LocatedGap[] => {
    const gaps: LocatedGap[] = exam.gaps.map((gap, slotIndex) => {
      const para = body[gap.paragraphIndex]
      if (!para)
        throw new Error(
          `[Part 6] paragraphIndex ${gap.paragraphIndex} is out of range`,
        )
      const loc = locateContiguousRemoval(para, gap.removed)
      if (!loc)
        throw new Error(
          `[Part 6] Gap ${slotIndex} text not found in paragraph ${gap.paragraphIndex}`,
        )
      return {
        slotIndex,
        paragraphIndex: gap.paragraphIndex,
        begin: loc.begin,
        endExclusive: loc.endExclusive,
      }
    })

    const byPara = new Map<number, LocatedGap[]>()
    for (const lg of gaps) {
      const arr = byPara.get(lg.paragraphIndex) ?? []
      arr.push(lg)
      byPara.set(lg.paragraphIndex, arr)
    }
    for (const [, arr] of byPara) {
      arr.sort((a, b) => a.begin - b.begin)
      for (let i = 1; i < arr.length; i++) {
        if (arr[i - 1]!.endExclusive > arr[i]!.begin) {
          throw new Error('[Part 6] Overlapping gaps in the same paragraph')
        }
      }
    }
    return gaps
  }, [body, exam.gaps])

  const ordinalForSlot = useMemo(() => {
    const sorted = [...locatedGaps].sort((a, b) =>
      a.paragraphIndex !== b.paragraphIndex
        ? a.paragraphIndex - b.paragraphIndex
        : a.begin - b.begin,
    )
    const m = new Map<number, number>()
    sorted.forEach((lg, i) => m.set(lg.slotIndex, i + 1))
    return m
  }, [locatedGaps])

  const gapsByParagraph = useMemo(() => {
    const m = new Map<number, LocatedGap[]>()
    for (const lg of locatedGaps) {
      const arr = m.get(lg.paragraphIndex) ?? []
      arr.push(lg)
      m.set(lg.paragraphIndex, arr)
    }
    for (const arr of m.values()) arr.sort((a, b) => a.begin - b.begin)
    return m
  }, [locatedGaps])

  const poolIds = useMemo((): CpePart6PoolId[] => {
    const slots = SLOT_IDS.slice(0, numSlots)
    return [...slots, 'distractor']
  }, [numSlots])

  const letters = useMemo(() => poolLetterMap(poolIds), [poolIds])

  const shuffleSeed = useMemo(
    () =>
      `${exam.gaps.map((g) => segmentsToPlainString(g.removed).slice(0, 56)).join('|')}::${body.length}::${segmentsToPlainString(exam.distractor).slice(0, 40)}`,
    [exam.gaps, exam.distractor, body.length],
  )

  const sidebarOrder = useMemo(
    () => seededShuffle(poolIds, `p6sidebar:${shuffleSeed}`),
    [poolIds, shuffleSeed],
  )

  const [slots, setSlots] = useState<Partial<Record<number, CpePart6PoolId>>>(
    {},
  )
  const [checked, setChecked] = useState(false)

  const occupySet = useMemo(() => new Set(Object.values(slots)), [slots])

  const availableSidebar = useMemo(
    () => sidebarOrder.filter((id) => !occupySet.has(id)),
    [sidebarOrder, occupySet],
  )

  const segmentsForId = useCallback(
    (id: CpePart6PoolId): Segment[] => {
      if (id === 'distractor') return exam.distractor
      const ix = Number((id as string).slice('slot:'.length))
      return exam.gaps[ix]?.removed ?? []
    },
    [exam.distractor, exam.gaps],
  )

  const placeInGap = useCallback(
    (gapSlotIdx: number, payload: Payload) => {
      if (checked) return
      setSlots((prev) => {
        const next: Partial<Record<number, CpePart6PoolId>> = { ...prev }
        for (let k = 0; k < numSlots; k += 1) {
          if (next[k] === payload.id) delete next[k]
        }
        next[gapSlotIdx] = payload.id
        return next
      })
    },
    [checked, numSlots],
  )

  const clearGap = useCallback(
    (gapSlotIdx: number) => {
      if (checked) return
      setSlots((prev) => {
        const next = { ...prev }
        delete next[gapSlotIdx]
        return next
      })
    },
    [checked],
  )

  const handleRecycleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      const p = readPayload(e)
      if (!p || p.fromGap === undefined) return
      clearGap(p.fromGap)
    },
    [clearGap],
  )

  const gapDragStart = useCallback(
    (e: React.DragEvent, gapSlotIdx: number) => {
      const id = slots[gapSlotIdx]
      if (!id || checked) {
        e.preventDefault()
        return
      }
      e.dataTransfer.setData(DND, JSON.stringify({ id, fromGap: gapSlotIdx }))
      e.dataTransfer.effectAllowed = 'move'
    },
    [slots, checked],
  )

  const cardDragStart = useCallback(
    (e: React.DragEvent, id: CpePart6PoolId) => {
      if (checked) {
        e.preventDefault()
        return
      }
      e.dataTransfer.setData(DND, JSON.stringify({ id }))
      e.dataTransfer.effectAllowed = 'move'
    },
    [checked],
  )

  const allGapsFilled = [...Array(numSlots)].every((_, k) => slots[k] !== undefined)

  const gapCorrectCount = [...Array(numSlots)].reduce(
    (n, _, k) => (slots[k] === slotAnswerId(k) ? n + 1 : n),
    0,
  )

  const distractorInSlot =
    [...Array(numSlots)]
      .map((_, k) => k)
      .find((k) => slots[k] === 'distractor') ?? null

  function handleCheck() {
    setChecked(true)
  }

  function handleReset() {
    setSlots({})
    setChecked(false)
  }

  return (
    <section className="np-cpe-p6" aria-label={copy.aria}>
      <header className="np-cpe-p6-head">
        <p className="np-cpe-p6-meta" lang="en">
          {exam.paperLabelEn} · {exam.partLabelEn}
        </p>
        <p className="np-cpe-p6-intro" lang="ru">
          {exam.introRu}
        </p>
        <p className="np-cpe-p6-inst" lang="en">
          {exam.instructionEn}
        </p>
      </header>

      <div className="np-cpe-p6-layout">
        <div className="np-cpe-p6-passage-pack">
          <h3 className="np-cpe-p6-pass-title" lang="ru">
            {copy.passageHeading}
          </h3>
          <div className="np-cpe-p6-passage">
            {body.map((segments, paragraphIndex) => {
              const lgList = gapsByParagraph.get(paragraphIndex) ?? []
              if (lgList.length === 0) {
                return (
                  <ArticleParagraph
                    key={`static-${paragraphIndex}`}
                    segments={segments}
                    paragraphIndex={paragraphIndex}
                    onPhrasePick={onPhrasePick}
                  />
                )
              }

              const nodes: ReactNode[] = []
              let cursor = 0
              lgList.forEach((lg, idx) => {
                if (cursor < lg.begin) {
                  nodes.push(
                    <ArticleParagraph
                      key={`p-${paragraphIndex}-bef-${lg.slotIndex}-${idx}`}
                      segments={segments.slice(cursor, lg.begin)}
                      paragraphIndex={paragraphIndex}
                      onPhrasePick={onPhrasePick}
                    />,
                  )
                }
                const ordinal = ordinalForSlot.get(lg.slotIndex) ?? lg.slotIndex + 1

                nodes.push(
                  <div
                    key={`gap-${paragraphIndex}-${lg.slotIndex}`}
                    className="np-cpe-p6-gap-wrap"
                  >
                    <div
                      className={`np-cpe-p6-gap${checked ? ' np-cpe-p6-gap--revealed' : ''}${checked ? (slots[lg.slotIndex] === slotAnswerId(lg.slotIndex) ? ' np-cpe-p6-gap--ok' : slots[lg.slotIndex] ? ' np-cpe-p6-gap--bad' : ' np-cpe-p6-gap--bad') : ''}`}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault()
                        const p = readPayload(e)
                        if (!p) return
                        placeInGap(lg.slotIndex, p)
                      }}
                    >
                      <div className="np-cpe-p6-gap-label">
                        {copy.gapLabel} <span>{ordinal}</span>
                      </div>
                      {slots[lg.slotIndex] ? (
                        <div
                          className={`np-cpe-p6-gap-fill${slots[lg.slotIndex] === 'distractor' ? ' np-cpe-p6-gap-fill--danger' : ''}`}
                          draggable={!checked}
                          onDragStart={(e) => gapDragStart(e, lg.slotIndex)}
                        >
                          <ArticleParagraph
                            segments={segmentsForId(slots[lg.slotIndex]!)}
                            paragraphIndex={paragraphIndex}
                            onPhrasePick={onPhrasePick}
                          />
                        </div>
                      ) : (
                        <p className="np-cpe-p6-gap-placeholder">{copy.dropHint}</p>
                      )}
                      {!checked && slots[lg.slotIndex] ? (
                        <button
                          type="button"
                          className="np-cpe-p6-gap-clear"
                          onClick={() => clearGap(lg.slotIndex)}
                        >
                          {copy.removeFromGap}
                        </button>
                      ) : null}
                    </div>
                  </div>,
                )
                cursor = lg.endExclusive
              })
              if (cursor < segments.length) {
                nodes.push(
                  <ArticleParagraph
                    key={`p-${paragraphIndex}-tail`}
                    segments={segments.slice(cursor)}
                    paragraphIndex={paragraphIndex}
                    onPhrasePick={onPhrasePick}
                  />,
                )
              }

              return (
                <Fragment key={`pw-${paragraphIndex}`}>{nodes}</Fragment>
              )
            })}
          </div>
        </div>

        <aside className="np-cpe-p6-pool" aria-label={copy.poolAria}>
          <h3 className="np-cpe-p6-pool-title">{copy.poolHeading}</h3>
          <p className="np-cpe-p6-pool-hint" lang="ru">
            {copy.poolHint}
          </p>
          <div
            className="np-cpe-p6-recycle"
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleRecycleDrop}
          >
            {copy.recycleZone}
          </div>
          <ul className="np-cpe-p6-card-list">
            {availableSidebar.map((id) => (
              <li key={id}>
                <div
                  className="np-cpe-p6-card"
                  draggable={!checked}
                  onDragStart={(e) => cardDragStart(e, id)}
                >
                  <span className="np-cpe-p6-card-letter">{letters.get(id)}</span>
                  <p lang="en" className="np-cpe-p6-card-preview">
                    {truncatePreview(segmentsToPlainString(segmentsForId(id)))}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          {checked && availableSidebar.some((id) => id === 'distractor') ? (
            <p className="np-cpe-p6-extra-ok">{copy.extraInPoolCorrect}</p>
          ) : null}
          {checked && distractorInSlot !== null ? (
            <p className="np-cpe-p6-extra-bad">{copy.extraMisplaced}</p>
          ) : null}
        </aside>
      </div>

      {checked ? (
        <p className="np-cpe-p6-score" role="status" lang="ru">
          <strong>{copy.scoreLabel}</strong>{' '}
          <span lang="en">{gapCorrectCount}</span> {copy.outOf}{' '}
          <span lang="en">{numSlots}</span>
          {gapCorrectCount === numSlots &&
          availableSidebar.some((x) => x === 'distractor') ? (
            <span> — {copy.perfectBrief}</span>
          ) : null}
        </p>
      ) : null}

      <div className="np-cpe-p6-actions">
        {!allGapsFilled && !checked ? (
          <p className="np-cpe-p6-warn">{copy.needAllSlots}</p>
        ) : null}
        <button
          type="button"
          className="np-cpe-act np-cpe-act--primary"
          disabled={!allGapsFilled || checked}
          onClick={handleCheck}
        >
          {copy.checkLayout}
        </button>
        <button type="button" className="np-cpe-act" onClick={handleReset}>
          {copy.reset}
        </button>
      </div>
    </section>
  )
}
