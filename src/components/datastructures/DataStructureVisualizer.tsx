import { useState, useCallback, useEffect } from 'react'
import { useAlgorithm } from '../../hooks/useAlgorithm'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { simulateArray } from '../../algorithms/datastructures/array'
import { simulateLinkedList } from '../../algorithms/datastructures/linkedlist'
import { simulateStack } from '../../algorithms/datastructures/stack'
import { simulateQueue } from '../../algorithms/datastructures/queue'
import { DS_ALGORITHM_CONFIGS } from '../../types'
import type { DSAlgorithmType, DSFrame } from '../../types'
import { PlaybackControls } from '../sorting/PlaybackControls'
import { BottomSheet } from '../shared/BottomSheet'

const DS_FUNCTIONS: Record<string, (arr: number[]) => Generator<DSFrame>> = {
  array: (arr) => simulateArray(arr),
  singlylinkedlist: (arr) => simulateLinkedList(arr),
  doublylinkedlist: (arr) => simulateLinkedList(arr),
  stack: (arr) => simulateStack(arr),
  queue: (arr) => simulateQueue(arr),
  circularqueue: (arr) => simulateQueue(arr),
  deque: (arr) => simulateQueue(arr),
}

const DS_ORDER: DSAlgorithmType[] = [
  'array', 'singlylinkedlist', 'doublylinkedlist',
  'stack', 'queue', 'circularqueue', 'deque',
]

export function DataStructureVisualizer() {
  const [algorithm, setAlgorithm] = useState<DSAlgorithmType>('array')
  const [input] = useState<number[]>(() =>
    Array.from({ length: 6 }, (_, i) => (i + 1) * 10),
  )
  const isMobile = useMediaQuery('(max-width: 900px)')

  const generator = useCallback(
    () => DS_FUNCTIONS[algorithm]?.(input) ?? simulateArray(input),
    [algorithm, input],
  )

  const {
    frames, currentFrame, playback, speed, play, pause,
    stepForward, stepBackward, jumpToStart, setSpeed, currentState,
  } = useAlgorithm<DSFrame>(generator)

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      switch (e.code) {
        case 'Space':
          e.preventDefault()
          if (playback === 'playing') pause()
          else play()
          break
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [playback, play, pause])

  const config = DS_ALGORITHM_CONFIGS[algorithm]
  const isPlaying = playback === 'playing'
  const opsCount = currentState?.meta?.operations ?? 0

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
            Data Structure
            <select
              value={algorithm}
              onChange={(e) => setAlgorithm(e.target.value as DSAlgorithmType)}
              style={{
                padding: '6px 10px', borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border)', background: 'var(--bg-card)',
                color: 'var(--text-h)', fontSize: 13, cursor: 'pointer', fontWeight: 600,
              }}
            >
              {DS_ORDER.map((key) => {
                const cfg = DS_ALGORITHM_CONFIGS[key]
                return (
                  <option key={key} value={key}>{cfg.label}</option>
                )
              })}
            </select>
          </label>
        </div>
        <div className="viz-canvas-wrap" style={{ minHeight: 200 }}>
          <DSRenderer frame={currentState} />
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
            display: 'flex', flexDirection: 'column', gap: 8,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div
              style={{
                fontSize: 11, fontWeight: 600, textTransform: 'uppercase',
                letterSpacing: '0.06em', color: 'var(--text)', opacity: 0.6,
              }}
            >
              Complexity
            </div>
            <div
              style={{
                fontSize: 11, fontFamily: 'var(--mono)', color: 'var(--accent)',
                fontWeight: 600, background: 'var(--accent-bg)',
                padding: '2px 8px', borderRadius: 'var(--radius-sm)',
              }}
            >
              {opsCount} ops
            </div>
          </div>
          <div style={{ fontSize: 13, fontFamily: 'var(--mono)', color: 'var(--text-h)' }}>
            {config.operations}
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
              {currentState?.narration ?? 'Select a data structure and press Play.'}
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
          <div>{currentState?.narration ?? 'Select a data structure and press Play.'}</div>
        </div>
      </div>
    </div>
  )
}

