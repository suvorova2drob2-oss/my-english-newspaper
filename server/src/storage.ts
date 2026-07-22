import { randomUUID } from 'node:crypto'
import { mkdir, readFile, readdir, rename, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import type { ImportedStoryRecord } from '../../src/types/importedStory'

const DATA_DIR = path.resolve(import.meta.dirname, '../data/stories')

/** Разрешённый алфавит storyId — он идёт прямо в имя файла, никаких `/`, `..`, пробелов и т.п. */
const STORY_ID_PATTERN = /^[a-zA-Z0-9_-]{1,128}$/

export function isValidStoryId(storyId: string): boolean {
  return STORY_ID_PATTERN.test(storyId)
}

async function ensureDataDir(): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true })
}

function storyFilePath(storyId: string): string {
  return path.join(DATA_DIR, `${storyId}.json`)
}

export async function readAllStories(): Promise<ImportedStoryRecord[]> {
  await ensureDataDir()
  const files = await readdir(DATA_DIR)
  const records: ImportedStoryRecord[] = []
  for (const file of files) {
    if (!file.endsWith('.json')) continue
    try {
      const raw = await readFile(path.join(DATA_DIR, file), 'utf8')
      records.push(JSON.parse(raw) as ImportedStoryRecord)
    } catch {
      // Битый/недописанный файл — пропускаем, не роняем весь список.
    }
  }
  records.sort((a, b) => Date.parse(b.importedAt) - Date.parse(a.importedAt))
  return records
}

export async function writeStoryAtomic(record: ImportedStoryRecord): Promise<void> {
  await ensureDataDir()
  const target = storyFilePath(record.id)
  const tmp = path.join(DATA_DIR, `.tmp-${record.id}-${randomUUID()}.json`)
  await writeFile(tmp, JSON.stringify(record, null, 2), 'utf8')
  await rename(tmp, target)
}

export async function deleteStory(storyId: string): Promise<boolean> {
  await ensureDataDir()
  try {
    await rm(storyFilePath(storyId))
    return true
  } catch {
    return false
  }
}
