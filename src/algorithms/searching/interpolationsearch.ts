import type { SearchingFrame } from '../../types'

export function* interpolationsearch(arr: number[], target: number): Generator<SearchingFrame> {
  const data = [...arr].sort((a, b) => a - b)
  const n = data.length
  let comparisons = 0
  let low = 0
  let high = n - 1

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
    highlights: [],
    found: false,
    target,
    narration: `Starting Interpolation Search on sorted array of ${n} elements. Looking for ${target}.`,
    meta: { comparisons: 0 }
  }

  while (low <= high && target >= data[low] && target <= data[high]) {
    comparisons++

    if (data[high] === data[low]) {
      break
    }

    const pos = low + Math.floor(((target - data[low]) * (high - low)) / (data[high] - data[low]))

    yield {
      data: [...data],
      highlights: [pos],
      found: false,
      target,
      narration: `Probed position [${pos}] = ${data[pos]} using interpolation formula. Range: [${low}..${high}].`,
      meta: { comparisons }
    }

    if (data[pos] === target) {
      yield {
        data: [...data],
        highlights: [pos],
        found: true,
        target,
        narration: `Found ${target} at index [${pos}] after ${comparisons} comparisons!`,
        meta: { comparisons }
      }
      return
    }

    if (data[pos] < target) {
      low = pos + 1
      yield {
        data: [...data],
        highlights: Array.from({ length: high - low + 1 }, (_, i) => low + i),
        found: false,
        target,
        narration: `${data[pos]} < ${target}, search RIGHT half [${low}..${high}].`,
        meta: { comparisons }
      }
    } else {
      high = pos - 1
      yield {
        data: [...data],
        highlights: Array.from({ length: high - low + 1 }, (_, i) => low + i),
        found: false,
        target,
        narration: `${data[pos]} > ${target}, search LEFT half [${low}..${high}].`,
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
