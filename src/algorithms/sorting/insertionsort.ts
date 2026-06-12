import type { SortingFrame } from '../../types'

export function* insertionsort(arr: number[]): Generator<SortingFrame> {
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

  for (let i = 1; i < n; i++) {
    const key = array[i]
    let j = i - 1

    while (j >= 0) {
      comparisons++
      yield {
        data: [...array],
        highlights: [j, j + 1],
        narration: `Comparing key ${key} with ${array[j]} at [${j}].`,
        meta: { comparisons, swaps }
      }

      if (array[j] > key) {
        array[j + 1] = array[j]
        swaps++
        yield {
          data: [...array],
          highlights: [j, j + 1],
          narration: `Shifted ${array[j]} right from [${j}] to [${j + 1}].`,
          meta: { comparisons, swaps }
        }
        j--
      } else {
        break
      }
    }

    array[j + 1] = key
    swaps++
    yield {
      data: [...array],
      highlights: [j + 1],
      narration: `Inserted key ${key} at position [${j + 1}].`,
      meta: { comparisons, swaps }
    }
  }

  yield {
    data: [...array],
    highlights: Array.from({ length: n }, (_, i) => i),
    narration: 'Insertion Sort complete! Array sorted in ascending order.',
    meta: { comparisons, swaps }
  }
}
