import { useSyncExternalStore } from 'react'
import type { ImportedStoryRecord } from '../types/importedStory'

const IMPORTED_STORIES_CHANGE_EVENT = 'study-herald-imported-stories-change'
const EMPTY_IMPORTED_STORIES: ImportedStoryRecord[] = []

/**
 * Синхронный кэш для useSyncExternalStore. Источник правды — бэкенд
 * (`GET /api/stories`), сюда попадает последний успешно загруженный список.
 */
let cachedImportedStories: ImportedStoryRecord[] = EMPTY_IMPORTED_STORIES
let storiesFetchStarted = false
/**
 * Пока `false` — ещё ни разу не получили ответ от `/api/stories` (даже неудачный).
 * Нужно, чтобы отличить «сюжета правда нет» от «список ещё не загрузился» —
 * например, в IssuePage.tsx, где по прямой ссылке на добавленный сюжет иначе
 * можно успеть редиректнуть на главную раньше, чем подгрузится каталог.
 */
let importedStoriesReady = false

function dispatchImportedStoriesChange() {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new Event(IMPORTED_STORIES_CHANGE_EVENT))
}

async function refreshStoriesFromServer(): Promise<void> {
  try {
    const res = await fetch('/api/stories')
    if (!res.ok) throw new Error(`stories fetch failed: ${res.status}`)
    const data = (await res.json()) as { stories?: unknown }
    cachedImportedStories = Array.isArray(data.stories)
      ? (data.stories as ImportedStoryRecord[])
      : EMPTY_IMPORTED_STORIES
  } catch {
    // Бэкенд недоступен (офлайн/file:///сервер не поднят) — показываем только встроенный контент.
    cachedImportedStories = EMPTY_IMPORTED_STORIES
  }
  importedStoriesReady = true
  dispatchImportedStoriesChange()
}

/** Запускаем фоновую загрузку один раз — не внутри getSnapshot. */
function ensureStoriesFetchStarted() {
  if (storiesFetchStarted) return
  storiesFetchStarted = true
  void refreshStoriesFromServer()
}

export function loadImportedStories(): ImportedStoryRecord[] {
  return cachedImportedStories
}

export type StoryMutationResult = { ok: true } | { ok: false; status?: number }

export async function upsertImportedStory(record: ImportedStoryRecord): Promise<StoryMutationResult> {
  try {
    const res = await fetch('/api/stories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record),
    })
    if (!res.ok) return { ok: false, status: res.status }
    await refreshStoriesFromServer()
    return { ok: true }
  } catch {
    return { ok: false }
  }
}

export async function removeImportedStory(storyId: string): Promise<StoryMutationResult> {
  try {
    const res = await fetch(`/api/stories/${encodeURIComponent(storyId)}`, { method: 'DELETE' })
    if (!res.ok) return { ok: false, status: res.status }
    await refreshStoriesFromServer()
    return { ok: true }
  } catch {
    return { ok: false }
  }
}

export function subscribeImportedStories(onStoreChange: () => void) {
  if (typeof window === 'undefined') return () => {}
  ensureStoriesFetchStarted()
  window.addEventListener(IMPORTED_STORIES_CHANGE_EVENT, onStoreChange)
  return () => {
    window.removeEventListener(IMPORTED_STORIES_CHANGE_EVENT, onStoreChange)
  }
}

export function useImportedStories(): ImportedStoryRecord[] {
  return useSyncExternalStore(subscribeImportedStories, loadImportedStories, () => EMPTY_IMPORTED_STORIES)
}

/** true — список с сервера получен хотя бы раз (успешно или нет). См. `importedStoriesReady`. */
export function useImportedStoriesReady(): boolean {
  return useSyncExternalStore(subscribeImportedStories, () => importedStoriesReady, () => false)
}
