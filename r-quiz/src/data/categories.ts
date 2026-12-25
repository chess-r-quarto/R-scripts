import type { CategoryMeta, QuizCategoryId } from '../types/quiz'

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'vector',
    label: 'ベクトルと基本演算',
    shortLabel: 'Vector',
    description: 'c(), :, seq(), rep(), ベクトル化演算とリサイクル規則',
  },
  {
    id: 'indexing',
    label: 'インデックスと抽出',
    shortLabel: 'Index',
    description: '1始まりの添字・負の添字除外・論理条件フィルタリング',
  },
  {
    id: 'types',
    label: 'データ型と型変換',
    shortLabel: 'Types',
    description: 'class(), typeof(), 暗黙の型強制ヒエラルキーと明示変換',
  },
  {
    id: 'special',
    label: '欠損値と特殊値',
    shortLabel: 'NA / Inf',
    description: 'NA, NaN, NULL, Inf, na.rm 引数と三値論理',
  },
  {
    id: 'control',
    label: '制御構文と関数',
    shortLabel: 'Control',
    description: 'for / while, if / ifelse(), 関数定義・デフォルト引数・スコープ',
  },
  {
    id: 'structures',
    label: '行列・リスト・DF',
    shortLabel: 'Matrix/DF',
    description: 'matrix の列優先配置, list の [] vs [[]], data.frame 操作',
  },
  {
    id: 'stats_str',
    label: '集計・文字列・因子',
    shortLabel: 'Stats/Str',
    description: '基本統計関数, which/any/all, 文字列操作, factor の水準',
  },
  {
    id: 'functional',
    label: 'apply族とパイプ',
    shortLabel: 'Apply/|>',
    description: 'sapply/lapply/apply, ネイティブパイプ |>, ソートと集合演算',
  },
]

export const CATEGORY_MAP: Record<QuizCategoryId, CategoryMeta> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c]),
) as Record<QuizCategoryId, CategoryMeta>
