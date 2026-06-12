import { useState, useCallback } from 'react'
import type { SortingFrame } from '../../types'

type ArrayType = 'random' | 'ascending' | 'descending' | 'nearly-sorted'

interface InputGeneratorProps {
  onGenerate: (arr: number[]) => void
  array: number[]
  setArray: React.Dispatch<React.SetStateAction<number[]>>
  frame: SortingFrame | null
}

const ARRAY_TYPES: { value: ArrayType; label: string }[] = [
  { value: 'random', label: 'Random' },
  { value: 'ascending', label: 'Ascending' },
  { value: 'descending', label: 'Descending' },
  { value: 'nearly-sorted', label: 'Nearly Sorted' },
]

function generateArray(size: number, type: ArrayType): number[] {
  switch (type) {
    case 'random':
      return Array.from({ length: size }, () => Math.floor(Math.random() * 200) + 1)
    case 'ascending':
      return Array.from({ length: size }, (_, i) => i + 1)
    case 'descending':
      return Array.from({ length: size }, (_, i) => size - i)
    case 'nearly-sorted': {
      const arr = Array.from({ length: size }, (_, i) => i + 1)
      const swaps = Math.floor(size * 0.15)
      for (let i = 0; i < swaps; i++) {
        const a = Math.floor(Math.random() * size)
        const b = Math.floor(Math.random() * size)
        const tmp = arr[a]
        arr[a] = arr[b]
        arr[b] = tmp
      }
      return arr
    }
  }
}

export function InputGenerator({
  onGenerate,
  array,
  setArray,
  frame,
}: InputGeneratorProps) {
  const [size, setSize] = useState(array.length)
  const [arrayType, setArrayType] = useState<ArrayType>('random')
  const handleGenerate = useCallback(() => {
    const arr = generateArray(size, arrayType)
    setArray(arr)
    onGenerate(arr)
  }, [size, arrayType, setArray, onGenerate])

  const handleRandomize = useCallback(() => {
    const shuffled = [...array]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      const tmp = shuffled[i]
      shuffled[i] = shuffled[j]
      shuffled[j] = tmp
    }
    setArray(shuffled)
    onGenerate(shuffled)
  }, [array, setArray, onGenerate])

  const handleSizeChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const newSize = parseInt(e.target.value, 10)
      setSize(newSize)
    },
    []
  )

  const isDisabled = frame !== null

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
          fontSize: 11,
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          color: 'var(--text)',
          opacity: 0.6,
        }}
      >
        Input Configuration
      </div>

      <div
        style={{
          display: 'flex',
          gap: 12,
          alignItems: 'end',
          flexWrap: 'wrap',
        }}
      >
        <div
          style={{
            display: 'flex',
            gap: 6,
            flexWrap: 'wrap',
            flex: 1,
          }}
        >
          {ARRAY_TYPES.map((t) => {
            const isActive = arrayType === t.value
            return (
              <button
                key={t.value}
                onClick={() => setArrayType(t.value)}
                style={{
                  padding: '6px 14px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid',
                  borderColor: isActive ? 'var(--accent-border)' : 'var(--border)',
                  background: isActive ? 'var(--accent-bg)' : 'transparent',
                  color: isActive ? 'var(--accent)' : 'var(--text)',
                  fontSize: 12,
                  fontWeight: isActive ? 600 : 500,
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                }}
              >
                {t.label}
              </button>
            )
          })}
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <span
            style={{
              fontSize: 12,
              color: 'var(--text)',
              fontWeight: 500,
              whiteSpace: 'nowrap',
            }}
          >
            Size
            <span
              style={{
                fontFamily: 'var(--mono)',
                color: 'var(--text-h)',
                fontWeight: 600,
                marginLeft: 4,
              }}
            >
              {size}
            </span>
          </span>
          <input
            type="range"
            min={4}
            max={100}
            value={size}
            onChange={handleSizeChange}
            style={{
              width: 100,
              cursor: 'pointer',
              accentColor: 'var(--accent)',
            }}
            aria-label="Array size"
          />
        </div>

        <button
          onClick={handleGenerate}
          disabled={isDisabled}
          style={{
            padding: '7px 18px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--accent-border)',
            background: 'var(--accent-bg)',
            color: 'var(--accent)',
            fontSize: 13,
            fontWeight: 600,
            cursor: isDisabled ? 'not-allowed' : 'pointer',
            opacity: isDisabled ? 0.4 : 1,
            whiteSpace: 'nowrap',
          }}
        >
          Generate
        </button>

        <button
          onClick={handleRandomize}
          disabled={isDisabled}
          style={{
            padding: '7px 18px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border)',
            background: 'var(--btn-bg)',
            color: 'var(--text-h)',
            fontSize: 13,
            fontWeight: 500,
            cursor: isDisabled ? 'not-allowed' : 'pointer',
            opacity: isDisabled ? 0.4 : 1,
            whiteSpace: 'nowrap',
          }}
        >
          Randomize
        </button>
      </div>
    </div>
  )
}
