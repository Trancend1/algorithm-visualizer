import type { GraphFrame, GraphNode, GraphEdge } from '../../types'

function mstNodeIds(mst: GraphEdge[]): number[] {
  const ids = new Set<number>()
  for (const e of mst) {
    ids.add(e.from)
    ids.add(e.to)
  }
  return Array.from(ids)
}

export function* kruskal(nodes: GraphNode[], edges: GraphEdge[]): Generator<GraphFrame> {
  const sortedEdges = [...edges].sort((a, b) => a.weight - b.weight)
  const parent = new Map<number, number>()
  const rank = new Map<number, number>()
  const mst: GraphEdge[] = []
  const visited: number[] = []
  let ops = 0

  for (const n of nodes) {
    parent.set(n.id, n.id)
    rank.set(n.id, 0)
  }

  function find(x: number): number {
    if (parent.get(x) !== x) {
      parent.set(x, find(parent.get(x)!))
    }
    return parent.get(x)!
  }

  function union(x: number, y: number): boolean {
    const rx = find(x)
    const ry = find(y)
    if (rx === ry) return false
    const rxr = rank.get(rx) ?? 0
    const ryr = rank.get(ry) ?? 0
    if (rxr < ryr) {
      parent.set(rx, ry)
    } else if (rxr > ryr) {
      parent.set(ry, rx)
    } else {
      parent.set(ry, rx)
      rank.set(rx, rxr + 1)
    }
    return true
  }

  yield {
    nodes,
    edges,
    visited: [],
    current: null,
    path: null,
    narration: `Starting Kruskal's algorithm. Sorting ${edges.length} edges by weight.`,
    meta: { comparisons: 0, operations: ops },
  }

  for (const e of sortedEdges) {
    ops++

    yield {
      nodes,
      edges,
      visited: [...visited],
      current: e.from,
      path: mstNodeIds(mst),
      narration: `Checking edge ${e.from} → ${e.to} (weight ${e.weight}).`,
      meta: { comparisons: 0, operations: ops },
    }

    if (union(e.from, e.to)) {
      mst.push(e)
      if (!visited.includes(e.from)) visited.push(e.from)
      if (!visited.includes(e.to)) visited.push(e.to)

      yield {
        nodes,
        edges,
        visited: [...visited],
        current: e.to,
        path: mstNodeIds(mst),
        narration: `Added edge ${e.from} → ${e.to} (weight ${e.weight}) to MST. Total edges: ${mst.length}.`,
        meta: { comparisons: 0, operations: ops },
      }

      if (mst.length === nodes.length - 1) {
        const totalWeight = mst.reduce((s, me) => s + me.weight, 0)
        yield {
          nodes,
          edges,
          visited: [...visited],
          current: null,
          path: mstNodeIds(mst),
          narration: `Kruskal complete! MST found with ${mst.length} edges. Total weight: ${totalWeight}.`,
          meta: { comparisons: 0, operations: ops },
        }
        return
      }
    } else {
      yield {
        nodes,
        edges,
        visited: [...visited],
        current: null,
        path: mstNodeIds(mst),
        narration: `Skipped edge ${e.from} → ${e.to} — would create a cycle.`,
        meta: { comparisons: 0, operations: ops },
      }
    }
  }

  yield {
    nodes,
    edges,
    visited: [...visited],
    current: null,
    path: mstNodeIds(mst),
    narration: `Kruskal complete! MST has ${mst.length} edges.`,
    meta: { comparisons: 0, operations: ops },
  }
}
