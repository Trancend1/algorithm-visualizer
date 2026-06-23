import type { GraphFrame, GraphNode, GraphEdge } from '../../types'

function reconstructPath(prev: Map<number, number | null>, target: number, startId: number): number[] {
  const path: number[] = []
  let node: number | null = target
  while (node !== null) {
    path.unshift(node)
    node = prev.get(node) ?? null
    if (node === startId) {
      path.unshift(node)
      break
    }
  }
  return path
}

export function* bellmanford(nodes: GraphNode[], edges: GraphEdge[], startId: number): Generator<GraphFrame> {
  const dist = new Map<number, number>()
  const prev = new Map<number, number | null>()
  const visited: number[] = [startId]
  let ops = 0

  for (const n of nodes) {
    dist.set(n.id, Infinity)
  }
  dist.set(startId, 0)

  yield {
    nodes,
    edges,
    visited: [...visited],
    current: startId,
    path: null,
    narration: `Starting Bellman-Ford from node ${startId}. Relaxing edges ${nodes.length - 1} times.`,
    meta: { comparisons: nodes.length - 1, operations: ops },
  }

  for (let i = 0; i < nodes.length - 1; i++) {
    let relaxed = false

    yield {
      nodes,
      edges,
      visited: [...visited],
      current: null,
      path: null,
      narration: `Pass ${i + 1}/${nodes.length - 1}: relaxing all edges.`,
      meta: { comparisons: i + 1, operations: ops },
    }

    for (const e of edges) {
      ops++
      const fromDist = dist.get(e.from)!
      const toDist = dist.get(e.to)!

      if (fromDist + e.weight < toDist) {
        dist.set(e.to, fromDist + e.weight)
        prev.set(e.to, e.from)
        relaxed = true
        if (!visited.includes(e.to)) {
          visited.push(e.to)
        }

        yield {
          nodes,
          edges,
          visited: [...visited],
          current: e.to,
          path: null,
          narration: `Relaxed edge ${e.from} → ${e.to}: new distance to ${e.to} = ${dist.get(e.to)}`,
          meta: { comparisons: i + 1, operations: ops },
        }
      }
    }

    if (!relaxed) {
      yield {
        nodes,
        edges,
        visited: [...visited],
        current: null,
        path: null,
        narration: `Early termination — no changes in pass ${i + 1}.`,
        meta: { comparisons: i + 1, operations: ops },
      }
      break
    }
  }

  for (const e of edges) {
    const fromDist = dist.get(e.from)!
    const toDist = dist.get(e.to)!

    if (fromDist + e.weight < toDist) {
      yield {
        nodes,
        edges,
        visited: [...visited],
        current: null,
        path: null,
        narration: `Negative cycle detected! Edge ${e.from} → ${e.to} can still be relaxed.`,
        meta: { comparisons: nodes.length - 1, operations: ops },
      }
      return
    }
  }

  const reachableNodes = visited.filter(id => id !== startId && dist.get(id)! < Infinity)
  const farthestNode = reachableNodes.length > 0
    ? reachableNodes.reduce((a, b) => (dist.get(a)! > dist.get(b)! ? a : b))
    : null

  const finalPath = farthestNode !== null
    ? reconstructPath(prev, farthestNode, startId)
    : null

  const distSummary = reachableNodes
    .map(id => `${nodes.find(n => n.id === id)?.label ?? id}:${dist.get(id)}`)
    .join(', ')

  yield {
    nodes,
    edges,
    visited: [...visited],
    current: null,
    path: finalPath,
    narration: `Bellman-Ford complete! Distances from ${startId}: ${distSummary}. No negative cycles.`,
    meta: { comparisons: nodes.length - 1, operations: ops },
  }
}
