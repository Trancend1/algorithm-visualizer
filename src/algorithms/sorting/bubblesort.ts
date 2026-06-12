import type { SortingFrame } from '../../types'

export function* bubblesort(arr: number[]): Generator<SortingFrame> {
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

  yield {
    data: [...array],
    highlights: Array.from({ length: n }, (_, i) => i),
    narration: `Starting Bubble Sort on ${n} elements.`,
    meta: { comparisons: 0, swaps: 0 }
  }

  for (let i = 0; i < n - 1; i++) {
    let swapped = false

    for (let j = 0; j < n - 1 - i; j++) {
      comparisons++

      yield {
        data: [...array],
        highlights: [j, j + 1],
        narration: `Comparing ${array[j]} at [${j}] with ${array[j + 1]} at [${j + 1}].`,
        meta: { comparisons, swaps }
      }

      if (array[j] > array[j + 1]) {
        [array[j], array[j + 1]] = [array[j + 1], array[j]]
        swaps++
        swapped = true

        yield {
          data: [...array],
          highlights: [j, j + 1],
          narration: `Swapped ${array[j]} at [${j}] with ${array[j + 1]} at [${j + 1}].`,
          meta: { comparisons, swaps }
        }
      }
    }

    yield {
      data: [...array],
      highlights: [n - 1 - i],
      narration: `Pass ${i + 1} complete — element ${array[n - 1 - i]} at [${n - 1 - i}] is in its final position.`,
      meta: { comparisons, swaps }
    }

    if (!swapped) {
      yield {
        data: [...array],
        highlights: Array.from({ length: n }, (_, i) => i),
        narration: `Early termination — no swaps in pass ${i + 1}, array is already sorted.`,
        meta: { comparisons, swaps }
      }
      return
    }
  }

  yield {
    data: [...array],
    highlights: Array.from({ length: n }, (_, i) => i),
    narration: 'Bubble Sort complete! Array sorted in ascending order.',
    meta: { comparisons, swaps }
  }
}
