# Execution Blueprint — AlgoVisualizer


---

## Ringkasan Milestone

| Hari | Fokus | Deliverable |
|------|-------|-------------|
| 27 | Setup + Algoritma Sorting | 4 sorting algorithms sebagai generator functions, ter-test |
| 28 | Sorting Visualizer UI | Canvas bar chart, useAlgorithm hook, PlaybackControls |
| 29 | Pathfinding Visualizer | Grid SVG, Dijkstra + A\* generators, cell coloring |
| 30 | Explanation + Compare | Sidebar sync, 3 level detail, complexity counter, compare mode |
| 31 | Polish + Deploy | Mobile responsive, keyboard shortcuts, deploy, README |

---

## Setup Project & Algoritma Sorting

**Deliverable:** 4 sorting algorithms sebagai generator functions + unit test

### Task List

- [ ] Init project: `npm create vite@latest algovisualizer -- --template react-ts`
- [ ] Setup folder structure (lihat `design-system.md`)
- [ ] Install dependencies (zero — no charting library)
- [ ] Setup ESLint + Prettier + TypeScript strict mode
- [ ] Define types: `Frame<T>`, `SortingFrame`, `AlgoConfig`, `AlgorithmType`
- [ ] Implement **Quicksort** as generator function
  - `yield` setiap swap, pivot selection, dan partition step
  - Sertakan narasi per frame
- [ ] Implement **Merge Sort** as generator function
  - `yield` setiap split dan merge dengan visual tree context
- [ ] Implement **Heap Sort** as generator function
  - `yield` setiap heapify dan extraction
- [ ] Implement **Radix Sort** as generator function
  - `yield` setiap pass digit bucket
- [ ] Unit test masing-masing algoritma (input → output terurut)
  - Test: sorted, reverse, random, duplicate, empty, single element
- [ ] Verifikasi generator menghasilkan urutan frame yang konsisten

### Teknis: Generator Function Pattern

```typescript
function* quicksort(arr: number[]): Generator<SortingFrame> {
  // yield setiap operasi bermakna
  // setiap yield = 1 frame yang bisa di-render
}
```

### Definition of Done

- [ ] `npm run test` — semua test passing
- [ ] Semua generator function bisa di-invoke tanpa UI
- [ ] Frame count reasonable (tidak overflow untuk n=100)

---

## Sorting Visualizer UI

**Deliverable:** Sorting visualizer functional (play, pause, step, speed control)

### Task List

- [ ] Implement `useAlgorithm` hook (playback state machine dengan `useReducer`)
  - State: idle / playing / paused
  - Actions: PLAY, PAUSE, STEP_FORWARD, STEP_BACKWARD, JUMP_TO_START, JUMP_TO_END, SET_SPEED
  - History array untuk backward navigation
- [ ] Build `BarChart` component (Canvas API 2D)
  - Render array sebagai bar chart
  - Color coding berdasarkan highlight status
  - requestAnimationFrame loop
  - Efficient re-render (hanya update bar yang berubah)
- [ ] Build `PlaybackControls` component
  - Tombol: Play/Pause, Step Forward, Step Backward, Jump Start, Jump End
  - Speed slider (0.25x – 4x)
  - Keyboard shortcut handler (Space = play/pause)
- [ ] Build `InputGenerator` component
  - Dropdown: Random, Nearly Sorted, Reverse, Manual
  - Slider ukuran array (8–100)
  - Manual input: text field untuk array custom
- [ ] Build main `SortingVisualizer` layout
  - Integrasi semua komponen
  - Frame rendering loop dengan rAF

### useAlgorithm Hook API

```typescript
function useAlgorithm(generator: () => Generator<SortingFrame>) {
  return {
    frames, currentFrame, playback, speed,
    play, pause, stepForward, stepBackward,
    jumpToStart, jumpToEnd, setSpeed,
    currentState: frames[currentFrame]
  }
}
```

### Definition of Done

- [ ] Play → animasi berjalan dengan speed yang bisa diatur
- [ ] Pause → berhenti di frame saat ini
- [ ] Step Forward/Backward → navigasi frame by frame
- [ ] Input generator → array berubah dan animasi restart
- [ ] Tidak ada frame drop di n=100 (monitor dengan `performance.now()`)

---

## Pathfinding Visualizer

**Deliverable:** Pathfinding visualizer functional (grid, Dijkstra, A\*, maze)

### Task List

- [ ] Define `GridCell` type dan `Grid` state
  - Cell states: EMPTY, WALL, START, END, FRONTIER, EXPLORED, PATH
- [ ] Implement Dijkstra as generator function
  - `yield` setiap node dequeue, explore, dan path reconstruction
- [ ] Implement A\* as generator function
  - `yield` dengan heuristic cost (Manhattan / Euclidean)
  - Overlay data: F, G, H cost per node