function DSRenderer({ frame }: { frame: DSFrame | null }) {
  if (!frame) {
    return (
      <div
        style={{
          height: 160, display: 'flex', alignItems: 'center',
          justifyContent: 'center', color: 'var(--text)', fontSize: 14,
          opacity: 0.5, fontStyle: 'italic',
        }}
      >
        Press Play to visualize
      </div>
    )
  }

  const isStack = frame.type === 'stack'
  const isQueue = frame.type === 'queue' || frame.type === 'circularqueue' || frame.type === 'deque'
  const isList = frame.type === 'linkedlist' || frame.type === 'doublylinkedlist'

  return (
    <div style={{ padding: '16px 8px', display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', alignItems: 'end', gap: 8, justifyContent: 'center', minHeight: 120 }}>
        {isStack || isQueue ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'center' }}>
            {frame.pointers?.map((p) => (
              <div
                key={p.label}
                style={{
                  fontSize: 11, fontFamily: 'var(--mono)', color: 'var(--accent)', fontWeight: 600,
                }}
              >
                &darr; {p.label}
              </div>
            ))}
            <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: 4, alignItems: 'center' }}>
              {frame.elements.map((val, i) => {
                const isHL = frame.highlights.includes(i)
                return (
                  <div
                    key={i}
                    style={{
                      padding: '8px 24px',
                      background: isHL ? 'var(--accent)' : 'var(--code-bg)',
                      border: isHL
                        ? '1px solid var(--accent-border)'
                        : '1px solid var(--border)',
                      borderRadius: 'var(--radius-sm)',
                      color: isHL ? '#fff' : 'var(--text-h)',
                      fontSize: 14, fontWeight: 600, fontFamily: 'var(--mono)',
                      transition: 'all 0.15s ease',
                      minWidth: 60, textAlign: 'center',
                    }}
                  >
                    {val}
                  </div>
                )
              })}
            </div>
          </div>
        ) : isList ? (
          <div style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
            {frame.elements.map((val, i) => {
              const isHL = frame.highlights.includes(i)
              const ptr = frame.pointers?.find((p) => p.index === i)
              return (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                    {ptr && (
                      <span
                        style={{
                          fontSize: 10, fontFamily: 'var(--mono)',
                          color: 'var(--accent)', fontWeight: 600,
                        }}
                      >
                        {ptr.label}
                      </span>
                    )}
                    <div
                      style={{
                        padding: '8px 16px',
                        background: isHL ? 'var(--accent)' : 'var(--code-bg)',
                        border: isHL
                          ? '1px solid var(--accent-border)'
                          : '1px solid var(--border)',
                        borderRadius: 'var(--radius-sm)',
                        color: isHL ? '#fff' : 'var(--text-h)',
                        fontSize: 14, fontWeight: 600, fontFamily: 'var(--mono)',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      {val}
                    </div>
                  </div>
                  {i < frame.elements.length - 1 && (
                    <span style={{ color: 'var(--text)', opacity: 0.3, fontSize: 18 }}>&rarr;</span>
                  )}
                </div>
              )
            })}
          </div>
        ) : (
          <div style={{ display: 'flex', gap: 3, alignItems: 'end' }}>
            {frame.elements.map((val, i) => {
              const isHL = frame.highlights.includes(i)
              const height = typeof val === 'number' ? val * 2 : 20
              return (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                  <div
                    style={{
                      width: 36, height: Math.max(height, 16),
                      background: isHL ? 'var(--accent)' : 'var(--code-bg)',
                      border: isHL
                        ? '1px solid var(--accent-border)'
                        : '1px solid var(--border)',
                      borderRadius: '4px 4px 0 0',
                      display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
                      paddingTop: 4, fontSize: 11, fontFamily: 'var(--mono)',
                      color: isHL ? '#fff' : 'var(--text-h)', fontWeight: 600,
                      transition: 'all 0.15s ease',
                    }}
                  >
                    {val}
                  </div>
                  <span style={{ fontSize: 10, color: 'var(--text)', opacity: 0.5, fontFamily: 'var(--mono)' }}>
                    [{i}]
                  </span>
                </div>
              )
            })}
          </div>
        )}
      </div>
      <div style={{ textAlign: 'center', fontSize: 11, color: 'var(--text)', opacity: 0.6 }}>
        {frame.elements.length} element{frame.elements.length !== 1 ? 's' : ''} &middot; {frame.type}
      </div>
    </div>
  )
}
