/**
 * Сборочная проверка: вырезки Part 6 должны точно совпадать с абзацами `veniceBiennaleDemo.body`.
 * Запуск: `npm run validate` (входит в `npm run verify`).
 */
import process from 'node:process'
import { locateContiguousRemoval } from '../src/lib/segment.ts'
import { veniceBiennaleDemo } from '../src/content/veniceBiennaleDemo.ts'
import { veniceEliteCpeExamPart6 } from '../src/content/stories/venice-biennale-2026/cpeVeniceElitePart6.ts'

const body = veniceBiennaleDemo.body

for (let slot = 0; slot < veniceEliteCpeExamPart6.gaps.length; slot += 1) {
  const gap = veniceEliteCpeExamPart6.gaps[slot]!
  const para = body[gap.paragraphIndex]
  if (!para) {
    console.error(
      `[validate] Part 6 slot ${slot}: paragraphIndex ${gap.paragraphIndex} out of range (body has ${body.length} paragraphs)`,
    )
    process.exit(1)
  }
  const loc = locateContiguousRemoval(para, gap.removed)
  if (!loc) {
    console.error(
      `[validate] Part 6 slot ${slot}: removed[] does not match body paragraph ${gap.paragraphIndex}`,
    )
    process.exit(1)
  }
}

console.log(
  `[validate] Venice Part 6: ${veniceEliteCpeExamPart6.gaps.length} gaps OK`,
)
