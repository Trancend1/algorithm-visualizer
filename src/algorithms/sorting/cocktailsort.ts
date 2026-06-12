import type { SortingFrame } from '../../types'

export function* cocktailsort(arr: number[]): Generator<SortingFrame> {
  const n = arr.length
  let comps = 0
  let swaps = 0

  if (n <= 1) {
    yield {
      data: [...arr],
      highlights: [],
      narration: 'Array is sorted',
      meta: { comparisons: 0, swaps: 0 },
    }
    return
  }

  let start = 0
  let end = n - 1
  let swapped = true

  while (swapped) {
    swapped = false

    for (let i = start; i < end; i++) {
      comps++
      yield {
        data: [...arr],
        highlights: [i, i + 1],
        narration: `Compare ${arr[i]} and ${arr[i + 1]}`,
        meta: { comparisons: comps, swaps },
      }
      if (arr[i] > arr[i + 1]) {
        const tmp = arr[i]
        arr[i] = arr[i + 1]
        arr[i + 1] = tmp
        swaps++
        swapped = true
        yield {
          data: [...arr],
          highlights: [i, i + 1],
          narration: `Swap ${arr[i]} and ${arr[i + 1]}`,
          meta: { comparisons: comps, swaps },
        }
      }
    }

    end--

    if (!swapped) {
      break
    }

    swapped = false

    for (let i = end - 1; i >= start; i--) {
      comps++
      yield {
        data: [...arr],
        highlights: [i, i + 1],
        narration: `Compare ${arr[i]} and ${arr[i + 1]}`,
        meta: { comparisons: comps, swaps },
      }
      if (arr[i] > arr[i + 1]) {
        const tmp = arr[i]
        arr[i] = arr[i + 1]
        arr[i + 1] = tmp
        swaps++
        swapped = true
        yield {
          data: [...arr],
          highlights: [i, i + 1],
          narration: `Swap ${arr[i]} and ${arr[i + 1]}`,
          meta: { comparisons: comps, swaps },
        }
      }
    }

    start++
  }

  yield {
    data: [...arr],
    highlights: [],
    narration: 'Array is sorted',
    meta: { comparisons: comps, swaps },
  }
}
