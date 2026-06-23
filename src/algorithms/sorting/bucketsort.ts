import type { SortingFrame } from '../../types'

export function* bucketsort(arr: number[]): Generator<SortingFrame> {
  const array = [...arr]
  const n = array.length
  let comps = 0
  let swaps = 0

  if (n === 0) {
    yield { data: [], highlights: [], narration: 'Empty array', meta: { comparisons: 0, swaps: 0 } }
    return
  }

  if (n <= 1) {
    yield { data: [...array], highlights: [], narration: 'Single element — already sorted.', meta: { comparisons: 0, swaps: 0 } }
    return
  }

  const min = Math.min(...array)
  const max = Math.max(...array)
  const range = max - min || 1

  yield {
    data: [...array],
    highlights: Array.from({ length: n }, (_, i) => i),
    narration: `Starting Bucket Sort on ${n} elements. Range: [${min}..${max}], ${n} buckets.`,
    meta: { comparisons: comps, swaps },
  }

  const buckets: number[][] = Array.from({ length: n }, () => [])

  for (let i = 0; i < n; i++) {
    const idx = Math.min(Math.floor(((array[i] - min) / range) * n), n - 1)
    buckets[idx].push(array[i])
    yield {
      data: [...array],
      highlights: [i],
      narration: `Place ${array[i]} into bucket ${idx}`,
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
        yield {
          data: [...result, ...buckets[i]],
          highlights: [result.length + k, result.length + k + 1],
          narration: `Bucket ${i}: comparing ${buckets[i][k]} with key ${key}`,
          meta: { comparisons: comps, swaps },
        }
        if (buckets[i][k] > key) {
          buckets[i][k + 1] = buckets[i][k]
          k--
          swaps++
          yield {
            data: [...result, ...buckets[i]],
            highlights: [result.length + k + 1],
            narration: `Bucket ${i}: shifted ${buckets[i][k + 1]} right`,
            meta: { comparisons: comps, swaps },
          }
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

  for (let i = 0; i < n; i++) {
    array[i] = result[i]
  }

  yield {
    data: [...array],
    highlights: Array.from({ length: n }, (_, i) => i),
    narration: 'Bucket Sort complete. Array sorted in ascending order.',
    meta: { comparisons: comps, swaps },
  }
}
