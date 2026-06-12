import type { DSFrame } from '../../types'

export function* simulateArray(initial: number[]): Generator<DSFrame> {
  const elements: (number | null)[] = [...initial]
  let operations = 0

  yield {
    type: 'array',
    elements: [...elements],
    highlights: [],
    narration: `Array with ${elements.length} elements. Index-based O(1) access, O(n) insert/delete.`,
    meta: { operations },
  }

  yield {
    type: 'array',
    elements: [...elements],
    highlights: [0],
    narration: `Accessing arr[0] = ${elements[0]}. Random access is O(1).`,
    meta: { operations: ++operations },
  }

  for (let i = 0; i < elements.length; i++) {
    yield {
      type: 'array',
      elements: [...elements],
      highlights: [i],
      narration: `Traversing: element at [${i}] = ${elements[i]}`,
      meta: { operations: ++operations },
    }
  }

  const newVal = Math.floor(Math.random() * 100)
  elements.push(newVal)
  yield {
    type: 'array',
    elements: [...elements],
    highlights: [elements.length - 1],
    narration: `Appended ${newVal} at end. Amortized O(1) push.`,
    meta: { operations: ++operations },
  }

  const mid = Math.floor(elements.length / 2)
  elements.splice(mid, 0, 99)
  yield {
    type: 'array',
    elements: [...elements],
    highlights: [mid],
    narration: `Inserted 99 at middle [${mid}]. O(n) because elements must shift.`,
    meta: { operations: ++operations },
  }

  yield {
    type: 'array',
    elements: [...elements],
    highlights: Array.from({ length: elements.length }, (_, i) => i),
    narration: `Array visualization complete. Final size: ${elements.length}.`,
    meta: { operations },
  }
}
