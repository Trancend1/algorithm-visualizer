import { useState, useCallback, useMemo, useEffect } from 'react'
import { useAlgorithm } from '../../hooks/useAlgorithm'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { bfs, dfs, bellmanford, floydwarshall, kruskal, prims, topologicalsort } from '../../algorithms/graph'
import { GRAPH_ALGORITHM_CONFIGS } from '../../types'
import type { GraphAlgorithmType, GraphFrame, GraphNode, GraphEdge } from '../../types'
import { PlaybackControls } from '../sorting/PlaybackControls'
import { ExplanationPanel } from '../shared/ExplanationPanel'
import { BottomSheet } from '../shared/BottomSheet'

type ExplanationLevel = 'brief' | 'detailed' | 'technical'

function makeSampleGraph(): { nodes: GraphNode[]; edges: GraphEdge[] } {
  const nodes: GraphNode[] = [
    { id: 0, label: 'A', x: 200, y: 30 },
    { id: 1, label: 'B', x: 350, y: 30 },
    { id: 2, label: 'C', x: 120, y: 130 },
    { id: 3, label: 'D', x: 280, y: 130 },
    { id: 4, label: 'E', x: 400, y: 130 },
    { id: 5, label: 'F', x: 200, y: 230 },
    { id: 6, label: 'G', x: 350, y: 230 },
  ]
  const edges: GraphEdge[] = [
    { from: 0, to: 1, weight: 4 },
    { from: 0, to: 2, weight: 2 },
    { from: 1, to: 3, weight: 5 },
    { from: 1, to: 4, weight: 3 },
    { from: 2, to: 3, weight: 1 },
    { from: 2, to: 5, weight: 6 },
    { from: 3, to: 4, weight: 2 },
    { from: 3, to: 5, weight: 3 },
    { from: 3, to: 6, weight: 4 },
    { from: 4, to: 6, weight: 1 },
    { from: 5, to: 6, weight: 5 },
  ]
  return { nodes, edges }
}

const GRAPH_FUNCTIONS: Record<GraphAlgorithmType, (nodes: GraphNode[], edges: GraphEdge[], startId?: number) => Generator<GraphFrame>> = {
  bfs: (nodes, edges) => bfs(nodes, edges, 0),
  dfs: (nodes, edges) => dfs(nodes, edges, 0),
  bellmanford: (nodes, edges) => bellmanford(nodes, edges, 0),
  floydwarshall: (nodes, edges) => floydwarshall(nodes, edges),
  kruskal: (nodes, edges) => kruskal(nodes, edges),
  prim: (nodes, edges) => prims(nodes, edges),
  topological: (nodes, edges) => topologicalsort(nodes, edges),
}

