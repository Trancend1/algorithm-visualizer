import type { TreeFrame } from '../../types'

interface TreeNode {
  id: number
  value: number
  left: number | null
  right: number | null
}

function buildNodeMap(nodes: TreeNode[]): Map<number, TreeNode> {
  const map = new Map<number, TreeNode>()
  for (const node of nodes) {
    map.set(node.id, node)
  }
  return map
}

function findRoot(nodes: TreeNode[]): number {
  const children = new Set<number>()
  for (const node of nodes) {
    if (node.left !== null) children.add(node.left)
    if (node.right !== null) children.add(node.right)
  }
  for (const node of nodes) {
    if (!children.has(node.id)) return node.id
  }
  return nodes[0].id
}

function computePositions(
  nodes: TreeNode[],
  rootId: number
): Map<number, { x: number; y: number }> {
  const positions = new Map<number, { x: number; y: number }>()
  const nodeMap = buildNodeMap(nodes)
  function walk(
    id: number | null,
    depth: number,
    left: number,
    right: number
  ) {
    if (id === null) return
    positions.set(id, { x: (left + right) / 2, y: depth * 60 + 30 })
    const node = nodeMap.get(id)
    if (node) {
      walk(node.left, depth + 1, left, positions.get(id)!.x)
      walk(node.right, depth + 1, positions.get(id)!.x, right)
    }
  }
  walk(rootId, 0, 0, 800)
  return positions
}

function buildEdges(
  nodes: TreeNode[]
): { from: number; to: number }[] {
  const edges: { from: number; to: number }[] = []
  for (const n of nodes) {
    if (n.left !== null) edges.push({ from: n.id, to: n.left })
    if (n.right !== null) edges.push({ from: n.id, to: n.right })
  }
  return edges
}

function toFrame(
  nodes: TreeNode[],
  edges: { from: number; to: number }[],
  positions: Map<number, { x: number; y: number }>,
  current: number | null,
  visited: number[],
  narration: string
): TreeFrame {
  return {
    nodes: nodes.map(n => {
      const pos = positions.get(n.id)!
      return {
        id: n.id,
        value: n.value,
        x: pos.x,
        y: pos.y,
        left: n.left,
        right: n.right,
        highlight: n.id === current
      }
    }),
    edges,
    current,
    visited: [...visited],
    narration
  }
}

export function* inorderTraversal(
  nodes: TreeNode[]
): Generator<TreeFrame> {
  if (nodes.length === 0) return
  const rootId = findRoot(nodes)
  const nodeMap = buildNodeMap(nodes)
  const positions = computePositions(nodes, rootId)
  const edges = buildEdges(nodes)
  const visited: number[] = []
  function* walk(id: number | null): Generator<TreeFrame> {
    if (id === null) return
    const node = nodeMap.get(id)!
    yield* walk(node.left)
    visited.push(id)
    yield toFrame(
      nodes, edges, positions, id, visited,
      `Visited node ${node.value} (inorder)`
    )
    yield* walk(node.right)
  }
  yield* walk(rootId)
}

export function* preorderTraversal(
  nodes: TreeNode[]
): Generator<TreeFrame> {
  if (nodes.length === 0) return
  const rootId = findRoot(nodes)
  const nodeMap = buildNodeMap(nodes)
  const positions = computePositions(nodes, rootId)
  const edges = buildEdges(nodes)
  const visited: number[] = []
  function* walk(id: number | null): Generator<TreeFrame> {
    if (id === null) return
    const node = nodeMap.get(id)!
    visited.push(id)
    yield toFrame(
      nodes, edges, positions, id, visited,
      `Visited node ${node.value} (preorder)`
    )
    yield* walk(node.left)
    yield* walk(node.right)
  }
  yield* walk(rootId)
}

export function* postorderTraversal(
  nodes: TreeNode[]
): Generator<TreeFrame> {
  if (nodes.length === 0) return
  const rootId = findRoot(nodes)
  const nodeMap = buildNodeMap(nodes)
  const positions = computePositions(nodes, rootId)
  const edges = buildEdges(nodes)
  const visited: number[] = []
  function* walk(id: number | null): Generator<TreeFrame> {
    if (id === null) return
    const node = nodeMap.get(id)!
    yield* walk(node.left)
    yield* walk(node.right)
    visited.push(id)
    yield toFrame(
      nodes, edges, positions, id, visited,
      `Visited node ${node.value} (postorder)`
    )
  }
  yield* walk(rootId)
}

export function* levelOrderTraversal(
  nodes: TreeNode[]
): Generator<TreeFrame> {
  if (nodes.length === 0) return
  const rootId = findRoot(nodes)
  const nodeMap = buildNodeMap(nodes)
  const positions = computePositions(nodes, rootId)
  const edges = buildEdges(nodes)
  const visited: number[] = []
  const queue: number[] = [rootId]
  while (queue.length > 0) {
    const id = queue.shift()!
    const node = nodeMap.get(id)!
    visited.push(id)
    yield toFrame(
      nodes, edges, positions, id, visited,
      `Visited node ${node.value} (level order)`
    )
    if (node.left !== null) queue.push(node.left)
    if (node.right !== null) queue.push(node.right)
  }
}
