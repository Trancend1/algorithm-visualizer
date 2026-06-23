import type { GraphFrame, GraphNode, GraphEdge } from '../../types'

export function* bfs(nodes: GraphNode[], edges: GraphEdge[], startId: number): Generator<GraphFrame> {
  const visited: number[] = []
  const adj = new Map<number, number[]>()
  for (const n of nodes) {
    adj.set(n.id, [])
  }
  for (const e of edges) {
    adj.get(e.from)?.push(e.to)
    adj.get(e.to)?.push(e.from)
  }

  let ops = 0

  const cloneNodes = () => nodes.map(n => ({ ...n }))

  yield {
    nodes: cloneNodes(),
    edges: edges.map(e => ({ ...e })),
    visited: [],
    current: null,
    path: null,
    narration: `Starting BFS from node ${startId}. Using a queue to explore neighbors level by level.`,
    meta: { comparisons: 0, operations: 0 },
  }

  const queue: number[] = [startId]
  visited.push(startId)

  while (queue.length > 0) {
    const current = queue.shift()!
    ops++

    yield {
      nodes: cloneNodes(),
      edges: edges.map(e => ({ ...e })),
      visited: [...visited],
      current,
      path: null,
      narration: `Dequeued node ${current}. Visiting its neighbors.`,
      meta: { comparisons: 0, operations: ops },
    }

    for (const neighbor of adj.get(current) ?? []) {
      if (!visited.includes(neighbor)) {
        visited.push(neighbor)
        queue.push(neighbor)

        yield {
          nodes: cloneNodes(),
          edges: edges.map(e => ({ ...e })),
          visited: [...visited],
          current: neighbor,
          path: null,
          narration: `Discovered node ${neighbor} from ${current}. Added to queue.`,
          meta: { comparisons: 0, operations: ops },
        }
      }
    }
  }

  yield {
    nodes: cloneNodes(),
    edges: edges.map(e => ({ ...e })),
    visited: [...visited],
    current: null,
    path: null,
    narration: `BFS complete! Visited ${visited.length} nodes.`,
    meta: { comparisons: 0, operations: ops },
  }
}
