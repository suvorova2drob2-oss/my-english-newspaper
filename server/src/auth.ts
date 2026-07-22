import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto'
import type { NextFunction, Request, Response } from 'express'

const SESSION_COOKIE_NAME = 'study_herald_admin_session'
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000

export type AdminSession = {
  username: string
  loggedInAt: string
  expiresAt: number
}

/** Сессии одного админа — в памяти процесса. Рестарт сервера = все разлогинены (осознанный компромисс). */
const sessions = new Map<string, AdminSession>()

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString('hex')
  const hash = scryptSync(password, salt, 64).toString('hex')
  return `${salt}:${hash}`
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(':')
  if (!salt || !hash) return false
  let expected: Buffer
  let candidate: Buffer
  try {
    expected = Buffer.from(hash, 'hex')
    candidate = scryptSync(password, salt, expected.length)
  } catch {
    return false
  }
  return candidate.length === expected.length && timingSafeEqual(candidate, expected)
}

export function createSession(username: string): string {
  const token = randomBytes(32).toString('hex')
  sessions.set(token, {
    username,
    loggedInAt: new Date().toISOString(),
    expiresAt: Date.now() + SESSION_TTL_MS,
  })
  return token
}

export function getValidSession(token: string | undefined): AdminSession | undefined {
  if (!token) return undefined
  const session = sessions.get(token)
  if (!session) return undefined
  if (Date.now() > session.expiresAt) {
    sessions.delete(token)
    return undefined
  }
  return session
}

export function destroySession(token: string | undefined): void {
  if (!token) return
  sessions.delete(token)
}

function parseCookies(header: string | undefined): Record<string, string> {
  const out: Record<string, string> = {}
  if (!header) return out
  for (const part of header.split(';')) {
    const eq = part.indexOf('=')
    if (eq === -1) continue
    const key = part.slice(0, eq).trim()
    const value = part.slice(eq + 1).trim()
    if (!key) continue
    try {
      out[key] = decodeURIComponent(value)
    } catch {
      out[key] = value
    }
  }
  return out
}

export function getSessionTokenFromRequest(req: Request): string | undefined {
  return parseCookies(req.headers.cookie)[SESSION_COOKIE_NAME]
}

export function setSessionCookie(res: Response, token: string): void {
  res.cookie(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_TTL_MS,
  })
}

export function clearSessionCookie(res: Response): void {
  res.clearCookie(SESSION_COOKIE_NAME, { path: '/' })
}

/** Express-миддлвар: пускает дальше только с валидной сессией, иначе 401. */
export function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const token = getSessionTokenFromRequest(req)
  const session = getValidSession(token)
  if (!session) {
    res.status(401).json({ error: 'unauthorized' })
    return
  }
  next()
}