- [ ] Implement maze generator (recursive backtracking / Prim's)
  - `yield` setiap langkah pembentukan maze untuk visualisasi opsional
- [ ] Build `Grid` component (SVG)
  - Render grid 20x20
  - Color coding per cell state
- [ ] Build `Cell` component
  - Click → toggle wall
  - Drag → draw obstacle
  - Hover → tooltip dengan cost info (A*)
- [ ] Build `AlgorithmPicker` component
  - Dropdown: Dijkstra / A\*
  - Info singkat per algoritma
- [ ] Build main `PathfindingVisualizer` layout
  - Integrasi grid, controls, dan sidebar

### Pathfinding Frame Type

```typescript
interface PathfindingFrame {
  grid: GridCell[][]
  visited: Set<string>          // koordinat yang sudah dieksplorasi
  frontier: Set<string>         // koordinat dalam antrian
  current?: string              // node yang sedang diproses
  path?: string[]              // final path (setelah selesai)
  narration: string
  heuristic?: Map<string, { g: number; h: number; f: number }>
}
```

### Definition of Done

- [ ] Dijkstra & A\* menghasilkan path yang benar
- [ ] A\* selalu mengeksplorasi ≤ node dari Dijkstra
- [ ] Click/drag wall berfungsi
- [ ] Random maze generator work
- [ ] Color coding sesuai design system

---

## Explanation Sidebar & Compare Mode

**Deliverable:** Full feature complete — explanation sync, complexity counter, compare mode

### Task List

- [ ] Build `ExplanationPanel` component
  - Sync dengan `currentFrame`
  - Menampilkan narasi dari frame saat ini
  - Level switcher: Singkat / Detail / Teknikal
    - Singkat: frame.narasi (1 kalimat)
    - Detail: frame.narasi + konteks tambahan
    - Teknikal: + pseudocode line highlight
- [ ] Implement terminology tooltip
  - Hover kata kunci (pivot, heuristic, partition) → popup definisi
  - Dictionary-based: lookup term → short definition
- [ ] Build `ComplexityCounter` component
  - Live update: comparisons, swaps, node visits
  - Visual comparison: bar chart O(n) vs O(n²)
  - Update setiap frame
- [ ] Build `CompareMode` component
  - Split view: 2 visualization areas side-by-side
  - Pilih algoritma pembanding
  - Real-time comparison: comparisons, swaps, time
  - Same input untuk kedua algoritma
- [ ] Integrasi semua komponen ke kedua tab (Sorting & Pathfinding)

### Explanation Data Flow

```
Frame.narasi → ExplanationPanel
     ↓
Level switcher → filter/preprocess narasi
     ↓
Render: text + pseudocode + tooltip terms
```

### Definition of Done

- [ ] Sidebar update setiap frame change (play, step, backward)
- [ ] 3 level explanation berfungsi dan berbeda kontennya
- [ ] Tooltip muncul di term yang relevan
- [ ] Complexity counter update live
- [ ] Compare mode: 2 algoritma jalan side-by-side dengan input sama

---

## Polish, Deploy & README

**Deliverable:** Live, responsive, documented

### Task List

- [ ] Mobile responsive
  - Media queries untuk tablet & mobile
  - Bottom sheet untuk explanation di layar kecil
  - Touch-friendly controls
- [ ] Keyboard shortcuts
  - `Space` — Play/Pause
  - `←` — Step Backward
  - `→` — Step Forward
  - `Home` / `End` — Jump to Start / End
  - `1/2/3` — Ganti explanation level
- [ ] Performance optimization
  - Canvas: only redraw changed bars
  - SVG: memoize cell components
  - Virtualisasi frame history untuk n besar
- [ ] Lighthouse audit
  - Target Performance ≥ 85
- [ ] Deploy ke Vercel
  - `vercel --prod`
  - Custom domain (opsional)
- [ ] README dengan framework CPAR
  - Context, Problem, Action, Reflection
  - Screenshot / GIF demo
  - Link live demo
- [ ] Final regression test
  - Test semua algoritma dengan berbagai input
  - Test backward navigation di semua step
  - Test compare mode

### Keyboard Shortcuts Mapping

| Key | Action |
|-----|--------|
| `Space` | Play / Pause |
| `←` | Step Backward |
| `→` | Step Forward |
| `Home` | Jump to Start |
| `End` | Jump to End |
| `1` | Explanation: Brief |
| `2` | Explanation: Detailed |
| `3` | Explanation: Technical |
| `R` | Regenerate input |

### Definition of Done

- [ ] Deployed and accessible via URL
- [ ] Lighthouse Performance ≥ 85
- [ ] Responsive di mobile, tablet, desktop
- [ ] Keyboard shortcuts work
- [ ] README selesai dengan CPAR narrative

---

## Risk Register

| Risk | Impact | Mitigation |
|------|--------|------------|
| Canvas performance drop di n=100 | High | Partial re-render, measure dengan performance.now() sejak Hari 28 |
| Generator function infinite loop | Medium | Tambahkan max frame guard (10000 frame limit) |
| A\* heuristic tidak konsisten | Medium | Unit test dengan known grid + expected path |
| Mobile layout tidak optimal | Low | Bottom sheet pattern, touch events sejak Hari 31 |
| Step backward memory usage | Low | History array capped di 5000 frame |

---

## Tech Debt Log 

- [ ] Tambah "quiz mode" — user prediksi step sebelum animasi lanjut
- [ ] Tambah algoritma tambahan: Bubble Sort, Insertion Sort, BFS, Greedy BFS
- [ ] Persist state ke localStorage (riwayat sesi terakhir)
- [ ] Export GIF animasi
- [ ] Dark mode
