interface StatsData {
  visited: number
  pathLength: number
  operations: number
}

interface PathfindingStatsProps {
  stats: StatsData | null
  algorithm: string
}

export function PathfindingStats({ stats, algorithm }: PathfindingStatsProps) {
  const items = stats
    ? [
        { label: 'Visited', value: stats.visited, color: 'var(--accent-light)' },
        { label: 'Path Length', value: stats.pathLength, color: '#2dd4bf' },
        { label: 'Operations', value: stats.operations, color: 'var(--accent)' },
      ]
    : []

  return (
    <div
      style={{
        background: 'var(--bg-card)',
        borderRadius: 'var(--radius-lg)',
        padding: '16px 18px',
        boxShadow: 'var(--shadow-sm)',
        border: '1px solid var(--border-light)',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <span
          style={{
            fontSize: 11,
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            color: 'var(--text)',
            opacity: 0.6,
          }}
        >
          Statistics
        </span>
        <span
          style={{
            fontSize: 11,
            fontFamily: 'var(--mono)',
            color: 'var(--accent)',
            fontWeight: 600,
            background: 'var(--accent-bg)',
            padding: '2px 8px',
            borderRadius: 'var(--radius-sm)',
          }}
        >
          {algorithm}
        </span>
      </div>

      {items.length > 0 ? (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${items.length}, 1fr)`,
            gap: 8,
          }}
        >
          {items.map((item) => (
            <div
              key={item.label}
              style={{
                background: 'var(--code-bg)',
                borderRadius: 'var(--radius-sm)',
                padding: '10px 12px',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: 3,
                  height: '100%',
                  background: item.color,
                  borderRadius: '0 2px 2px 0',
                }}
              />
              <div
                style={{
                  color: 'var(--text)',
                  fontSize: 10,
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  marginBottom: 4,
                }}
              >
                {item.label}
              </div>
              <div
                style={{
                  color: 'var(--text-h)',
                  fontSize: 20,
                  fontWeight: 700,
                  fontVariantNumeric: 'tabular-nums',
                  fontFamily: 'var(--mono)',
                }}
              >
                {item.value.toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div
          style={{
            color: 'var(--text)',
            fontSize: 13,
            opacity: 0.5,
            fontStyle: 'italic',
            textAlign: 'center',
            padding: '12px 0',
          }}
        >
          No stats available
        </div>
      )}
    </div>
  )
}
