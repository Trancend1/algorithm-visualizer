import { useState, useCallback, useEffect, useMemo } from 'react'
import { useAlgorithm } from '../../hooks/useAlgorithm'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { dijkstra, astar, bfsGrid, generateMaze } from '../../algorithms/pathfinding'
import { PATH_ALGORITHM_CONFIGS } from '../../types'
import type { PathAlgorithmType, PathfindingFrame, GridCell } from '../../types'
import { Grid } from './Grid'
import { PathfindingStats } from './PathfindingStats'
import { PlaybackControls } from '../sorting/PlaybackControls'
import { ExplanationPanel } from '../shared/ExplanationPanel'
import { CompareMode } from '../shared/CompareMode'
import { BottomSheet } from '../shared/BottomSheet'

type ExplanationLevel = 'brief' | 'detailed' | 'technical'

const ROWS = 20
const COLS = 20
const START: [number, number] = [1, 1]
const END: [number, number] = [18, 18]

function makeEmptyGrid(): GridCell[][] {
  return Array.from({ length: ROWS }, (_, r) =>
    Array.from({ length: COLS }, (_, c) => ({
      state: 'EMPTY' as const,
      row: r,
      col: c,
    })),
  )
}

const ALGORITHM_FUNCTIONS: Record<
  PathAlgorithmType,
  (grid: GridCell[][], start: [number, number], end: [number, number]) => Generator<PathfindingFrame>
> = {
  dijkstra,
  astar,
  bfsgrid: (grid, start, end) => bfsGrid(
    grid.map((row) => row.map((cell) => cell.state === 'WALL' ? 1 : 0)),
    start[0],
    start[1],
    end[0],
    end[1],
  ),
}

