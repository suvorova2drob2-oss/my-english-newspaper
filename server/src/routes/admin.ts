import { Router } from 'express'
import {
  clearSessionCookie,
  createSession,
  destroySession,
  getSessionTokenFromRequest,
  getValidSession,
  setSessionCookie,
  verifyPassword,
} from '../auth'

export const adminRouter = Router()

adminRouter.post('/login', (req, res) => {
  const username = typeof req.body?.username === 'string' ? req.body.username.trim() : ''
  const password = typeof req.body?.password === 'string' ? req.body.password : ''

  const expectedUsername = process.env.ADMIN_USERNAME ?? ''
  const passwordHash = process.env.ADMIN_PASSWORD_HASH ?? ''

  if (
    !expectedUsername ||
    !passwordHash ||
    username !== expectedUsername ||
    !verifyPassword(password, passwordHash)
  ) {
    res.status(401).json({ error: 'invalid_credentials' })
    return
  }

  const token = createSession(username)
  setSessionCookie(res, token)
  const session = getValidSession(token)
  res.json({ authenticated: true, username: session?.username, loggedInAt: session?.loggedInAt })
})

adminRouter.post('/logout', (req, res) => {
  destroySession(getSessionTokenFromRequest(req))
  clearSessionCookie(res)
  res.json({ ok: true })
})

adminRouter.get('/session', (req, res) => {
  const session = getValidSession(getSessionTokenFromRequest(req))
  if (!session) {
    res.json({ authenticated: false })
    return
  }
  res.json({ authenticated: true, username: session.username, loggedInAt: session.loggedInAt })
})
