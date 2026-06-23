import { useState, useCallback, useMemo, useEffect } from 'react'
import { useAlgorithm } from '../../hooks/useAlgorithm'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { quicksort, mergeSort, heapsort, radixsort, bubblesort, selectionsort, insertionsort, shellsort, countingsort, bucketsort, timsort, introsort, cocktailsort, combsort } from '../../algorithms/sorting'
import { ALGORITHM_CONFIGS } from '../../types'
import type { AlgorithmType, SortingFrame } from '../../types'
import { BarChart } from './BarChart'
import { PlaybackControls } from './PlaybackControls'
import { InputGenerator } from './InputGenerator'
import { ComplexityCounter } from '../shared/ComplexityCounter'
import { ExplanationPanel } from '../shared/ExplanationPanel'
import { BottomSheet } from '../shared/BottomSheet'

type ExplanationLevel = 'brief' | 'detailed' | 'technical'

const BAR_COLORS = [
  { label: 'Default', color: '#0d9488' },
  { label: 'Comparing', color: '#ef4444' },
  { label: 'Pivot', color: '#f59e0b' },
  { label: 'Sorted', color: '#10b981' },
]

const ALGORITHM_FUNCTIONS: Record<AlgorithmType, (arr: number[]) => Generator<SortingFrame>> = {
  quicksort,
  mergesort: mergeSort,
  heapsort,
  radixsort,
  bubblesort,
  selectionsort,
  insertionsort,
  shellsort,
  countingsort,
  bucketsort,
  timsort,
  introsort,
  cocktailsort,
  combsort,
}

const CANVAS_WIDTH = 700
const CANVAS_HEIGHT = 400

interface SortingVisualizerProps {
  array?: number[]
  onGenerate?: (array: number[]) => void
  algorithm?: string
  onAlgorithmChange?: (algorithm: string) => void
}

const DEFAULT_ARRAY = [96, 34, 142, 58, 12, 180, 73, 21, 155, 44, 118, 88]

export function SortingVisualizer({
  array: controlledArray,
  onGenerate,
  algorithm: controlledAlgorithm,
  onAlgorithmChange,
}: SortingVisualizerProps = {}) {
  const [localArray, setLocalArray] = useState<number[]>(DEFAULT_ARRAY)
  const [localAlgorithm, setLocalAlgorithm] = useState<AlgorithmType>('quicksort')
  const array = controlledArray ?? localArray
  const algorithm = controlledAlgorithm ?? localAlgorithm
  const updateArray = useCallback((nextArray: number[]) => {
    setLocalArray(nextArray)
    onGenerate?.(nextArray)
  }, [onGenerate])
  const updateAlgorithm = useCallback((nextAlgorithm: string) => {
    setLocalAlgorithm(nextAlgorithm as AlgorithmType)
    onAlgorithmChange?.(nextAlgorithm)
  }, [onAlgorithmChange])
  const [explainLevel, setExplainLevel] = useState<ExplanationLevel>('brief')
  const isMobile = useMediaQuery('(max-width: 900px)')

  const generator = useCallback(
    () => ALGORITHM_FUNCTIONS[algorithm as AlgorithmType]?.(array) ?? quicksort(array),
    [algorithm, array]
  )

  const {
    currentState,
    frames,
    currentFrame,
    playback,
    speed,
    play,
    pause,
    stepForward,
    stepBackward,
    jumpToStart,
    setSpeed,
  } = useAlgorithm<SortingFrame>(generator)

  const maxValue = useMemo(() => {
    if (!currentState) return 0
    return Math.max(...currentState.data, 1)
  }, [currentState])

  const handleRegenerate = useCallback(() => {
    const newArr = Array.from({ length: 20 }, () => Math.floor(Math.random() * 200) + 1)
    updateArray(newArr)
  }, [updateArray])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      switch (e.code) {
        case 'Digit1': e.preventDefault(); setExplainLevel('brief'); break
        case 'Digit2': e.preventDefault(); setExplainLevel('detailed'); break
        case 'Digit3': e.preventDefault(); setExplainLevel('technical'); break
        case 'KeyR': e.preventDefault(); handleRegenerate(); break
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [handleRegenerate])

  const config = ALGORITHM_CONFIGS[algorithm as AlgorithmType]

function MetricBox({ label, value }: { label: string; value: number }) {
  return (
    <div style={{
      background: 'var(--code-bg)', borderRadius: 'var(--radius-sm)',
      padding: '6px 8px', textAlign: 'center',
    }}>
      <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text)', opacity: 0.5, marginBottom: 2 }}>
        {label}
      </div>
      <div style={{ fontSize: 16, fontWeight: 700, fontFamily: 'var(--mono)', color: 'var(--text-h)', fontVariantNumeric: 'tabular-nums' }}>
        {value.toLocaleString()}
      </div>
    </div>
  )
}

