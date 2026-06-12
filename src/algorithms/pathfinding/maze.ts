import type { GridCell, PathfindingFrame } from '../../types'

function cloneGrid(grid: GridCell[][]): GridCell[][] {
  return grid.map(row => row.map(cell => ({ ...cell })))
}

function key(r: number, c: number): string {
  return `${r},${c}`
}

export function* generateMaze(
  rows: number,
  cols: number,
): Generator<PathfindingFrame> {
  const grid: GridCell[][] = Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => ({
      state: 'WALL' as const,
      row: r,
      col: c,
    })),
  )

  const visited = new Set<string>()
  const stack: string[] = []
  let ops = 0

  const startR = Math.floor(Math.random() * rows)
  const startC = Math.floor(Math.random() * cols)

  grid[startR][startC].state = 'EMPTY'
  visited.add(key(startR, startC))
  stack.push(key(startR, startC))
  ops++

  yield {
    grid: cloneGrid(grid),
    visited: [key(startR, startC)],
    frontier: [],
    narration: `Maze generation started from (${startR}, ${startC})`,
  }

  const dirs: [number, number][] = [[-2, 0], [2, 0], [0, -2], [0, 2]]

  while (stack.length > 0) {
    const currentKey = stack[stack.length - 1]
    const [cr, cc] = currentKey.split(',').map(Number)
    const neighbors: [number, number][] = []

    for (const [dr, dc] of dirs) {
      const nr = cr + dr
      const nc = cc + dc

      if (
        nr >= 0 &&
        nr < rows &&
        nc >= 0 &&
        nc < cols &&
        !visited.has(key(nr, nc))
      ) {
        neighbors.push([nr, nc])
      }
    }

    if (neighbors.length === 0) {
      stack.pop()
      continue
    }

    const [nr, nc] = neighbors[Math.floor(Math.random() * neighbors.length)]
    const wallR = (cr + nr) / 2
    const wallC = (cc + nc) / 2

    grid[wallR][wallC].state = 'EMPTY'
    grid[nr][nc].state = 'EMPTY'
    visited.add(key(nr, nc))
    stack.push(key(nr, nc))
    ops += 2

    yield {
      grid: cloneGrid(grid),
      visited: Array.from(visited),
      frontier: [],
      current: key(cr, cc),
      narration: `Carved passage from (${cr}, ${cc}) to (${nr}, ${nc})`,
    }
  }

  yield {
    grid: cloneGrid(grid),
    visited: Array.from(visited),
    frontier: [],
    narration: `Maze complete! ${visited.size} cells visited, ${ops} operations`,
  }
}
