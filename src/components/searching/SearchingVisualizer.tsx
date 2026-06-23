import { useState, useCallback, useMemo, useEffect } from 'react'
import { useAlgorithm } from '../../hooks/useAlgorithm'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { linearsearch, binarysearch, jumpsearch, interpolationsearch, exponentialsearch } from '../../algorithms/searching'
import { SEARCH_ALGORITHM_CONFIGS } from '../../types'
import type { SearchAlgorithmType, SearchingFrame } from '../../types'
import { PlaybackControls } from '../sorting/PlaybackControls'
import { ExplanationPanel } from '../shared/ExplanationPanel'
import { BottomSheet } from '../shared/BottomSheet'
type ExplanationLevel = 'brief' | 'detailed' | 'technical'
const SEARCH_FUNCTIONS: Record<SearchAlgorithmType, (arr: number[], target: number) => Generator<SearchingFrame>> = { linear: linearsearch, binary: binarysearch, jump: jumpsearch, interpolation: interpolationsearch, exponential: exponentialsearch,}
export function SearchingVisualizer() { const [algorithm, setAlgorithm] = useState<SearchAlgorithmType>('binary')
const [target, setTarget] = useState(42)
const [input, setInput] = useState<number[]>(() => Array.from({ length: 20 }, () => Math.floor(Math.random() * 100) + 1), )
const [explainLevel, setExplainLevel] = useState<ExplanationLevel>('brief')
const isMobile = useMediaQuery('(max-width: 900px)')
const generator = useCallback(() => SEARCH_FUNCTIONS[algorithm](input, target), [algorithm, input, target])
const { frames, currentFrame, playback, speed, play, pause, stepForward, stepBackward, jumpToStart, setSpeed, currentState } = useAlgorithm<SearchingFrame>(generator)
const handleRegenerate = useCallback(() => { const arr = algorithm === 'binary' || algorithm === 'jump' || algorithm === 'interpolation' || algorithm === 'exponential' ? Array.from({ length: 20 }, () => Math.floor(Math.random() * 100) + 1).sort((a, b) => a - b) : Array.from({ length: 20 }, () => Math.floor(Math.random() * 100) + 1)
setInput(arr) }, [algorithm])
useEffect(() => { const handler = (e: KeyboardEvent) => { if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)
return
switch (e.code) { case 'Digit1': setExplainLevel('brief'); break
case 'Digit2': setExplainLevel('detailed'); break
case 'Digit3': setExplainLevel('technical'); break
case 'KeyR': handleRegenerate(); break } }
window.addEventListener('keydown', handler)
return () => window.removeEventListener('keydown', handler) }, [handleRegenerate])
const config = SEARCH_ALGORITHM_CONFIGS[algorithm]
const isPlaying = playback === 'playing'
const sortedInput = useMemo(() => [...input].sort((a, b) => a - b), [input])
return ( <div
className="viz-layout"> <div
className="viz-main"> <div
className="viz-header"> <label
style={{ fontSize: 13, color: 'var(--text)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 8 }}> Algorithm <select
value={algorithm}
onChange={(e) => setAlgorithm(e.target.value as SearchAlgorithmType)}
style={{ padding: '6px 10px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', background: 'var(--bg-card)', color: 'var(--text-h)', fontSize: 13, cursor: 'pointer', fontWeight: 600 }}> {Object.entries(SEARCH_ALGORITHM_CONFIGS).map(([key, cfg]) => ( <option
key={key}
value={key}>{cfg.label}</option> ))} </select> </label> <div
style={{ display: 'flex', gap: 8, alignItems: 'center' }}> <span
style={{ fontSize: 13, color: 'var(--text)', fontWeight: 500 }}>Target:</span> <input type="number" value={target}
onChange={(e) => setTarget(parseInt(e.target.value) || 0)}
style={{ width: 70, padding: '6px 8px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', background: 'var(--bg-card)', color: 'var(--text-h)', fontSize: 13, fontFamily: 'var(--mono)' }} /> <button
onClick={handleRegenerate}
style={{ padding: '6px 14px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', background: 'var(--btn-bg)', color: 'var(--text-h)', fontSize: 12, fontWeight: 500, cursor: 'pointer' }}> &#x21bb; Regenerate </button> </div> </div> <div
className="viz-canvas-wrap" style={{ minHeight: 200 }}> <div
style={{ display: 'flex', alignItems: 'end', gap: 3, height: 200, padding: '0 8px' }}> {(currentState?.data ?? sortedInput).map((val, i) => { const isHighlighted = currentState?.highlights.includes(i) ?? false
const isFound = currentState?.found ?? false
const height = ((val) / Math.max(...(currentState?.data ?? sortedInput), 1)) * 180
const color = isFound && isHighlighted ? '#10b981' : isHighlighted ? '#ef4444' : '#6366f1'
return <div key={i}
style={{ flex: 1, height: Math.max(height, 4), background: color, borderRadius: '4px 4px 0 0', transition: 'all 0.12s ease', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 4, fontSize: 9, fontFamily: 'var(--mono)', color: '#fff', fontWeight: 600, opacity: isHighlighted ? 1 : 0.7, }}>{val}</div> })} </div> </div> <PlaybackControls
running={isPlaying}
currentStep={currentFrame}
totalSteps={frames.length}
speed={speed}
onPlay={play}
onPause={pause}
onStepForward={stepForward}
onStepBackward={stepBackward}
onReset={jumpToStart}
    onSpeedChange={setSpeed} />
        <div style={{
          background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)',
          padding: '12px 16px', border: '1px solid var(--border-light)',
          display: 'flex', flexDirection: 'column', gap: 8,
        }}>
          <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text)', opacity: 0.6 }}>
            Metrics
          </div>
          <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
            <div style={{
              background: 'var(--code-bg)', borderRadius: 'var(--radius-sm)',
              padding: '6px 14px', textAlign: 'center', flex: 1,
            }}>
              <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text)', opacity: 0.5, marginBottom: 2 }}>
                Comparisons
              </div>
              <div style={{ fontSize: 18, fontWeight: 700, fontFamily: 'var(--mono)', color: 'var(--text-h)', fontVariantNumeric: 'tabular-nums' }}>
                {currentState?.meta?.comparisons ?? 0}
              </div>
            </div>
            <div style={{
              background: 'var(--code-bg)', borderRadius: 'var(--radius-sm)',
              padding: '6px 14px', textAlign: 'center', flex: 1,
            }}>
              <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text)', opacity: 0.5, marginBottom: 2 }}>
                Found
              </div>
              <div style={{ fontSize: 18, fontWeight: 700, fontFamily: 'var(--mono)', color: currentState?.found ? '#10b981' : 'var(--text)', fontVariantNumeric: 'tabular-nums' }}>
                {currentState?.found ? 'Yes' : '-'}
              </div>
            </div>
          </div>
        </div>
        {isMobile && ( <BottomSheet
label="Explanation & Info"> <ExplanationPanel
narration={currentState?.narration ?? 'Set target and press Play.'}
algoLabel={config.label}
algoDescription={config.description}complexity={`Best: ${config.complexity.best} }| Avg: ${config.complexity.average} }| Worst: ${config.complexity.worst} }| Space: ${config.complexity.space}`}
level={explainLevel}
onLevelChange={setExplainLevel} /> </BottomSheet> )} </div> <div className="viz-sidebar" style={isMobile ? { display: 'none' } : {}}> <ExplanationPanel narration={currentState?.narration ?? 'Set target and press Play.'}
algoLabel={config.label}
algoDescription={config.description}
complexity={`Best: ${config.complexity.best} }| Avg: ${config.complexity.average} }| Worst: ${config.complexity.worst} }| Space: ${config.complexity.space}`}
level={explainLevel}
onLevelChange={setExplainLevel} /> </div> </div> )}
