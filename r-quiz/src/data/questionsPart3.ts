import type { QuizQuestion } from '../types/quiz'

export const QUESTIONS_PART_3: QuizQuestion[] = [
  {
    "id": 53,
    "category": "control",
    "rating": 850,
    "code": "x <- 5\nfor (i in 1:3) {\n  x <- x * i\n}\nprint(x)",
    "options": [
      "15",
      "20",
      "30",
      "60"
    ],
    "correctIndex": 2,
    "explanation": "Rの `1:3` は 1, 2, 3 の3回ループします。5 × 1 = 5 → 5 × 2 = 10 → 10 × 3 = 30 となります。"
  },
  {
    "id": 54,
    "category": "control",
    "rating": 950,
    "code": "x <- 5\nfor (i in 1:4) {\n  x <- x * i\n}\nprint(x)",
    "options": [
      "30",
      "60",
      "100",
      "120"
    ],
    "correctIndex": 3,
    "explanation": "Pythonの `range(1, 4)` と違い、Rの `1:4` は 4 も含むため 5 × 1 × 2 × 3 × 4 = 120 になります。"
  },
  {
    "id": 55,
    "category": "control",
    "rating": 1300,
    "code": "v <- numeric(0)\ns <- 0\nfor (i in seq_along(v)) {\n  s <- s + 1\n}\nprint(s)",
    "options": [
      "1",
      "0",
      "2",
      "Error"
    ],
    "correctIndex": 1,
    "explanation": "空ベクトルに対して `1:length(v)` は `1:0`（2回実行）になる危険がありますが、`seq_along(v)` は長さ0の `integer(0)` を返すため安全に0回で終了します。"
  },
  {
    "id": 56,
    "category": "control",
    "rating": 900,
    "code": "x <- c(3, 8, 5, 10)\ny <- ifelse(x >= 6, 1, 0)\nprint(y)",
    "options": [
      "c(0, 1, 0, 1)",
      "1",
      "0",
      "Error"
    ],
    "correctIndex": 0,
    "explanation": "`ifelse()` はベクトル化された条件分岐関数です。各要素について 6 以上なら 1、未満なら 0 を返し `c(0, 1, 0, 1)` になります。"
  },
  {
    "id": 57,
    "category": "control",
    "rating": 900,
    "code": "n <- 1\nwhile (n < 10) {\n  n <- n * 3\n}\nprint(n)",
    "options": [
      "3",
      "9",
      "27",
      "12"
    ],
    "correctIndex": 2,
    "explanation": "1 → 3 → 9 の時点ではまだ `9 < 10` が TRUE なのでもう1回実行され、9 × 3 = 27 になった時点でループを抜けます。"
  },
  {
    "id": 58,
    "category": "control",
    "rating": 1000,
    "code": "s <- 0\nfor (i in 1:5) {\n  if (i %% 2 == 0) next\n  s <- s + i\n}\nprint(s)",
    "options": [
      "6",
      "9",
      "15",
      "5"
    ],
    "correctIndex": 1,
    "explanation": "Rでは他言語の `continue` に相当するキーワードが `next` です。偶数がスキップされ 1 + 3 + 5 = 9 になります。"
  },
  {
    "id": 59,
    "category": "control",
    "rating": 950,
    "code": "s <- 0\nfor (i in 1:10) {\n  if (i > 4) break\n  s <- s + i\n}\nprint(s)",
    "options": [
      "6",
      "55",
      "15",
      "10"
    ],
    "correctIndex": 3,
    "explanation": "`i` が 5 になった時点で `break` によりループが即座に終了するため、1 + 2 + 3 + 4 = 10 です。"
  },
  {
    "id": 60,
    "category": "control",
    "rating": 850,
    "code": "f <- function(a, b = 3) {\n  a * b + 1\n}\nprint(f(4))",
    "options": [
      "13",
      "12",
      "16",
      "Error"
    ],
    "correctIndex": 0,
    "explanation": "Rの関数は `return()` を省略すると最後に評価された式の値を返します。デフォルト引数 `b = 3` が使われ 4 × 3 + 1 = 13 です。"
  },
  {
    "id": 61,
    "category": "control",
    "rating": 1050,
    "code": "f <- function(a, b) a - b\nprint(f(b = 2, 10))",
    "options": [
      "8",
      "-8",
      "12",
      "Error"
    ],
    "correctIndex": 0,
    "explanation": "Rでは先に名前付き引数（`b = 2`）をマッチングし、残った位置引数 `10` が最初の未割当引数 `a` に入るため 10 - 2 = 8 になります。"
  },
  {
    "id": 62,
    "category": "control",
    "rating": 1150,
    "code": "x <- 10\nf <- function() {\n  x <- 99\n}\nf()\nprint(x)",
    "options": [
      "NA",
      "99",
      "10",
      "Error"
    ],
    "correctIndex": 2,
    "explanation": "関数内部での通常の代入 `<-` はローカル環境に変数を束縛するだけで、グローバルの `x`（10）は変更しません（値渡し／Copy-on-modify）。"
  },
  {
    "id": 63,
    "category": "control",
    "rating": 1200,
    "code": "k <- 2\ng <- function(x) x + k\nk <- 10\nprint(g(5))",
    "options": [
      "7",
      "Error",
      "5",
      "15"
    ],
    "correctIndex": 3,
    "explanation": "レキシカルスコーピングでは、自由変数 `k` は関数が定義された環境から「呼び出し時点の値」を検索するため、更新後の `k = 10` が使われ 15 になります。"
  },
  {
    "id": 64,
    "category": "control",
    "rating": 1100,
    "code": "add_all <- function(...) {\n  sum(c(...))\n}\nprint(add_all(2, 4, 6, 8))",
    "options": [
      "4",
      "20",
      "12",
      "Error"
    ],
    "correctIndex": 1,
    "explanation": "`...`（ドット・ドット・ドット）は任意の個数の可変長引数を受け取り、`c(...)` でベクトルにまとめて合計 20 を返します。"
  },
  {
    "id": 65,
    "category": "control",
    "rating": 1150,
    "code": "op <- \"sub\"\nres <- switch(op,\n  add = 10 + 3,\n  sub = 10 - 3,\n  0\n)\nprint(res)",
    "options": [
      "13",
      "0",
      "7",
      "NULL"
    ],
    "correctIndex": 2,
    "explanation": "`switch()` は文字列に応じて名前が一致する分岐の評価結果を返します（C言語のようなフォールスルーはありません）。"
  },
  {
    "id": 66,
    "category": "control",
    "rating": 1250,
    "code": "f <- function(x, y = x * 2) {\n  x + y\n}\nprint(f(5))",
    "options": [
      "15",
      "10",
      "25",
      "Error"
    ],
    "correctIndex": 0,
    "explanation": "Rの引数は遅延評価（Lazy Evaluation）されるため、デフォルト引数の中で同じ関数の別の引数 `x` を参照でき、`5 + (5 * 2) = 15` になります。"
  },
  {
    "id": 67,
    "category": "structures",
    "rating": 1100,
    "code": "m <- matrix(1:6, nrow = 2)\nprint(m[1, 2])",
    "options": [
      "2",
      "3",
      "4",
      "Error"
    ],
    "correctIndex": 1,
    "explanation": "Rの行列はデフォルトで「列優先（byrow = FALSE）」で値が詰まります。1列目が (1, 2)、2列目が (3, 4) となるため、1行2列目は 3 です。"
  },
  {
    "id": 68,
    "category": "structures",
    "rating": 1050,
    "code": "m <- matrix(\n  1:6, nrow = 2, byrow = TRUE\n)\nprint(m[1, 2])",
    "options": [
      "5",
      "3",
      "4",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "`byrow = TRUE` を指定すると行方向に左から右へ詰まるため、1行目は (1, 2, 3) となり 1行2列目は 2 です。"
  },
  {
    "id": 69,
    "category": "structures",
    "rating": 1000,
    "code": "m <- matrix(1:6, nrow = 2, ncol = 3)\nprint(dim(m))",
    "options": [
      "c(3, 2)",
      "c(1, 6)",
      "6",
      "c(2, 3)"
    ],
    "correctIndex": 3,
    "explanation": "`dim()` は常に `c(行数, 列数)` の順序で整数ベクトルを返すため `c(2, 3)` になります。"
  },
  {
    "id": 70,
    "category": "structures",
    "rating": 1250,
    "code": "m <- matrix(1:4, nrow = 2)\nprint(is.matrix(m[1, ]))",
    "options": [
      "TRUE",
      "FALSE",
      "NA",
      "Error"
    ],
    "correctIndex": 1,
    "explanation": "行列から1行または1列だけを抽出すると、デフォルトで `drop = TRUE` が働き次元が落ちて通常のベクトルになるため `is.matrix()` は FALSE です（維持するには `m[1, , drop = FALSE]`）。"
  },
  {
    "id": 71,
    "category": "structures",
    "rating": 1150,
    "code": "a <- matrix(c(1, 2, 3, 4), 2, 2)\nprint(t(a)[1, 2])",
    "options": [
      "2",
      "1",
      "3",
      "4"
    ],
    "correctIndex": 0,
    "explanation": "元の `a` は列優先なので 2行1列目が 2 です。転置行列 `t(a)` の 1行2列目は元の 2行1列目にあたるため 2 になります。"
  },
  {
    "id": 72,
    "category": "structures",
    "rating": 1150,
    "code": "lst <- list(a = 1:3, b = \"R\")\nprint(class(lst[1]))",
    "options": [
      "\"integer\"",
      "\"numeric\"",
      "\"list\"",
      "\"character\""
    ],
    "correctIndex": 2,
    "explanation": "リストに対する単一括弧 `lst[1]` は常に「サブリスト（list型）」を返します。中身の要素そのものを取り出すには二重括弧 `lst[[1]]` を使います。"
  },
  {
    "id": 73,
    "category": "structures",
    "rating": 1050,
    "code": "lst <- list(a = c(10, 20), b = \"R\")\nprint(lst[[1]][2])",
    "options": [
      "10",
      "20",
      "\"R\"",
      "Error"
    ],
    "correctIndex": 1,
    "explanation": "`lst[[1]]` で1番目の要素であるベクトル `c(10, 20)` を取り出し、さらに `[2]` でその2番目の値 20 を取得します。"
  },
  {
    "id": 74,
    "category": "structures",
    "rating": 950,
    "code": "df <- data.frame(x = 1:3, y = 4:6)\nprint(c(nrow(df), length(df)))",
    "options": [
      "c(3, 3)",
      "c(3, 6)",
      "c(2, 3)",
      "c(3, 2)"
    ],
    "correctIndex": 3,
    "explanation": "data.frame の内部実体は「同じ長さのベクトルを束ねたリスト」なので、`nrow(df)` は行数 3、`length(df)` は列数（リスト要素数）の 2 を返します。"
  },
  {
    "id": 75,
    "category": "structures",
    "rating": 950,
    "code": "df <- data.frame(\n  x = c(2, 5, 8),\n  y = c(1, 3, 9)\n)\nprint(sum(df$y[df$x >= 5]))",
    "options": [
      "4",
      "13",
      "12",
      "15"
    ],
    "correctIndex": 2,
    "explanation": "`df$x >= 5` を満たす2行目・3行目の `y`（3 と 9）が抽出され、合計は 12 になります。"
  },
  {
    "id": 76,
    "category": "structures",
    "rating": 1100,
    "code": "a <- c(1, 2)\nb <- c(3, 4)\nm <- rbind(a, b)\nprint(m[2, 1])",
    "options": [
      "3",
      "2",
      "1",
      "4"
    ],
    "correctIndex": 0,
    "explanation": "`rbind()` はベクトルを行（row）として縦に積みます。1行目が (1, 2)、2行目が (3, 4) なので 2行1列目は 3 です。"
  },
  {
    "id": 77,
    "category": "structures",
    "rating": 1150,
    "code": "lst <- list(x = 1:2, y = 3:5)\nprint(length(unlist(lst)))",
    "options": [
      "2",
      "3",
      "5",
      "Error"
    ],
    "correctIndex": 2,
    "explanation": "`unlist()` はリスト構造を平坦化して1つのアトミックベクトル（長さ 2 + 3 = 5）に変換します。"
  },
  {
    "id": 78,
    "category": "structures",
    "rating": 1200,
    "code": "a <- diag(c(2, 5, 7))\nprint(sum(a))",
    "options": [
      "3",
      "14",
      "9",
      "42"
    ],
    "correctIndex": 1,
    "explanation": "ベクトルを `diag()` に渡すと対角成分が 2, 5, 7 で非対角成分がすべて 0 の 3×3 対角行列が作られるため、全要素の和は 14 です。"
  }
]
