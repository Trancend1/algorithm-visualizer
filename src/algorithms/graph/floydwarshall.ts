import type { GraphFrame, GraphNode, GraphEdge } from '../../types'

export function* floydwarshall(nodes: GraphNode[], edges: GraphEdge[]): Generator<GraphFrame> {
  const n = nodes.length
  const nodeIds = nodes.map(n => n.id)
  const dist: number[][] = Array.from({ length: n }, () => Array(n).fill(Infinity))
  const next: (number | null)[][] = Array.from({ length: n }, () => Array(n).fill(null))
  let comparisons = 0

  for (let i = 0; i < n; i++) {
    dist[i][i] = 0
    next[i][i] = nodeIds[i]
  }

  for (const e of edges) {
    const i = nodeIds.indexOf(e.from)
    const j = nodeIds.indexOf(e.to)
    if (i !== -1 && j !== -1) {
      dist[i][j] = e.weight
      next[i][j] = e.to
    }
  }

  const visited = [...nodeIds]

  yield {
    nodes,
    edges,
    visited,
    current: null,
    path: null,
    narration: `Initialized adjacency matrix for ${n} nodes.`,
    meta: { comparisons, operations: n }
  }

  for (let k = 0; k < n; k++) {
    yield {
      nodes,
      edges,
      visited,
      current: nodeIds[k],
      path: null,
      narration: `Intermediate node ${nodeIds[k]} (${k + 1}/${n}).`,
      meta: { comparisons, operations: n }
    }

    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        comparisons++
        if (dist[i][k] + dist[k][j] < dist[i][j]) {
          dist[i][j] = dist[i][k] + dist[k][j]
          next[i][j] = next[i][k]
          yield {
            nodes,
            edges,
            visited,
            current: nodeIds[j],
            path: null,
            narration: `Relaxed dist[${nodeIds[i]}][${nodeIds[j]}] = ${dist[i][j]} via ${nodeIds[k]}.`,
            meta: { comparisons, operations: n }
          }
        }
      }
    }
  }

  yield {
    nodes,
    edges,
    visited,
    current: null,
    path: visited,
    narration: `All-pairs shortest paths computed in ${comparisons} comparisons.`,
    meta: { comparisons, operations: n }
  }
}
