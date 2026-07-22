import { existsSync } from 'node:fs'
import path from 'node:path'
import express from 'express'
import { adminRouter } from './routes/admin'
import { storiesRouter } from './routes/stories'

const envPath = path.resolve(import.meta.dirname, '../../.env')
if (existsSync(envPath)) {
  process.loadEnvFile(envPath)
} else {
  console.warn(
    `[server] .env не найден (${envPath}) — логин админа не будет работать, пока не заданы ADMIN_USERNAME/ADMIN_PASSWORD_HASH. См. .env.example.`,
  )
}

const app = express()
app.use(express.json({ limit: '5mb' }))

app.use('/api/admin', adminRouter)
app.use('/api/stories', storiesRouter)

app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

const port = Number(process.env.PORT ?? 4000)
app.listen(port, () => {
  console.log(`[server] The Study Herald API слушает http://localhost:${port}`)
})
