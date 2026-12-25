import type { ThemeId, UserProgress } from '../types/quiz'

const PROGRESS_KEY = 'r_tactics_basic_progress_v1'
const THEME_KEY = 'r_tactics_theme_v1'
const SOUND_KEY = 'r_tactics_sound_v1'

export const DEFAULT_PROGRESS: UserProgress = {
  rating: 1000,
  bestStreak: 0,
  solvedIds: [],
  mistakeIds: [],
  attempts: 0,
  correctCount: 0,
  history: [],
}

export function calculateEloDelta(
  playerRating: number,
  puzzleRating: number,
  correct: boolean,
): number {
  const k = 28
  const expected = 1 / (1 + Math.pow(10, (puzzleRating - playerRating) / 400))
  const actual = correct ? 1 : 0
  const rawDelta = Math.round(k * (actual - expected))
  if (correct) return Math.max(4, rawDelta)
  return Math.min(-4, rawDelta)
}

export function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY)
    if (!raw) return DEFAULT_PROGRESS
    const parsed = JSON.parse(raw) as Partial<UserProgress>
    return {
      rating: typeof parsed.rating === 'number' ? parsed.rating : 1000,
      bestStreak: typeof parsed.bestStreak === 'number' ? parsed.bestStreak : 0,
      solvedIds: Array.isArray(parsed.solvedIds) ? parsed.solvedIds : [],
      mistakeIds: Array.isArray(parsed.mistakeIds) ? parsed.mistakeIds : [],
      attempts: typeof parsed.attempts === 'number' ? parsed.attempts : 0,
      correctCount: typeof parsed.correctCount === 'number' ? parsed.correctCount : 0,
      history: Array.isArray(parsed.history) ? parsed.history.slice(-40) : [],
    }
  } catch {
    return DEFAULT_PROGRESS
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(
      PROGRESS_KEY,
      JSON.stringify({
        ...progress,
        history: progress.history.slice(-40),
      }),
    )
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

export function loadTheme(): ThemeId {
  try {
    const val = localStorage.getItem(THEME_KEY)
    if (val === 'dark' || val === 'light' || val === 'solarized') return val
  } catch {
    // fallback
  }
  return 'dark'
}

export function saveTheme(theme: ThemeId): void {
  try {
    localStorage.setItem(THEME_KEY, theme)
  } catch {
    // ignore
  }
}

export function loadSoundEnabled(): boolean {
  try {
    const val = localStorage.getItem(SOUND_KEY)
    if (val === 'false') return false
  } catch {
    // ignore
  }
  return true
}

export function saveSoundEnabled(enabled: boolean): void {
  try {
    localStorage.setItem(SOUND_KEY, String(enabled))
  } catch {
    // ignore
  }
}
