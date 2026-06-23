import type { SortingFrame } from '../../types'

function* lsdRadixSort(
  group: number[],
  groupStart: number,
  combined: number[],
  label: string,
  comparisons: { value: number },
  swaps: { value: number },
): Generator<SortingFrame> {
  const n = group.length
  if (n === 0) return

  const maxVal = Math.max(...group.map(v => Math.abs(v)))
  const maxDigits = maxVal === 0 ? 1 : Math.floor(Math.log10(Math.abs(maxVal))) + 1

  for (let digit = 0; digit < maxDigits; digit++) {
    const buckets: number[][] = Array.from({ length: 10 }, () => [])
    const divisor = Math.pow(10, digit)

    for (let i = 0; i < n; i++) {
      const digitVal = Math.floor(Math.abs(group[i]) / divisor) % 10
      buckets[digitVal].push(group[i])
      comparisons.value++
      yield {
        data: [...combined],
        highlights: [groupStart + i],
        narration: `Radix ${label}: digit ${digit + 1}/${maxDigits}, placing ${group[i]} into bucket ${digitVal}.`,
        meta: { comparisons: comparisons.value, swaps: swaps.value },
      }
    }

    let idx = 0
    for (let b = 0; b < 10; b++) {
      for (const val of buckets[b]) {
        group[idx] = val
        combined[groupStart + idx] = val
        swaps.value++
        yield {
          data: [...combined],
          highlights: [groupStart + idx],
          narration: `Radix ${label}: collected ${val} from bucket ${b} into position ${groupStart + idx}.`,
          meta: { comparisons: comparisons.value, swaps: swaps.value },
        }
        idx++
      }
    }
  }
}

export function* radixsort(arr: number[]): Generator<SortingFrame> {
  const n = arr.length
  const comparisons = { value: 0 }
  const swaps = { value: 0 }

  if (n <= 1) {
    yield {
      data: [...arr],
      highlights: [],
      narration: n === 0
        ? 'Empty array — nothing to sort.'
        : 'Single element — already sorted.',
      meta: { comparisons: 0, swaps: 0 },
    }
    return
  }

  const negatives: number[] = []
  const positives: number[] = []
  for (const v of arr) {
    if (v < 0) negatives.push(v)
    else positives.push(v)
  }

  yield {
    data: [...arr],
    highlights: Array.from({ length: n }, (_, i) => i),
    narration: `Radix Sort (LSD): ${negatives.length} negative(s), ${positives.length} positive(s). Sorting each group then merging.`,
    meta: { comparisons: 0, swaps: 0 },
  }

  const result: number[] = []

  if (negatives.length > 0) {
    const combined = [...negatives, ...positives]
    yield* lsdRadixSort(negatives, 0, combined, 'negatives', comparisons, swaps)
    negatives.reverse()
    for (let i = 0; i < negatives.length; i++) {
      result[i] = negatives[i]
    }
    yield {
      data: [...result, ...positives],
      highlights: Array.from({ length: negatives.length }, (_, i) => i),
      narration: `Negatives sorted and reversed (most negative first). Now sorting positives.`,
      meta: { comparisons: comparisons.value, swaps: swaps.value },
    }
  }

  if (positives.length > 0) {
    const combined = [...result, ...positives]
    yield* lsdRadixSort(positives, result.length, combined, 'positives', comparisons, swaps)
    for (let i = 0; i < positives.length; i++) {
      result[negatives.length + i] = positives[i]
    }
  }

  for (let i = 0; i < n; i++) {
    arr[i] = result[i]
  }

  yield {
    data: [...arr],
    highlights: Array.from({ length: n }, (_, i) => i),
    narration: 'Radix Sort (LSD) complete. Array is sorted in ascending order.',
    meta: { comparisons: comparisons.value, swaps: swaps.value },
  }
}
