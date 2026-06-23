import { useRef, useEffect } from 'react'
import type { SortingFrame } from '../../types'
const COLORS = {
  default: '#0d9488',
  comparing: '#ef4444',
  pivot: '#f59e0b',
  sorted: '#10b981',
}
const COLOR_GRADIENTS: Record<string, [string, string]> = {
  default: ['#0d9488', '#2dd4bf'],
  comparing: ['#ef4444', '#f87171'],
  pivot: ['#f59e0b', '#fbbf24'],
  sorted: ['#10b981', '#34d399'],
}
const LEGEND_ITEMS = [
  { label: 'Default', color: COLORS.default },
  { label: 'Comparing', color: COLORS.comparing },
  { label: 'Pivot', color: COLORS.pivot },
  { label: 'Sorted', color: COLORS.sorted },
]
interface BarChartProps {
  frame: SortingFrame | null
maxValue: number
width: number
height: number
}
export function BarChart({
  frame,
  maxValue,
  width,
  height,
}: BarChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
const legendHeight = 24
const padTop = 8
const padBottom = 8
const totalHeight = height + legendHeight + padTop + padBottom
const chartHeight = height
useEffect(() => {
    const canvas = canvasRef.current
if (!canvas || !frame) {
      return
    }
const ctx = canvas.getContext('2d')
if (!ctx) {
      return
    }
const dpr = window.devicePixelRatio || 1
const cw = width
const ch = totalHeight
canvas.width = cw * dpr
canvas.height = ch * dpr
ctx.scale(dpr, dpr)
ctx.clearRect(0, 0, cw, ch)
const { data, highlights, highlightTypes } = frame
const n = data.length
if (n === 0) {
      return
    }
const gap = 1
const barWidth = (width - gap * (n - 1)) / n
const highlightSet = new Set(highlights)
const highlightTypeMap = new Map<number, string>()
if (highlightTypes && highlightTypes.length === highlights.length) {
  for (let hi = 0; hi < highlights.length; hi++) {
    highlightTypeMap.set(highlights[hi], highlightTypes[hi])
  }
}
const isSortedPhase =
      frame.narration.includes('sorted') ||
      frame.narration.includes('complete')
for (let i = 0; i < n; i++) {
      const barHeight =
        maxValue > 0
          ? (data[i] / maxValue) * (chartHeight - 4)
          : 0
const x = i * (barWidth + gap)
const y = chartHeight - barHeight - 2
let gradColors = COLOR_GRADIENTS.default
if (isSortedPhase) {
        gradColors = COLOR_GRADIENTS.sorted
      } else if (highlightSet.has(i)) {
        const hType = highlightTypeMap.get(i)
        if (hType === 'pivot') {
          gradColors = COLOR_GRADIENTS.pivot
        } else if (hType === 'sorted') {
          gradColors = COLOR_GRADIENTS.sorted
        } else {
          gradColors = COLOR_GRADIENTS.comparing
        }
      }
const gradient = ctx.createLinearGradient(
        x,
        y,
        x,
        chartHeight - 2,
      )

      gradient.addColorStop(0, gradColors[0])
      gradient.addColorStop(1, gradColors[1])
      ctx.fillStyle = gradient
const r = Math.min(barWidth * 0.35, 4)
const bx = x
const by = y
const bw = barWidth
const bh = barHeight

      ctx.beginPath()
      ctx.moveTo(bx + r, by)
      ctx.lineTo(bx + bw - r, by)
      ctx.quadraticCurveTo(bx + bw, by, bx + bw, by + r)
      ctx.lineTo(bx + bw, by + bh)
      ctx.lineTo(bx, by + bh)
      ctx.lineTo(bx, by + r)
      ctx.quadraticCurveTo(bx, by, bx + r, by)
      ctx.closePath()
      ctx.fill()
    }
ctx.fillStyle = 'var(--text)'
    ctx.globalAlpha = 0.5
ctx.font = '10px var(--sans)'
    ctx.textAlign = 'left'
const lx = 8
const ly = chartHeight + 20
const ls = 10
const lGap = 2
LEGEND_ITEMS.forEach((item, idx) => {
      const ox = lx + idx * (ls + lGap + 60 + 12)

      ctx.globalAlpha = 1
      ctx.fillStyle = item.color

      ctx.beginPath()
      ctx.moveTo(ox + 2, ly - 7)
      ctx.lineTo(ox + ls - 2, ly - 7)
      ctx.quadraticCurveTo(ox + ls, ly - 7, ox + ls, ly - 5)
      ctx.lineTo(ox + ls, ly + 3)
      ctx.quadraticCurveTo(ox + ls, ly + 5, ox + ls - 2, ly + 5)
      ctx.lineTo(ox + 2, ly + 5)
      ctx.quadraticCurveTo(ox, ly + 5, ox, ly + 3)
      ctx.lineTo(ox, ly - 5)
      ctx.quadraticCurveTo(ox, ly - 7, ox + 2, ly - 7)
      ctx.closePath()
      ctx.fill()

      ctx.fillStyle = 'var(--text)'
      ctx.globalAlpha = 0.7
      ctx.font = '10px var(--sans)'
      ctx.textBaseline = 'middle'
      ctx.fillText(item.label, ox + ls + 4, ly + 1)
    })
ctx.globalAlpha = 1
  }, [frame, maxValue, width, height, totalHeight, chartHeight])
if (!frame) {
    return (
      <div
style={{
          width,
          height: totalHeight,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--text)',
          fontSize: 14,
          opacity: 0.5,
          fontStyle: 'italic',
          fontFamily: 'var(--sans)',
        }}
      >
        Press
Play
to
visualize
      </div>
    )
  }
return (
    <canvas
ref={canvasRef}
style={{
        width,
        height: totalHeight,
      }}
role='img'
      aria-label={frame.narration ?? 'Sorting visualization'}
    />
  )
}
