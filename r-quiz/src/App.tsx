import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { CatalogModal } from './components/CatalogModal'
import {
  IconArrowLeft,
  IconArrowRight,
  IconCheck,
  IconCross,
  IconFlame,
  IconGrid,
  IconSettings,
  IconVolume,
} from './components/Icons'
import { CATEGORIES, CATEGORY_MAP } from './data/categories'
import { QUESTIONS } from './data/questions'
import type { GameMode, QuizCategoryId, QuizQuestion, ThemeId, UserProgress } from './types/quiz'
import {
  calculateEloDelta,
  DEFAULT_PROGRESS,
  loadProgress,
  loadSoundEnabled,
  loadTheme,
  saveProgress,
  saveSoundEnabled,
  saveTheme,
} from './utils/elo'
import { HighlightedRCode } from './utils/rHighlight'
import { playFeedbackSound } from './utils/sound'

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const

const THEME_COLORS: Record<ThemeId, string> = {
  dark: '#1e1c19',
  light: '#e2dfd9',
  solarized: '#eee8d5',
}

function buildStreakDeck(questions: QuizQuestion[]): number[] {
  // Group into rating tiers and shuffle within each tier so difficulty ramps up like Lichess Puzzle Streak
  const copy = [...questions].map((q) => ({
    id: q.id,
    sortScore: q.rating + (Math.random() * 110 - 55),
  }))
  copy.sort((a, b) => a.sortScore - b.sortScore)
  return copy.map((item) => item.id)
}

