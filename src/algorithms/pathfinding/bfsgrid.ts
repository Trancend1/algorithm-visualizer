import type { GridCell, PathfindingFrame } from '../../types'

function toGridCells(grid: number[][]): GridCell[][] {
  return grid.map((row, r) =>
    row.map((cell, c) => ({
      state: cell === 0 ? 'EMPTY' : 'WALL',
      row: r,
      col: c,
    })),
  )
}

function cloneGrid(grid: GridCell[][]): GridCell[][] {
  return grid.map(row => row.map(cell => ({ ...cell })))
}

function key(r: number, c: number): string {
  return `${r},${c}`
}

const DIRS: [number, number][] = [[-1, 0], [1, 0], [0, -1], [0, 1]]

export function* bfs(
  grid: number[][],
  startRow: number,
  startCol: number,
  endRow: number,
  endCol: number,
): Generator<PathfindingFrame> {
  const rows = grid.length
  const cols = grid[0].length
  const cellGrid = toGridCells(grid)
  const startKey = key(startRow, startCol)
  const endKey = key(endRow, endCol)

  cellGrid[startRow][startCol].state = 'START'
  cellGrid[endRow][endCol].state = 'END'

  const visited: string[] = [startKey]
  const frontier: string[] = [startKey]
  const previous = new Map<string, string | null>()
  const queue: string[] = [startKey]

  yield {
    grid: cloneGrid(cellGrid),
    visited: [...visited],
    frontier: [...frontier],
    current: startKey,
    narration: `Starting BFS from (${startRow}, ${startCol}) to (${endRow}, ${endCol}).`,
  }

  while (queue.length > 0) {
    const currentKey = queue.shift()!
    const fi = frontier.indexOf(currentKey)
    if (fi >= 0) {
      frontier.splice(fi, 1)
    }

    const [cr, cc] = currentKey.split(',').map(Number)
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
        const [pr, pc] = pk.split(',').map(Number)
        if (cellGrid[pr][pc].state !== 'START' && cellGrid[pr][pc].state !== 'END') {
          cellGrid[pr][pc].state = 'PATH'
        }
      }
      yield {
        grid: cloneGrid(cellGrid),
        visited: [...visited],
        frontier: [...frontier],
        current: currentKey,
        path,
        narration: `Reached destination! Path length: ${path.length - 1} steps, ${visited.length} nodes explored.`,
      }
      return
    }

    yield {
      grid: cloneGrid(cellGrid),
      visited: [...visited],
      frontier: [...frontier],
      current: currentKey,
      narration: `Exploring (${cr}, ${cc}) — ${visited.length} nodes visited so far.`,
    }

    for (const [dr, dc] of DIRS) {
      const nr = cr + dr
      const nc = cc + dc
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue

      const nk = key(nr, nc)
      if (visited.includes(nk) || frontier.includes(nk)) continue

      const cellState = cellGrid[nr][nc].state
      if (cellState === 'WALL') continue

      visited.push(nk)
      frontier.push(nk)
      previous.set(nk, currentKey)
      queue.push(nk)
      if (cellState !== 'END') {
        cellGrid[nr][nc].state = 'FRONTIER'
      }
    }
  }

  yield {
    grid: cloneGrid(cellGrid),
    visited: [...visited],
    frontier: [...frontier],
    narration: `No path found! ${visited.length} nodes explored — destination unreachable.`,
  }
}
