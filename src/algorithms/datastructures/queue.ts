import type { DSFrame } from '../../types'

export function* simulateQueue(initial: number[]): Generator<DSFrame> {
  const elements: (number | null)[] = [...initial]
  let operations = 0

  yield {
    type: 'queue',
    elements: [...elements],
    highlights: [],
    pointers: [
      { label: 'front', index: 0 },
      { label: 'rear', index: elements.length - 1 },
    ],
    narration: `Queue with ${elements.length} elements. FIFO: First-In, First-Out.`,
    meta: { operations },
  }

  const frontVal = elements[0]
  yield {
    type: 'queue',
    elements: [...elements],
    highlights: [0],
    pointers: [
      { label: 'front', index: 0 },
      { label: 'rear', index: elements.length - 1 },
    ],
    narration: `Peek front: ${frontVal}. O(1) operation.`,
    meta: { operations: ++operations },
  }

  const dequeued = elements.shift()
  yield {
    type: 'queue',
    elements: [...elements],
    highlights: [],
    pointers: [
      { label: 'front', index: 0 },
      { label: 'rear', index: elements.length - 1 },
    ],
    narration: `Dequeued ${dequeued} from front. O(1) operation.`,
    meta: { operations: ++operations },
  }

  const newVal = Math.floor(Math.random() * 100)
  elements.push(newVal)
  yield {
    type: 'queue',
    elements: [...elements],
    highlights: [elements.length - 1],
    pointers: [
      { label: 'front', index: 0 },
      { label: 'rear', index: elements.length - 1 },
    ],
    narration: `Enqueued ${newVal} at rear. O(1) operation.`,
    meta: { operations: ++operations },
  }

  yield {
    type: 'queue',
    elements: [...elements],
    highlights: Array.from({ length: elements.length }, (_, i) => i),
    pointers: [
      { label: 'front', index: 0 },
      { label: 'rear', index: elements.length - 1 },
    ],
    narration: `Queue visualization complete. Final size: ${elements.length}. Front: ${elements[0]}, Rear: ${elements[elements.length - 1]}.`,
    meta: { operations },
  }
}
