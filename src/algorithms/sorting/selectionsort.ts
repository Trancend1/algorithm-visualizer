import type { SortingFrame } from '../../types'

export function* selectionsort(arr: number[]): Generator<SortingFrame> {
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
    narration: `Starting Selection Sort on ${n} elements.`,
    meta: { comparisons: 0, swaps: 0 }
  }

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i

    yield {
      data: [...array],
      highlights: [i],
      narration: `Pass ${i + 1}: assuming element ${array[i]} at [${i}] is the minimum.`,
      meta: { comparisons, swaps }
    }

    for (let j = i + 1; j < n; j++) {
      comparisons++

      yield {
        data: [...array],
        highlights: [j, minIdx],
        narration: `Comparing ${array[j]} at [${j}] with current minimum ${array[minIdx]} at [${minIdx}].`,
        meta: { comparisons, swaps }
      }

      if (array[j] < array[minIdx]) {
        minIdx = j

        yield {
          data: [...array],
          highlights: [minIdx],
          narration: `New minimum found: ${array[minIdx]} at [${minIdx}].`,
          meta: { comparisons, swaps }
        }
      }
    }

    if (minIdx !== i) {
      const minVal = array[minIdx]

      ;[array[i], array[minIdx]] = [array[minIdx], array[i]]
      swaps++

      yield {
        data: [...array],
        highlights: [i, minIdx],
        narration: `Swapped minimum ${minVal} from [${minIdx}] to position [${i}].`,
        meta: { comparisons, swaps }
      }
    }

    yield {
      data: [...array],
      highlights: Array.from({ length: n }, (_, i) => i),
      narration: 'Selection Sort complete! Array sorted in ascending order.',
      meta: { comparisons, swaps }
    }
  }
}
