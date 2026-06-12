import type { PathAlgorithmType, PathAlgoConfig } from '../../types'
interface AlgorithmPickerProps { algorithm: PathAlgorithmType
config: PathAlgoConfig
onChange: (algo: PathAlgorithmType) => void}
export function AlgorithmPicker({ algorithm, config, onChange }: AlgorithmPickerProps) { return ( <div
style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', padding: '16px 18px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', gap: 8, }}> <div
style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text)', opacity: 0.6, }}> Algorithm </div> <select
value={algorithm}
onChange={(e) => onChange(e.target.value as PathAlgorithmType)}
style={{ padding: '7px 10px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', background: 'var(--code-bg)', color: 'var(--text-h)', fontSize: 13, fontWeight: 600, cursor: 'pointer', width: '100%', boxSizing: 'border-box', }} > <option
value="bfsgrid">BFS (Grid)</option> <option
value="dijkstra">Dijkstra</option> <option
value="astar">A* (Manhattan)</option> </select> <p
style={{ margin: '2px 0 0', fontSize: 12, lineHeight: 1.5, color: 'var(--text)', opacity: 0.7, }}> {config.description} </p> </div> )}