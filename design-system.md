# Design System — AlgoVisualizer

Arsitektur, struktur komponen, dan keputusan tata letak UI.

---

## Tech Stack

| Layer | Teknologi | Alasan |
|---|---|---|
| Framework | React + TypeScript | Component model cocok untuk complex UI state |
| Sorting render | Canvas API (2D) | Bar chart 60fps lebih efisien daripada DOM mutation |
| Pathfinding render | SVG | Grid-based, node count <500, mudah per-cell styling & hover |
| Animation | requestAnimationFrame | Frame-perfect control tanpa library |
| State | useReducer + Context | Step history, playback, config — predictable state machine |
| Hosting | Vercel | Static export cukup |

---

## Keputusan Arsitektur

### Algorithm as Generator Function

Setiap algoritma diimplementasi sebagai **JavaScript generator function**. Setiap `yield` menghasilkan 1 "frame" state:

```typescript
interface Frame<T> {
  data: T[]              // array saat ini
  highlights: number[]   // indeks elemen yang di-highlight
  narration: string      // narasi langkah ini
  meta?: {
    comparisons: number
    swaps: number
    visits?: number
  }
}
```

Ini memisahkan **algorithm logic** dari **rendering logic** sepenuhnya. Bisa test algoritma tanpa UI. Bisa "step" maju/mundur dengan menyimpan semua frame di array.

### Step History untuk Backward Navigation

Semua frame yang sudah di-compute disimpan di array. Step backward = index array mundur. Tidak perlu run ulang algoritma.

### Kenapa Tidak D3.js?

D3 powerful tapi overkill untuk bar chart sederhana dan grid SVG. Canvas API + SVG native sudah cukup.

---

## Struktur Folder

```
src/
├── components/
│   ├── sorting/
│   │   ├── SortingVisualizer.tsx
│   │   ├── BarChart.tsx
│   │   ├── ExplanationPanel.tsx
│   │   ├── PlaybackControls.tsx
│   │   └── InputGenerator.tsx
│   ├── pathfinding/
│   │   ├── PathfindingVisualizer.tsx
│   │   ├── Grid.tsx
│   │   ├── Cell.tsx
│   │   └── AlgorithmPicker.tsx
│   └── shared/
│       ├── SpeedSlider.tsx
│       ├── ComplexityCounter.tsx
│       └── CompareMode.tsx
├── algorithms/
│   ├── sorting/
│   │   ├── quicksort.ts
│   │   ├── mergesort.ts
│   │   ├── heapsort.ts
│   │   └── radixsort.ts
│   └── pathfinding/
│       ├── dijkstra.ts
│       ├── astar.ts
│       └── maze.ts
├── hooks/
│   ├── useAlgorithm.ts   # playback state machine
│   ├── useCanvas.ts      # Canvas rendering loop
│   └── useGrid.ts        # Grid state & interaction
└── types/
    └── index.ts          # Frame, Step, AlgoConfig, GridCell, dll.
```

---

## Component Tree

```
App
├── TabBar (Sorting | Pathfinding)
├── [tab=sorting] SortingVisualizer
│   ├── PlaybackControls
│   │   └── SpeedSlider
│   ├── BarChart (Canvas)
│   ├── InputGenerator
│   ├── ExplanationPanel
│   └── ComplexityCounter
├── [tab=pathfinding] PathfindingVisualizer
│   ├── PlaybackControls
│   │   └── SpeedSlider
│   ├── Grid (SVG)
│   │   └── Cell (×N)
│   ├── AlgorithmPicker
│   ├── ExplanationPanel
│   └── ComplexityCounter
└── CompareMode (modal/split)
```

---

## State Architecture

### useReducer State Shape

```typescript
type AlgoState = {
  algorithm: AlgorithmType
  input: number[] | GridCell[][]
  frames: Frame[]
  currentFrame: number
  playback: 'idle' | 'playing' | 'paused'
  speed: number // 0.25 – 4
  explanationLevel: 'brief' | 'detailed' | 'technical'
  compareMode: boolean
  compareAlgo?: AlgorithmType
}
```

### Actions

```
SET_ALGORITHM | SET_INPUT | GENERATE_FRAMES | STEP_FORWARD
STEP_BACKWARD | PLAY | PAUSE | SET_SPEED | JUMP_TO_START
JUMP_TO_END | SET_EXPLANATION_LEVEL | TOGGLE_COMPARE
```

---

## Layout

```
┌──────────────────────────────────────────────────┐
│  Tab Bar: [Sorting] [Pathfinding]               │
├──────────────────────┬───────────────────────────┤
│                      │                          │
│  Visualization Area  │  Explanation Sidebar     │
│  (Canvas / SVG)      │  • Narasi per langkah    │
│                      │  • Level switcher        │
│  ┌──────────────┐    │  • Terminology tooltip   │
│  │ Complexity   │    │                          │
│  │ Counter      │    │                          │
│  └──────────────┘    │                          │
│                      │                          │
│  Playback Controls   │                          │
│  [⏮] [⏪] [▶/⏸] [⏩] [⏭]  │                          │
│  Speed: [━━━━━━━●━]   │                          │
│                      │                          │
│  Input Generator     │                          │
│  [Dropdown] [Slider] │                          │
├──────────────────────┴───────────────────────────┤
│  Compare Mode (optional split view)              │
└──────────────────────────────────────────────────┘
```

---

## Color Coding

| Elemen | Warna | Konteks |
|---|---|---|
| Bar dalam perbandingan | `#FF6B6B` (merah) | Sedang dibandingkan |
| Bar terpilih (pivot) | `#FFD93D` (kuning) | Posisi pivot |
| Bar sudah terurut | `#6BCB77` (hijau) | Bagian sorted |
| Bar default | `#4D96FF` (biru) | Belum diproses |
| Pathfinding: start | `#2ECC71` (hijau) | Node awal |
| Pathfinding: end | `#E74C3C` (merah) | Node tujuan |
| Pathfinding: frontier | `#F1C40F` (kuning) | Dalam antrian |
| Pathfinding: explored | `#3498DB` (biru) | Sudah dikunjungi |
| Pathfinding: final path | `#E67E22` (oranye) | Shortest path |
| Obstacle | `#2C3E50` (dark) | Dinding/tembok |

---

## Typography

| Level | Font | Weight | Size |
|---|---|---|---|
| Headings | Inter / system-ui | Bold (700) | 1.25–1.75rem |
| Body | Inter / system-ui | Regular (400) | 0.875–1rem |
| Code / Pseudocode | JetBrains Mono / monospace | Medium (500) | 0.8rem |
| Tooltip | Inter | Regular (400) | 0.75rem |
| Complexity counter | JetBrains Mono | Bold (700) | 1rem |

---

## Responsive Behavior

- **Desktop (>1024px):** Full layout dengan sidebar di kanan
- **Tablet (768–1024px):** Sidebar collapse ke bottom sheet / drawer
- **Mobile (<768px):** Controls di-bottom, visualization full-width, explanation sebagai overlay/sheet
