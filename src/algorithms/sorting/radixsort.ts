import type { SortingFrame } from '../../types'

export function* radixsort(arr: number[]): Generator<SortingFrame> {
  const array = [...arr]
  const n = array.length
  let comparisons = 0
  let swaps = 0

  if (n <= 1) {
    yield {
      data: [...array],
      highlights: [],
      narration: n === 0
        ? 'Empty array — nothing to sort.'
        : 'Single element — already sorted.',
      meta: { comparisons: 0, swaps: 0 },
    }
    return
  }

  const max = Math.max(...array.map(v => Math.abs(v)))
  const maxDigits = max === 0 ? 1 : Math.floor(Math.log10(max)) + 1

  yield {
    data: [...array],
    highlights: Array.from({ length: n }, (_, i) => i),
    narration: `Radix Sort (LSD) started. Maximum value is ${max}, requiring ${maxDigits} digit pass${maxDigits > 1 ? 'es' : ''}.`,
    meta: { comparisons, swaps },
  }

  for (let digit = 0; digit < maxDigits; digit++) {
    const buckets: number[][] = Array.from({ length: 10 }, () => [])
    const divisor = Math.pow(10, digit)

    for (let i = 0; i < n; i++) {
      const digitVal = Math.floor(Math.abs(array[i]) / divisor) % 10
      buckets[digitVal].push(array[i])
      comparisons++
      yield {
        data: [...array],
        highlights: [i],
        narration: `Digit pass ${digit + 1}/${maxDigits}: placing ${array[i]} into bucket ${digitVal} (10^${digit} place).`,
        meta: { comparisons, swaps },
      }
    }

    let idx = 0
    for (let b = 0; b < 10; b++) {
      for (const val of buckets[b]) {
        array[idx] = val
        swaps++
        yield {
          data: [...array],
          highlights: [idx],
          narration: `Digit pass ${digit + 1}/${maxDigits}: collected ${val} from bucket ${b} into position ${idx}.`,
          meta: { comparisons, swaps },
        }
        idx++
      }
    }

    yield {
      data: [...array],
      highlights: [],
      narration: `Digit pass ${digit + 1}/${maxDigits} complete — array sorted by digit position 10^${digit}.`,
      meta: { comparisons, swaps },
    }
  }

  yield {
    data: [...array],
    highlights: Array.from({ length: n }, (_, i) => i),
    narration: 'Radix Sort (LSD) complete. Array is sorted in ascending order.',
    meta: { comparisons, swaps },
  }
}
