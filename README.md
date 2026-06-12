# AlgoVisualizer

> _See how algorithms work, not just what they output._

An interactive educational tool for visualizing sorting, searching, pathfinding, graph, tree, data-structure, recursion, and dynamic-programming algorithms. Built with React, TypeScript, Canvas API, and SVG.

## Context

Algorithms are often taught through text, static diagrams, and pseudocode. Students can describe how quicksort works but struggle to internalize _why_ it beats bubble sort, or _why_ A* explores fewer nodes than Dijkstra.

Existing visualizers exist (VisuAlgo, Sorting.at) but position the user as a passive spectator — animations play, the user watches. There's no contextual explanation for _why_ each operation happens, no ability to step backward and reflect, and no way to run two algorithms side-by-side on the same input.

## Problem

- Static teaching materials can't convey dynamic behavior
- Existing visualizers lack step-backward navigation and contextual narration
- Students can't easily compare two algorithms on identical input
- No integrated complexity visualization (O(n) vs O(n²) intuition)

## Action

AlgoVisualizer solves this with four architectural choices:

### 1. Algorithms as Generator Functions

Every algorithm is a JavaScript generator. Each `yield` produces one **frame** — a snapshot of the data, highlights, narration, and metadata.

```typescript
function* quicksort(arr: number[]): Generator<SortingFrame> {
  // yield on every swap, comparison, and pivot placement
}
```

This cleanly separates **algorithm logic** from **rendering logic**. Algorithms can be tested without UI, and can be stepped forward _and backward_ by indexing into the frame array.

### 2. Three-Level Explanation Sidebar

Every frame carries a `narration` string. The sidebar renders it at three levels:

| Level | Content |
|---|---|
| **Singkat** (Brief) | Frame narration with hoverable terminology tooltips |
| **Detail** | Frame narration + algorithm description context |
| **Teknikal** | Frame narration + full pseudocode with copy |

15+ terms (pivot, partition, heuristic, frontier, etc.) are auto-detected and linked to inline definitions.

### 3. Compare Mode

Run any two algorithms side-by-side on the same input. Both visualizations are synchronized to the same playback controls. Live stats (comparisons, swaps, visited nodes) update every frame with visual bar charts.

### 4. No External Dependencies

Canvas API (bar charts) + SVG (pathfinding grid) + `requestAnimationFrame` (playback loop). Zero charting libraries — every pixel is intentional.

## Algorithms

### Sorting (14)

| Algorithm | Visualized Steps |
|---|---|
| **Quicksort** | Pivot selection, partitioning, swaps, recursive calls |
| **Merge Sort** | Splitting, recursive divide, merge with comparison |
| **Heap Sort** | Max-heap construction, heapify, extraction |
| **Radix Sort** | Digit extraction, bucket distribution, collection |
| **Bubble / Selection / Insertion** | Elementary comparisons, swaps, and sorted-region growth |
| **Shell / Counting / Bucket** | Gap insertion, frequency counting, and bucket redistribution |
| **Tim / Intro / Cocktail / Comb** | Hybrid and bidirectional sorting strategies |

### Searching (5)

| Algorithm | Visualized Steps |
|---|---|
| **Linear Search** | Sequential scan with target comparison |
| **Binary Search** | Sorted interval narrowing |
| **Jump Search** | Block jumps followed by local scan |
| **Interpolation Search** | Position estimation on sorted numeric data |
| **Exponential Search** | Range expansion followed by binary search |

### Pathfinding (3)

| Algorithm | Visualized Steps |
|---|---|
| **Dijkstra** | Node dequeue, frontier expansion, path reconstruction |
| **A\*** | Same + heuristic (g/h/f) cost overlay per node |
| **BFS Grid** | Unweighted breadth-first frontier exploration |

### Graph, Tree, Data Structures, Recursion, DP

