import { useState, useCallback, useEffect } from 'react'
import { useAlgorithm } from '../../hooks/useAlgorithm'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { treeTraversals } from '../../algorithms/tree'
import type { TreeFrame } from '../../types'
import { PlaybackControls } from '../sorting/PlaybackControls'
import { BottomSheet } from '../shared/BottomSheet'

type TraversalType = 'preorder' | 'inorder' | 'postorder' | 'levelorder'

const TRAVERSAL_CONFIGS: Record<TraversalType, { label: string; complexity: string; description: string }> = {
  preorder: {
    label: 'Preorder',
    complexity: 'O(n)',
    description: 'Root -> Left -> Right. Used to copy the tree.',
  },
  inorder: {
    label: 'Inorder',
    complexity: 'O(n)',
    description: 'Left -> Root -> Right. Produces sorted order for BST.',
  },
  postorder: {
    label: 'Postorder',
    complexity: 'O(n)',
    description: 'Left -> Right -> Root. Used to delete the tree.',
  },
  levelorder: {
    label: 'Level Order',
    complexity: 'O(n)',
    description: 'BFS traversal level by level using a queue.',
  },
}

export function TreeVisualizer() {
  const [traversalType, setTraversalType] = useState<TraversalType>('inorder')
  const [values] = useState<number[]>([10, 5, 15, 3, 7, 12, 18, 1, 4, 6, 8, 11, 13, 16, 20])
  const isMobile = useMediaQuery('(max-width: 900px)')

  const generator = useCallback(
    () => treeTraversals(values, traversalType),
    [values, traversalType],
  )

  const {
    frames, currentFrame, playback, speed, play, pause,
    stepForward, stepBackward, jumpToStart, setSpeed, currentState,
  } = useAlgorithm<TreeFrame>(generator)

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      if (e.code === 'Space') {
        e.preventDefault()
        if (playback === 'playing') pause()
        else play()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [playback, play, pause])

  const config = TRAVERSAL_CONFIGS[traversalType]
  const isPlaying = playback === 'playing'
  const visitedValues = (currentState?.visited ?? [])
    .map((id) => values[id] ?? id)
    .slice(0, 20)
  const comparisons = currentState?.meta?.comparisons ?? 0

  return (
    <div className="viz-layout">
      <div className="viz-main" style={{ alignItems: isMobile ? 'stretch' : 'center' }}>
        <div className="viz-header">
          <label
            style={{
              fontSize: 13, color: 'var(--text)', fontWeight: 500,
              display: 'flex', alignItems: 'center', gap: 8,
            }}
          >
            Traversal
            <select
              value={traversalType}
              onChange={(e) => setTraversalType(e.target.value as TraversalType)}
              style={{
                padding: '6px 10px', borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border)', background: 'var(--bg-card)',
                color: 'var(--text-h)', fontSize: 13, cursor: 'pointer', fontWeight: 600,
              }}
            >
              {Object.entries(TRAVERSAL_CONFIGS).map(([key, cfg]) => (
                <option key={key} value={key}>{cfg.label}</option>
              ))}
            </select>
          </label>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {visitedValues.map((val, i) => (
              <span
                key={i}
                style={{
                  padding: '2px 8px', background: 'var(--accent-bg)',
                  color: 'var(--accent)', borderRadius: 'var(--radius-sm)',
                  fontSize: 11, fontFamily: 'var(--mono)', fontWeight: 600,
                }}
              >
                {val}
              </span>
            ))}
          </div>
        </div>
        <div className="viz-canvas-wrap" style={{ minHeight: 350, display: 'flex', justifyContent: 'center' }}>
          <TreeCanvas frame={currentState} values={values} />
        </div>
        <PlaybackControls
          running={isPlaying}
          currentStep={currentFrame}
          totalSteps={frames.length}
          speed={speed}
          onPlay={play}
          onPause={pause}
          onStepForward={stepForward}
          onStepBackward={stepBackward}
          onReset={jumpToStart}
          onSpeedChange={setSpeed}
        />
        <div
          style={{
            background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)',
            padding: '14px 18px', boxShadow: 'var(--shadow-sm)',
            border: '1px solid var(--border-light)',
            display: 'flex', flexDirection: 'column', gap: 6,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div
              style={{
                fontSize: 11, fontWeight: 600, textTransform: 'uppercase',
                letterSpacing: '0.06em', color: 'var(--text)', opacity: 0.6,
              }}
            >
              {config.label}
            </div>
            <div
              style={{
                fontSize: 11, fontFamily: 'var(--mono)', color: 'var(--accent)',
                fontWeight: 600, background: 'var(--accent-bg)',
                padding: '2px 8px', borderRadius: 'var(--radius-sm)',
              }}
            >
              {comparisons} comp
            </div>
          </div>
          <div style={{ fontSize: 12, fontFamily: 'var(--mono)', color: 'var(--accent)' }}>
            Complexity: {config.complexity}
          </div>
          <p style={{ fontSize: 12, lineHeight: 1.5, color: 'var(--text)', margin: 0 }}>
            {config.description}
          </p>
        </div>
        {isMobile && (
          <BottomSheet label="Narration">
            <div
              style={{
                background: 'var(--code-bg)', borderRadius: 'var(--radius-md)',
                padding: '14px 16px', fontSize: 13, lineHeight: 1.7, color: 'var(--text-h)',
              }}
            >
              {currentState?.narration ?? 'Select traversal type and press Play.'}
            </div>
          </BottomSheet>
        )}
      </div>
      <div className="viz-sidebar" style={isMobile ? { display: 'none' } : {}}>
        <div
          style={{
            background: 'var(--code-bg)', borderRadius: 'var(--radius-md)',
            padding: '14px 16px', fontSize: 13, lineHeight: 1.7,
            color: 'var(--text-h)', minHeight: 60,
          }}
        >
          <div
            style={{
              fontSize: 10, fontWeight: 700, textTransform: 'uppercase',
              letterSpacing: '0.08em', color: 'var(--text)', opacity: 0.5, marginBottom: 8,
            }}
          >
            Narration
          </div>
          <div>{currentState?.narration ?? 'Select traversal type and press Play.'}</div>
        </div>
      </div>
    </div>
  )
}

