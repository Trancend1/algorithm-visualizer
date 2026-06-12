import type { ReactNode } from 'react'

interface AlgorithmState {
  label: string
  render: () => ReactNode
  stats: { label: string; value: number }[]
}

interface CompareModeProps {
  left: AlgorithmState
  right: AlgorithmState
}

export function CompareMode({ left, right }: CompareModeProps) {
  return (
    <div
      style={{
        display: 'flex',
        gap: 20,
        flexWrap: 'wrap',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          flex: '1 1 400px',
          minWidth: 300,
          background: 'var(--bg-card)',
          borderRadius: 'var(--radius-lg)',
          padding: 16,
          boxShadow: 'var(--shadow-sm)',
          border: '1px solid var(--border-light)',
        }}
      >
        <div
          style={{
            fontSize: 12,
            fontWeight: 700,
            color: 'var(--accent)',
            marginBottom: 12,
            textAlign: 'center',
            letterSpacing: '0.02em',
          }}
        >
          {left.label}
        </div>

        {left.render()}

        {left.stats.length > 0 && (
          <div style={{ marginTop: 12 }}>
            <StatsRow metrics={left.stats} />
          </div>
        )}
      </div>

      <div
        style={{
          flex: '1 1 400px',
          minWidth: 300,
          background: 'var(--bg-card)',
          borderRadius: 'var(--radius-lg)',
          padding: 16,
          boxShadow: 'var(--shadow-sm)',
          border: '1px solid var(--border-light)',
        }}
      >
        <div
          style={{
            fontSize: 12,
            fontWeight: 700,
            color: 'var(--accent)',
            marginBottom: 12,
            textAlign: 'center',
            letterSpacing: '0.02em',
          }}
        >
          {right.label}
        </div>

        {right.render()}

        {right.stats.length > 0 && (
          <div style={{ marginTop: 12 }}>
            <StatsRow metrics={right.stats} />
          </div>
        )}
      </div>
    </div>
  )
}

function StatsRow({
  metrics,
}: {
  metrics: { label: string; value: number }[]
}) {
  const maxVal = Math.max(...metrics.map((m) => m.value), 1)

  return (
    <div
      style={{
        display: 'flex',
        gap: 8,
        justifyContent: 'center',
        fontFamily: 'var(--mono)',
        fontSize: 12,
      }}
    >
      {metrics.map((m) => (
        <div
          key={m.label}
          style={{
            background: 'var(--code-bg)',
            borderRadius: 'var(--radius-sm)',
            padding: '6px 12px',
            textAlign: 'center',
            flex: 1,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              color: 'var(--text)',
              fontSize: 10,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              marginBottom: 2,
            }}
          >
            {m.label}
          </div>

          <div
            style={{
              color: 'var(--text-h)',
              fontWeight: 700,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {m.value}
          </div>

          <div
            style={{
              height: 2,
              width: `${(m.value / maxVal) * 100}%`,
              background: 'var(--accent)',
              borderRadius: 1,
              marginTop: 4,
              transition: 'width 0.15s ease',
            }}
          />
        </div>
      ))}
    </div>
  )
}
