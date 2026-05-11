import { HashRouter, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import IssuePage from './pages/IssuePage'
import { StreakProvider } from './streak/StreakContext'
import { streakUiRu } from './strings/streakUi'
import './newspaper/newspaper.css'

export default function App() {
  return (
    <HashRouter>
      <StreakProvider copy={streakUiRu}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/issue/:slug" element={<IssuePage />} />
        </Routes>
      </StreakProvider>
    </HashRouter>
  )
}
