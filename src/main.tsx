import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ErrorBoundary } from './ErrorBoundary.tsx'

const rootEl = document.getElementById('root')
if (!rootEl) {
  document.body.textContent =
    'Нет блока #root в index.html — проверьте разметку.'
} else {
  try {
    createRoot(rootEl).render(
      <StrictMode>
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      </StrictMode>,
    )
  } catch (e) {
    console.error(e)
    rootEl.textContent =
      e instanceof Error
        ? `${e.message}\n\nСм. консоль (F12 → Console).`
        : String(e)
  }
}
