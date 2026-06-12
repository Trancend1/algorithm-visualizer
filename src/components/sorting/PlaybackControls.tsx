import { useEffect, useCallback } from 'react'
interface PlaybackControlsProps {
  running: boolean
currentStep: number
totalSteps: number
speed: number
onPlay: () => void
onPause: () => void
onStepForward: () => void
onStepBackward: () => void
onReset: () => void
onSpeedChange: (speed: number) => void
}
const btnBase: React.CSSProperties = {
  background: 'var(--btn-bg)',
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-sm)',
  color: 'var(--text-h)',
  cursor: 'pointer',
  fontSize: 16,
  lineHeight: 1,
  padding: '9px 13px',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  minWidth: 40,
  boxShadow: 'var(--shadow-sm)',
}
const containerStyle: React.CSSProperties = {
  background: 'var(--bg-card)',
  borderRadius: 'var(--radius-lg)',
  padding: '16px 20px',
  boxShadow: 'var(--shadow-sm)',
  border: '1px solid var(--border-light)',
  display: 'flex',
  flexDirection: 'column',
  gap: 12,
}
const progressWrapStyle: React.CSSProperties = {
  height: 4,
  background: 'var(--code-bg)',
  borderRadius: 2,
  overflow: 'hidden',
  position: 'relative',
}
export function PlaybackControls({
  running,
  currentStep,
  totalSteps,
  speed,
  onPlay,
  onPause,
  onStepForward,
  onStepBackward,
  onReset,
  onSpeedChange,
}: PlaybackControlsProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return
      }
switch (e.code) {
        case 'Space':
          e.preventDefault()
if (running) {
            onPause()
          } else {
            onPlay()
          }
          break
case 'ArrowRight':
          e.preventDefault()
          onStepForward()
          break
case 'ArrowLeft':
          e.preventDefault()
          onStepBackward()
          break
case 'Home':
          e.preventDefault()
          onReset()
          break
      }
    },
    [running, onPlay, onPause, onStepForward, onStepBackward, onReset],
  )
useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])
const progress = totalSteps > 0
    ? ((currentStep + 1) / totalSteps) * 100
    : 0
const atStart = currentStep <= 0
const atEnd = currentStep >= totalSteps - 1
return (
    <div
style={containerStyle}>
      <div
style={progressWrapStyle}>
        <div
style={{
            height: '100%',
            width: `${progress}%`,
            background: 'linear-gradient(90deg, var(--accent), var(--accent-light))',
            borderRadius: 2,
            transition: 'width 0.1s ease',
          }}
        />
      </div>
      <div
        style={{
          display: 'flex',
          gap: 6,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <button
          style={{
            ...btnBase,
            opacity: atStart ? 0.35 : 1,
            cursor: atStart ? 'default' : 'pointer',
          }}
          onClick={onReset}
          disabled={atStart}
          title='Reset (Home)'
          aria-label='Reset'
        >
          <svg
            width='16'
            height='16'
            viewBox='0 0 16 16'
            fill='none'
            stroke='currentColor'
            strokeWidth='1.5'
            strokeLinecap='round'
            strokeLinejoin='round'
          >
            <polyline points='12 3 7 8 12 13' />
            <line x1='4' y1='3' x2='4' y2='13' />
          </svg>
        </button>
        <button
          style={{
            ...btnBase,
            opacity: atStart ? 0.35 : 1,
            cursor: atStart ? 'default' : 'pointer',
          }}
          onClick={onStepBackward}
          disabled={atStart}
          title='Step Backward (&larr;)'
          aria-label='Step Backward'
        >
          <svg
            width='16'
            height='16'
            viewBox='0 0 16 16'
            fill='none'
            stroke='currentColor'
            strokeWidth='1.5'
            strokeLinecap='round'
            strokeLinejoin='round'
          >
            <polyline points='10 3 5 8 10 13' />
          </svg>
        </button>
        <button
          style={{
            ...btnBase,
            background: running ? 'var(--danger)' : 'var(--accent)',
            border: 'none',
            color: '#fff',
            fontSize: 18,
            padding: '9px 22px',
            minWidth: 56,
            boxShadow: running
              ? '0 2px 8px rgba(239,68,68,0.3)'
              : '0 2px 8px var(--accent-ring)',
          }}
          onClick={running ? onPause : onPlay}
          disabled={totalSteps === 0}
          title={running ? 'Pause (Space)' : 'Play (Space)'}
          aria-label={running ? 'Pause' : 'Play'}
        >
          {running ? (
            <svg
              width='18'
              height='18'
              viewBox='0 0 18 18'
              fill='currentColor'
            >
              <rect x='4' y='3' width='3.5' height='12' rx='0.8' />
              <rect x='10.5' y='3' width='3.5' height='12' rx='0.8' />
            </svg>
          ) : (
            <svg
              width='18'
              height='18'
              viewBox='0 0 18 18'
              fill='currentColor'
            >
              <polygon points='5,3 16,9 5,15' />
            </svg>
          )}
        </button>
        <button
          style={{
            ...btnBase,
            opacity: atEnd ? 0.35 : 1,
            cursor: atEnd ? 'default' : 'pointer',
          }}
          onClick={onStepForward}
          disabled={atEnd}
          title='Step Forward (&rarr;)'
          aria-label='Step Forward'
        >
          <svg
            width='16'
            height='16'
            viewBox='0 0 16 16'
            fill='none'
            stroke='currentColor'
            strokeWidth='1.5'
            strokeLinecap='round'
            strokeLinejoin='round'
          >
            <polyline points='6 3 11 8 6 13' />
          </svg>
        </button>
      </div>
      <div
        style={{
          display: 'flex',
          gap: 20,
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 13,
        }}
      >
        <span
          style={{
            color: 'var(--text)',
            fontVariantNumeric: 'tabular-nums',
            fontFamily: 'var(--mono)',
            fontSize: 13,
            background: 'var(--code-bg)',
            padding: '3px 10px',
            borderRadius: 'var(--radius-sm)',
            minWidth: 90,
            textAlign: 'center',
          }}
        >
          {currentStep + 1}
          {' '}
          <span style={{ color: 'var(--text)', opacity: 0.5 }}>
            /
          </span>
          {' '}
          {totalSteps}
        </span>
        <label
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            color: 'var(--text)',
          }}
        >
          <span
            style={{
              fontSize: 11,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              color: 'var(--text)',
              opacity: 0.6,
              minWidth: 20,
              textAlign: 'right',
            }}
          >
            0.25x
          </span>
          <input
            type='range'
            min={0.25}
            max={4}
            step={0.25}
            value={speed}
            onChange={(e) => onSpeedChange(parseFloat(e.target.value))}
            style={{ width: 110, cursor: 'pointer', accentColor: 'var(--accent)' }}
            aria-label='Playback speed'
          />
          <span
            style={{
              minWidth: 60,
              fontFamily: 'var(--mono)',
              fontSize: 12,
              color: 'var(--accent)',
              fontWeight: 600,
            }}
          >
            {speed}
            x/step
          </span>
        </label>
      </div>
    </div>
  )
}
