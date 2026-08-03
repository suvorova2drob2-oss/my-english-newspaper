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

/**
 * Без Nginx перед бэкендом: этот же процесс отдаёт и собранный фронтенд (npm run build → dist/),
 * чтобы для сайта не нужен был отдельный порт/веб-сервер — только этот, PORT.
 */
const distPath = path.resolve(import.meta.dirname, '../../dist')
if (existsSync(distPath)) {
  app.use(express.static(distPath))
  app.use((req, res) => {
    if (req.path.startsWith('/api')) {
      res.status(404).json({ error: 'not_found' })
      return
    }
    res.sendFile(path.join(distPath, 'index.html'))
  })
} else {
  console.warn(`[server] dist/ не найден (${distPath}) — выполните "npm run build", иначе сайт не откроется.`)
}

const port = Number(process.env.PORT ?? 4000)
app.listen(port, () => {
  console.log(`[server] The Study Herald API слушает http://localhost:${port}`)
})
