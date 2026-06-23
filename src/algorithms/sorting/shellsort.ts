import type { SortingFrame } from '../../types'

export function* shellsort(arr: number[]): Generator<SortingFrame> {
  const array = [...arr]
  const n = array.length
  let comparisons = 0
  let swaps = 0
  let assignments = 0

  if (n <= 1) {
    yield {
      data: [...array],
      highlights: [],
      narration: n === 0 ? 'Empty array.' : 'Single element — already sorted.',
      meta: { comparisons: 0, swaps: 0, assignments: 0 }
    }
    return
  }

  const gaps: number[] = []
  let k = 1
  let g: number
  while ((g = Math.floor((Math.pow(3, k) - 1) / 2)) < n) {
    gaps.push(g)
    k++
  }
  gaps.reverse()

  for (const gap of gaps) {
    for (let i = gap; i < n; i++) {
      const temp = array[i]
      let j = i

      while (j >= gap) {
        comparisons++
        yield {
          data: [...array],
          highlights: [j, j - gap],
          narration: `Comparing ${temp} with ${array[j - gap]} at [${j - gap}] (gap=${gap}).`,
          meta: { comparisons, swaps, assignments }
        }

        if (array[j - gap] > temp) {
          array[j] = array[j - gap]
          assignments++
          yield {
            data: [...array],
            highlights: [j],
            narration: `Shifted ${array[j]} from [${j - gap}] to [${j}] (gap=${gap}).`,
            meta: { comparisons, swaps, assignments }
          }
          j -= gap
        } else {
          break
        }
      }

      array[j] = temp
      assignments++
      yield {
        data: [...array],
        highlights: [j],
        narration: `Placed ${temp} at [${j}] (gap=${gap}).`,
        meta: { comparisons, swaps, assignments }
      }
    }
  }

  yield {
    data: [...array],
    highlights: Array.from({ length: n }, (_, i) => i),
    narration: 'Shell Sort complete! Array sorted in ascending order.',
    meta: { comparisons, swaps, assignments }
  }
}
