import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { loginAdmin, useAdminSession } from '../lib/adminAuth'

export default function AdminLoginPage() {
  const session = useAdminSession()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (session.status === 'loading') {
    return null
  }

  if (session.status === 'authenticated') {
    return <Navigate to="/admin" replace />
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setBusy(true)
    const result = await loginAdmin(username.trim(), password)
    setBusy(false)
    if (!result.ok) {
      setError(
        result.reason === 'network'
          ? 'Сервер админки недоступен. Проверьте, запущен ли бэкенд (npm run server:dev), и попробуйте снова.'
          : 'Неверный логин или пароль администратора.',
      )
      return
    }
    setError('')
    navigate('/admin', { replace: true })
  }

  return (
    <main className="admin-shell">
      <section className="admin-panel admin-panel--narrow">
        <p className="admin-kicker">Admin access</p>
        <h1 className="admin-title">Вход в админку</h1>
        <p className="admin-lead">
          Публичные страницы работают без авторизации. Вход нужен только для
          импорта новых выпусков.
        </p>

        <form className="admin-form" onSubmit={onSubmit}>
          <label className="admin-field">
            <span>Логин</span>
            <input
              className="admin-input"
              autoComplete="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />
          </label>

          <label className="admin-field">
            <span>Пароль</span>
            <input
              className="admin-input"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>

          {error ? <p className="admin-alert admin-alert--error">{error}</p> : null}

          <button className="admin-button" type="submit" disabled={busy}>
            {busy ? 'Проверяем…' : 'Войти'}
          </button>
        </form>

        <div className="admin-links">
          <Link to="/" className="admin-link">
            ← Вернуться на главную
          </Link>
        </div>
      </section>
    </main>
  )
}
