import type { SortingFrame } from '../../types'

function minRunLength(n: number): number {
  let r = 0
  while (n >= 64) {
    r |= n & 1
    n >>= 1
  }
  return n + r
}

export function* timsort(arr: number[]): Generator<SortingFrame> {
  const data = [...arr]
  const n = data.length
  const comparisons = { value: 0 }
  const swaps = { value: 0 }

  if (n <= 1) {
    yield {
      data: [...data],
      highlights: [],
      narration: n === 0 ? 'Empty array' : 'Single element \u2014 already sorted',
      meta: { comparisons: 0, swaps: 0 },
    }
    return
  }

  const minRun = minRunLength(n)

  yield {
    data: [...data],
    highlights: Array.from({ length: n }, (_, i) => i),
    narration: `Starting Tim Sort on ${n} elements. Min-run = ${minRun}`,
    meta: { comparisons: 0, swaps: 0 },
  }

  for (let start = 0; start < n; start += minRun) {
    const end = Math.min(start + minRun - 1, n - 1)

    yield {
      data: [...data],
      highlights: Array.from({ length: end - start + 1 }, (_, i) => start + i),
      narration: `Insertion sort run [${start}..${end}]`,
      meta: { comparisons: comparisons.value, swaps: swaps.value },
    }

    for (let i = start + 1; i <= end; i++) {
      const key = data[i]
      let j = i - 1

      while (j >= start) {
        comparisons.value += 1

        yield {
          data: [...data],
          highlights: [j, j + 1],
          narration: `Comparing ${key} with ${data[j]}`,
          meta: { comparisons: comparisons.value, swaps: swaps.value },
        }

        if (data[j] > key) {
          data[j + 1] = data[j]
          swaps.value += 1

          yield {
            data: [...data],
            highlights: [j + 1],
            narration: `Shifted ${data[j + 1]} right to index ${j + 1}`,
            meta: { comparisons: comparisons.value, swaps: swaps.value },
          }

          j -= 1
        } else {
          break
        }
      }

      data[j + 1] = key
      swaps.value += 1

      yield {
        data: [...data],
        highlights: [j + 1],
        narration: `Placed key ${key} at index ${j + 1}`,
        meta: { comparisons: comparisons.value, swaps: swaps.value },
      }
    }
  }

  let size = minRun
  while (size < n) {
    yield {
      data: [...data],
      highlights: [],
      narration: `Merging runs of size ${size}`,
      meta: { comparisons: comparisons.value, swaps: swaps.value },
    }

    for (let left = 0; left < n; left += 2 * size) {
      const mid = Math.min(left + size - 1, n - 1)
      const right = Math.min(left + 2 * size - 1, n - 1)

      if (mid < right) {
        yield* mergeRun(data, left, mid, right, comparisons, swaps)
      }
    }

    size *= 2
  }

  yield {
    data: [...data],
    highlights: Array.from({ length: n }, (_, i) => i),
    narration: 'Tim Sort complete! Array sorted in ascending order',
    meta: { comparisons: comparisons.value, swaps: swaps.value },
  }
}

function* mergeRun(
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
      narration: `Placed ${data[k]} at index ${k} during merge`,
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
    narration: `Finished merging segment [${left}..${right}] \u2014 ${right - left + 1} elements in order`,
    meta: { comparisons: comparisons.value, swaps: swaps.value },
  }
}