function TreeCanvas({ frame }: { frame: TreeFrame | null; values: number[] }) {
  if (!frame || frame.nodes.length === 0) {
    return (
      <div
        style={{
          width: 600, height: 350, display: 'flex', alignItems: 'center',
          justifyContent: 'center', color: 'var(--text)', fontSize: 14,
          opacity: 0.5, fontStyle: 'italic',
        }}
      >
        Press Play to visualize
      </div>
    )
  }

  const width = 600
  const height = 350

  return (
    <svg width={width} height={height} style={{ display: 'block' }}>
      {frame.edges.map((e, i) => {
        const from = frame.nodes.find((n) => n.id === e.from)
        const to = frame.nodes.find((n) => n.id === e.to)
        if (!from || !to) return null
        return (
          <line
            key={`e-${i}`}
            x1={from.x} y1={from.y}
            x2={to.x} y2={to.y}
            stroke="var(--border)"
            strokeWidth={1.5}
          />
        )
      })}
      {frame.nodes.map((n) => {
        const isCurrent = frame.current === n.id
        const isVisited = frame.visited?.includes(n.id) ?? false
        let fill = '#6366f1'
        let stroke = 'transparent'
        if (isCurrent) {
          fill = '#f59e0b'
          stroke = '#fff'
        } else if (isVisited) {
          fill = '#0d9488'
        }
        return (
          <g key={`n-${n.id}`}>
            <circle
              cx={n.x} cy={n.y} r={18}
              fill={fill}
              stroke={stroke}
              strokeWidth={2}
              opacity={isVisited || isCurrent ? 1 : 0.5}
            />
            <text
              x={n.x} y={n.y + 4}
              textAnchor="middle" dominantBaseline="middle"
              fill="#fff" fontSize={11} fontWeight={600} fontFamily="var(--sans)"
            >
              {n.value}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
