import type { QuizQuestion } from '../types/quiz'

export const QUESTIONS_PART_4: QuizQuestion[] = [
  {
    "id": 79,
    "category": "stats_str",
    "rating": 900,
    "code": "x <- c(10, 2, 30, 8)\nprint(median(x))",
    "options": [
      "8",
      "16",
      "12.5",
      "9"
    ],
    "correctIndex": 3,
    "explanation": "昇順に並べると (2, 8, 10, 30) です。要素数が偶数のとき中央値は中央2つの平均 (8 + 10) / 2 = 9 になります。"
  },
  {
    "id": 80,
    "category": "stats_str",
    "rating": 950,
    "code": "x <- c(1, 3, 5)\nprint(var(x))",
    "options": [
      "4",
      "2.67",
      "2",
      "8"
    ],
    "correctIndex": 0,
    "explanation": "Rの `var()` と `sd()` は母分散ではなく「不偏分散（n - 1 で割る）」を計算します。偏差平方和 ((1-3)^2 + 0 + (5-3)^2) = 8 を (3 - 1) = 2 で割り 4 になります。"
  },
  {
    "id": 81,
    "category": "stats_str",
    "rating": 950,
    "code": "x <- c(4, 9, 2, 9, 5)\nprint(which.max(x))",
    "options": [
      "2",
      "9",
      "4",
      "c(2, 4)"
    ],
    "correctIndex": 0,
    "explanation": "`which.max()` は最大値そのものではなく「最大値が最初に現れる位置（インデックス）」を返すため、2番目の `2` が返ります。"
  },
  {
    "id": 82,
    "category": "stats_str",
    "rating": 900,
    "code": "x <- c(2, 5, 8)\nprint(c(any(x > 6), all(x > 1)))",
    "options": [
      "c(TRUE, FALSE)",
      "c(FALSE, TRUE)",
      "c(TRUE, TRUE)",
      "c(1, 3)"
    ],
    "correctIndex": 2,
    "explanation": "`any()` は1つでも条件を満たせば TRUE（8 > 6）、`all()` は全要素が条件を満たせば TRUE（すべて > 1）を返します。"
  },
  {
    "id": 83,
    "category": "stats_str",
    "rating": 950,
    "code": "x <- c(\"B\", \"A\", \"B\", \"C\", \"A\")\nprint(length(unique(x)))",
    "options": [
      "2",
      "Error",
      "5",
      "3"
    ],
    "correctIndex": 3,
    "explanation": "`unique()` は重複を取り除いたベクトル `c(\"B\", \"A\", \"C\")` を返すため、ユニーク要素数は 3 です。"
  },
  {
    "id": 84,
    "category": "stats_str",
    "rating": 850,
    "code": "s <- paste(\"R\", 4, sep = \"-\")\nprint(s)",
    "options": [
      "\"R 4\"",
      "\"R-4\"",
      "\"R4\"",
      "Error"
    ],
    "correctIndex": 1,
    "explanation": "`paste()` は数値を自動的に文字列へ変換し、`sep` で指定した区切り文字 `\"-\"` で連結して `\"R-4\"` を返します（区切りなしは `paste0()`）。"
  },
  {
    "id": 85,
    "category": "stats_str",
    "rating": 1000,
    "code": "s <- paste0(\"Q\", 1:3, collapse = \"/\")\nprint(s)",
    "options": [
      "c(\"Q1\", \"Q2\", \"Q3\")",
      "\"Q/1/2/3\"",
      "\"Q1/Q2/Q3\"",
      "Error"
    ],
    "correctIndex": 2,
    "explanation": "`paste0(\"Q\", 1:3)` で作られた3要素の文字列ベクトルが、`collapse = \"/\"` によって単一の文字列 `\"Q1/Q2/Q3\"` に結合されます。"
  },
  {
    "id": 86,
    "category": "stats_str",
    "rating": 1050,
    "code": "x <- c(\"R\", \"stats\", \"\")\nprint(nchar(x))",
    "options": [
      "c(1, 5, 0)",
      "3",
      "6",
      "c(1, 5, NA)"
    ],
    "correctIndex": 0,
    "explanation": "文字列の長さ（文字数）を調べるには `length()` ではなく `nchar()` を使います（`length(x)` は要素数の 3 を返します）。"
  },
  {
    "id": 87,
    "category": "stats_str",
    "rating": 1000,
    "code": "s <- \"StatQuest\"\nprint(substr(s, 5, 9))",
    "options": [
      "\"tQues\"",
      "\"Quest\"",
      "\"StatQ\"",
      "\"Ques\""
    ],
    "correctIndex": 1,
    "explanation": "`substr(x, start, stop)` も 1始まりかつ終了位置 `stop` を「含む」ため、5文字目の Q から 9文字目の t まで `\"Quest\"` を切り出します。"
  },
  {
    "id": 88,
    "category": "stats_str",
    "rating": 1050,
    "code": "f <- factor(c(\"high\", \"low\", \"mid\"))\nprint(levels(f)[1])",
    "options": [
      "1",
      "\"low\"",
      "\"mid\"",
      "\"high\""
    ],
    "correctIndex": 3,
    "explanation": "`factor()` の水準（levels）は明示指定しない場合、出現順ではなくアルファベット昇順 `c(\"high\", \"low\", \"mid\")` で設定されます。"
  },
  {
    "id": 89,
    "category": "stats_str",
    "rating": 1350,
    "code": "f <- factor(c(\"10\", \"20\", \"30\"))\nprint(as.numeric(f)[2])",
    "options": [
      "20",
      "10",
      "NA",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "Rの有名な落とし穴です！factor に直接 `as.numeric()` を適用するとラベルの数値ではなく「内部の整数水準コード（1, 2, 3）」が返ります。20 を得るには `as.numeric(as.character(f))` とします。"
  },
  {
    "id": 90,
    "category": "stats_str",
    "rating": 1150,
    "code": "print(round(c(2.5, 3.5)))",
    "options": [
      "c(3, 4)",
      "c(2, 4)",
      "c(2, 3)",
      "c(3, 3)"
    ],
    "correctIndex": 1,
    "explanation": "Rの `round()` は IEC 60559 規格の「偶数丸め（round to even / 銀行丸め）」を採用しているため、ちょうど `.5` のときは最も近い偶数（2 と 4）に丸められます。"
  },
  {
    "id": 91,
    "category": "functional",
    "rating": 1050,
    "code": "x <- list(a = 1:3, b = 4:5)\nprint(unname(sapply(x, length)))",
    "options": [
      "c(3, 2)",
      "2",
      "list(3, 2)",
      "5"
    ],
    "correctIndex": 0,
    "explanation": "`sapply()` はリストの各要素に関数を適用し、結果を可能な限りシンプルなベクトル `c(3, 2)` に簡約（simplify）して返します。"
  },
  {
    "id": 92,
    "category": "functional",
    "rating": 1050,
    "code": "x <- 1:3\nres <- lapply(x, function(v) v^2)\nprint(class(res))",
    "options": [
      "\"numeric\"",
      "\"integer\"",
      "\"list\"",
      "\"matrix\""
    ],
    "correctIndex": 2,
    "explanation": "`lapply()` の先頭の `l` は list を意味し、入力がベクトルであっても結果の型は常に `\"list\"` になります。"
  },
  {
    "id": 93,
    "category": "functional",
    "rating": 1150,
    "code": "m <- matrix(1:6, nrow = 2)\nprint(apply(m, 1, sum))",
    "options": [
      "c(3, 7, 11)",
      "c(9, 12)",
      "21",
      "c(6, 15)"
    ],
    "correctIndex": 1,
    "explanation": "`apply(m, 1, sum)` の `MARGIN = 1` は「行ごとの集計」を意味します。列優先で1行目は (1, 3, 5) → 9、2行目は (2, 4, 6) → 12 です（`MARGIN = 2` なら列ごと）。"
  },
  {
    "id": 94,
    "category": "functional",
    "rating": 1150,
    "code": "m <- matrix(1:6, nrow = 2)\nprint(apply(m, 2, max))",
    "options": [
      "c(5, 6)",
      "6",
      "c(3, 6)",
      "c(2, 4, 6)"
    ],
    "correctIndex": 3,
    "explanation": "`MARGIN = 2` は「列ごとの集計」です。各列 (1,2), (3,4), (5,6) の最大値を求めるため `c(2, 4, 6)` が返ります。"
  },
  {
    "id": 95,
    "category": "functional",
    "rating": 1000,
    "code": "res <- c(4, 9, 16) |>\n  sqrt() |>\n  sum()\nprint(res)",
    "options": [
      "29",
      "5.39",
      "9",
      "Error"
    ],
    "correctIndex": 2,
    "explanation": "R 4.1 以降のネイティブパイプ演算子 `|>` は左辺の結果を右辺の関数の第1引数へ渡します。`sqrt(c(4, 9, 16))` = `c(2, 3, 4)` の合計で 9 です。"
  },
  {
    "id": 96,
    "category": "functional",
    "rating": 1200,
    "code": "x <- c(30, 10, 20)\nprint(order(x))",
    "options": [
      "c(2, 3, 1)",
      "c(10, 20, 30)",
      "c(3, 1, 2)",
      "10"
    ],
    "correctIndex": 0,
    "explanation": "`sort(x)` は値自体を並べ替えますが、`order(x)` は「昇順にするために並べるべき元のインデックス順」を返します。最小の10(2番目)→20(3番目)→30(1番目) で `c(2, 3, 1)` です。"
  },
  {
    "id": 97,
    "category": "functional",
    "rating": 1000,
    "code": "a <- c(\"R\", \"Py\", \"Go\")\nb <- c(\"Go\", \"C\", \"R\")\nprint(sum(a %in% b))",
    "options": [
      "1",
      "3",
      "2",
      "TRUE"
    ],
    "correctIndex": 2,
    "explanation": "`a %in% b` は `a` の各要素が `b` に含まれるかを判定して `c(TRUE, FALSE, TRUE)` を返すため、合計は 2 です。"
  },
  {
    "id": 98,
    "category": "functional",
    "rating": 1150,
    "code": "a <- c(1, 2, 2, 3)\nb <- c(2, 4)\nprint(setdiff(a, b))",
    "options": [
      "c(1, 3, 4)",
      "c(1, 3)",
      "c(1, 2, 3)",
      "2"
    ],
    "correctIndex": 1,
    "explanation": "集合演算 `setdiff(a, b)` は重複を除いた上で、`a` に含まれ `b` に含まれない要素 `c(1, 3)` を返します。"
  },
  {
    "id": 99,
    "category": "functional",
    "rating": 1150,
    "code": "v <- c(3, 5, 10, 18)\nprint(diff(v))",
    "options": [
      "c(-2, -5, -8)",
      "15",
      "c(3, 2, 5, 8)",
      "c(2, 5, 8)"
    ],
    "correctIndex": 3,
    "explanation": "`diff(v)` は隣り合う要素の階差 `v[i+1] - v[i]` を計算し、元の長さより 1 短いベクトル `c(2, 5, 8)` を返します。"
  },
  {
    "id": 100,
    "category": "functional",
    "rating": 1200,
    "code": "vals <- c(10, 20, 30, 40)\ngrp <- c(\"A\", \"B\", \"A\", \"B\")\nres <- tapply(vals, grp, mean)\nprint(unname(res[\"A\"]))",
    "options": [
      "20",
      "15",
      "25",
      "30"
    ],
    "correctIndex": 0,
    "explanation": "`tapply()` はグループ変数ごとに集計関数を適用します。グループ `\"A\"` の要素は 10 と 30 なので、その平均 20 が返ります。"
  }
]
