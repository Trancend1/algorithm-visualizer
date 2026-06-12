import type { DPFrame } from '../../types'

export function* coinchange(coins: number[], amount: number): Generator<DPFrame> {
  const INF = 1e9
  const rows = coins.length + 1
  const cols = amount + 1
  const table: { value: string; highlight: boolean }[][] = []
  const rowLabels: string[] = ['0']
  const colLabels: string[] = Array.from({ length: cols }, (_, i) => String(i))
  const chosen: (number | null)[][] = []

  for (let i = 1; i <= coins.length; i++) {
    rowLabels.push(`Coin ${coins[i - 1]}`)
  }

  for (let i = 0; i < rows; i++) {
    const row: { value: string; highlight: boolean }[] = []
    const chRow: (number | null)[] = []
    for (let w = 0; w < cols; w++) {
      if (w === 0) {
        row.push({ value: '0', highlight: false })
        chRow.push(null)
      } else if (i === 0) {
        row.push({ value: '\u221E', highlight: false })
        chRow.push(null)
      } else {
        row.push({ value: '0', highlight: false })
        chRow.push(null)
      }
    }
    table.push(row)
    chosen.push(chRow)
  }

  yield {
    table: table.map(r => r.map(c => ({ ...c }))),
    rowLabels,
    colLabels,
    result: null,
    narration: `Starting Coin Change with coins [${coins}], amount = ${amount}.`,
  }

  for (let i = 1; i < rows; i++) {
    const coin = coins[i - 1]
    for (let w = 1; w < cols; w++) {
      if (coin <= w) {
        const includeVal = table[i][w - coin].value
        const include = includeVal === '\u221E' ? INF : 1 + parseInt(includeVal, 10)
        const excludeVal = table[i - 1][w].value
        const exclude = excludeVal === '\u221E' ? INF : parseInt(excludeVal, 10)
        if (include <= exclude) {
          const best = include
          table[i][w] = { value: best >= INF ? '\u221E' : String(best), highlight: true }
          chosen[i][w] = coin
          yield {
            table: table.map(r => r.map(c => ({ ...c }))),
            rowLabels,
            colLabels,
            result: null,
            narration: `Coin ${coin} for ${w}: inc ${include} <= exc ${exclude}, take. best = ${best >= INF ? '\u221E' : String(best)}.`,
          }
        } else {
          const best = exclude
          table[i][w] = { value: best >= INF ? '\u221E' : String(best), highlight: true }
          chosen[i][w] = null
          yield {
            table: table.map(r => r.map(c => ({ ...c }))),
            rowLabels,
            colLabels,
            result: null,
            narration: `Coin ${coin} for ${w}: inc ${include} > exc ${exclude}, skip. best = ${best >= INF ? '\u221E' : String(best)}.`,
          }
        }
      } else {
        const above = table[i - 1][w].value
        table[i][w] = { value: above, highlight: true }
        chosen[i][w] = null
        yield {
          table: table.map(r => r.map(c => ({ ...c }))),
          rowLabels,
          colLabels,
          result: null,
          narration: `Coin ${coin} > ${w}, carry ${above}.`,
        }
      }
      table[i][w].highlight = false
    }
  }

  const finalVal = table[coins.length][amount].value
  let result: string
  if (finalVal === '\u221E') {
    result = 'Impossible'
  } else {
    let rem = amount
    const used: number[] = []
    let i = coins.length
    while (i > 0 && rem > 0) {
      const c = chosen[i][rem]
      if (c !== null) {
        used.push(c)
        rem -= c
      } else {
        i--
      }
    }
    result = `Min coins = ${finalVal}. Coins: [${used.join(', ')}].`
  }

  yield {
    table: table.map(r => r.map(c => ({ ...c }))),
    rowLabels,
    colLabels,
    result,
    narration: `Coin Change complete! ${result} Time: O(n*A), Space: O(n*A).`,
  }
}
