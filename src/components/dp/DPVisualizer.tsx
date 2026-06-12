import { useRef, useEffect } from 'react'
import type { DPFrame } from '../../types'

interface DPVisualizerProps {
  frame?: DPFrame | null
  onNavigate?: (direction: 'prev' | 'next') => void
}

export function DPVisualizer({ frame = null, onNavigate }: DPVisualizerProps) {
  const tableRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      if (e.key === 'ArrowLeft') { e.preventDefault(); onNavigate?.('prev') }
      if (e.key === 'ArrowRight') { e.preventDefault(); onNavigate?.('next') }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onNavigate])

  if (!frame) {
    return (
      <div
        style={{
          height: 200,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--text)',
          fontSize: 14,
          opacity: 0.5,
          fontStyle: 'italic',
        }}
      >
        Press Play to visualize
      </div>
    )
  }

  const cellW = 48
  const cellH = 28
  const labelW = 80

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        position: 'relative',
      }}
    >
      {frame.narration && (
        <div
          style={{
            fontSize: 12,
            lineHeight: 1.6,
            color: 'var(--text)',
            background: 'var(--accent-bg)',
            padding: '10px 14px',
            borderRadius: 'var(--radius-sm)',
          }}
        >
          {frame.narration}
        </div>
      )}

      {frame.result && (
        <div
          style={{
            padding: '10px 14px',
            background: 'var(--accent-bg)',
            borderRadius: 'var(--radius-sm)',
            color: 'var(--accent)',
            fontSize: 13,
            fontWeight: 600,
            fontFamily: 'var(--mono)',
          }}
        >
          Result: {frame.result}
        </div>
      )}

      <div
        ref={tableRef}
        style={{
          overflowX: 'auto',
          overflowY: 'auto',
          maxHeight: 420,
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-light)',
        }}
      >
        <div style={{ display: 'inline-block', minWidth: '100%', padding: 8 }}>
          <div
            style={{
              display: 'grid',
              gap: 1,
              fontSize: 11,
              fontFamily: 'var(--mono)',
            }}
          >
            <div style={{ display: 'flex', gap: 1, position: 'sticky', top: 0, zIndex: 2 }}>
              <div
                style={{
                  width: labelW,
                  height: cellH,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  color: 'var(--text)',
                  opacity: 0.5,
                  fontSize: 10,
                  position: 'sticky',
                  left: 0,
                  background: 'var(--bg-card)',
                  zIndex: 3,
                }}
              />
              {frame.colLabels.map((label, ci) => (
                <div
                  key={ci}
                  style={{
                    width: cellW,
                    height: cellH,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 600,
                    color: 'var(--accent)',
                    fontSize: 10,
                    textAlign: 'center',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    background: 'var(--code-bg)',
                    borderRadius: '2px 2px 0 0',
                  }}
                >
                  {label}
                </div>
              ))}
            </div>

            {frame.table.map((row, ri) => (
              <div key={ri} style={{ display: 'flex', gap: 1 }}>
                <div
                  style={{
                    width: labelW,
                    height: cellH,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 9,
                    color: 'var(--text)',
                    opacity: 0.6,
                    whiteSpace: 'pre-line',
                    textAlign: 'center',
                    lineHeight: 1.2,
                    position: 'sticky',
                    left: 0,
                    background: 'var(--bg-card)',
                    zIndex: 1,
                  }}
                >
                  {frame.rowLabels[ri]}
                </div>
                {row.map((cell, ci) => (
                  <div
                    key={ci}
                    style={{
                      width: cellW,
                      height: cellH,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: cell.highlight ? 'var(--accent-bg)' : 'var(--code-bg)',
                      border: cell.highlight ? '1px solid var(--accent-border)' : '1px solid transparent',
                      borderRadius: 2,
                      color: cell.highlight ? 'var(--accent)' : 'var(--text-h)',
                      fontWeight: cell.highlight ? 700 : 400,
                      fontSize: 12,
                    }}
                  >
                    {cell.value}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
