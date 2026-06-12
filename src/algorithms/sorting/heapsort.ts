import type { SortingFrame } from '../../types'

function* heapify(
  arr: number[],
  n: number,
  i: number,
  meta: { comparisons: number; swaps: number }
): Generator<SortingFrame> {
  let largest = i
  const left = 2 * i + 1
  const right = 2 * i + 2

  if (left < n) {
    meta.comparisons++
    yield {
      data: [...arr],
      highlights: [largest, left],
      narration: `Comparing parent ${arr[largest]} at [${largest}] with left child ${arr[left]} at [${left}]`,
      meta: { comparisons: meta.comparisons, swaps: meta.swaps }
    }
    if (arr[left] > arr[largest]) {
      largest = left
    }
  }

  if (right < n) {
    meta.comparisons++
    yield {
      data: [...arr],
      highlights: [largest, right],
      narration: `Comparing parent ${arr[largest]} at [${largest}] with right child ${arr[right]} at [${right}]`,
      meta: { comparisons: meta.comparisons, swaps: meta.swaps }
    }
    if (arr[right] > arr[largest]) {
      largest = right
    }
  }

  if (largest !== i) {
    [arr[i], arr[largest]] = [arr[largest], arr[i]]
    meta.swaps++
    yield {
      data: [...arr],
      highlights: [i, largest],
      narration: `Swapped ${arr[i]} at [${i}] with ${arr[largest]} at [${largest}]`,
      meta: { comparisons: meta.comparisons, swaps: meta.swaps }
    }
    yield* heapify(arr, n, largest, meta)
  }
}

export function* heapsort(arr: number[]): Generator<SortingFrame> {
  const array = [...arr]
  const n = array.length
  const meta = { comparisons: 0, swaps: 0 }

  if (n <= 1) {
    yield {
      data: [...array],
      highlights: [],
      narration: n === 0 ? 'Empty array — nothing to sort.' : 'Single element — already sorted.',
      meta: { comparisons: 0, swaps: 0 }
    }
    return
  }

  yield {
    data: [...array],
    highlights: Array.from({ length: n }, (_, i) => i),
    narration: `Starting Heap Sort on ${n} elements. Building a max-heap from the array.`,
    meta: { comparisons: 0, swaps: 0 }
  }

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    yield* heapify(array, n, i, meta)
  }

  yield {
    data: [...array],
    highlights: [],
    narration: 'Max-heap built. Now extracting the root element one by one.',
    meta: { comparisons: meta.comparisons, swaps: meta.swaps }
  }

  for (let i = n - 1; i > 0; i--) {
    [array[0], array[i]] = [array[i], array[0]]
    meta.swaps++
    yield {
      data: [...array],
      highlights: [0, i],
      narration: `Swapped root ${array[0]} with ${array[i]} at [${i}] — element [${i}] is now in its final sorted position`,
      meta: { comparisons: meta.comparisons, swaps: meta.swaps }
    }
    yield* heapify(array, i, 0, meta)
  }

  yield {
    data: [...array],
    highlights: Array.from({ length: n }, (_, i) => i),
    narration: 'Heap Sort complete! Array is now sorted in ascending order.',
    meta: { comparisons: meta.comparisons, swaps: meta.swaps }
  }
}
