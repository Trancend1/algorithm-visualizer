import type { GraphFrame, GraphNode, GraphEdge } from '../../types'

function reconstructPath(
  next: (number | null)[][],
  nodeIds: number[],
  fromId: number,
  toId: number,
): number[] | null {
  const i = nodeIds.indexOf(fromId)
  const j = nodeIds.indexOf(toId)
  if (i === -1 || j === -1) return null
  if (next[i][j] === null) return null

  const path: number[] = [fromId]
  while (fromId !== toId) {
    const ci = nodeIds.indexOf(fromId)
    if (ci === -1) return null
    fromId = next[ci][j] as number
    path.push(fromId)
    if (path.length > nodeIds.length + 1) return null
  }
  return path
}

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

  let examplePath: number[] | null = null
  let exampleDist = -1
  let exampleFrom = -1
  let exampleTo = -1
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (i !== j && dist[i][j] < Infinity && dist[i][j] > exampleDist) {
        const p = reconstructPath(next, nodeIds, nodeIds[i], nodeIds[j])
        if (p && p.length > 1) {
          exampleDist = dist[i][j]
          exampleFrom = nodeIds[i]
          exampleTo = nodeIds[j]
          examplePath = p
        }
      }
    }
  }

  const pathLabel = examplePath
    ? ` Example shortest path: ${examplePath.join(' → ')} (dist=${exampleDist}).`
    : ''

  yield {
    nodes,
    edges,
    visited,
    current: null,
    path: examplePath,
    narration: `All-pairs shortest paths computed in ${comparisons} comparisons.${pathLabel}`,
    meta: { comparisons, operations: n }
  }
}
