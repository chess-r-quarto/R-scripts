import React, { useMemo, useState } from 'react'
import { CATEGORIES } from '../data/categories'
import type { QuizCategoryId, QuizQuestion } from '../types/quiz'
import { IconCross } from './Icons'

interface CatalogModalProps {
  questions: QuizQuestion[]
  currentId: number
  solvedSet: Set<number>
  mistakeSet: Set<number>
  onSelectQuestion: (id: number) => void
  onClose: () => void
}

type StatusFilter = 'all' | 'unsolved' | 'solved' | 'mistake'

export const CatalogModal: React.FC<CatalogModalProps> = ({
  questions,
  currentId,
  solvedSet,
  mistakeSet,
  onSelectQuestion,
  onClose,
}) => {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [catFilter, setCatFilter] = useState<QuizCategoryId | 'all'>('all')

  const filtered = useMemo(() => {
    return questions.filter((q) => {
      if (catFilter !== 'all' && q.category !== catFilter) return false
      if (statusFilter === 'solved') return solvedSet.has(q.id)
      if (statusFilter === 'mistake') return mistakeSet.has(q.id)
      if (statusFilter === 'unsolved') return !solvedSet.has(q.id) && !mistakeSet.has(q.id)
      return true
    })
  }, [questions, catFilter, statusFilter, solvedSet, mistakeSet])

  return (
    <div
      className="modal-backdrop"
      id="catalog-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="catalog-modal-title"
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title" id="catalog-modal-title">
            ベーシック全100問インデックス（正解 {solvedSet.size} / 100）
          </h2>
          <button
            type="button"
            className="icon-btn"
            id="btn-close-catalog"
            onClick={onClose}
            aria-label="閉じる"
          >
            <IconCross size={15} />
          </button>
        </div>

        <div className="modal-filters">
          {(
            [
              ['all', `すべて (${questions.length})`],
              ['unsolved', '未クリア'],
              ['solved', `正解済 (${solvedSet.size})`],
              ['mistake', `要復習 (${mistakeSet.size})`],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              id={`catalog-status-${key}`}
              className={`cat-chip ${statusFilter === key ? 'is-active' : ''}`}
              onClick={() => setStatusFilter(key)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="modal-filters">
          <button
            type="button"
            id="catalog-cat-all"
            className={`cat-chip ${catFilter === 'all' ? 'is-active' : ''}`}
            onClick={() => setCatFilter('all')}
          >
            全分野
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              id={`catalog-cat-${c.id}`}
              className={`cat-chip ${catFilter === c.id ? 'is-active' : ''}`}
              onClick={() => setCatFilter(c.id)}
            >
              {c.shortLabel}
            </button>
          ))}
        </div>

        <div className="modal-body">
          <div className="catalog-grid">
            {filtered.map((q) => {
              const isMistake = mistakeSet.has(q.id)
              const isSolved = solvedSet.has(q.id)
              const stateClass = isMistake
                ? 'is-mistake'
                : isSolved
                  ? 'is-solved'
                  : ''
              return (
                <button
                  key={q.id}
                  type="button"
                  id={`catalog-q-${q.id}`}
                  className={`catalog-item ${stateClass} ${q.id === currentId ? 'is-active' : ''}`}
                  onClick={() => {
                    onSelectQuestion(q.id)
                    onClose()
                  }}
                >
                  <span className="catalog-id">#{String(q.id).padStart(3, '0')}</span>
                  <span className="catalog-rating">★{q.rating}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
