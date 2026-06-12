import type { DPFrame } from '../../types'

export function* longestCommonSubsequence(
  str1: string,
  str2: string,
): Generator<DPFrame> {
  const m = str1.length
  const n = str2.length
  const table: { value: string; highlight: boolean }[][] = []
  const rowLabels: string[] = ['']
  const colLabels: string[] = ['']

  for (const ch of str1) {
    rowLabels.push(ch)
  }
  for (const ch of str2) {
    colLabels.push(ch)
  }

  for (let i = 0; i <= m; i++) {
    const row: { value: string; highlight: boolean }[] = []
    for (let j = 0; j <= n; j++) {
      row.push({ value: '0', highlight: false })
    }
    table.push(row)
  }

  yield {
    table: table.map(r => r.map(c => ({ ...c }))),
    rowLabels,
    colLabels,
    result: null,
    narration: `Starting LCS of "${str1}" and "${str2}". Building DP table.`,
  }

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (str1[i - 1] === str2[j - 1]) {
        const prevVal = parseInt(table[i - 1][j - 1].value, 10)
        const val = prevVal + 1
        table[i][j] = { value: String(val), highlight: true }
        yield {
          table: table.map(r => r.map(c => ({ ...c }))),
          rowLabels,
          colLabels,
          result: null,
          narration: `Match at (${i},${j}): '${str1[i - 1]}' = '${str2[j - 1]}'. LCS = ${val}.`,
        }
      } else {
        const top = parseInt(table[i - 1][j].value, 10)
        const left = parseInt(table[i][j - 1].value, 10)
        const val = Math.max(top, left)
        table[i][j] = { value: String(val), highlight: true }
        yield {
          table: table.map(r => r.map(c => ({ ...c }))),
          rowLabels,
          colLabels,
          result: null,
          narration: `Mismatch at (${i},${j}): '${str1[i - 1]}' vs '${str2[j - 1]}'. LCS = max(${top},${left}) = ${val}.`,
        }
      }
      table[i][j].highlight = false
    }
  }

  const result = table[m][n].value
  yield {
    table: table.map(r => r.map(c => ({ ...c }))),
    rowLabels,
    colLabels,
    result: `LCS length = ${result}`,
    narration: `LCS complete! Length = ${result}. Time: O(mn), Space: O(mn).`,
  }
}