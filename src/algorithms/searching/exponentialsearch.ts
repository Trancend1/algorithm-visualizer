import type { SearchingFrame } from '../../types'

export function* exponentialsearch(arr: number[], target: number): Generator<SearchingFrame> {
  const data = [...arr].sort((a, b) => a - b)
  const n = data.length
  let comparisons = 0

  if (n === 0) {
    yield {
      data: [],
      highlights: [],
      found: false,
      target,
      narration: 'Empty array.',
      meta: { comparisons: 0 }
    }
    return
  }

  yield {
    data: [...data],
    highlights: [0],
    found: false,
    target,
    narration: `Starting Exponential Search on ${n} elements. Looking for ${target}.`,
    meta: { comparisons: 0 }
  }

  comparisons++
  if (data[0] === target) {
    yield {
      data: [...data],
      highlights: [0],
      found: true,
      target,
      narration: `Found ${target} at index [0]!`,
      meta: { comparisons: 1 }
    }
    return
  }

  let bound = 1

  while (bound < n && data[bound] < target) {
    comparisons++
    yield {
      data: [...data],
      highlights: [bound],
      found: false,
      target,
      narration: `Exponential expansion: bound [${bound}] = ${data[bound]}. ${data[bound]} < ${target}, doubling.`,
      meta: { comparisons }
    }
    bound *= 2
  }

  const left = Math.floor(bound / 2)
  const right = Math.min(bound, n - 1)

  yield {
    data: [...data],
    highlights: Array.from({ length: right - left + 1 }, (_, i) => left + i),
    found: false,
    target,
    narration: `Found range [${left}..${right}]. Performing binary search within.`,
    meta: { comparisons }
  }

  let low = left
  let high = right

  while (low <= high) {
    comparisons++
    const mid = Math.floor((low + high) / 2)

    yield {
      data: [...data],
      highlights: [mid],
      found: false,
      target,
      narration: `Binary search in [${low}..${high}]: checking [${mid}] = ${data[mid]}.`,
      meta: { comparisons }
    }

    if (data[mid] === target) {
      yield {
        data: [...data],
        highlights: [mid],
        found: true,
        target,
        narration: `Found ${target} at index [${mid}] after ${comparisons} comparisons!`,
        meta: { comparisons }
      }
      return
    }

    if (data[mid] < target) {
      low = mid + 1
    } else {
      high = mid - 1
    }
  }

  yield {
    data: [...data],
    highlights: [],
    found: false,
    target,
    narration: `Target ${target} not found after ${comparisons} comparisons.`,
    meta: { comparisons }
  }
}
