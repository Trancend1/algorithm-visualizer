import type { GraphFrame, GraphNode, GraphEdge } from '../../types'

export function* dfs(nodes: GraphNode[], edges: GraphEdge[], startId: number): Generator<GraphFrame> {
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
    narration: `Starting DFS from node ${startId}. Using a stack to explore deep paths first.`,
    meta: { comparisons: 0, operations: 0 },
  }

  function* dfsRecursive(node: number): Generator<GraphFrame> {
    visited.push(node)
    ops++

    yield {
      nodes: cloneNodes(),
      edges: edges.map(e => ({ ...e })),
      visited: [...visited],
      current: node,
      path: null,
      narration: `Visited node ${node}. Now exploring its neighbors.`,
      meta: { comparisons: 0, operations: ops },
    }

    for (const neighbor of adj.get(node) ?? []) {
      if (!visited.includes(neighbor)) {
        yield {
          nodes: cloneNodes(),
          edges: edges.map(e => ({ ...e })),
          visited: [...visited],
          current: neighbor,
          path: null,
          narration: `Following edge ${node} → ${neighbor}. Recursing deeper.`,
          meta: { comparisons: 0, operations: ops },
        }

        yield* dfsRecursive(neighbor)

        yield {
          nodes: cloneNodes(),
          edges: edges.map(e => ({ ...e })),
          visited: [...visited],
          current: node,
          path: null,
          narration: `Backtracking to node ${node}.`,
          meta: { comparisons: 0, operations: ops },
        }
      }
    }
  }

  yield* dfsRecursive(startId)

  yield {
    nodes: cloneNodes(),
    edges: edges.map(e => ({ ...e })),
    visited: [...visited],
    current: null,
    path: null,
    narration: `DFS complete! Visited ${visited.length} nodes.`,
    meta: { comparisons: 0, operations: ops },
  }
}
