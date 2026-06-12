import type { SearchingFrame } from '../../types'

export function* binarysearch(arr: number[], target: number): Generator<SearchingFrame> {
  const data = [...arr].sort((a, b) => a - b)
  const n = data.length
  let comparisons = 0
  let low = 0
  let high = n - 1

  yield {
    data: [...data],
    highlights: [],
    found: false,
    target,
    narration: `Starting Binary Search on sorted array of ${n} elements. Looking for ${target}.`,
    meta: { comparisons: 0 }
  }

  while (low <= high) {
    const mid = Math.floor((low + high) / 2)
    comparisons++

    yield {
      data: [...data],
      highlights: [mid],
      found: false,
      target,
      narration: `Checking mid [${mid}] = ${data[mid]}. Range: [${low}..${high}].`,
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
      yield {
        data: [...data],
        highlights: Array.from({ length: high - low + 1 }, (_, i) => low + i),
        found: false,
        target,
        narration: `${data[mid]} < ${target}, search RIGHT half [${low}..${high}].`,
        meta: { comparisons }
      }
    } else {
      high = mid - 1
      yield {
        data: [...data],
        highlights: Array.from({ length: high - low + 1 }, (_, i) => low + i),
        found: false,
        target,
        narration: `${data[mid]} > ${target}, search LEFT half [${low}..${high}].`,
        meta: { comparisons }
      }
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
