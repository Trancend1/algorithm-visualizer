import type { SearchingFrame } from '../../types'

export function* jumpsearch(arr: number[], target: number): Generator<SearchingFrame> {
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

  const step = Math.floor(Math.sqrt(n))
  let prev = 0

  yield {
    data: [...data],
    highlights: [],
    found: false,
    target,
    narration: `Starting Jump Search on ${n} elements. Step size = sqrt(${n}) = ${step}.`,
    meta: { comparisons: 0 }
  }

  while (prev < n && data[Math.min(prev + step, n) - 1] < target) {
    comparisons++
    yield {
      data: [...data],
      highlights: [Math.min(prev + step, n) - 1],
      found: false,
      target,
      narration: `Block end [${Math.min(prev + step, n) - 1}] = ${data[Math.min(prev + step, n) - 1]} < ${target}, jumping forward.`,
      meta: { comparisons }
    }
    prev += step
  }

  const start = prev
  const end = Math.min(prev + step, n)

  yield {
    data: [...data],
    highlights: Array.from({ length: end - start }, (_, i) => start + i),
    found: false,
    target,
    narration: `Linear search in block [${start}..${end - 1}].`,
    meta: { comparisons }
  }

  for (let i = start; i < end; i++) {
    comparisons++
    yield {
      data: [...data],
      highlights: [i],
      found: false,
      target,
      narration: `Checking [${i}] = ${data[i]}.`,
      meta: { comparisons }
    }
    if (data[i] === target) {
      yield {
        data: [...data],
        highlights: [i],
        found: true,
        target,
        narration: `Found ${target} at index [${i}] after ${comparisons} comparisons!`,
        meta: { comparisons }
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
    meta: { comparisons }
  }
}
