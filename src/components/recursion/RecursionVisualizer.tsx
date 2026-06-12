import { useEffect } from 'react'
import type { RecursionFrame } from '../../types'

interface RecursionVisualizerProps {
  frame?: RecursionFrame | null
  onNavigate?: (direction: 'prev' | 'next') => void
}

export function RecursionVisualizer({ frame = null, onNavigate }: RecursionVisualizerProps) {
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
          height: 160,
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

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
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

      <div style={{ display: 'flex', gap: 24 }}>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: 10,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: 'var(--text)',
              opacity: 0.5,
              marginBottom: 8,
            }}
          >
            Call Stack
          </div>
          <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: 3 }}>
            {frame.callStack.length === 0 ? (
              <div
                style={{
                  padding: '20px',
                  textAlign: 'center',
                  color: 'var(--text)',
                  fontSize: 12,
                  opacity: 0.5,
                }}
              >
                Stack empty — computation complete
              </div>
            ) : (
              frame.callStack.map((call) => {
                const isHL = frame.highlightedCall === call.id
                return (
                  <div
                    key={call.id}
                    style={{
                      padding: '6px 12px',
                      marginLeft: call.depth * 16,
                      background: isHL ? 'var(--accent-bg)' : 'var(--code-bg)',
                      border: `1px solid ${isHL ? 'var(--accent-border)' : 'var(--border)'}`,
                      borderRadius: 'var(--radius-sm)',
                      color: isHL ? 'var(--accent)' : 'var(--text-h)',
                      fontSize: 12,
                      fontFamily: 'var(--mono)',
                      fontWeight: isHL ? 600 : 400,
                    }}
                  >
                    {call.name}({call.params})
                  </div>
                )
              })
            )}
          </div>
        </div>

        <div style={{ width: 180, display: 'flex', flexDirection: 'column', gap: 12 }}>
          {frame.result && (
            <>
              <div
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: 'var(--text)',
                  opacity: 0.5,
                }}
              >
                Result
              </div>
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
                {frame.result}
              </div>
            </>
          )}
          <div
            style={{
              fontSize: 10,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: 'var(--text)',
              opacity: 0.5,
            }}
          >
            Depth
          </div>
          <div
            style={{
              fontSize: 28,
              fontWeight: 700,
              color: 'var(--text-h)',
              fontFamily: 'var(--mono)',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {frame.callStack.length}
          </div>
        </div>
      </div>
    </div>
  )
}