export function App(): React.ReactElement {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress())
  const [theme, setTheme] = useState<ThemeId>(() => loadTheme())
  const [soundOn, setSoundOn] = useState<boolean>(() => loadSoundEnabled())

  const [mode, setMode] = useState<GameMode>('training')
  const [categoryFilter, setCategoryFilter] = useState<QuizCategoryId | 'all'>('all')

  // Current question tracking
  const [currentId, setCurrentId] = useState<number>(() => {
    const initial = loadProgress()
    const solved = new Set(initial.solvedIds)
    const firstUnsolved = QUESTIONS.find((q) => !solved.has(q.id))
    return firstUnsolved ? firstUnsolved.id : 1
  })

  // Streak mode state
  const [streakDeck, setStreakDeck] = useState<number[]>(() => buildStreakDeck(QUESTIONS))
  const [streakIndex, setStreakIndex] = useState<number>(0)
  const [streakRunCount, setStreakRunCount] = useState<number>(0)
  const [streakOver, setStreakOver] = useState<boolean>(false)

  // Live training streak
  const [liveStreak, setLiveStreak] = useState<number>(0)

  // Current turn state
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [lastDelta, setLastDelta] = useState<number | null>(null)

  // UI overlays
  const [showCatalog, setShowCatalog] = useState<boolean>(false)
  const [showSettings, setShowSettings] = useState<boolean>(false)
  const settingsRef = useRef<HTMLDivElement | null>(null)

  const solvedSet = useMemo(() => new Set(progress.solvedIds), [progress.solvedIds])
  const mistakeSet = useMemo(() => new Set(progress.mistakeIds), [progress.mistakeIds])

  // Sync theme attribute and iOS Safari meta theme-color
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    saveTheme(theme)
    const meta = document.getElementById('meta-theme-color')
    if (meta) {
      meta.setAttribute('content', THEME_COLORS[theme])
    }
  }, [theme])

  useEffect(() => {
    saveSoundEnabled(soundOn)
  }, [soundOn])

  useEffect(() => {
    saveProgress(progress)
  }, [progress])

  // Close settings popover on outside click
  useEffect(() => {
    if (!showSettings) return
    const handlePointer = (e: MouseEvent) => {
      if (settingsRef.current && !settingsRef.current.contains(e.target as Node)) {
        setShowSettings(false)
      }
    }
    document.addEventListener('mousedown', handlePointer)
    return () => document.removeEventListener('mousedown', handlePointer)
  }, [showSettings])

  // Filtered pool for training / review
  const activePool = useMemo(() => {
    if (mode === 'review') {
      return QUESTIONS.filter((q) => mistakeSet.has(q.id))
    }
    if (mode === 'training') {
      if (categoryFilter === 'all') return QUESTIONS
      return QUESTIONS.filter((q) => q.category === categoryFilter)
    }
    return QUESTIONS
  }, [mode, categoryFilter, mistakeSet])

  const currentQuestion: QuizQuestion | undefined = useMemo(() => {
    if (mode === 'streak') {
      const targetId = streakDeck[streakIndex] ?? streakDeck[0] ?? 1
      return QUESTIONS.find((q) => q.id === targetId) ?? QUESTIONS[0]
    }
    if (mode === 'review') {
      if (activePool.length === 0) {
        // If user just answered the final review item and it's still displayed before clicking Continue:
        if (selectedOption !== null) {
          return QUESTIONS.find((q) => q.id === currentId)
        }
        return undefined
      }
      const inPool = activePool.find((q) => q.id === currentId)
      return inPool ?? activePool[0]
    }
    const found = activePool.find((q) => q.id === currentId)
    return found ?? activePool[0] ?? QUESTIONS[0]
  }, [mode, streakDeck, streakIndex, activePool, currentId, selectedOption])

  const resetTurn = useCallback(() => {
    setSelectedOption(null)
    setLastDelta(null)
  }, [])

  const startNewStreak = useCallback(() => {
    const deck = buildStreakDeck(QUESTIONS)
    setStreakDeck(deck)
    setStreakIndex(0)
    setStreakRunCount(0)
    setStreakOver(false)
    resetTurn()
  }, [resetTurn])

  const handleModeChange = useCallback(
    (nextMode: GameMode) => {
      setMode(nextMode)
      resetTurn()
      if (nextMode === 'streak') {
        startNewStreak()
      } else if (nextMode === 'review') {
        const firstMistake = QUESTIONS.find((q) => mistakeSet.has(q.id))
        if (firstMistake) setCurrentId(firstMistake.id)
      } else {
        const pool =
          categoryFilter === 'all'
            ? QUESTIONS
            : QUESTIONS.filter((q) => q.category === categoryFilter)
        const nextUnsolved = pool.find((q) => !solvedSet.has(q.id)) ?? pool[0]
        if (nextUnsolved) setCurrentId(nextUnsolved.id)
      }
    },
    [categoryFilter, mistakeSet, resetTurn, solvedSet, startNewStreak],
  )

  const handleCategoryChange = useCallback(
    (cat: QuizCategoryId | 'all') => {
      setCategoryFilter(cat)
      if (mode !== 'training') {
        setMode('training')
      }
      resetTurn()
      const pool = cat === 'all' ? QUESTIONS : QUESTIONS.filter((q) => q.category === cat)
      const firstUnsolved = pool.find((q) => !solvedSet.has(q.id)) ?? pool[0]
      if (firstUnsolved) setCurrentId(firstUnsolved.id)
    },
    [mode, resetTurn, solvedSet],
  )

  const handleAnswer = useCallback(
    (optionIdx: number) => {
      if (!currentQuestion || selectedOption !== null) return

      const isCorrect = optionIdx === currentQuestion.correctIndex
      setSelectedOption(optionIdx)
      playFeedbackSound(isCorrect ? 'correct' : 'wrong', soundOn)

      const delta = calculateEloDelta(progress.rating, currentQuestion.rating, isCorrect)
      setLastDelta(delta)

      const nextLiveStreak = isCorrect ? liveStreak + 1 : 0
      setLiveStreak(nextLiveStreak)

      let nextStreakBest = Math.max(progress.bestStreak, nextLiveStreak)

      if (mode === 'streak') {
        if (isCorrect) {
          const updatedRun = streakRunCount + 1
          setStreakRunCount(updatedRun)
          nextStreakBest = Math.max(nextStreakBest, updatedRun)
        } else {
          setStreakOver(true)
        }
      }

      setProgress((prev) => {
        const nextSolved = isCorrect
          ? Array.from(new Set([...prev.solvedIds, currentQuestion.id]))
          : prev.solvedIds

        const nextMistakes = isCorrect
          ? prev.mistakeIds.filter((id) => id !== currentQuestion.id)
          : Array.from(new Set([...prev.mistakeIds, currentQuestion.id]))

        return {
          rating: Math.max(600, prev.rating + delta),
          bestStreak: Math.max(prev.bestStreak, nextStreakBest),
          solvedIds: nextSolved,
          mistakeIds: nextMistakes,
          attempts: prev.attempts + 1,
          correctCount: prev.correctCount + (isCorrect ? 1 : 0),
          history: [
            ...prev.history.slice(-39),
            {
              questionId: currentQuestion.id,
              selectedIndex: optionIdx,
              correct: isCorrect,
              timestamp: Date.now(),
            },
          ],
        }
      })
    },
    [currentQuestion, liveStreak, mode, progress.bestStreak, progress.rating, selectedOption, soundOn, streakRunCount],
  )

  const goToNextQuestion = useCallback(() => {
    playFeedbackSound('next', soundOn)
    if (mode === 'streak') {
      if (streakOver) {
        startNewStreak()
        return
      }
      if (streakIndex + 1 < streakDeck.length) {
        setStreakIndex((idx) => idx + 1)
        resetTurn()
      } else {
        setStreakOver(true)
      }
      return
    }

    if (mode === 'review') {
      resetTurn()
      const remaining = QUESTIONS.filter(
        (q) => mistakeSet.has(q.id) && q.id !== currentQuestion?.id,
      )
      if (remaining.length > 0) {
        setCurrentId(remaining[0].id)
      } else if (currentQuestion && mistakeSet.has(currentQuestion.id)) {
        setCurrentId(currentQuestion.id)
      }
      return
    }

    // Training mode: advance to next unsolved in pool, or next sequential item wrapping around
    if (activePool.length === 0) return
    const curIdx = activePool.findIndex((q) => q.id === currentQuestion?.id)
    let chosen: QuizQuestion | undefined
    for (let offset = 1; offset <= activePool.length; offset++) {
      const candidate = activePool[(curIdx + offset) % activePool.length]
      if (!solvedSet.has(candidate.id)) {
        chosen = candidate
        break
      }
    }
    if (!chosen) {
      chosen = activePool[(curIdx + 1) % activePool.length]
    }
    setCurrentId(chosen.id)
    resetTurn()
  }, [
    activePool,
    currentQuestion,
    mistakeSet,
    mode,
    resetTurn,
    solvedSet,
    soundOn,
    startNewStreak,
    streakDeck.length,
    streakIndex,
    streakOver,
  ])

  const stepSequential = useCallback(
    (dir: -1 | 1) => {
      if (mode === 'streak' || activePool.length === 0 || !currentQuestion) return
      const curIdx = activePool.findIndex((q) => q.id === currentQuestion.id)
      const nextIdx = (curIdx + dir + activePool.length) % activePool.length
      setCurrentId(activePool[nextIdx].id)
      resetTurn()
    },
    [activePool, currentQuestion, mode, resetTurn],
  )

  const jumpToQuestion = useCallback(
    (id: number) => {
      if (mode === 'streak') {
        setMode('training')
      }
      if (categoryFilter !== 'all') {
        const target = QUESTIONS.find((q) => q.id === id)
        if (target && target.category !== categoryFilter) {
          setCategoryFilter('all')
        }
      }
      setCurrentId(id)
      resetTurn()
    },
    [categoryFilter, mode, resetTurn],
  )

  const handleResetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS)
    setLiveStreak(0)
    setStreakRunCount(0)
    setCurrentId(1)
    resetTurn()
    setShowSettings(false)
  }, [resetTurn])

  // Keyboard shortcuts for iPad Magic Keyboard & Desktop
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (showCatalog) {
        if (e.key === 'Escape') setShowCatalog(false)
        return
      }
      if (showSettings && e.key === 'Escape') {
        setShowSettings(false)
        return
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return

      const key = e.key.toLowerCase()
      if (selectedOption === null && currentQuestion) {
        if (key === '1' || key === 'a') {
          e.preventDefault()
          handleAnswer(0)
        } else if (key === '2' || key === 'b') {
          e.preventDefault()
          handleAnswer(1)
        } else if (key === '3' || key === 'c') {
          e.preventDefault()
          handleAnswer(2)
        } else if (key === '4' || key === 'd') {
          e.preventDefault()
          handleAnswer(3)
        } else if (e.key === 'ArrowRight' && mode !== 'streak') {
          e.preventDefault()
          stepSequential(1)
        } else if (e.key === 'ArrowLeft' && mode !== 'streak') {
          e.preventDefault()
          stepSequential(-1)
        }
      } else if (selectedOption !== null) {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
          e.preventDefault()
          goToNextQuestion()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [
    currentQuestion,
    goToNextQuestion,
    handleAnswer,
    mode,
    selectedOption,
    showCatalog,
    showSettings,
    stepSequential,
  ])

  const accuracyPct =
    progress.attempts > 0 ? Math.round((progress.correctCount / progress.attempts) * 100) : 100

  const hasLongOption = useMemo(() => {
    if (!currentQuestion) return false
    return currentQuestion.options.some((opt) => opt.length >= 16)
  }, [currentQuestion])

  const displayedStreak = mode === 'streak' ? streakRunCount : liveStreak
  const isAnswered = selectedOption !== null
  const isCorrectAnswer =
    currentQuestion !== undefined && selectedOption === currentQuestion.correctIndex

  return (
    <div className="app-shell">
      {/* Lichess-style Compact Sticky Header */}
      <header className="top-header">
        <div className="top-header-inner">
          <div className="brand-group">
            <h1 className="brand-title">
              <span className="brand-logo-mark" aria-hidden="true">
                R<span className="brand-logo-dot" />
              </span>
              <span className="brand-word">R Tactics</span>
              <span className="brand-sub">Basic 100</span>
            </h1>
          </div>

          <nav className="mode-tabs" aria-label="クイズモード切替">
            <button
              type="button"
              id="tab-mode-training"
              className={`mode-tab ${mode === 'training' ? 'is-active' : ''}`}
              onClick={() => handleModeChange('training')}
            >
              演習
            </button>
            <button
              type="button"
              id="tab-mode-streak"
              className={`mode-tab is-streak ${mode === 'streak' ? 'is-active' : ''}`}
              onClick={() => handleModeChange('streak')}
            >
              <IconFlame size={13} />
              連続
            </button>
            <button
              type="button"
              id="tab-mode-review"
              className={`mode-tab ${mode === 'review' ? 'is-active' : ''}`}
              onClick={() => handleModeChange('review')}
            >
              復習
              {mistakeSet.size > 0 && <span className="mode-badge">{mistakeSet.size}</span>}
            </button>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              id="btn-open-catalog"
              className="icon-btn"
              onClick={() => setShowCatalog(true)}
              aria-label="全100問リストを開く"
            >
              <IconGrid size={15} />
              <span className="icon-btn-label">{solvedSet.size}/100</span>
            </button>

            <button
              type="button"
              id="btn-toggle-sound"
              className="icon-btn"
              onClick={() => setSoundOn((s) => !s)}
              aria-label={soundOn ? '効果音をオフにする' : '効果音をオンにする'}
            >
              <IconVolume muted={!soundOn} size={15} />
            </button>

            <div className="settings-wrapper" ref={settingsRef}>
              <button
                type="button"
                id="btn-open-settings"
                className="icon-btn"
                onClick={() => setShowSettings((v) => !v)}
                aria-label="表示設定を開く"
              >
                <IconSettings size={15} />
              </button>

              {showSettings && (
                <div className="settings-popover" id="settings-popover">
                  <div className="settings-section-label">ボードテーマ</div>
                  <div className="theme-grid">
                    {(
                      [
                        ['dark', 'Dark'],
                        ['light', 'Light'],
                        ['solarized', 'Solar'],
                      ] as const
                    ).map(([tId, label]) => (
                      <button
                        key={tId}
                        type="button"
                        id={`btn-theme-${tId}`}
                        className={`theme-choice ${theme === tId ? 'is-selected' : ''}`}
                        onClick={() => setTheme(tId)}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <div className="settings-divider" />
                  <button
                    type="button"
                    id="btn-reset-progress"
                    className="reset-btn"
                    onClick={handleResetProgress}
                  >
                    学習履歴をリセット
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="workspace">
        {/* Category Strip in Training Mode */}
        {mode === 'training' && (
          <div className="category-strip" role="tablist" aria-label="カテゴリー絞り込み">
            <button
              type="button"
              id="cat-filter-all"
              className={`cat-chip ${categoryFilter === 'all' ? 'is-active' : ''}`}
              onClick={() => handleCategoryChange('all')}
            >
              すべて
              <span className="cat-chip-count">{solvedSet.size}/100</span>
            </button>
            {CATEGORIES.map((cat) => {
              const catQuestions = QUESTIONS.filter((q) => q.category === cat.id)
              const catSolved = catQuestions.filter((q) => solvedSet.has(q.id)).length
              return (
                <button
                  key={cat.id}
                  type="button"
                  id={`cat-filter-${cat.id}`}
                  className={`cat-chip ${categoryFilter === cat.id ? 'is-active' : ''}`}
                  onClick={() => handleCategoryChange(cat.id)}
                >
                  {cat.shortLabel}
                  <span className="cat-chip-count">
                    {catSolved}/{catQuestions.length}
                  </span>
                </button>
              )
            })}
          </div>
        )}

        {/* Mobile / iPad Portrait HUD Bar */}
        <div className="mobile-hud">
          <div className="hud-group">
            <div className="hud-stat">
              <span className="hud-label">Rating</span>
              <span className="hud-val">{progress.rating}</span>
              {lastDelta !== null && (
                <span className={`rating-delta ${lastDelta >= 0 ? 'is-pos' : 'is-neg'}`}>
                  {lastDelta >= 0 ? `+${lastDelta}` : lastDelta}
                </span>
              )}
            </div>
            <div className="hud-stat">
              <span className="hud-label">Streak</span>
              <span className="hud-val is-streak">{displayedStreak}</span>
            </div>
          </div>

          <div className="hud-stat">
            <span className="hud-label">Solved</span>
            <span className="hud-val">{solvedSet.size}/100</span>
          </div>
        </div>

        {/* Review Empty State */}
        {mode === 'review' && !currentQuestion ? (
          <section className="empty-state-card" id="review-empty-card">
            <h2 className="empty-state-title">復習リストはクリアです</h2>
            <p className="empty-state-desc">
              現在ミスしたまま残っている問題はありません。演習モードまたは連続モードで新しい問題に挑戦しましょう。
            </p>
            <button
              type="button"
              id="btn-back-to-training"
              className="continue-btn"
              style={{ maxWidth: 260, margin: '0 auto' }}
              onClick={() => handleModeChange('training')}
            >
              演習モードへ戻る
            </button>
          </section>
        ) : currentQuestion ? (
          <div className="tactics-layout">
            {/* Left / Main Board Column */}
            <div className="board-column">
              <section className="code-board-card" aria-label="問題コードボード">
                <div className="board-topbar">
                  <div className="puzzle-meta-left">
                    <span className="puzzle-id-tag">
                      #{String(currentQuestion.id).padStart(3, '0')}
                    </span>
                    <span className="puzzle-cat-name">
                      {CATEGORY_MAP[currentQuestion.category].label}
                    </span>
                  </div>
                  <div className="puzzle-meta-right">
                    {solvedSet.has(currentQuestion.id) && !isAnswered && (
                      <span
                        style={{
                          fontSize: '11.5px',
                          fontWeight: 700,
                          color: 'var(--accent-green)',
                        }}
                      >
                        ✓ クリア済
                      </span>
                    )}
                    <span className="puzzle-rating-pill" title="問題レーティング">
                      ★ {currentQuestion.rating}
                    </span>
                  </div>
                </div>

                <div className="code-well-wrap">
                  <div className="code-prompt-row">
                    <span className="code-lang-pill">
                      <span className="r-badge-dot" aria-hidden="true" />R Quiz
                    </span>
                    <span className="prompt-caption">
                      {currentQuestion.prompt ?? '実行結果の出力は？'}
                    </span>
                  </div>
                  <HighlightedRCode code={currentQuestion.code} />
                </div>
              </section>

              {/* 2x2 Tactile A/B/C/D Answer Buttons */}
              <section
                className={`answer-grid ${hasLongOption ? 'has-long-option' : ''}`}
                aria-label="回答選択肢"
              >
                {currentQuestion.options.map((opt, idx) => {
                  let stateClass = ''
                  if (isAnswered) {
                    if (idx === currentQuestion.correctIndex) {
                      stateClass = 'is-correct'
                    } else if (idx === selectedOption) {
                      stateClass = 'is-wrong'
                    } else {
                      stateClass = 'is-dimmed'
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      id={`option-btn-${OPTION_LABELS[idx]}`}
                      className={`option-btn ${stateClass}`}
                      disabled={isAnswered}
                      onClick={() => handleAnswer(idx)}
                    >
                      <span className="option-main">
                        <span className="option-letter">{OPTION_LABELS[idx]})</span>
                        <span className="option-value">{opt}</span>
                      </span>
                      {isAnswered && idx === currentQuestion.correctIndex && (
                        <span className="option-state-icon" aria-label="正解">
                          <IconCheck size={16} />
                        </span>
                      )}
                      {isAnswered &&
                        idx === selectedOption &&
                        idx !== currentQuestion.correctIndex && (
                          <span className="option-state-icon" aria-label="不正解">
                            <IconCross size={16} />
                          </span>
                        )}
                    </button>
                  )
                })}
              </section>

              {/* Bottom Lichess Puzzle History Strip */}
              {progress.history.length > 0 && (
                <div className="history-strip-card" aria-label="最近の解答履歴">
                  <span className="history-label">履歴</span>
                  {progress.history
                    .slice(-14)
                    .reverse()
                    .map((rec, i) => (
                      <button
                        key={`${rec.questionId}-${rec.timestamp}-${i}`}
                        type="button"
                        className={`history-tile ${rec.correct ? 'is-ok' : 'is-err'} ${
                          rec.questionId === currentQuestion.id ? 'is-current' : ''
                        }`}
                        onClick={() => jumpToQuestion(rec.questionId)}
                        title={`問題 #${rec.questionId} を開く`}
                      >
                        #{rec.questionId}
                      </button>
                    ))}
                </div>
              )}
            </div>

            {/* Right Lichess Tactics Sidebar / Feedback Panel */}
            <aside className="sidebar-column">
              {/* Desktop / iPad Landscape Lichess Rating & Session Card */}
              <div className="desktop-stats-card">
                <div className="rating-hero-row">
                  <span className="rating-title">
                    {mode === 'streak' ? 'Puzzle Streak' : 'Tactics Rating'}
                  </span>
                  <div className="rating-number-group">
                    <span className="rating-big">
                      {mode === 'streak' ? `${streakRunCount}` : progress.rating}
                    </span>
                    {mode !== 'streak' && lastDelta !== null && (
                      <span className={`rating-delta ${lastDelta >= 0 ? 'is-pos' : 'is-neg'}`}>
                        {lastDelta >= 0 ? `+${lastDelta}` : lastDelta}
                      </span>
                    )}
                  </div>
                </div>

                <div className="stats-mini-grid">
                  <div className="stat-cell">
                    <span className="stat-cell-label">連続正解</span>
                    <span className="stat-cell-val" style={{ color: 'var(--accent-amber)' }}>
                      {displayedStreak} (最高 {progress.bestStreak})
                    </span>
                  </div>
                  <div className="stat-cell">
                    <span className="stat-cell-label">正答率</span>
                    <span className="stat-cell-val">{accuracyPct}%</span>
                  </div>
                  <div className="stat-cell">
                    <span className="stat-cell-label">達成数</span>
                    <span className="stat-cell-val">{solvedSet.size} / 100</span>
                  </div>
                </div>

                <div className="progress-track" aria-hidden="true">
                  <div
                    className="progress-fill"
                    style={{ width: `${Math.min(100, solvedSet.size)}%` }}
                  />
                </div>
              </div>

              {/* Turn Status / Instant Explanation Card */}
              <div className="feedback-card" id="feedback-card">
                {!isAnswered ? (
                  <>
                    <div className="feedback-banner is-waiting">
                      <span className="banner-status-left">
                        {mode === 'streak'
                          ? `連続チャレンジ中（現在 ${streakRunCount} 問）`
                          : 'あなたの番です'}
                      </span>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                        {CATEGORY_MAP[currentQuestion.category].shortLabel}
                      </span>
                    </div>
                    <div className="feedback-body">
                      <p className="waiting-hint">
                        上の R コードを実行したときの出力として正しいものを{' '}
                        <strong>A〜D</strong> から選んでください。
                      </p>
                      {mode !== 'streak' && (
                        <div className="action-row">
                          <div className="nav-btn-group">
                            <button
                              type="button"
                              id="btn-prev-question"
                              className="secondary-btn"
                              onClick={() => stepSequential(-1)}
                              aria-label="前の問題"
                            >
                              <IconArrowLeft size={15} />
                              前へ
                            </button>
                            <button
                              type="button"
                              id="btn-skip-question"
                              className="secondary-btn"
                              onClick={() => stepSequential(1)}
                              aria-label="次の問題へスキップ"
                            >
                              スキップ
                              <IconArrowRight size={15} />
                            </button>
                          </div>
                          <span className="kbd-hint">キー: A-D / 1-4</span>
                        </div>
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <div
                      className={`feedback-banner ${
                        isCorrectAnswer ? 'is-correct' : 'is-wrong'
                      }`}
                    >
                      <span className="banner-status-left">
                        {isCorrectAnswer ? <IconCheck size={17} /> : <IconCross size={17} />}
                        <span>
                          {isCorrectAnswer
                            ? '正解！ (Best Move)'
                            : streakOver
                              ? `ストリーク終了（記録: ${streakRunCount} 連続）`
                              : `不正解 — 正解は ${OPTION_LABELS[currentQuestion.correctIndex]})`}
                        </span>
                      </span>
                      {lastDelta !== null && (
                        <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                          {lastDelta >= 0 ? `+${lastDelta}` : lastDelta}
                        </span>
                      )}
                    </div>

                    <div className="feedback-body">
                      <p className="explanation-text">{currentQuestion.explanation}</p>

                      <div className="action-row">
                        {mode !== 'streak' && (
                          <button
                            type="button"
                            id="btn-prev-after-answer"
                            className="secondary-btn"
                            onClick={() => stepSequential(-1)}
                            aria-label="前の問題"
                          >
                            <IconArrowLeft size={15} />
                          </button>
                        )}
                        <button
                          type="button"
                          id="btn-next-question"
                          className="continue-btn"
                          onClick={goToNextQuestion}
                        >
                          <span>
                            {mode === 'streak' && streakOver
                              ? '新しいストリークを開始'
                              : '次の問題へ'}
                          </span>
                          <IconArrowRight size={16} />
                        </button>
                      </div>
                      <span className="kbd-hint">Enter / Space で次の問題へ</span>
                    </div>
                  </>
                )}
              </div>
            </aside>
          </div>
        ) : null}
      </main>

      {showCatalog && (
        <CatalogModal
          questions={QUESTIONS}
          currentId={currentQuestion?.id ?? currentId}
          solvedSet={solvedSet}
          mistakeSet={mistakeSet}
          onSelectQuestion={jumpToQuestion}
          onClose={() => setShowCatalog(false)}
        />
      )}
    </div>
  )
}

export default App
