import { useSyncExternalStore } from 'react'

const ADMIN_SESSION_CHANGE_EVENT = 'study-herald-admin-session-change'

export type AdminSessionState =
  | { status: 'loading' }
  | { status: 'authenticated'; username: string; loggedInAt: string }
  | { status: 'unauthenticated' }

/**
 * Кэш сессии — синхронный источник для useSyncExternalStore. Реальная проверка
 * идёт на сервере (`GET /api/admin/session`, httpOnly-кука), здесь только
 * последний известный результат.
 */
let cachedSessionState: AdminSessionState = { status: 'loading' }
let sessionFetchStarted = false

function dispatchAdminSessionChange() {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new Event(ADMIN_SESSION_CHANGE_EVENT))
}

function setSessionState(next: AdminSessionState) {
  cachedSessionState = next
  dispatchAdminSessionChange()
}

async function refreshSessionFromServer(): Promise<void> {
  try {
    const res = await fetch('/api/admin/session')
    if (!res.ok) throw new Error(`session check failed: ${res.status}`)
    const data = (await res.json()) as {
      authenticated: boolean
      username?: string
      loggedInAt?: string
    }
    setSessionState(
      data.authenticated && data.username && data.loggedInAt
        ? { status: 'authenticated', username: data.username, loggedInAt: data.loggedInAt }
        : { status: 'unauthenticated' },
    )
  } catch {
    // Бэкенд недоступен (офлайн/file:///сервер не поднят) — считаем неавторизованным.
    setSessionState({ status: 'unauthenticated' })
  }
}

/** Запускаем фоновую проверку сессии один раз — не внутри getSnapshot. */
function ensureSessionFetchStarted() {
  if (sessionFetchStarted) return
  sessionFetchStarted = true
  void refreshSessionFromServer()
}

function getSessionSnapshot(): AdminSessionState {
  return cachedSessionState
}

function getServerSessionSnapshot(): AdminSessionState {
  return { status: 'loading' }
}

function subscribeAdminSession(onStoreChange: () => void) {
  if (typeof window === 'undefined') return () => {}
  ensureSessionFetchStarted()
  window.addEventListener(ADMIN_SESSION_CHANGE_EVENT, onStoreChange)
  return () => {
    window.removeEventListener(ADMIN_SESSION_CHANGE_EVENT, onStoreChange)
  }
}

export function useAdminSession(): AdminSessionState {
  return useSyncExternalStore(subscribeAdminSession, getSessionSnapshot, getServerSessionSnapshot)
}

export type LoginResult =
  | { ok: true }
  | { ok: false; reason: 'invalid_credentials' | 'network' }

export async function loginAdmin(username: string, password: string): Promise<LoginResult> {
  let res: Response
  try {
    res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    })
  } catch {
    // Бэкенд не поднят / недоступен — это не «неверный пароль», сообщаем отдельно.
    return { ok: false, reason: 'network' }
  }
  if (!res.ok) return { ok: false, reason: 'invalid_credentials' }
  const data = (await res.json()) as { authenticated: boolean; username?: string; loggedInAt?: string }
  if (!data.authenticated || !data.username || !data.loggedInAt) {
    return { ok: false, reason: 'invalid_credentials' }
  }
  setSessionState({ status: 'authenticated', username: data.username, loggedInAt: data.loggedInAt })
  return { ok: true }
}

export async function logoutAdmin(): Promise<void> {
  try {
    await fetch('/api/admin/logout', { method: 'POST' })
  } catch {
    /* сервер недоступен — всё равно разлогиниваем локально */
  }
  setSessionState({ status: 'unauthenticated' })
}
