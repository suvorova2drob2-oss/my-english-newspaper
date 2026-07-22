import type { ReactNode } from 'react'
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import AdminLoginPage from './admin/AdminLoginPage'
import AdminPage from './admin/AdminPage'
import HomePage from './pages/HomePage'
import IssuePage from './pages/IssuePage'
import { useAdminSession } from './lib/adminAuth'
import { StreakProvider } from './streak/StreakContext'
import { streakUiRu } from './strings/streakUi'
import './admin/admin.css'
import './newspaper/newspaper.css'

function RequireAdmin({ children }: { children: ReactNode }) {
  const session = useAdminSession()
  if (session.status === 'loading') return null
  if (session.status === 'unauthenticated') return <Navigate to="/admin/login" replace />
  return children
}

export default function App() {
  return (
    <HashRouter>
      <StreakProvider copy={streakUiRu}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/issue/:slug" element={<IssuePage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route
            path="/admin"
            element={
              <RequireAdmin>
                <AdminPage />
              </RequireAdmin>
            }
          />
        </Routes>
      </StreakProvider>
    </HashRouter>
  )
}
