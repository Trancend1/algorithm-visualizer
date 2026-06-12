import type { TreeFrame, TreeNodeData } from '../../types'

interface BSTNode {
  id: number
  value: number
  left: BSTNode | null
  right: BSTNode | null
}

function makeNode(value: number, idCounter: { value: number }): BSTNode {
  return { id: idCounter.value++, value, left: null, right: null }
}

function treeToFrameData(root: BSTNode | null): { nodes: TreeNodeData[]; edges: { from: number; to: number }[] } {
  const nodes: TreeNodeData[] = []
  const edges: { from: number; to: number }[] = []
  const positions = new Map<number, { x: number; y: number }>()

  function assignPos(node: BSTNode | null, depth: number, left: number, right: number) {
    if (!node) return
    const x = (left + right) / 2
    const y = depth * 60 + 30
    positions.set(node.id, { x, y })
    assignPos(node.left, depth + 1, left, x)
    assignPos(node.right, depth + 1, x, right)
  }

  assignPos(root, 0, 0, 800)

  function collect(node: BSTNode | null) {
    if (!node) return
    const pos = positions.get(node.id)!
    nodes.push({
      id: node.id,
      value: node.value,
      x: pos.x,
      y: pos.y,
      left: node.left?.id ?? null,
      right: node.right?.id ?? null,
      highlight: false,
    })
    if (node.left) {
      edges.push({ from: node.id, to: node.left.id })
      collect(node.left)
    }
    if (node.right) {
      edges.push({ from: node.id, to: node.right.id })
      collect(node.right)
    }
  }

  collect(root)
  return { nodes, edges }
}

export function* bstOperations(values: number[]): Generator<TreeFrame> {
  let root: BSTNode | null = null
  const idCounter = { value: 0 }

  for (const val of values) {
    if (!root) {
      root = makeNode(val, idCounter)
      const { nodes, edges } = treeToFrameData(root)
      yield {
        nodes,
        edges,
        current: root.id,
        visited: [],
        narration: `Inserted root: ${val}`,
        meta: { comparisons: 0 },
      }
      continue
    }

    let current = root
    let comparisons = 0

    while (true) {
      comparisons++
      const { nodes, edges } = treeToFrameData(root)
      yield {
        nodes,
        edges,
        current: current.id,
        visited: [],
        narration: `Inserting ${val}: comparing with ${current.value} at node ${current.id}`,
        meta: { comparisons },
      }

      if (val < current.value) {
        if (current.left === null) {
          current.left = makeNode(val, idCounter)
          break
        }
        current = current.left
      } else {
        if (current.right === null) {
          current.right = makeNode(val, idCounter)
          break
        }
        current = current.right
      }
    }

    const { nodes, edges } = treeToFrameData(root)
    yield {
      nodes,
      edges,
      current: null,
      visited: [],
      narration: `Inserted ${val} into BST`,
      meta: { comparisons },
    }
  }

  const { nodes, edges } = treeToFrameData(root)
  yield {
    nodes,
    edges,
    current: null,
    visited: [],
    narration: `BST built with ${values.length} nodes. In-order traversal yields sorted order.`,
    meta: { comparisons: 0 },
  }
}
