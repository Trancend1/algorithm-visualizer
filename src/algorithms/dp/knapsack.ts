import type { DPFrame } from '../../types'

export function* knapsack(weights: number[], values: number[], capacity: number): Generator<DPFrame> {
  const n = values.length
  const rows = n + 1
  const cols = capacity + 1
  const table: { value: string; highlight: boolean }[][] = []
  const rowLabels: string[] = ['0']
  const colLabels: string[] = Array.from({ length: cols }, (_, i) => String(i))
  const chosen: boolean[][] = []

  for (let i = 1; i <= n; i++) {
    rowLabels.push(`Item ${i}`)
  }

  for (let i = 0; i < rows; i++) {
    const row: { value: string; highlight: boolean }[] = []
    const chRow: boolean[] = []
    for (let w = 0; w < cols; w++) {
      row.push({ value: '0', highlight: false })
      chRow.push(false)
    }
    table.push(row)
    chosen.push(chRow)
  }

  yield {
    table: table.map(r => r.map(c => ({ ...c }))),
    rowLabels,
    colLabels,
    result: null,
    narration: `Starting 0/1 Knapsack with ${n} items, capacity ${capacity}.`,
  }

  for (let i = 1; i <= n; i++) {
    const wi = weights[i - 1]
    const vi = values[i - 1]
    for (let w = 1; w <= capacity; w++) {
      if (wi <= w) {
        const include = vi + parseInt(table[i - 1][w - wi].value, 10)
        const exclude = parseInt(table[i - 1][w].value, 10)
        if (include >= exclude) {
          table[i][w] = { value: String(include), highlight: true }
          chosen[i][w] = true
          yield {
            table: table.map(r => r.map(c => ({ ...c }))),
            rowLabels,
            colLabels,
            result: null,
            narration: `Item ${i} (w=${wi},v=${vi}) cap=${w}: take. value = ${include}.`,
          }
        } else {
          table[i][w] = { value: String(exclude), highlight: true }
          chosen[i][w] = false
          yield {
            table: table.map(r => r.map(c => ({ ...c }))),
            rowLabels,
            colLabels,
            result: null,
            narration: `Item ${i} (w=${wi},v=${vi}) cap=${w}: skip. value = ${exclude}.`,
          }
        }
      } else {
        const exclude = table[i - 1][w].value
        table[i][w] = { value: exclude, highlight: true }
        chosen[i][w] = false
        yield {
          table: table.map(r => r.map(c => ({ ...c }))),
          rowLabels,
          colLabels,
          result: null,
          narration: `Item ${i} (w=${wi}) > cap=${w}, skip. value = ${exclude}.`,
        }
      }
      table[i][w].highlight = false
    }
  }

  let rem = capacity
  const taken: number[] = []
  for (let i = n; i > 0; i--) {
    if (chosen[i][rem]) {
      taken.push(i)
      rem -= weights[i - 1]
    }
  }
  taken.reverse()

  const maxVal = table[n][capacity].value
  const result = `Max value = ${maxVal}. Items: [${taken.join(', ')}].`

  yield {
    table: table.map(r => r.map(c => ({ ...c }))),
    rowLabels,
    colLabels,
    result,
    narration: `Knapsack complete! ${result} Time: O(n*W), Space: O(n*W).`,
  }
}
