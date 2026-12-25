export type QuizCategoryId =
  | 'vector'
  | 'indexing'
  | 'types'
  | 'special'
  | 'control'
  | 'structures'
  | 'stats_str'
  | 'functional'

export interface CategoryMeta {
  id: QuizCategoryId
  label: string
  shortLabel: string
  description: string
}

export interface QuizQuestion {
  id: number
  category: QuizCategoryId
  rating: number
  prompt?: string
  code: string
  options: [string, string, string, string]
  correctIndex: 0 | 1 | 2 | 3
  explanation: string
}

export type GameMode = 'training' | 'streak' | 'review'

export type ThemeId = 'dark' | 'light' | 'solarized'

export interface AttemptRecord {
  questionId: number
  selectedIndex: number
  correct: boolean
  timestamp: number
}

export interface UserProgress {
  rating: number
  bestStreak: number
  solvedIds: number[]
  mistakeIds: number[]
  attempts: number
  correctCount: number
  history: AttemptRecord[]
}
