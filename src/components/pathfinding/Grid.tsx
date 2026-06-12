import { memo } from 'react'
import type { GridCell } from '../../types'

const CELL_COLORS: Record<string, string> = {
  EMPTY: 'var(--bg-card)',
  WALL: 'var(--text-h)',
  START: '#0d9488',
  END: '#ef4444',
  FRONTIER: '#f59e0b',
  EXPLORED: 'var(--accent-light)',
  PATH: '#2dd4bf',
}

interface GridProps {
  grid: GridCell[][]
  onCellClick?: (row: number, col: number) => void
  start: [number, number]
  end: [number, number]
}

const CELL_SIZE = 24
const GRID_SIZE = 20
const SVG_SIZE = GRID_SIZE * CELL_SIZE

function GridCellComponent({
  cell,
  size,
  isStart,
  isEnd,
  onClick,
}: {
  cell: GridCell
  size: number
  isStart: boolean
  isEnd: boolean
  onClick: () => void
}) {
  const fill = isStart
    ? CELL_COLORS.START
    : isEnd
      ? CELL_COLORS.END
      : CELL_COLORS[cell.state] ?? CELL_COLORS.EMPTY

  const isWall = cell.state === 'WALL'
  const label = isStart ? 'S' : isEnd ? 'E' : null

  return (
    <g>
      <rect
        x={cell.col * size}
        y={cell.row * size}
        width={size}
        height={size}
        fill={fill}
        stroke={isWall ? 'var(--text-h)' : 'var(--border)'}
        strokeWidth={isWall ? 1 : 0.5}
        rx={2}
        onClick={onClick}
        style={{ cursor: 'pointer', transition: 'fill 0.12s ease' }}
      >
        <title>{`(${cell.row}, ${cell.col}) — ${cell.state}`}</title>
      </rect>
      {label && (
        <text
          x={cell.col * size + size / 2}
          y={cell.row * size + size / 2 + 1}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#fff"
          fontSize={size * 0.45}
          fontWeight={700}
          style={{ pointerEvents: 'none', userSelect: 'none' }}
        >
          {label}
        </text>
      )}
    </g>
  )
}

const MemoizedCell = memo(GridCellComponent)

export function Grid({ grid, onCellClick, start, end }: GridProps) {
  return (
    <svg
      width={SVG_SIZE}
      height={SVG_SIZE}
      viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`}
      style={{ display: 'block', userSelect: 'none' }}
      role="grid"
      aria-label="Pathfinding grid"
    >
      {grid.map((row, ri) =>
        row.map((cell, ci) => (
          <MemoizedCell
            key={`${ri}-${ci}`}
            cell={cell}
            size={CELL_SIZE}
            isStart={ri === start[0] && ci === start[1]}
            isEnd={ri === end[0] && ci === end[1]}
            onClick={() => onCellClick?.(ri, ci)}
          />
        ))
      )}
    </svg>
  )
}
