import type { TreeFrame } from '../../types'
import { bstOperations } from './bst'
import {
  inorderTraversal,
  levelOrderTraversal,
  postorderTraversal,
  preorderTraversal,
} from './traversals'

type TraversalType = 'inorder' | 'preorder' | 'postorder' | 'levelorder'

interface TreeNodeInput {
  id: number
  value: number
  left: number | null
  right: number | null
}

export { bstOperations, inorderTraversal, preorderTraversal, postorderTraversal, levelOrderTraversal }

function valuesToBstNodes(values: number[]): TreeNodeInput[] {
  const nodes: TreeNodeInput[] = []

  for (const value of values) {
    const node: TreeNodeInput = { id: nodes.length, value, left: null, right: null }
    if (nodes.length === 0) {
      nodes.push(node)
      continue
    }

    let current = nodes[0]
    while (true) {
      if (value < current.value) {
        if (current.left === null) {
          current.left = node.id
          break
        }
        current = nodes[current.left]
      } else {
        if (current.right === null) {
          current.right = node.id
          break
        }
        current = nodes[current.right]
      }
    }
    nodes.push(node)
  }

  return nodes
}

export function treeTraversals(values: number[], traversalType: TraversalType): Generator<TreeFrame> {
  const nodes = valuesToBstNodes(values)
  switch (traversalType) {
    case 'preorder':
      return preorderTraversal(nodes)
    case 'postorder':
      return postorderTraversal(nodes)
    case 'levelorder':
      return levelOrderTraversal(nodes)
    case 'inorder':
    default:
      return inorderTraversal(nodes)
  }
}