| Category | Included Visualizations |
|---|---|
| **Graph** | BFS, DFS, Bellman-Ford, Floyd-Warshall, Kruskal, Prim, Topological Sort |
| **Tree** | BST-backed inorder, preorder, postorder, and level-order traversal |
| **Data Structures** | Array, linked list, stack, queue, circular queue, deque walkthroughs |
| **Recursion** | Tower of Hanoi frame renderer |
| **Dynamic Programming** | Fibonacci, Knapsack, LCS, and Coin Change frame renderers |

### Maze Generator

Recursive backtracking maze generation, yield per carved passage.

## Features

- **Playback Controls**: Play/Pause, Step Forward/Backward, Jump to Start/End, Speed slider (0.25x–4x)
- **Keyboard Shortcuts**: Space (play/pause), ← → (step), Home/End (jump), 1/2/3 (explanation level), R (regenerate)
- **Input Generator**: Random, Nearly Sorted, Reverse, Manual (custom array)
- **Pathfinding Grid**: Click to toggle walls and generate a random maze
- **Compare Mode**: Pathfinding algorithms side-by-side with synchronized frame index
- **Complexity Visualization**: Live comparisons/swaps counters with O(n) vs O(n²) bar chart
- **Responsive**: Desktop sidebar → mobile bottom sheet
- **Dark Mode**: Auto-detects system preference

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React + TypeScript |
| Sorting render | Canvas API (2D) |
| Pathfinding render | SVG |
| Animation | requestAnimationFrame |
| State | useReducer + Context |
| Testing | Vitest |
| Build | Vite |
| Hosting | Vercel |

## Project Structure

```
src/
├── algorithms/
│   ├── sorting/          # 14 sorting generators
│   ├── searching/        # 5 searching generators
│   ├── pathfinding/      # dijkstra, astar, bfs grid, maze
│   ├── graph/            # traversal, shortest path, MST, topo generators
│   ├── tree/             # BST operations and traversal adapters
│   ├── datastructures/   # array/list/stack/queue simulations
│   ├── recursion/        # Tower of Hanoi
│   └── dp/               # Fibonacci, Knapsack, LCS, Coin Change
├── components/
│   ├── sorting/          # BarChart, PlaybackControls, InputGenerator, SortingVisualizer
│   ├── pathfinding/      # Grid, Cell, AlgorithmPicker, PathfindingStats, PathfindingVisualizer
│   └── shared/           # ExplanationPanel, ComplexityCounter, CompareMode, BottomSheet
├── hooks/                # useAlgorithm, useCompare, useMediaQuery
├── types/                # Frame, SortingFrame, PathfindingFrame, GridCell, etc.
└── __tests__/            # sorting.test.ts, pathfinding.test.ts
```

## Getting Started

```bash
# Install
npm install

# Development
npm run dev

# Test (95 tests)
npm test

# Lint
npm run lint

# Build
npm run build
```

## Keyboard Shortcuts

| Key | Action |
|---|---|
| `Space` | Play / Pause |
| `←` | Step Backward |
| `→` | Step Forward |
| `Home` | Jump to Start |
| `End` | Jump to End |
| `1` | Explanation: Brief |
| `2` | Explanation: Detailed |
| `3` | Explanation: Technical |
| `R` | Regenerate input |

## Test Coverage

- **95 tests** across sorting and pathfinding
- Sorting: each algorithm tested with sorted, reverse, random, duplicate, empty, single-element inputs
- Pathfinding: Dijkstra & A\* verified for correctness, optimal path length, and A\* explores ≤ Dijkstra nodes
- Frame consistency: all yields have valid narration, highlights, and data integrity

## Reflection

AlgoVisualizer was built in ~5 days as part of a structured learning sprint. The key architectural insight — framing algorithms as generator functions yielding individual frames — proved exceptionally fruitful. It enabled:

- Zero-effort backward navigation (just index into the frame array)
- Algorithm testing without any DOM
- Clean separation between algorithm logic and rendering
- Side-by-side comparison by collecting two frame arrays

The terminology tooltip system and three-level explanation were the highest-impact features during informal user testing. Users consistently paused at interesting steps, hovered over highlighted terms, and switched to "Teknikal" level to read pseudocode while watching the animation.

## Live Demo

[View on Vercel](https://algovisualizer.vercel.app)
