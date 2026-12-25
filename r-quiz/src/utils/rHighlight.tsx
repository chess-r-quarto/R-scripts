import React from 'react'

type TokenType =
  | 'comment'
  | 'string'
  | 'keyword'
  | 'constant'
  | 'number'
  | 'func'
  | 'operator'
  | 'ident'
  | 'punct'
  | 'plain'

interface Token {
  type: TokenType
  value: string
}

const KEYWORDS = new Set([
  'for',
  'in',
  'while',
  'repeat',
  'if',
  'else',
  'next',
  'break',
  'function',
  'return',
])

const CONSTANTS = new Set([
  'TRUE',
  'FALSE',
  'T',
  'F',
  'NA',
  'NA_integer_',
  'NA_real_',
  'NA_character_',
  'NaN',
  'NULL',
  'Inf',
])

const TOKEN_REGEX =
  /(#.*$)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\b\d+(?:\.\d+)?L?\b)|(%[^%\s]+%|<-|<<-|->|\|>|==|!=|<=|>=|&&|\|\||\.\.\.|[+\-*/^:&|!~$=<>])|(\b[A-Za-z.][A-Za-z0-9._]*\b)|([()[\]{},;])|(\s+)|(.)/gm

function tokenizeRLine(line: string): Token[] {
  const tokens: Token[] = []
  TOKEN_REGEX.lastIndex = 0
  const rawMatches: Array<{ text: string; group: number; index: number }> = []

  let match: RegExpExecArray | null
  while ((match = TOKEN_REGEX.exec(line)) !== null) {
    let group = 8
    for (let g = 1; g <= 8; g++) {
      if (match[g] !== undefined) {
        group = g
        break
      }
    }
    rawMatches.push({ text: match[0], group, index: match.index })
  }

  for (let i = 0; i < rawMatches.length; i++) {
    const cur = rawMatches[i]
    let type: TokenType = 'plain'

    if (cur.group === 1) {
      type = 'comment'
    } else if (cur.group === 2) {
      type = 'string'
    } else if (cur.group === 3) {
      type = 'number'
    } else if (cur.group === 4) {
      type = 'operator'
    } else if (cur.group === 5) {
      if (KEYWORDS.has(cur.text)) {
        type = 'keyword'
      } else if (CONSTANTS.has(cur.text)) {
        type = 'constant'
      } else {
        // Check if followed by '(' ignoring whitespace
        let nextIdx = i + 1
        while (nextIdx < rawMatches.length && rawMatches[nextIdx].group === 7) {
          nextIdx++
        }
        if (nextIdx < rawMatches.length && rawMatches[nextIdx].text === '(') {
          type = 'func'
        } else {
          type = 'ident'
        }
      }
    } else if (cur.group === 6) {
      type = 'punct'
    } else {
      type = 'plain'
    }

    tokens.push({ type, value: cur.text })
  }

  return tokens
}

export const HighlightedRCode: React.FC<{ code: string }> = ({ code }) => {
  const lines = code.split('\n')

  return (
    <pre className="r-code-pre" aria-label="R code snippet">
      <code className="r-code-block">
        {lines.map((line, lineIdx) => {
          const tokens = tokenizeRLine(line)
          return (
            <span className="r-code-line" key={lineIdx}>
              <span className="r-line-num" aria-hidden="true">
                {lineIdx + 1}
              </span>
              <span className="r-line-content">
                {tokens.length === 0 ? (
                  '\u00A0'
                ) : (
                  tokens.map((tok, tokIdx) => (
                    <span key={tokIdx} className={`r-tok r-tok-${tok.type}`}>
                      {tok.value}
                    </span>
                  ))
                )}
              </span>
            </span>
          )
        })}
      </code>
    </pre>
  )
}