export function GraphVisualizer() {
  const [algorithm, setAlgorithm] = useState<GraphAlgorithmType>('bfs')
  const graphData = useMemo(() => makeSampleGraph(), [])
  const [explainLevel, setExplainLevel] = useState<ExplanationLevel>('brief')
  const isMobile = useMediaQuery('(max-width: 900px)')
  const generator = useCallback(
    () => GRAPH_FUNCTIONS[algorithm](graphData.nodes, graphData.edges),
    [algorithm, graphData],
  )
  const {
    frames, currentFrame, playback, speed, play, pause,
    stepForward, stepBackward, jumpToStart, setSpeed, currentState,
  } = useAlgorithm<GraphFrame>(generator)

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      switch (e.code) {
        case 'Digit1': setExplainLevel('brief'); break
        case 'Digit2': setExplainLevel('detailed'); break
        case 'Digit3': setExplainLevel('technical'); break
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  const config = GRAPH_ALGORITHM_CONFIGS[algorithm]
  const isPlaying = playback === 'playing'
  const visitedCount = currentState?.visited.length ?? 0
  const edgeCount = currentState?.edges.length ?? 0
  const comparisons = currentState?.meta?.comparisons ?? 0
  const operations = currentState?.meta?.operations ?? 0
  const pathEdges = currentState?.path?.length ?? 0

  return (
    <div className="viz-layout">
      <div className="viz-main" style={{ alignItems: isMobile ? 'stretch' : 'center' }}>
        <div className="viz-header">
          <label style={{ fontSize: 13, color: 'var(--text)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 8 }}>
            Algorithm
            <select
              value={algorithm}
              onChange={(e) => setAlgorithm(e.target.value as GraphAlgorithmType)}
              style={{
                padding: '6px 10px', borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border)', background: 'var(--bg-card)',
                color: 'var(--text-h)', fontSize: 13, cursor: 'pointer', fontWeight: 600,
              }}
            >
              {Object.entries(GRAPH_ALGORITHM_CONFIGS).map(([key, cfg]) => (
                <option key={key} value={key}>{cfg.label}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="viz-canvas-wrap" style={{ minHeight: 300, display: 'flex', justifyContent: 'center' }}>
          <GraphCanvas frame={currentState} width={500} height={280} />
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
        {isMobile && (
          <BottomSheet label="Explanation & Info">
            <ExplanationPanel
              narration={currentState?.narration ?? 'Select algorithm and press Play.'}
              algoLabel={config.label}
              algoDescription={config.description}
              complexity={`Complexity: ${config.complexity}`}
              level={explainLevel}
              onLevelChange={setExplainLevel}
            />
          </BottomSheet>
        )}
      </div>
      <div className="viz-sidebar" style={isMobile ? { display: 'none' } : {}}>
        <div
          style={{
            background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)',
            padding: '14px 18px', boxShadow: 'var(--shadow-sm)',
            border: '1px solid var(--border-light)',
            display: 'flex', flexDirection: 'column', gap: 10,
          }}
        >
          <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text)', opacity: 0.6 }}>
            Graph Stats
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
            <StatBox label="Nodes" value={graphData.nodes.length} />
            <StatBox label="Edges" value={edgeCount} />
            <StatBox label="Visited" value={visitedCount} />
            <StatBox label="Path" value={pathEdges} />
            <StatBox label="Compares" value={comparisons} />
            <StatBox label="Ops" value={operations} />
          </div>
        </div>
        <ExplanationPanel
          narration={currentState?.narration ?? 'Select algorithm and press Play.'}
          algoLabel={config.label}
          algoDescription={config.description}
          complexity={`Complexity: ${config.complexity}`}
          level={explainLevel}
          onLevelChange={setExplainLevel}
        />
      </div>
    </div>
  )
}

function StatBox({ label, value }: { label: string; value: number }) {
  return (
    <div
      style={{
        background: 'var(--code-bg)', borderRadius: 'var(--radius-sm)',
        padding: '8px 10px', textAlign: 'center',
      }}
    >
      <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text)', opacity: 0.5, marginBottom: 2 }}>
        {label}
      </div>
      <div style={{ fontSize: 16, fontWeight: 700, fontFamily: 'var(--mono)', color: 'var(--text-h)', fontVariantNumeric: 'tabular-nums' }}>
        {value.toLocaleString()}
      </div>
    </div>
  )
}

function GraphCanvas({ frame, width, height }: { frame: GraphFrame | null; width: number; height: number }) {
  if (!frame) {
    return (
      <div
        style={{
          width, height, display: 'flex', alignItems: 'center',
          justifyContent: 'center', color: 'var(--text)', fontSize: 14,
          opacity: 0.5, fontStyle: 'italic',
        }}
      >
        Press Play to visualize
      </div>
    )
  }
  return (
    <svg width={width} height={height} style={{ display: 'block' }}>
      {frame.edges.map((e, i) => {
        const from = frame.nodes.find((n) => n.id === e.from)
        const to = frame.nodes.find((n) => n.id === e.to)
        if (!from || !to) return null
        const inPath = frame.path?.includes(e.from) && frame.path?.includes(e.to)
        return (
          <g key={`e-${i}`}>
            <line
              x1={from.x} y1={from.y} x2={to.x} y2={to.y}
              stroke={inPath ? '#0d9488' : '#4a4a5a'}
              strokeWidth={inPath ? 3 : 1.5}
              strokeOpacity={inPath ? 1 : 0.3}
            />
            <text
              x={(from.x + to.x) / 2} y={(from.y + to.y) / 2 - 6}
              textAnchor="middle" fill="var(--text)" fontSize={10}
              fontFamily="var(--mono)" opacity={0.6}
            >
              {e.weight}
            </text>
          </g>
        )
      })}
      {frame.nodes.map((n) => {
        const visited = frame.visited?.includes(n.id) ?? false
        const current = frame.current === n.id
        const inPath = frame.path?.includes(n.id) ?? false
        let fill = '#6366f1'
        if (current) fill = '#f59e0b'
        else if (inPath) fill = '#0d9488'
        else if (visited) fill = '#8b5cf6'
        return (
          <g key={`n-${n.id}`}>
            <circle
              cx={n.x} cy={n.y} r={22}
              fill={fill}
              stroke={current ? '#fff' : 'transparent'}
              strokeWidth={2}
              opacity={visited || current || inPath ? 1 : 0.4}
            />
            <text
              x={n.x} y={n.y + 1}
              textAnchor="middle" dominantBaseline="middle"
              fill="#fff" fontSize={12} fontWeight={700} fontFamily="var(--sans)"
            >
              {n.label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
