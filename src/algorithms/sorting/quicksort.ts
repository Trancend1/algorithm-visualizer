import type { SortingFrame, HighlightType } from '../../types'

function* partition(
  arr: number[],
  low: number,
  high: number,
  meta: { comparisons: number; swaps: number },
): Generator<SortingFrame, number> {
  const pivot = arr[high]

  yield {
    data: [...arr],
    highlights: [high],
    highlightTypes: ['pivot'],
    narration: `Selected pivot ${pivot} at index [${high}]`,
    meta: { comparisons: meta.comparisons, swaps: meta.swaps },
  }

  let i = low - 1

  for (let j = low; j < high; j++) {
    meta.comparisons++

    yield {
      data: [...arr],
      highlights: [j, high],
      highlightTypes: ['compare', 'pivot'],
      narration: `Comparing element ${arr[j]} at [${j}] with pivot ${pivot}`,
      meta: { comparisons: meta.comparisons, swaps: meta.swaps },
    }

    if (arr[j] <= pivot) {
      i++

      if (i !== j) {
        [arr[i], arr[j]] = [arr[j], arr[i]]
        meta.swaps++

        yield {
          data: [...arr],
          highlights: [i, j],
          highlightTypes: ['swap', 'swap'],
          narration: `Swapped ${arr[i]} at [${i}] with ${arr[j]} at [${j}]`,
          meta: { comparisons: meta.comparisons, swaps: meta.swaps },
        }
      }
    }
  }

  if (i + 1 !== high) {
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]]
    meta.swaps++
  }

  const pivotPos = i + 1

  yield {
    data: [...arr],
    highlights: [pivotPos],
    highlightTypes: ['pivot'],
    narration: `Placed pivot ${arr[pivotPos]} at correct position [${pivotPos}]`,
    meta: { comparisons: meta.comparisons, swaps: meta.swaps },
  }

  return pivotPos
}

function* quickSortRecursive(
  arr: number[],
  low: number,
  high: number,
  meta: { comparisons: number; swaps: number },
): Generator<SortingFrame> {
  if (low < high) {
    const pivotIndex = yield* partition(arr, low, high, meta)

    yield* quickSortRecursive(arr, low, pivotIndex - 1, meta)
    yield* quickSortRecursive(arr, pivotIndex + 1, high, meta)
  }
}

export function* quicksort(arr: number[]): Generator<SortingFrame> {
  const array = [...arr]
  const n = array.length
  const meta = { comparisons: 0, swaps: 0 }

  if (n <= 1) {
    yield {
      data: [...array],
      highlights: [],
      narration: n === 0 ? 'Empty array — nothing to sort.' : 'Single element — already sorted.',
      meta: { comparisons: 0, swaps: 0 },
    }

    return
  }

  yield {
    data: [...array],
    highlights: Array.from({ length: n }, (_, i) => i),
    narration: `Starting quicksort on ${n} elements`,
    meta: { comparisons: 0, swaps: 0 },
  }

  yield* quickSortRecursive(array, 0, n - 1, meta)

  yield {
    data: [...array],
    highlights: Array.from({ length: n }, (_, i) => i),
    narration: 'Quicksort complete — array is sorted in ascending order',
    meta: { comparisons: meta.comparisons, swaps: meta.swaps },
  }
}
