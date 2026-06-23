import type { PathfindingFrame, GridCell } from '../../types'

function cloneGrid(grid: GridCell[][]): GridCell[][] {
  return grid.map(row => row.map(cell => ({ ...cell })))
}

function key(r: number, c: number): string {
  return `${r},${c}`
}

function parseKey(k: string): [number, number] {
  return k.split(',').map(Number) as [number, number]
}

const DIRS: [number, number][] = [[-1, 0], [1, 0], [0, -1], [0, 1]]

export function* dijkstra(
  grid: GridCell[][],
  start: [number, number],
  end: [number, number],
): Generator<PathfindingFrame> {
  const [startRow, startCol] = start
  const [endRow, endCol] = end
  const rows = grid.length
  const cols = grid[0].length
  const cellGrid = cloneGrid(grid)

  if (cellGrid[startRow][startCol].state === 'WALL' || cellGrid[endRow][endCol].state === 'WALL') {
    yield {
      grid: cloneGrid(cellGrid),
      visited: [],
      frontier: [],
      narration: 'No path found! Start or destination is blocked by a wall',
      meta: { operations: 0 },
    }
    return
  }

  cellGrid[startRow][startCol].state = 'START'
  cellGrid[endRow][endCol].state = 'END'

  const startKey = key(startRow, startCol)
  const endKey = key(endRow, endCol)

  const dist = new Map<string, number>()
  const previous = new Map<string, string | null>()
  const unvisited: string[] = [startKey]
  const visited: string[] = []

  dist.set(startKey, 0)
  let operations = 0

  yield {
    grid: cloneGrid(cellGrid),
    visited: [],
    frontier: [startKey],
    current: startKey,
    narration: `Starting Dijkstra from (${startRow}, ${startCol}) to (${endRow}, ${endCol})`,
    meta: { operations },
  }

  while (unvisited.length > 0) {
    unvisited.sort((a, b) => (dist.get(a) ?? Infinity) - (dist.get(b) ?? Infinity))
    const currentKey = unvisited.shift()!
    visited.push(currentKey)
    operations++

    const [cr, cc] = parseKey(currentKey)
    if (cr !== startRow || cc !== startCol) {
      cellGrid[cr][cc].state = 'EXPLORED'
    }

    if (currentKey === endKey) {
      const path: string[] = []
      let node: string | null = endKey
      while (node) {
        path.unshift(node)
        node = previous.get(node) ?? null
      }
      for (const pk of path) {
        const [pr, pc] = parseKey(pk)
        if (cellGrid[pr][pc].state !== 'START' && cellGrid[pr][pc].state !== 'END') {
          cellGrid[pr][pc].state = 'PATH'
        }
      }
      const pathLen = path.length - 1
      yield {
        grid: cloneGrid(cellGrid),
        visited: [...visited],
        frontier: [...unvisited],
        current: currentKey,
        path,
        narration: `Reached destination! Path length: ${pathLen} steps, ${visited.length} nodes explored`,
        meta: { operations },
      }
      return
    }

    const currentDist = dist.get(currentKey) ?? 0
    yield {
      grid: cloneGrid(cellGrid),
      visited: [...visited],
      frontier: [...unvisited],
      current: currentKey,
      narration: `Exploring (${cr}, ${cc}) — distance from start: ${currentDist}`,
      meta: { operations },
    }

    for (const [dr, dc] of DIRS) {
      const nr = cr + dr
      const nc = cc + dc
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue

      const nk = key(nr, nc)
      if (visited.includes(nk)) continue

      const cell = cellGrid[nr][nc]
      if (cell.state === 'WALL') continue

      const newDist = currentDist + 1
      if (newDist < (dist.get(nk) ?? Infinity)) {
        dist.set(nk, newDist)
        previous.set(nk, currentKey)
        if (!unvisited.includes(nk)) {
          unvisited.push(nk)
          if (cell.state !== 'END' && cell.state !== 'START') {
            cell.state = 'FRONTIER'
          }
        }
      }
    }
  }

  yield {
    grid: cloneGrid(cellGrid),
    visited: [...visited],
    frontier: [],
    narration: `No path found! ${visited.length} nodes explored — destination unreachable`,
    meta: { operations },
  }
}
