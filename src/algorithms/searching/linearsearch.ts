import type { SearchingFrame } from '../../types'

export function* linearsearch(arr: number[], target: number): Generator<SearchingFrame> {
  const data = [...arr]
  const n = data.length
  let comparisons = 0

  yield {
    data: [...data],
    highlights: [],
    found: false,
    target,
    narration: `Starting Linear Search: looking for ${target} in ${n} elements.`,
    meta: { comparisons: 0 },
  }

  for (let i = 0; i < n; i++) {
    comparisons++
    yield {
      data: [...data],
      highlights: [i],
      found: false,
      target,
      narration: `Checking index [${i}]: value = ${data[i]}`,
      meta: { comparisons },
    }
    if (data[i] === target) {
      yield {
        data: [...data],
        highlights: [i],
        found: true,
        target,
        narration: `Found ${target} at index [${i}] after ${comparisons} comparisons!`,
        meta: { comparisons },
      }
      return
    }
  }

  yield {
    data: [...data],
    highlights: [],
    found: false,
    target,
    narration: `Target ${target} not found after ${comparisons} comparisons.`,
    meta: { comparisons },
  }
}
