import type { DPFrame } from '../../types'
export function* fibonacciDP(n: number): Generator<DPFrame> { const table: { value: string; highlight: boolean }[][] = []
const rowLabels: string[] = []
const colLabels: string[] = Array.from({ length: n + 1 }, (_, i) => `F(${i}`)
for (let i = 0; i <= n; i++) { const row: { value: string; highlight: boolean }[] = []
for (let j = 0; j <= n; j++) { row.push({ value: '', highlight: false }) }
table.push(row)
rowLabels.push(`i=${i}`) }
yield { table: table.map(r => r.map(c => ({ ...c }))), rowLabels, colLabels, result: null, narration: `Starting
Fibonacci
DP
for F(${n}. Building
table
bottom-up.` }
table[0][0] = { value: '0', highlight: false }
table[1][1] = { value: '1', highlight: false }
yield { table: table.map(r => r.map(c => ({ ...c }))), rowLabels, colLabels, result: null, narration: `Base
cases: F(0)=0, F(1)=1` }
for (let i = 2; i <= n; i++) { const val = (i - 2) + (i - 1)
table[i][i] = { value: `F(${i - 2}+F(${i - 1}`, highlight: true }
yield { table: table.map(r => r.map(c => ({ ...c }))), rowLabels, colLabels, result: null, narration: `Computing
F(${i} = F(${i - 2} + F(${i - 1}` }
table[i][i] = { value: String(val), highlight: true } }
yield { table: table.map(r => r.map(c => ({ ...c }))), rowLabels, colLabels, result: `F(${n} = ${n}`, narration: `Fibonacci
DP
complete! F(${n} = ${n}. Time: O(n), Space: O(n).` }}