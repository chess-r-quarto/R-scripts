import type { QuizQuestion } from '../types/quiz'

export const QUESTIONS_PART_2: QuizQuestion[] = [
  {
    "id": 29,
    "category": "types",
    "rating": 900,
    "code": "x <- c(1, 2, \"3\")\nprint(class(x))",
    "options": [
      "\"numeric\"",
      "Error",
      "\"list\"",
      "\"character\""
    ],
    "correctIndex": 3,
    "explanation": "アトミックベクトルは単一の型しか持てないため、文字列が含まれると全要素が最も柔軟な `\"character\"` 型へ自動変換（強制）されます。"
  },
  {
    "id": 30,
    "category": "types",
    "rating": 950,
    "code": "x <- c(TRUE, FALSE, 2)\nprint(x)",
    "options": [
      "c(TRUE, FALSE, TRUE)",
      "c(1, 0, 2)",
      "Error",
      "c(\"TRUE\", \"2\")"
    ],
    "correctIndex": 1,
    "explanation": "型強制の階層（logical < integer < double < character）により、TRUE は 1、FALSE は 0 の数値に変換されます。"
  },
  {
    "id": 31,
    "category": "types",
    "rating": 1100,
    "code": "x <- 42\ny <- 42L\nprint(c(typeof(x), typeof(y)))",
    "options": [
      "c(\"double\", \"integer\")",
      "c(\"integer\", \"integer\")",
      "c(\"numeric\", \"long\")",
      "c(\"float\", \"int\")"
    ],
    "correctIndex": 0,
    "explanation": "Rの数値リテラル `42` はデフォルトで倍精度浮動小数点 `\"double\"` です。整数型 `\"integer\"` にするには末尾に `L` を付けます。"
  },
  {
    "id": 32,
    "category": "types",
    "rating": 1050,
    "code": "x <- 1:5\nprint(typeof(x))",
    "options": [
      "\"double\"",
      "\"numeric\"",
      "\"integer\"",
      "\"list\""
    ],
    "correctIndex": 2,
    "explanation": "整数同士のコロン演算子 `1:5` は `\"double\"` ではなく `\"integer\"` 型のベクトルを生成します。"
  },
  {
    "id": 33,
    "category": "types",
    "rating": 950,
    "code": "x <- c(TRUE, TRUE, FALSE, TRUE)\nprint(sum(x))",
    "options": [
      "Error",
      "3",
      "TRUE",
      "4"
    ],
    "correctIndex": 1,
    "explanation": "sum() に論理ベクトルを渡すと TRUE=1, FALSE=0 として合計されるため、TRUE の個数（3）を数える定番イディオムになります。"
  },
  {
    "id": 34,
    "category": "types",
    "rating": 1000,
    "code": "x <- c(TRUE, FALSE, FALSE, FALSE)\nprint(mean(x))",
    "options": [
      "Error",
      "0.5",
      "1",
      "0.25"
    ],
    "correctIndex": 3,
    "explanation": "mean() に論理ベクトルを渡すと TRUE の割合（比率）を計算できます。4要素中1つが TRUE なので 1/4 = 0.25 です。"
  },
  {
    "id": 35,
    "category": "types",
    "rating": 1050,
    "code": "x <- as.logical(c(0, 1, -5, 0))\nprint(sum(x))",
    "options": [
      "1",
      "3",
      "2",
      "Error"
    ],
    "correctIndex": 2,
    "explanation": "数値を論理型に変換すると `0` だけが FALSE になり、負の数を含む 0 以外の数値（1 と -5）はすべて TRUE になります。"
  },
  {
    "id": 36,
    "category": "types",
    "rating": 1150,
    "code": "x <- as.numeric(\"abc\")\nprint(x)",
    "options": [
      "NA",
      "NULL",
      "0",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "数値として解釈できない文字列を as.numeric() に渡すと、警告を出した上で欠損値 `NA`（NA_real_）を返します。"
  },
  {
    "id": 37,
    "category": "types",
    "rating": 1150,
    "code": "print(is.integer(3) && is.numeric(3L))",
    "options": [
      "TRUE",
      "NA",
      "FALSE",
      "Error"
    ],
    "correctIndex": 2,
    "explanation": "`3` は double 型なので `is.integer(3)` は FALSE です（一方 `is.numeric()` は integer と double の両方で TRUE になります）。"
  },
  {
    "id": 38,
    "category": "types",
    "rating": 1200,
    "code": "print(\"10\" > \"2\")",
    "options": [
      "TRUE",
      "FALSE",
      "NA",
      "Error"
    ],
    "correctIndex": 1,
    "explanation": "文字列同士の大小比較は辞書順（先頭文字コード順）で行われます。`\"1\"` は `\"2\"` より小さいため `\"10\" > \"2\"` は FALSE です。"
  },
  {
    "id": 39,
    "category": "types",
    "rating": 1250,
    "code": "print(10 == \"10\")",
    "options": [
      "Error",
      "FALSE",
      "NA",
      "TRUE"
    ],
    "correctIndex": 3,
    "explanation": "比較演算子 `==` で異なるアトミック型を比較すると共通の上位型（ここでは文字列 `\"10\"`）に暗黙変換されるため TRUE になります。厳密比較には identical() を使います。"
  },
  {
    "id": 40,
    "category": "types",
    "rating": 1250,
    "code": "print(identical(1, 1L))",
    "options": [
      "FALSE",
      "TRUE",
      "NA",
      "Error"
    ],
    "correctIndex": 0,
    "explanation": "`1 == 1L` は TRUE ですが、`identical()` は内部表現の型まで厳密に比較するため、double の `1` と integer の `1L` は FALSE になります。"
  },
  {
    "id": 41,
    "category": "special",
    "rating": 850,
    "code": "x <- c(10, NA, 20)\nprint(sum(x))",
    "options": [
      "NA",
      "15",
      "30",
      "0"
    ],
    "correctIndex": 0,
    "explanation": "Rでは未知の値 NA を含む計算の結果も原則として未知（NA）になります。NA を除外するには `na.rm = TRUE` を指定します。"
  },
  {
    "id": 42,
    "category": "special",
    "rating": 850,
    "code": "x <- c(10, NA, 20)\nprint(mean(x, na.rm = TRUE))",
    "options": [
      "10",
      "30",
      "15",
      "NA"
    ],
    "correctIndex": 2,
    "explanation": "`na.rm = TRUE` は NA を取り除いてから平均を計算するため、(10 + 20) / 2 = 15 となります（分母も 3 ではなく 2 になります）。"
  },
  {
    "id": 43,
    "category": "special",
    "rating": 1050,
    "code": "x <- NA\nprint(x == NA)",
    "options": [
      "TRUE",
      "FALSE",
      "Error",
      "NA"
    ],
    "correctIndex": 3,
    "explanation": "「不明な値と不明な値が等しいか」も不明なため、`x == NA` は TRUE ではなく `NA` を返します。欠損判定には必ず `is.na(x)` を使います。"
  },
  {
    "id": 44,
    "category": "special",
    "rating": 1250,
    "code": "a <- NA | TRUE\nb <- NA & FALSE\nprint(c(a, b))",
    "options": [
      "c(NA, NA)",
      "c(TRUE, FALSE)",
      "c(TRUE, NA)",
      "c(NA, FALSE)"
    ],
    "correctIndex": 1,
    "explanation": "Rの三値論理では、NA が TRUE/FALSE どちらであっても結果が確定する場合に値が得られます。`何か OR TRUE` は常に TRUE、`何か AND FALSE` は常に FALSE です。"
  },
  {
    "id": 45,
    "category": "special",
    "rating": 1150,
    "code": "x <- c(1, NULL, 2, NA)\nprint(length(x))",
    "options": [
      "2",
      "4",
      "3",
      "Error"
    ],
    "correctIndex": 2,
    "explanation": "`NULL` は「要素が存在しないこと」を表すためベクトル結合時に消えますが、`NA` は「欠損という1つの要素」として残るため長さは 3 です。"
  },
  {
    "id": 46,
    "category": "special",
    "rating": 1050,
    "code": "x <- 0 / 0\ny <- 1 / 0\nprint(c(x, y))",
    "options": [
      "c(NaN, Inf)",
      "c(NA, NA)",
      "Error",
      "c(0, Inf)"
    ],
    "correctIndex": 0,
    "explanation": "Rではゼロ除算はエラーにならず、`0 / 0` は不定形 `NaN`（Not a Number）、正の数のゼロ除算 `1 / 0` は正の無限大 `Inf` を返します。"
  },
  {
    "id": 47,
    "category": "special",
    "rating": 1200,
    "code": "print(c(is.na(NaN), is.nan(NA)))",
    "options": [
      "c(TRUE, TRUE)",
      "c(TRUE, FALSE)",
      "c(FALSE, FALSE)",
      "c(FALSE, TRUE)"
    ],
    "correctIndex": 1,
    "explanation": "Rでは `NaN` は広義の欠損値に含まれるため `is.na(NaN)` は TRUE ですが、通常の欠損 `NA` は数値不定ではないため `is.nan(NA)` は FALSE です。"
  },
  {
    "id": 48,
    "category": "special",
    "rating": 1300,
    "code": "v <- c(10, NA, 30)\nprint(v[v > 15])",
    "options": [
      "30",
      "Error",
      "NA",
      "c(NA, 30)"
    ],
    "correctIndex": 3,
    "explanation": "超重要トラップです！`v > 15` は `c(FALSE, NA, TRUE)` となり、`[` 抽出は NA の位置も NA として残すため `c(NA, 30)` になります（除外したい場合は `which(v > 15)` 等を使います）。"
  },
  {
    "id": 49,
    "category": "special",
    "rating": 1150,
    "code": "v <- c(10, NA, 30)\nprint(v[which(v > 15)])",
    "options": [
      "NA",
      "c(NA, 30)",
      "3",
      "30"
    ],
    "correctIndex": 3,
    "explanation": "`which()` は結果が TRUE のインデックス（ここでは 3）のみを返し FALSE と NA を落とすため、`v[which(v > 15)]` はクリーンに `30` だけを返します。"
  },
  {
    "id": 50,
    "category": "special",
    "rating": 1000,
    "code": "print(c(length(NULL), length(NA)))",
    "options": [
      "c(0, 0)",
      "c(0, 1)",
      "c(1, 1)",
      "c(NA, 1)"
    ],
    "correctIndex": 1,
    "explanation": "`NULL` は空オブジェクトで長さ 0 ですが、`NA` は長さ 1 の論理型ベクトル（欠損値1個）なので長さ 1 です。"
  },
  {
    "id": 51,
    "category": "special",
    "rating": 1100,
    "code": "x <- c(1, Inf, -Inf, NaN)\nprint(sum(is.finite(x)))",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctIndex": 0,
    "explanation": "`is.finite()` は NA, NaN, Inf, -Inf のすべてに対して FALSE を返すため、有限値である `1` の1つだけが TRUE になります。"
  },
  {
    "id": 52,
    "category": "special",
    "rating": 1050,
    "code": "x <- c(5, NA, 2, NA, 9)\nprint(sum(!is.na(x)))",
    "options": [
      "2",
      "5",
      "3",
      "16"
    ],
    "correctIndex": 2,
    "explanation": "`!is.na(x)` は欠損でない有効な要素に対して TRUE となるため、その合計は非欠損データの件数（3）を返します。"
  }
]
