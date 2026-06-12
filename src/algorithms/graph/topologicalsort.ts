import type { GraphFrame, GraphNode, GraphEdge } from '../../types'

export function* topologicalSort(nodes: GraphNode[], edges: GraphEdge[]): Generator<GraphFrame> {
  const inDegree = new Map<number, number>()
  const adj = new Map<number, number[]>()
  for (const n of nodes) {
    inDegree.set(n.id, 0)
    adj.set(n.id, [])
  }
  for (const e of edges) {
    adj.get(e.from)?.push(e.to)
    inDegree.set(e.to, (inDegree.get(e.to) ?? 0) + 1)
  }

  const visited: number[] = []
  const sorted: number[] = []
  let ops = 0

  yield {
    nodes,
    edges,
    visited: [],
    current: null,
    path: null,
    narration: `Initialized in-degrees for ${nodes.length} nodes. Starting Kahn's algorithm.`,
    meta: { comparisons: 0, operations: ops },
  }

  const queue: number[] = []
  for (const [id, deg] of inDegree) {
    if (deg === 0) {
      queue.push(id)
    }
  }

  yield {
    nodes,
    edges,
    visited: [],
    current: null,
    path: null,
    narration: `Initial queue: [${queue.join(', ')}] — nodes with in-degree 0.`,
    meta: { comparisons: 0, operations: ops },
  }

  while (queue.length > 0) {
    const current = queue.shift()!
    visited.push(current)
    sorted.push(current)
    ops++

    yield {
      nodes,
      edges,
      visited: [...visited],
      current,
      path: [...sorted],
      narration: `Dequeued node ${current} and added to sorted order.`,
      meta: { comparisons: 0, operations: ops },
    }

    for (const neighbor of adj.get(current) ?? []) {
      const newDeg = (inDegree.get(neighbor) ?? 1) - 1
      inDegree.set(neighbor, newDeg)

      if (newDeg === 0) {
        queue.push(neighbor)

        yield {
          nodes,
          edges,
          visited: [...visited],
          current: neighbor,
          path: [...sorted],
          narration: `Node ${neighbor} in-degree dropped to 0. Adding to queue.`,
          meta: { comparisons: 0, operations: ops },
        }
      }
    }
  }

  if (sorted.length !== nodes.length) {
    yield {
      nodes,
      edges,
      visited: [...visited],
      current: null,
      path: [...sorted],
      narration: `Cannot sort — graph contains a cycle! ${nodes.length - sorted.length} nodes not reachable.`,
      meta: { comparisons: 0, operations: ops },
    }
  } else {
    yield {
      nodes,
      edges,
      visited: [...visited],
      current: null,
      path: [...sorted],
      narration: `Topological sort complete! Order: ${sorted.join(' → ')}`,
      meta: { comparisons: 0, operations: ops },
    }
  }
}
