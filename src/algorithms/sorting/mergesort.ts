import type { SortingFrame } from '../../types'

export function* mergesort(arr: number[]): Generator<SortingFrame> {
  const data = [...arr]
  const n = data.length
  const comparisons = { value: 0 }
  const swaps = { value: 0 }

  if (n <= 1) {
    yield {
      data: [...data],
      highlights: [],
      narration: n === 0 ? 'Empty array' : 'Single element — already sorted',
      meta: { comparisons: 0, swaps: 0 },
    }
    return
  }

  yield {
    data: [...data],
    highlights: Array.from({ length: n }, (_, i) => i),
    narration: `Starting Merge Sort on ${n} elements`,
    meta: { comparisons: 0, swaps: 0 },
  }

  yield* mergeSortHelper(data, 0, n - 1, comparisons, swaps)

  yield {
    data: [...data],
    highlights: Array.from({ length: n }, (_, i) => i),
    narration: 'Merge Sort complete! Array is now sorted in ascending order',
    meta: { comparisons: comparisons.value, swaps: swaps.value },
  }
}

export const mergeSort = mergesort

function* mergeSortHelper(
  data: number[],
  left: number,
  right: number,
  comparisons: { value: number },
  swaps: { value: number },
): Generator<SortingFrame> {
  if (left >= right) {
    return
  }

  const mid = Math.floor((left + right) / 2)

  yield {
    data: [...data],
    highlights: Array.from({ length: right - left + 1 }, (_, i) => left + i),
    narration: `Dividing range [${left}..${right}] at midpoint ${mid}`,
    meta: { comparisons: comparisons.value, swaps: swaps.value },
  }

  yield* mergeSortHelper(data, left, mid, comparisons, swaps)
  yield* mergeSortHelper(data, mid + 1, right, comparisons, swaps)
  yield* merge(data, left, mid, right, comparisons, swaps)
}

function* merge(
  data: number[],
  left: number,
  mid: number,
  right: number,
  comparisons: { value: number },
  swaps: { value: number },
): Generator<SortingFrame> {
  const leftArr = data.slice(left, mid + 1)
  const rightArr = data.slice(mid + 1, right + 1)
  let i = 0
  let j = 0
  let k = left

  while (i < leftArr.length && j < rightArr.length) {
    comparisons.value += 1

    yield {
      data: [...data],
      highlights: [left + i, mid + 1 + j],
      narration: `Comparing ${leftArr[i]} (left) with ${rightArr[j]} (right)`,
      meta: { comparisons: comparisons.value, swaps: swaps.value },
    }

    if (leftArr[i] <= rightArr[j]) {
      data[k] = leftArr[i]
      i += 1
    } else {
      data[k] = rightArr[j]
      j += 1
    }

    swaps.value += 1

    yield {
      data: [...data],
      highlights: [k],
      narration: `Placed ${data[k]} at index ${k} during merge of [${left}..${mid}] and [${mid + 1}..${right}]`,
      meta: { comparisons: comparisons.value, swaps: swaps.value },
    }

    k += 1
  }

  while (i < leftArr.length) {
    data[k] = leftArr[i]

    swaps.value += 1

    yield {
      data: [...data],
      highlights: [k],
      narration: `Copied remaining ${data[k]} from left half to index ${k}`,
      meta: { comparisons: comparisons.value, swaps: swaps.value },
    }

    i += 1
    k += 1
  }

  while (j < rightArr.length) {
    data[k] = rightArr[j]

    swaps.value += 1

    yield {
      data: [...data],
      highlights: [k],
      narration: `Copied remaining ${data[k]} from right half to index ${k}`,
      meta: { comparisons: comparisons.value, swaps: swaps.value },
    }

    j += 1
    k += 1
  }

  yield {
    data: [...data],
    highlights: Array.from({ length: right - left + 1 }, (_, i) => left + i),
    narration: `Finished merging segment [${left}..${right}] — ${right - left + 1} elements in order`,
    meta: { comparisons: comparisons.value, swaps: swaps.value },
  }
}
