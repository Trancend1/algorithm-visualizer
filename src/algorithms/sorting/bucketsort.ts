import type { SortingFrame } from '../../types'

export function* bucketsort(arr: number[]): Generator<SortingFrame> {
  const n = arr.length
  let comps = 0
  let swaps = 0

  if (n === 0) {
    yield {
      data: [],
      highlights: [],
      narration: 'Empty array',
      meta: { comparisons: 0, swaps: 0 },
    }
    return
  }

  const buckets: number[][] = Array.from({ length: n }, () => [])

  for (let i = 0; i < n; i++) {
    const idx = Math.min(Math.floor(n * arr[i]), n - 1)
    buckets[idx].push(arr[i])
    yield {
      data: [...arr],
      highlights: [i],
      narration: `Place ${arr[i]} into bucket ${idx}`,
      meta: { comparisons: comps, swaps },
    }
  }

  const result: number[] = []

  for (let i = 0; i < n; i++) {
    for (let j = 1; j < buckets[i].length; j++) {
      const key = buckets[i][j]
      let k = j - 1
      while (k >= 0) {
        comps++
        if (buckets[i][k] > key) {
          buckets[i][k + 1] = buckets[i][k]
          k--
          swaps++
        } else {
          break
        }
      }
      buckets[i][k + 1] = key
    }

    for (const val of buckets[i]) {
      result.push(val)
    }

    yield {
      data: [...result],
      highlights: result.length > 0 ? [result.length - 1] : [],
      narration: `Bucket ${i} sorted and concatenated (${buckets[i].length} elements)`,
      meta: { comparisons: comps, swaps },
    }
  }
}
