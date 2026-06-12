import type { GraphFrame, GraphNode, GraphEdge } from '../../types'

export function* prims(nodes: GraphNode[], edges: GraphEdge[]): Generator<GraphFrame> {
  if (nodes.length === 0) {
    return
  }

  const adj = new Map<number, { to: number; weight: number }[]>()
  for (const n of nodes) {
    adj.set(n.id, [])
  }
  for (const e of edges) {
    adj.get(e.from)?.push({ to: e.to, weight: e.weight })
    adj.get(e.to)?.push({ to: e.from, weight: e.weight })
  }

  const startId = nodes[0].id
  const visited: number[] = [startId]
  const mstEdges: { from: number; to: number; weight: number }[] = []
  let ops = 0

  yield {
    nodes,
    edges,
    visited: [...visited],
    current: startId,
    path: null,
    narration: `Starting Prim's algorithm from node ${startId}. Growing MST one edge at a time.`,
    meta: { comparisons: 0, operations: ops },
  }

  const pq: { from: number; to: number; weight: number }[] = []
  for (const neighbor of adj.get(startId) ?? []) {
    pq.push({ from: startId, to: neighbor.to, weight: neighbor.weight })
  }

  while (pq.length > 0 && visited.length < nodes.length) {
    pq.sort((a, b) => a.weight - b.weight)
    const min = pq.shift()!
    ops++

    if (visited.includes(min.to)) {
      continue
    }

    visited.push(min.to)
    mstEdges.push(min)

    yield {
      nodes,
      edges,
      visited: [...visited],
      current: min.to,
      path: mstEdges.map(e => e.from),
      narration: `Added edge ${min.from} → ${min.to} (weight ${min.weight}) to MST.`,
      meta: { comparisons: 0, operations: ops },
    }

    for (const neighbor of adj.get(min.to) ?? []) {
      if (!visited.includes(neighbor.to)) {
        pq.push({ from: min.to, to: neighbor.to, weight: neighbor.weight })
      }
    }
  }

  yield {
    nodes,
    edges,
    visited: [...visited],
    current: null,
    path: mstEdges.map(e => e.from),
    narration: `Prim complete! MST found with ${mstEdges.length} edges covering ${visited.length} nodes.`,
    meta: { comparisons: 0, operations: ops },
  }
}
