import type { SortingFrame } from '../../types'

export function* combsort(arr: number[]): Generator<SortingFrame> {
  const array = [...arr]
  const n = array.length
  let comparisons = 0
  let swaps = 0

  if (n <= 1) {
    yield {
      data: [...array],
      highlights: [],
      narration: n === 0 ? 'Empty array.' : 'Single element — already sorted.',
      meta: { comparisons: 0, swaps: 0 }
    }
    return
  }

  let gap = n
  let sorted = false

  while (!sorted) {
    gap = Math.floor(gap / 1.3)
    if (gap <= 1) {
      gap = 1
      sorted = true
    }

    for (let i = 0; i + gap < n; i++) {
      comparisons++
      yield {
        data: [...array],
        highlights: [i, i + gap],
        narration: `Comparing ${array[i]} at [${i}] with ${array[i + gap]} at [${i + gap}] (gap=${gap}).`,
        meta: { comparisons, swaps }
      }

      if (array[i] > array[i + gap]) {
        const a = array[i]
        const b = array[i + gap]
        array[i] = b
        array[i + gap] = a
        swaps++
        sorted = false
        yield {
          data: [...array],
          highlights: [i, i + gap],
          narration: `Swapped ${a} ↔ ${b} between [${i}] and [${i + gap}].`,
          meta: { comparisons, swaps }
        }
      }
    }
  }

  yield {
    data: [...array],
    highlights: Array.from({ length: n }, (_, i) => i),
    narration: 'Comb Sort complete! Array sorted in ascending order.',
    meta: { comparisons, swaps }
  }
}
