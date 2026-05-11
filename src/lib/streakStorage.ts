/** Ключ LocalStorage: не меняйте без миграции — иначе обнулятся прогрессы. */
export const STREAK_STORAGE_KEY = 'study-herald-reading-streak-v1'

export const STREAK_TARGET_DAYS = 365
/** Максимальный разрыв между засчитанными днями (часы), чтобы серия не сбросилась. */
export const STREAK_GRACE_HOURS = 48

export type StreakStored = {
  streakCount: number
  /** ISO-время последнего увеличения счётчика (не каждого захода). */
  lastAwardedAt: string | null
  /** Локальная дата YYYY-MM-DD последнего засчитанного дня. */
  lastAwardedDateKey: string | null
  /** Пользователь закрыл поздравительный сертификат (не показывать автопопап снова). */
  certificateDismissed: boolean
}

export function defaultStreakState(): StreakStored {
  return {
    streakCount: 0,
    lastAwardedAt: null,
    lastAwardedDateKey: null,
    certificateDismissed: false,
  }
}

export function loadStreak(): StreakStored {
  if (typeof window === 'undefined') return defaultStreakState()
  try {
    const raw = window.localStorage.getItem(STREAK_STORAGE_KEY)
    if (!raw) return defaultStreakState()
    const o = JSON.parse(raw) as Partial<StreakStored>
    return {
      ...defaultStreakState(),
      ...o,
      streakCount: clampStreak(
        typeof o.streakCount === 'number' ? o.streakCount : 0,
      ),
    }
  } catch {
    return defaultStreakState()
  }
}

export function saveStreak(s: StreakStored): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STREAK_STORAGE_KEY, JSON.stringify(s))
  } catch {
    /* квота / приватный режим */
  }
}

const LS_PROBE_KEY = 'study-herald-ls-probe'

/** Быстрая проверка: можно ли вообще писать в localStorage (приватный режим / блокировки). */
export function isLocalStorageLikelyWritable(): boolean {
  if (typeof window === 'undefined') return false
  try {
    window.localStorage.setItem(LS_PROBE_KEY, '1')
    window.localStorage.removeItem(LS_PROBE_KEY)
    return true
  } catch {
    return false
  }
}

export function localDateKey(d: Date = new Date()): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function clampStreak(n: number): number {
  if (!Number.isFinite(n) || n < 0) return 0
  return Math.min(Math.floor(n), STREAK_TARGET_DAYS)
}

export type VisitOutcome = {
  state: StreakStored
  /** В этот заход день к серии добавлен (новый календарный день). */
  justAwarded: boolean
  /** Серия обнулилась из-за длинного перерыва. */
  streakReset: boolean
  /** Только что достигли 365 (для показа сертификата). */
  crossed365: boolean
}

/**
 * Засчитать день серии вызывают из таймера чтения на странице выпуска —
 * не больше одного «дня» на календарную дату (локально).
 * Если с прошлого засчитанного дня прошло ≤ 48 ч — продолжаем серию; иначе начинаем с 1.
 */
export function applyDailyVisit(
  prev: StreakStored,
  now: Date = new Date(),
): VisitOutcome {
  const todayKey = localDateKey(now)

  if (prev.lastAwardedDateKey === todayKey) {
    return {
      state: prev,
      justAwarded: false,
      streakReset: false,
      crossed365: false,
    }
  }

  const hadStreak = prev.streakCount > 0
  let next = 1
  let streakReset = false

  if (!prev.lastAwardedAt) {
    next = 1
  } else {
    const ms = now.getTime() - new Date(prev.lastAwardedAt).getTime()
    const hours = ms / 3600000
    if (hours > STREAK_GRACE_HOURS) {
      next = 1
      streakReset = hadStreak
    } else {
      next = Math.min(prev.streakCount + 1, STREAK_TARGET_DAYS)
    }
  }

  const before = prev.streakCount
  const state: StreakStored = {
    ...prev,
    streakCount: next,
    lastAwardedAt: now.toISOString(),
    lastAwardedDateKey: todayKey,
  }

  return {
    state,
    justAwarded: true,
    streakReset,
    crossed365: before < STREAK_TARGET_DAYS && next === STREAK_TARGET_DAYS,
  }
}

export type MilestoneId = 'start' | 'd7' | 'd30' | 'd100' | 'd365'

export function milestoneForStreak(count: number): {
  id: MilestoneId
  titleEn: string
  titleRu: string
} {
  if (count >= STREAK_TARGET_DAYS) {
    return {
      id: 'd365',
      titleEn: 'Member of the Intellectual Elite',
      titleRu: 'Член интеллектуальной элиты',
    }
  }
  if (count >= 100) {
    return {
      id: 'd100',
      titleEn: 'Language Expert',
      titleRu: 'Языковой эксперт',
    }
  }
  if (count >= 30) {
    return {
      id: 'd30',
      titleEn: 'Dedicated Subscriber',
      titleRu: 'Преданный подписчик',
    }
  }
  if (count >= 7) {
    return {
      id: 'd7',
      titleEn: 'Casual Reader',
      titleRu: 'Случайный читатель',
    }
  }
  return {
    id: 'start',
    titleEn: 'Begin your streak',
    titleRu: 'Начало серии чтений',
  }
}
