import type { SortingFrame, HighlightType } from '../../types'

function* insertionSort(
  arr: number[],
  low: number,
  high: number,
  comparisons: { value: number },
  swaps: { value: number },
): Generator<SortingFrame> {
  for (let i = low + 1; i <= high; i++) {
    const key = arr[i]
    let j = i - 1
    while (j >= low) {
      comparisons.value++
      yield {
        data: [...arr],
        highlights: [j, j + 1],
        narration: `Introsort (insertion): comparing ${arr[j]} at [${j}] with key ${key}`,
        meta: { comparisons: comparisons.value, swaps: swaps.value },
      }
      if (arr[j] > key) {
        arr[j + 1] = arr[j]
        swaps.value++
        yield {
          data: [...arr],
          highlights: [j, j + 1],
          narration: `Introsort (insertion): shifted ${arr[j]} right to [${j + 1}]`,
          meta: { comparisons: comparisons.value, swaps: swaps.value },
        }
        j--
      } else {
        break
      }
    }
    arr[j + 1] = key
    swaps.value++
    yield {
      data: [...arr],
      highlights: [j + 1],
      narration: `Introsort (insertion): placed key ${key} at [${j + 1}]`,
      meta: { comparisons: comparisons.value, swaps: swaps.value },
    }
  }
}

function* heapifyDown(
  arr: number[],
  n: number,
  i: number,
  offset: number,
  comparisons: { value: number },
  swaps: { value: number },
): Generator<SortingFrame> {
  let largest = i
  const left = offset + 2 * (i - offset) + 1
  const right = offset + 2 * (i - offset) + 2

  if (left < offset + n) {
    comparisons.value++
    yield {
      data: [...arr],
      highlights: [largest, left],
      narration: `Heapify: comparing ${arr[largest]} at [${largest}] with left child ${arr[left]} at [${left}]`,
      meta: { comparisons: comparisons.value, swaps: swaps.value },
    }
    if (arr[left] > arr[largest]) {
      largest = left
    }
  }

  if (right < offset + n) {
    comparisons.value++
    yield {
      data: [...arr],
      highlights: [largest, right],
      narration: `Heapify: comparing ${arr[largest]} at [${largest}] with right child ${arr[right]} at [${right}]`,
      meta: { comparisons: comparisons.value, swaps: swaps.value },
    }
    if (arr[right] > arr[largest]) {
      largest = right
    }
  }

  if (largest !== i) {
    [arr[i], arr[largest]] = [arr[largest], arr[i]]
    swaps.value++
    yield {
      data: [...arr],
      highlights: [i, largest],
      narration: `Heapify: swapped ${arr[i]} at [${i}] with ${arr[largest]} at [${largest}]`,
      meta: { comparisons: comparisons.value, swaps: swaps.value },
    }
    yield* heapifyDown(arr, n, largest, offset, comparisons, swaps)
  }
}

function* heapSort(
  arr: number[],
  low: number,
  high: number,
  comparisons: { value: number },
  swaps: { value: number },
): Generator<SortingFrame> {
  const n = high - low + 1

  for (let i = low + Math.floor(n / 2) - 1; i >= low; i--) {
    yield* heapifyDown(arr, n, i, low, comparisons, swaps)
  }

  for (let i = high; i > low; i--) {
    [arr[low], arr[i]] = [arr[i], arr[low]]
    swaps.value++
    yield {
      data: [...arr],
      highlights: [low, i],
      narration: `Heapsort: moved root ${arr[low]} to [${i}]`,
      meta: { comparisons: comparisons.value, swaps: swaps.value },
    }
    yield* heapifyDown(arr, i - low, low, low, comparisons, swaps)
  }
}

function* partition(
  arr: number[],
  low: number,
  high: number,
  comparisons: { value: number },
  swaps: { value: number },
): Generator<SortingFrame, number> {
  const pivot = arr[high]
  yield {
    data: [...arr],
    highlights: [high],
    highlightTypes: ['pivot'],
    narration: `Partition: pivot = ${pivot} at [${high}]`,
    meta: { comparisons: comparisons.value, swaps: swaps.value },
  }

  let i = low - 1

  for (let j = low; j < high; j++) {
    comparisons.value++
    yield {
      data: [...arr],
      highlights: [j, high],
      highlightTypes: ['compare', 'pivot'],
      narration: `Partition: comparing ${arr[j]} at [${j}] with pivot ${pivot}`,
      meta: { comparisons: comparisons.value, swaps: swaps.value },
    }
    if (arr[j] <= pivot) {
      i++
      if (i !== j) {
        [arr[i], arr[j]] = [arr[j], arr[i]]
        swaps.value++
        yield {
          data: [...arr],
          highlights: [i, j],
          highlightTypes: ['swap', 'swap'],
          narration: `Partition: swapped ${arr[i]} at [${i}] with ${arr[j]} at [${j}]`,
          meta: { comparisons: comparisons.value, swaps: swaps.value },
        }
      }
    }
  }

  if (i + 1 !== high) {
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]]
    swaps.value++
  }

  const pivotPos = i + 1
  yield {
    data: [...arr],
    highlights: [pivotPos],
    highlightTypes: ['pivot'],
    narration: `Partition: placed pivot ${arr[pivotPos]} at correct position [${pivotPos}]`,
    meta: { comparisons: comparisons.value, swaps: swaps.value },
  }

  return pivotPos
}

function* quickSortRecursive(
  arr: number[],
  low: number,
  high: number,
  depthLimit: number,
  comparisons: { value: number },
  swaps: { value: number },
): Generator<SortingFrame> {
  if (high - low + 1 < 16) {
    yield* insertionSort(arr, low, high, comparisons, swaps)
    return
  }

  if (depthLimit === 0) {
    yield {
      data: [...arr],
      highlights: Array.from({ length: high - low + 1 }, (_, z) => low + z),
      narration: `Depth limit reached! Switching to heapsort for range [${low}..${high}]`,
      meta: { comparisons: comparisons.value, swaps: swaps.value },
    }
    yield* heapSort(arr, low, high, comparisons, swaps)
    return
  }

  const pivotIndex = yield* partition(arr, low, high, comparisons, swaps)
  yield* quickSortRecursive(arr, low, pivotIndex - 1, depthLimit - 1, comparisons, swaps)
  yield* quickSortRecursive(arr, pivotIndex + 1, high, depthLimit - 1, comparisons, swaps)
}

export function* introsort(arr: number[]): Generator<SortingFrame> {
  const array = [...arr]
  const n = array.length
  const comparisons = { value: 0 }
  const swaps = { value: 0 }

  if (n <= 1) {
    yield {
      data: [...array],
      highlights: [],
      narration: n === 0 ? 'Empty array.' : 'Single element -- already sorted.',
      meta: { comparisons: 0, swaps: 0 },
    }
    return
  }

  const maxDepth = Math.floor(2 * Math.log2(n))
  yield {
    data: [...array],
    highlights: Array.from({ length: n }, (_, i) => i),
    narration: `Starting Introsort on ${n} elements. Max recursion depth: ${maxDepth}. Switches to heapsort to avoid O(n^2).`,
    meta: { comparisons: 0, swaps: 0 },
  }

  yield* quickSortRecursive(array, 0, n - 1, maxDepth, comparisons, swaps)

  yield {
    data: [...array],
    highlights: Array.from({ length: n }, (_, i) => i),
    narration: 'Introsort complete! Array sorted in ascending order.',
    meta: { comparisons: comparisons.value, swaps: swaps.value },
  }
}
