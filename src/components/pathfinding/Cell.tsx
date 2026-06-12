import { memo } from 'react'
import type { GridCell } from '../../types'
const CELL_COLORS: Record<string, string> = { EMPTY: '#ffffff', WALL: '#2C3E50', START: '#27ae60', END: '#e74c3c', FRONTIER: '#f1c40f', EXPLORED: '#3498db', PATH: '#e67e22',}
const CELL_COLORS_DARK: Record<string, string> = { EMPTY: '#2a2a3a', WALL: '#1a1a2e', START: '#2ecc71', END: '#e74c3c', FRONTIER: '#f39c12', EXPLORED: '#2980b9', PATH: '#d35400',}
interface CellProps { cell: GridCell
size: number
isDark: boolean
isStart: boolean
isEnd: boolean
cost?: { g: number; h: number; f: number }
onMouseDown: () => void
onMouseEnter: () => void}
function getColor(state: string, isDark: boolean): string { return isDark ? CELL_COLORS_DARK[state] ?? CELL_COLORS_DARK.EMPTY : CELL_COLORS[state] ?? CELL_COLORS.EMPTY}
export const Cell = memo(function Cell({ cell, size, isDark, isStart, isEnd, cost, onMouseDown, onMouseEnter,}: CellProps) { const color = isStart ? getColor('START', isDark) : isEnd ? getColor('END', isDark) : getColor(cell.state, isDark)
const isWall = cell.state === 'WALL'
let strokeColor = 'rgba(0,0,0,0.06)'
const strokeWidth = 0.5
if (isWall) { strokeColor = 'rgba(0,0,0,0.15)' }
return ( <g> <rect
x={cell.col * size}
y={cell.row * size}
width={size}
height={size}
fill={color}
stroke={strokeColor}
strokeWidth={strokeWidth}
rx={isWall ? 0 : 1}
ry={isWall ? 0 : 1}
style={{ cursor: 'pointer', transition: 'fill 0.12s ease, rx 0.12s ease', }}
onMouseDown={onMouseDown}
onMouseEnter={onMouseEnter} > <title> ({cell.row}, {cell.col}) — {cell.state} {cost ? ` — g:${cost.g}
h:${cost.h}
f:${cost.f}` : ''} </title> </rect> {(isStart || isEnd) && ( <text x={cell.col * size + size / 2}
y={cell.row * size + size / 2 + 1}
textAnchor="middle" dominantBaseline="middle" fill="#fff" fontSize={size * 0.45}
fontFamily="sans-serif" style={{ pointerEvents: 'none', userSelect: 'none' }} > {isStart ? 'S' : 'E'} </text> )} {cost && size > 20 && !isStart && !isEnd && !isWall && ( <text x={cell.col * size + size / 2}
y={cell.row * size + size / 2 + 3}
textAnchor="middle" dominantBaseline="middle" fill={isDark ? '#ffffff88' : '#00000088'}
fontSize={Math.min(size * 0.22, 8)}
fontFamily="monospace" style={{ pointerEvents: 'none', userSelect: 'none' }} > {cost.f} </text> )} </g> )})
