import type { PathfindingFrame, GridCell } from '../../types'

function manhattan(r1: number, c1: number, r2: number, c2: number): number {
  return Math.abs(r1 - r2) + Math.abs(c1 - c2)
}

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

export function* astar(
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
      heuristic: {},
      narration: 'No path found! Start or destination is blocked by a wall',
      meta: { operations: 0 },
    }
    return
  }

  cellGrid[startRow][startCol].state = 'START'
  cellGrid[endRow][endCol].state = 'END'

  const startKey = key(startRow, startCol)
  const endKey = key(endRow, endCol)

  const gScore = new Map<string, number>()
  const fScore = new Map<string, number>()
  const previous = new Map<string, string | null>()
  const openSet: string[] = [startKey]
  const closedSet: string[] = []
  const heuristicData: Record<string, { g: number; h: number; f: number }> = {}

  gScore.set(startKey, 0)
  const startH = manhattan(startRow, startCol, endRow, endCol)
  fScore.set(startKey, startH)
  heuristicData[startKey] = { g: 0, h: startH, f: startH }
  let operations = 0

  yield {
    grid: cloneGrid(cellGrid),
    visited: [...closedSet],
    frontier: [startKey],
    current: startKey,
    heuristic: { ...heuristicData },
    narration: `Starting A* from (${startRow}, ${startCol}) to (${endRow}, ${endCol})`,
    meta: { operations },
  }

  while (openSet.length > 0) {
    openSet.sort((a, b) => {
      const fDiff = (fScore.get(a) ?? Infinity) - (fScore.get(b) ?? Infinity)
      if (fDiff !== 0) return fDiff
      return (heuristicData[a]?.h ?? 0) - (heuristicData[b]?.h ?? 0)
    })

    const currentKey = openSet.shift()!
    closedSet.push(currentKey)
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
        visited: [...closedSet],
        frontier: [],
        current: currentKey,
        path,
        heuristic: { ...heuristicData },
        narration: `Reached destination! Path length: ${pathLen} steps, ${closedSet.length} nodes explored`,
        meta: { operations },
      }
      return
    }

    const currentG = gScore.get(currentKey) ?? 0
    const currentH = heuristicData[currentKey]?.h ?? 0
    const currentF = fScore.get(currentKey) ?? 0
    yield {
      grid: cloneGrid(cellGrid),
      visited: [...closedSet],
      frontier: [...openSet],
      current: currentKey,
      heuristic: { ...heuristicData },
      narration: `Exploring (${cr}, ${cc}) — g=${currentG}, h=${currentH}, f=${currentF}`,
      meta: { operations },
    }

    for (const [dr, dc] of DIRS) {
      const nr = cr + dr
      const nc = cc + dc
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue

      const nk = key(nr, nc)
      if (closedSet.includes(nk)) continue

      const cell = cellGrid[nr][nc]
      if (cell.state === 'WALL') continue

      const tentativeG = currentG + 1
      if (tentativeG < (gScore.get(nk) ?? Infinity)) {
        gScore.set(nk, tentativeG)
        const h = manhattan(nr, nc, endRow, endCol)
        const f = tentativeG + h
        fScore.set(nk, f)
        previous.set(nk, currentKey)
        heuristicData[nk] = { g: tentativeG, h, f }
        if (!openSet.includes(nk)) {
          openSet.push(nk)
          if (cell.state !== 'END' && cell.state !== 'START') {
            cell.state = 'FRONTIER'
          }
        }
      }
    }
  }

  yield {
    grid: cloneGrid(cellGrid),
    visited: [...closedSet],
    frontier: [],
    heuristic: { ...heuristicData },
    narration: `No path found! ${closedSet.length} nodes explored — destination unreachable`,
    meta: { operations },
  }
}
