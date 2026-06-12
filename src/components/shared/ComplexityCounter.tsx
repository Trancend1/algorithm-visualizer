interface ComplexityData {
  best?: string
  average?: string
  worst?: string
  time?: string
  space: string
}

interface ComplexityCounterProps {
  algorithmType: string
  complexities: ComplexityData
}

export function ComplexityCounter({ algorithmType, complexities }: ComplexityCounterProps) {
  const tags: { label: string; value: string }[] = []

  if (complexities.time) {
    tags.push({ label: 'Time', value: complexities.time })
  } else {
    if (complexities.best) tags.push({ label: 'Best', value: complexities.best })
    if (complexities.average) tags.push({ label: 'Avg', value: complexities.average })
    if (complexities.worst) tags.push({ label: 'Worst', value: complexities.worst })
  }
  tags.push({ label: 'Space', value: complexities.space })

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
          Complexity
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
          {algorithmType}
        </span>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${tags.length}, 1fr)`,
          gap: 8,
        }}
      >
        {tags.map((tag) => (
          <div
            key={tag.label}
            style={{
              background: 'var(--code-bg)',
              borderRadius: 'var(--radius-sm)',
              padding: '8px 10px',
              textAlign: 'center',
            }}
          >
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
              {tag.label}
            </div>
            <div
              style={{
                color: 'var(--accent)',
                fontSize: 13,
                fontWeight: 700,
                fontFamily: 'var(--mono)',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {tag.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
