import type { SortingFrame } from '../../types'

export function* countingsort(arr: number[]): Generator<SortingFrame> {
  const array = [...arr]
  const n = array.length
  let comparisons = 0
  let swaps = 0

  if (n <= 1) {
    yield {
      data: [...array],
      highlights: [],
      narration: n === 0 ? 'Empty array.' : 'Single element — already sorted.',
      meta: { comparisons: 0, swaps: 0 },
    }
    return
  }

  const min = Math.min(...array)
  const max = Math.max(...array)
  const range = max - min + 1

  yield {
    data: [...array],
    highlights: Array.from({ length: n }, (_, i) => i),
    narration: `Counting Sort started. Range: ${min} to ${max}, ${range} possible values.`,
    meta: { comparisons, swaps },
  }

  const count = new Array(range).fill(0)

  for (let i = 0; i < n; i++) {
    const val = array[i]
    count[val - min]++
    swaps++
    yield {
      data: [...array],
      highlights: [i],
      narration: `Counted value ${val}, frequency now ${count[val - min]}.`,
      meta: { comparisons, swaps },
    }
  }

  yield {
    data: [...array],
    highlights: [],
    narration: `Count array built: [${count.join(', ')}]. Computing prefix sums for stable placement.`,
    meta: { comparisons, swaps },
  }

  for (let i = 1; i < count.length; i++) {
    count[i] += count[i - 1]
    comparisons++
  }

  yield {
    data: [...array],
    highlights: [],
    narration: `Prefix sums: [${count.join(', ')}]. Placing elements in sorted order.`,
    meta: { comparisons, swaps },
  }

  const output = new Array(n)

  for (let i = n - 1; i >= 0; i--) {
    const val = array[i]
    const pos = count[val - min] - 1
    output[pos] = val
    count[val - min]--
    swaps++
    yield {
      data: [...output],
      highlights: [pos],
      narration: `Placed ${val} at sorted position [${pos}].`,
      meta: { comparisons, swaps },
    }
  }

  for (let i = 0; i < n; i++) {
    array[i] = output[i]
  }

  yield {
    data: [...array],
    highlights: Array.from({ length: n }, (_, i) => i),
    narration: 'Counting Sort complete. Array sorted in ascending order.',
    meta: { comparisons, swaps },
  }
}