const isPlaying = playback === 'playing'
  const sidebar = (
    <ExplanationPanel
      narration={currentState?.narration ?? 'Select input and press Play to visualize.'}
      algoLabel={config?.label ?? algorithm}
      algoDescription={config?.description ?? ''}
      complexity={`Best: ${config?.complexity.best ?? '-'} | Avg: ${config?.complexity.average ?? '-'} | Worst: ${config?.complexity.worst ?? '-'}`}
      level={explainLevel}
      onLevelChange={setExplainLevel}
    />
  )

  return (
    <div className="viz-layout">
      <div className="viz-main">
        <div className="viz-header">
          <label
            style={{
              fontSize: 13,
              color: 'var(--text)',
              fontWeight: 500,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            Algorithm
            <select
              value={algorithm}
              onChange={(e) => updateAlgorithm(e.target.value)}
              style={{
                padding: '6px 10px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border)',
                background: 'var(--bg-card)',
                color: 'var(--text-h)',
                fontSize: 13,
                cursor: 'pointer',
                fontWeight: 600,
                maxWidth: 180,
              }}
            >
              {Object.entries(ALGORITHM_CONFIGS).map(([key, cfg]) => (
                <option key={key} value={key}>
                  {cfg.label}
                </option>
              ))}
            </select>
          </label>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              onClick={handleRegenerate}
              style={{
                padding: '6px 14px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border)',
                background: 'var(--btn-bg)',
                color: 'var(--text-h)',
                fontSize: 12,
                fontWeight: 500,
                cursor: 'pointer',
              }}
              title="Regenerate (R)"
            >
              {'\u21BB'} Regenerate
            </button>
          </div>
        </div>

        <div className="viz-canvas-wrap" style={{ minHeight: CANVAS_HEIGHT }}>
          <BarChart
            frame={currentState}
            maxValue={maxValue}
            width={CANVAS_WIDTH}
            height={CANVAS_HEIGHT}
          />
        </div>

        <div
          style={{
            display: 'flex',
            gap: 6,
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          {BAR_COLORS.map((c) => (
            <div
              key={c.label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                fontSize: 11,
                color: 'var(--text)',
                opacity: 0.7,
              }}
            >
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 3,
                  background: c.color,
                  display: 'inline-block',
                }}
              />
              {c.label}
            </div>
          ))}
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

        <InputGenerator
          onGenerate={updateArray}
          array={array}
          setArray={setLocalArray}
          frame={isPlaying ? currentState : null}
        />

        <ComplexityCounter
          algorithmType={algorithm}
          complexities={{
            best: config?.complexity.best ?? '-',
            average: config?.complexity.average ?? '-',
            worst: config?.complexity.worst ?? '-',
            space: config?.complexity.space ?? '-',
          }}
        />

        <div style={{
          background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)',
          padding: '12px 16px', border: '1px solid var(--border-light)',
          display: 'flex', flexDirection: 'column', gap: 8,
        }}>
          <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text)', opacity: 0.6 }}>
            Runtime Metrics
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
            <MetricBox label="Comparisons" value={currentState?.meta?.comparisons ?? 0} />
            <MetricBox label="Swaps" value={currentState?.meta?.swaps ?? 0} />
            <MetricBox label="Assignments" value={currentState?.meta?.assignments ?? currentState?.meta?.swaps ?? 0} />
          </div>
        </div>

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
