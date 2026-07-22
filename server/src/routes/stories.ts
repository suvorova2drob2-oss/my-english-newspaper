import { Router } from 'express'
import type { ImportedStoryRecord } from '../../../src/types/importedStory'
import { requireAdmin } from '../auth'
import { deleteStory, isValidStoryId, readAllStories, writeStoryAtomic } from '../storage'

export const storiesRouter = Router()

/** Лёгкая проверка «конверта» — полную схему Issue/лексикона уже проверил браузер перед отправкой. */
function looksLikeImportedStoryRecord(value: unknown): value is ImportedStoryRecord {
  if (typeof value !== 'object' || value === null) return false
  const record = value as Partial<ImportedStoryRecord>
  if (typeof record.id !== 'string' || !record.id) return false
  if (typeof record.importedAt !== 'string' || !record.importedAt) return false
  if (!Array.isArray(record.entries)) return false
  const manifest = record.manifest
  if (typeof manifest !== 'object' || manifest === null) return false
  if (
    typeof manifest.storyId !== 'string' ||
    typeof manifest.storyTitle !== 'string' ||
    typeof manifest.topicId !== 'string' ||
    !Array.isArray(manifest.levels)
  ) {
    return false
  }
  return record.id === manifest.storyId
}

storiesRouter.get('/', async (_req, res) => {
  const stories = await readAllStories()
  res.json({ stories })
})

storiesRouter.post('/', requireAdmin, async (req, res) => {
  const body: unknown = req.body
  if (!looksLikeImportedStoryRecord(body)) {
    res.status(400).json({ error: 'invalid_story_record' })
    return
  }
  if (!isValidStoryId(body.id)) {
    res.status(400).json({ error: 'invalid_story_id' })
    return
  }
  await writeStoryAtomic(body)
  res.json({ ok: true })
})

storiesRouter.delete('/:storyId', requireAdmin, async (req, res) => {
  const storyId = String(req.params.storyId ?? '')
  if (!isValidStoryId(storyId)) {
    res.status(400).json({ error: 'invalid_story_id' })
    return
  }
  const deleted = await deleteStory(storyId)
  if (!deleted) {
    res.status(404).json({ error: 'not_found' })
    return
  }
  res.json({ ok: true })
})
