import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { StreakCertificateModal } from '../newspaper/StreakCertificateModal'
import type { UiStreakStrings } from '../strings/streakUi'
import {
  applyDailyVisit,
  defaultStreakState,
  loadStreak,
  saveStreak,
  type StreakStored,
  type VisitOutcome,
} from '../lib/streakStorage'

type StreakCtx = {
  hydrated: boolean
  streak: StreakStored
  certificateOpen: boolean
  openCertificate: () => void
  closeCertificateModal: () => void
  dismissCertificateAndSave: () => void
  /** Серия пополняется только после успешной сессии чтения с таймером на странице выпуска. */
  awardStreakFromReadingSession: () => VisitOutcome
  copy: UiStreakStrings
}

const Ctx = createContext<StreakCtx | null>(null)

export function StreakProvider({
  children,
  copy,
}: {
  children: ReactNode
  copy: UiStreakStrings
}) {
  const [hydrated, setHydrated] = useState(false)
  const [streak, setStreak] = useState<StreakStored>(() => defaultStreakState())
  const [certificateOpen, setCertificateOpen] = useState(false)

  useEffect(() => {
    setStreak(loadStreak())
    setHydrated(true)
  }, [])

  const awardStreakFromReadingSession = useCallback((): VisitOutcome => {
    const prev = loadStreak()
    const out = applyDailyVisit(prev)
    if (out.justAwarded || out.streakReset) {
      saveStreak(out.state)
    }
    setStreak(out.state)
    if (out.crossed365 && !out.state.certificateDismissed) {
      setCertificateOpen(true)
    }
    return out
  }, [])

  const openCertificate = useCallback(() => setCertificateOpen(true), [])
  const closeCertificateModal = useCallback(() => setCertificateOpen(false), [])

  const dismissCertificateAndSave = useCallback(() => {
    setCertificateOpen(false)
    setStreak((s) => {
      const next = { ...s, certificateDismissed: true }
      saveStreak(next)
      return next
    })
  }, [])

  const value = useMemo(
    () =>
      ({
        hydrated,
        streak,
        certificateOpen,
        openCertificate,
        closeCertificateModal,
        dismissCertificateAndSave,
        awardStreakFromReadingSession,
        copy,
      }) satisfies StreakCtx,
    [
      hydrated,
      streak,
      certificateOpen,
      openCertificate,
      closeCertificateModal,
      dismissCertificateAndSave,
      awardStreakFromReadingSession,
      copy,
    ],
  )

  return (
    <Ctx.Provider value={value}>
      {children}
      <StreakCertificateModal />
    </Ctx.Provider>
  )
}

export function useStreak(): StreakCtx {
  const v = useContext(Ctx)
  if (!v) throw new Error('useStreak must be used within StreakProvider')
  return v
}
