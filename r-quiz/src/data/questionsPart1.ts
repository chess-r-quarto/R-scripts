import type { QuizQuestion } from '../types/quiz'

export const QUESTIONS_PART_1: QuizQuestion[] = [
  {
    "id": 1,
    "category": "vector",
    "rating": 800,
    "code": "x <- c(2, 4, 6)\ny <- x + 3\nprint(y)",
    "options": [
      "c(5, 7, 9)",
      "c(5, 4, 6)",
      "15",
      "Error"
    ],
    "correctIndex": 0,
    "explanation": "Rの算術演算はデフォルトでベクトル化（要素ごとに適用）されます。各要素に 3 が加算され c(5, 7, 9) になります。"
  },
  {
    "id": 2,
    "category": "vector",
    "rating": 850,
    "code": "x <- 1:4\nprint(length(x))",
    "options": [
      "3",
      "5",
      "4",
      "1"
    ],
    "correctIndex": 2,
    "explanation": "Rのコロン演算子 1:4 は開始値と終了値の「両方を含む」連続整数 c(1, 2, 3, 4) を生成するため、長さは 4 です（Pythonの range(1, 4) とは異なります）。"
  },
  {
    "id": 3,
    "category": "vector",
    "rating": 950,
    "code": "x <- 1:3 * 2\nprint(x)",
    "options": [
      "6",
      "1:6",
      "c(1, 2, 6)",
      "c(2, 4, 6)"
    ],
    "correctIndex": 3,
    "explanation": "コロン演算子 `:` は乗算 `*` より優先順位が高いため、先に `1:3` が作られ、その各要素が 2 倍されて c(2, 4, 6) になります。"
  },
  {
    "id": 4,
    "category": "vector",
    "rating": 1150,
    "code": "n <- 4\nx <- 1:n - 1\nprint(x)",
    "options": [
      "c(1, 2, 3)",
      "c(0, 1, 2, 3)",
      "c(0, 1, 2)",
      "3"
    ],
    "correctIndex": 1,
    "explanation": "Rの頻出トラップです。`:` は `-` より優先順位が高いため `(1:4) - 1` と解釈され、c(0, 1, 2, 3) になります。1から3を得たい場合は `1:(n - 1)` と括弧が必要です。"
  },
  {
    "id": 5,
    "category": "vector",
    "rating": 900,
    "code": "x <- seq(2, 10, by = 3)\nprint(x)",
    "options": [
      "c(2, 6, 10)",
      "c(2, 5, 8, 11)",
      "c(2, 5, 8)",
      "c(3, 6, 9)"
    ],
    "correctIndex": 2,
    "explanation": "seq(from, to, by) は to（10）を超えない範囲で公差 3 の数列を生成するため、c(2, 5, 8) となります。"
  },
  {
    "id": 6,
    "category": "vector",
    "rating": 950,
    "code": "x <- seq(0, 1, length.out = 5)\nprint(x[3])",
    "options": [
      "0.5",
      "0.4",
      "0.25",
      "0.6"
    ],
    "correctIndex": 0,
    "explanation": "0 から 1 までを等間隔に 5 点で分割すると c(0.00, 0.25, 0.50, 0.75, 1.00) となり、3番目の要素は 0.5 です。"
  },
  {
    "id": 7,
    "category": "vector",
    "rating": 950,
    "code": "x <- rep(c(1, 2), times = 3)\nprint(x)",
    "options": [
      "c(1, 1, 1, 2, 2, 2)",
      "c(1, 2, 1, 2, 1, 2)",
      "c(3, 6)",
      "c(1, 2, 3)"
    ],
    "correctIndex": 1,
    "explanation": "rep(..., times = 3) はベクトル全体を 3 回繰り返すため c(1, 2, 1, 2, 1, 2) になります。"
  },
  {
    "id": 8,
    "category": "vector",
    "rating": 1000,
    "code": "x <- rep(c(1, 2), each = 2)\nprint(x)",
    "options": [
      "c(1, 2, 1, 2)",
      "c(1, 2, 2)",
      "c(2, 4)",
      "c(1, 1, 2, 2)"
    ],
    "correctIndex": 3,
    "explanation": "rep(..., each = 2) は「各要素を」連続して 2 回ずつ繰り返すため c(1, 1, 2, 2) になります。"
  },
  {
    "id": 9,
    "category": "vector",
    "rating": 1100,
    "code": "a <- c(10, 20, 30, 40)\nb <- c(1, 2)\nprint(a + b)",
    "options": [
      "Error",
      "c(11, 22, 30, 40)",
      "c(11, 22)",
      "c(11, 22, 31, 42)"
    ],
    "correctIndex": 3,
    "explanation": "Rの「リサイクル規則（Recycling Rule）」により、短いベクトル b は長いベクトル a の長さに合わせて c(1, 2, 1, 2) として繰り返されます。"
  },
  {
    "id": 10,
    "category": "vector",
    "rating": 900,
    "code": "x <- c(1, c(2, c(3, 4)))\nprint(length(x))",
    "options": [
      "2",
      "4",
      "3",
      "Error"
    ],
    "correctIndex": 1,
    "explanation": "Rのアトミックベクトルはネスト（入れ子）にならず常にフラット化されるため、c(1, 2, 3, 4) と同じ長さ 4 のベクトルになります。"
  },
  {
    "id": 11,
    "category": "vector",
    "rating": 1000,
    "code": "x <- 17 %% 5\ny <- 17 %/% 5\nprint(c(x, y))",
    "options": [
      "c(2, 3)",
      "c(3, 2)",
      "c(2, 3.4)",
      "c(3.4, 2)"
    ],
    "correctIndex": 0,
    "explanation": "`%%` は剰余（17 ÷ 5 の余り 2）、`%/%` は整数除算の商（3）を返します。"
  },
  {
    "id": 12,
    "category": "vector",
    "rating": 850,
    "code": "x <- c(2, 3, 4)\nprint(x ^ 2)",
    "options": [
      "c(4, 6, 8)",
      "29",
      "c(4, 9, 16)",
      "Error"
    ],
    "correctIndex": 2,
    "explanation": "べき乗演算子 `^`（または `**`）も要素ごとに適用され、各要素の2乗 c(4, 9, 16) を返します。"
  },
  {
    "id": 13,
    "category": "vector",
    "rating": 1050,
    "code": "x <- rev(c(5, 2, 8, 1))\nprint(x[1:2])",
    "options": [
      "c(1, 2)",
      "c(1, 8)",
      "c(8, 5)",
      "c(5, 2)"
    ],
    "correctIndex": 1,
    "explanation": "rev() はソートではなく要素の並び順を逆転させます。c(1, 8, 2, 5) の先頭2要素なので c(1, 8) です。"
  },
  {
    "id": 14,
    "category": "vector",
    "rating": 1100,
    "code": "x <- cumsum(c(2, 3, 5, 1))\nprint(x[3])",
    "options": [
      "5",
      "8",
      "11",
      "10"
    ],
    "correctIndex": 3,
    "explanation": "cumsum() は累積和ベクトル c(2, 5, 10, 11) を返し、3番目の要素は 2 + 3 + 5 = 10 です。"
  },
  {
    "id": 15,
    "category": "indexing",
    "rating": 800,
    "code": "v <- c(10, 20, 30, 40)\nprint(v[1])",
    "options": [
      "0",
      "20",
      "10",
      "Error"
    ],
    "correctIndex": 2,
    "explanation": "Rのインデックスは 0 ではなく「1始まり（1-based indexing）」です。v[1] は先頭要素の 10 を返します。"
  },
  {
    "id": 16,
    "category": "indexing",
    "rating": 1150,
    "code": "v <- c(10, 20, 30, 40)\nprint(v[0])",
    "options": [
      "numeric(0)",
      "NA",
      "10",
      "Error"
    ],
    "correctIndex": 0,
    "explanation": "Rで添字に 0 を指定してもエラーにはならず、同じ型で長さ 0 の空ベクトル numeric(0) が返ります。"
  },
  {
    "id": 17,
    "category": "indexing",
    "rating": 1050,
    "code": "v <- c(10, 20, 30, 40)\nprint(v[-2])",
    "options": [
      "30",
      "40",
      "c(10, 30, 40)",
      "Error"
    ],
    "correctIndex": 2,
    "explanation": "Rの負のインデックスは「末尾からの参照」ではなく「その位置の要素を除外」します。2番目(20)を除いた c(10, 30, 40) が返ります。"
  },
  {
    "id": 18,
    "category": "indexing",
    "rating": 1100,
    "code": "v <- c(10, 20, 30, 40, 50)\nprint(v[-(1:3)])",
    "options": [
      "c(30, 40, 50)",
      "c(40, 50)",
      "c(10, 20)",
      "30"
    ],
    "correctIndex": 1,
    "explanation": "1〜3番目の要素をまとめて除外するため、残りの4番目と5番目である c(40, 50) が返ります。"
  },
  {
    "id": 19,
    "category": "indexing",
    "rating": 1150,
    "code": "v <- c(10, 20, 30)\nprint(v[4])",
    "options": [
      "Error",
      "NULL",
      "0",
      "NA"
    ],
    "correctIndex": 3,
    "explanation": "ベクトルの長さを超える添字を指定すると、Rは範囲外エラーを出さずに欠損値 NA を返します。"
  },
  {
    "id": 20,
    "category": "indexing",
    "rating": 900,
    "code": "v <- c(5, 12, 8, 20, 3)\nprint(v[v >= 10])",
    "options": [
      "c(12, 20)",
      "c(2, 4)",
      "2",
      "c(FALSE, TRUE)"
    ],
    "correctIndex": 0,
    "explanation": "論理ベクトル v >= 10 が TRUE となる要素だけが抽出され、c(12, 20) が返ります。"
  },
  {
    "id": 21,
    "category": "indexing",
    "rating": 1200,
    "code": "v <- c(10, 20, 30, 40)\nprint(v[c(TRUE, FALSE)])",
    "options": [
      "c(10, 30)",
      "c(10, 20)",
      "10",
      "Error"
    ],
    "correctIndex": 0,
    "explanation": "論理インデックスにもリサイクル規則が適用されます。c(TRUE, FALSE) が c(TRUE, FALSE, TRUE, FALSE) に拡張され、1番目と3番目の c(10, 30) が抽出されます。"
  },
  {
    "id": 22,
    "category": "indexing",
    "rating": 950,
    "code": "scores <- c(a = 80, b = 95, c = 70)\nprint(unname(scores[\"b\"]))",
    "options": [
      "80",
      "2",
      "95",
      "NA"
    ],
    "correctIndex": 2,
    "explanation": "名前付きベクトルは要素名の文字列 `\"b\"` で直接インデックス参照でき、対応する値 95 を取り出せます。"
  },
  {
    "id": 23,
    "category": "indexing",
    "rating": 1000,
    "code": "v <- c(10, 20, 30)\nv[c(1, 3)] <- 99\nprint(v)",
    "options": [
      "Error",
      "c(99, 99, 30)",
      "c(99, 20, 30)",
      "c(99, 20, 99)"
    ],
    "correctIndex": 3,
    "explanation": "複数インデックスへの代入でもスカラー値 99 がリサイクルされ、1番目と3番目の両方が 99 に更新されます。"
  },
  {
    "id": 24,
    "category": "indexing",
    "rating": 1250,
    "code": "v <- c(10, 20)\nv[4] <- 40\nprint(v)",
    "options": [
      "Error",
      "c(10, 20, NA, 40)",
      "c(10, 20, 40)",
      "c(10, 20, 0, 40)"
    ],
    "correctIndex": 1,
    "explanation": "現在の長さを飛び越えて4番目に代入すると、ベクトルは自動的に拡張され、間の未指定要素（3番目）は NA で埋められます。"
  },
  {
    "id": 25,
    "category": "indexing",
    "rating": 950,
    "code": "v <- c(4, 9, 2, 7, 5)\nprint(tail(v, 2))",
    "options": [
      "c(4, 9)",
      "5",
      "c(7, 5)",
      "c(5, 7)"
    ],
    "correctIndex": 2,
    "explanation": "tail(v, 2) は元の順序を保ったまま末尾の 2 要素 c(7, 5) を返します（先頭 n 要素は head(v, n)）。"
  },
  {
    "id": 26,
    "category": "indexing",
    "rating": 1050,
    "code": "v <- c(100, 200, 300)\nidx <- c(3, 1, 3)\nprint(v[idx])",
    "options": [
      "c(300, 100, 300)",
      "c(300, 100)",
      "Error",
      "c(100, 300)"
    ],
    "correctIndex": 0,
    "explanation": "同じ添字を複数回指定すると、その要素が指定順・指定回数だけ繰り返し取り出されます。"
  },
  {
    "id": 27,
    "category": "indexing",
    "rating": 1150,
    "code": "v <- c(3, 8, 1, 9, 4)\nprint(v[v > 3 & v < 9])",
    "options": [
      "c(3, 8, 4)",
      "c(8, 4)",
      "c(8, 9, 4)",
      "TRUE"
    ],
    "correctIndex": 1,
    "explanation": "要素ごとの論理積 `&` により「3より大きく、かつ9未満」を満たす 8 と 4 が抽出されます。"
  },
  {
    "id": 28,
    "category": "indexing",
    "rating": 1200,
    "code": "v <- c(10, 20, 30)\nprint(v[2.9])",
    "options": [
      "30",
      "Error",
      "NA",
      "20"
    ],
    "correctIndex": 3,
    "explanation": "実数値を添字に渡すと四捨五入ではなく小数点以下が切り捨て（truncation）られるため、v[2.9] は v[2] の 20 を返します。"
  }
]