export function PathfindingVisualizer() {
  const [algorithm, setAlgorithm] = useState<PathAlgorithmType>('astar')
  const [grid, setGrid] = useState<GridCell[][]>(makeEmptyGrid)
  const [explainLevel, setExplainLevel] = useState<ExplanationLevel>('brief')
  const [compareMode, setCompareMode] = useState(false)
  const [compareAlgo, setCompareAlgo] = useState<PathAlgorithmType>('dijkstra')
  const isMobile = useMediaQuery('(max-width: 900px)')

  const generator = useCallback(
    () => ALGORITHM_FUNCTIONS[algorithm](grid, START, END),
    [algorithm, grid],
  )

  const {
    frames, currentFrame, playback, speed, play, pause,
    stepForward, stepBackward, jumpToStart, setSpeed, currentState,
  } = useAlgorithm<PathfindingFrame>(generator)

  const isPlaying = playback === 'playing'
  const config = PATH_ALGORITHM_CONFIGS[algorithm]
  const displayGrid = currentState?.grid ?? grid

  const handleToggleWall = useCallback((row: number, col: number) => {
    setGrid((prev) => {
      const copy = prev.map((r) => r.map((c) => ({ ...c })))
      const cell = copy[row][col]
      cell.state = cell.state === 'WALL' ? 'EMPTY' : 'WALL'
      return copy
    })
  }, [])

  const handleGenerateMaze = useCallback(() => {
    const mazeFrames = Array.from(generateMaze(ROWS, COLS))
    const finalGrid = mazeFrames[mazeFrames.length - 1].grid
    setGrid(finalGrid)
  }, [])

  const handleReset = useCallback(() => setGrid(makeEmptyGrid()), [])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      switch (e.code) {
        case 'Digit1': e.preventDefault(); setExplainLevel('brief'); break
        case 'Digit2': e.preventDefault(); setExplainLevel('detailed'); break
        case 'Digit3': e.preventDefault(); setExplainLevel('technical'); break
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  const algoOptions = useMemo(
    () => [
      { value: 'bfsgrid', label: 'BFS Grid' },
      { value: 'dijkstra', label: 'Dijkstra' },
      { value: 'astar', label: 'A*' },
    ],
    [],
  )

  const getStats = useCallback(
    (frame: PathfindingFrame | null) => {
      if (!frame) return []
      const metrics: { label: string; value: number }[] = [
        { label: 'Explored', value: frame.visited.length },
        { label: 'Frontier', value: frame.frontier.length },
      ]
      if (frame.path) metrics.push({ label: 'Path', value: frame.path.length - 1 })
      return metrics
    },
    [],
  )

  const toStatsData = useCallback((frame: PathfindingFrame | null) => {
    if (!frame) return null
    return {
      visited: frame.visited.length,
      pathLength: frame.path?.length ?? 0,
      operations: frame.visited.length + frame.frontier.length,
    }
  }, [])

  const compareFramesA = useMemo(() => Array.from(ALGORITHM_FUNCTIONS[algorithm](grid, START, END)), [algorithm, grid])
  const compareFramesB = useMemo(() => Array.from(ALGORITHM_FUNCTIONS[compareAlgo](grid, START, END)), [compareAlgo, grid])
  const compareIndexA = Math.min(currentFrame, Math.max(compareFramesA.length - 1, 0))
  const compareIndexB = Math.min(currentFrame, Math.max(compareFramesB.length - 1, 0))
  const compareFrameA = compareFramesA[compareIndexA] ?? null
  const compareFrameB = compareFramesB[compareIndexB] ?? null

  const sidebar = (
    <>
      <ExplanationPanel
        narration={currentState?.narration ?? 'Set up walls and press Play to visualize.'}
        algoLabel={config.label}
        algoDescription={config.description}
        complexity={`Complexity: ${config.complexity} | Heuristic: ${config.heuristic}`}
        level={explainLevel}
        onLevelChange={setExplainLevel}
      />
    </>
  )

  if (compareMode) {
    return (
      <div>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '16px 28px 0' }}>
          <button
            onClick={() => setCompareMode(false)}
            style={{
              padding: '6px 14px', borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border)', background: 'var(--btn-bg)',
              color: 'var(--text-h)', fontSize: 13, cursor: 'pointer',
            }}
          >
            &larr; Back to Single View
          </button>
        </div>
        <CompareMode
          left={{
            label: config.label,
            render: () => <div className="viz-pf-wrap"><Grid grid={compareFrameA?.grid ?? grid} start={START} end={END} /></div>,
            stats: getStats(compareFrameA),
          }}
          right={{
            label: PATH_ALGORITHM_CONFIGS[compareAlgo].label,
            render: () => <div className="viz-pf-wrap"><Grid grid={compareFrameB?.grid ?? grid} start={START} end={END} /></div>,
            stats: getStats(compareFrameB),
          }}
        />
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 16 }}>
          <select
            value={compareAlgo}
            onChange={(e) => setCompareAlgo(e.target.value as PathAlgorithmType)}
            style={{ padding: '8px 12px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', background: 'var(--bg-card)', color: 'var(--text-h)' }}
          >
            {algoOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        </div>
      </div>
    )
  }

  return (
    <div className="viz-layout">
      <div className="viz-main" style={{ alignItems: isMobile ? 'stretch' : 'center' }}>
        <div className="viz-pf-wrap">
          <Grid
            grid={displayGrid}
            onCellClick={handleToggleWall}
            start={START}
            end={END}
          />
        </div>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
          <select
            value={algorithm}
            onChange={(e) => setAlgorithm(e.target.value as PathAlgorithmType)}
            disabled={isPlaying}
            style={{
              padding: '6px 10px', borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border)', background: 'var(--bg-card)',
              color: 'var(--text-h)', fontSize: 12, fontWeight: 600,
            }}
          >
            {algoOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
          <button
            onClick={handleGenerateMaze}
            disabled={isPlaying}
            style={{
              padding: '6px 14px', borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border)', background: 'var(--btn-bg)',
              color: 'var(--text-h)', fontSize: 12, fontWeight: 500,
              cursor: isPlaying ? 'not-allowed' : 'pointer',
              opacity: isPlaying ? 0.5 : 1,
            }}
          >
            Generate Maze
          </button>
          <button
            onClick={handleReset}
            disabled={isPlaying}
            style={{
              padding: '6px 14px', borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border)', background: 'var(--btn-bg)',
              color: 'var(--text-h)', fontSize: 12, fontWeight: 500,
              cursor: isPlaying ? 'not-allowed' : 'pointer',
              opacity: isPlaying ? 0.5 : 1,
            }}
          >
            Reset Grid
          </button>
          <button
            onClick={() => setCompareMode(true)}
            style={{
              padding: '6px 14px', borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--accent-border)', background: 'var(--accent-bg)',
              color: 'var(--accent)', fontSize: 12, fontWeight: 600, cursor: 'pointer',
            }}
          >
            Compare
          </button>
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
        <PathfindingStats stats={toStatsData(currentState)} algorithm={config.label} />
        {isMobile && (
          <BottomSheet label="Explanation & Info">{sidebar}</BottomSheet>
        )}
      </div>
      <div className="viz-sidebar" style={isMobile ? { display: 'none' } : {}}>
        {sidebar}
      </div>
    </div>
  )
}
