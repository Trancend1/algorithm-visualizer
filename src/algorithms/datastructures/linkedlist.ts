import type { DSFrame } from '../../types'

export function* simulateLinkedList(initial: number[]): Generator<DSFrame> {
  const elements: (number | null)[] = [...initial]
  let operations = 0

  yield {
    type: 'linkedlist',
    elements: [...elements],
    highlights: [],
    pointers: [{ label: 'head', index: 0 }],
    narration: `Linked list with ${elements.length} nodes. Head at ${elements[0]}.`,
    meta: { operations }
  }

  for (let i = 0; i < elements.length; i++) {
    yield {
      type: 'linkedlist',
      elements: [...elements],
      highlights: [i],
      pointers: [
        { label: 'head', index: 0 },
        { label: 'current', index: i }
      ],
      narration: `Traversed to node [${i}] = ${elements[i]}. O(n) access.`,
      meta: { operations: ++operations }
    }
  }

  const insertVal = Math.floor(Math.random() * 100)
  elements.unshift(insertVal)

  yield {
    type: 'linkedlist',
    elements: [...elements],
    highlights: [0],
    pointers: [{ label: 'head', index: 0 }],
    narration: `Inserted ${insertVal} at head. O(1) operation.`,
    meta: { operations: ++operations }
  }

  const deletedVal = elements.shift()

  yield {
    type: 'linkedlist',
    elements: [...elements],
    highlights: [],
    pointers: [{ label: 'head', index: 0 }],
    narration: `Deleted ${deletedVal} from head. O(1) operation.`,
    meta: { operations: ++operations }
  }

  yield {
    type: 'linkedlist',
    elements: [...elements],
    highlights: Array.from({ length: elements.length }, (_, i) => i),
    pointers: [{ label: 'head', index: 0 }],
    narration: `Linked list complete. Final size: ${elements.length}.`,
    meta: { operations }
  }
}
