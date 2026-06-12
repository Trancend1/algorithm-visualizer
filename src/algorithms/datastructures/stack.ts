import type { DSFrame } from '../../types'

export function* simulateStack(initial: number[]): Generator<DSFrame> {
  const elements: (number | null)[] = [...initial]
  let operations = 0

  yield {
    type: 'stack',
    elements: [...elements],
    highlights: [],
    pointers: [{ label: 'top', index: elements.length - 1 }],
    narration: `Stack with ${elements.length} elements. LIFO: Last-In, First-Out.`,
    meta: { operations },
  }

  const topVal = elements[elements.length - 1]
  yield {
    type: 'stack',
    elements: [...elements],
    highlights: [elements.length - 1],
    pointers: [{ label: 'top', index: elements.length - 1 }],
    narration: `Peek top: ${topVal}. O(1) operation.`,
    meta: { operations: ++operations },
  }

  const popped = elements.pop()
  yield {
    type: 'stack',
    elements: [...elements],
    highlights: [],
    pointers: [{ label: 'top', index: elements.length - 1 }],
    narration: `Popped ${popped} from top. O(1) operation.`,
    meta: { operations: ++operations },
  }

  const newVal = Math.floor(Math.random() * 100)
  elements.push(newVal)
  yield {
    type: 'stack',
    elements: [...elements],
    highlights: [elements.length - 1],
    pointers: [{ label: 'top', index: elements.length - 1 }],
    narration: `Pushed ${newVal} onto stack. O(1) operation.`,
    meta: { operations: ++operations },
  }

  yield {
    type: 'stack',
    elements: [...elements],
    highlights: Array.from({ length: elements.length }, (_, i) => i),
    pointers: [{ label: 'top', index: elements.length - 1 }],
    narration: `Stack visualization complete. Final size: ${elements.length}. Top = ${elements[elements.length - 1]}.`,
    meta: { operations },
  }
}
