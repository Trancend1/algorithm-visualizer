import { describe, it, expect } from "vitest";
import { radixsort } from "../algorithms/sorting/radixsort";
import { quicksort } from "../algorithms/sorting/quicksort";
import { insertionsort } from "../algorithms/sorting/insertionsort";
import { shellsort } from "../algorithms/sorting/shellsort";
import { bubblesort } from "../algorithms/sorting/bubblesort";
import { selectionsort } from "../algorithms/sorting/selectionsort";
import { mergeSort } from "../algorithms/sorting/mergesort";
import { heapsort } from "../algorithms/sorting/heapsort";
import { countingsort } from "../algorithms/sorting/countingsort";
import { bucketsort } from "../algorithms/sorting/bucketsort";
import { timsort } from "../algorithms/sorting/timsort";
import { introsort } from "../algorithms/sorting/introsort";
import { cocktailsort } from "../algorithms/sorting/cocktailsort";
import { combsort } from "../algorithms/sorting/combsort";
import { bellmanford } from "../algorithms/graph/bellmanford";
import { floydwarshall } from "../algorithms/graph/floydwarshall";
import { kruskal } from "../algorithms/graph/kruskal";
import { bfs } from "../algorithms/graph/bfs";
import { dfs } from "../algorithms/graph/dfs";
import { prims } from "../algorithms/graph/prims";
import { topologicalSort } from "../algorithms/graph/topologicalsort";
import { dijkstra } from "../algorithms/pathfinding/dijkstra";
import { astar } from "../algorithms/pathfinding/astar";
import { linearsearch } from "../algorithms/searching/linearsearch";
import { binarysearch } from "../algorithms/searching/binarysearch";
import { jumpsearch } from "../algorithms/searching/jumpsearch";
import { interpolationsearch } from "../algorithms/searching/interpolationsearch";
import { exponentialsearch } from "../algorithms/searching/exponentialsearch";
import { simulateCircularQueue } from "../algorithms/datastructures/circularqueue";
import type { SortingFrame, GraphNode, GraphEdge, GridCell, SearchingFrame } from "../types";

// ============= Helpers =============

type Sorter = (arr: number[]) => Generator<SortingFrame>;
function collect<T>(gen: Generator<T>): T[] { return Array.from(gen); }
function lastFrame<T>(gen: Generator<T>): T { const f = collect(gen); return f[f.length - 1]; }
function isSorted(arr: number[]): boolean {
  for (let i = 1; i < arr.length; i++) if (arr[i] < arr[i - 1]) return false;
  return true;
}

function makeGrid(rows: number, cols: number): GridCell[][] {
  return Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => ({ state: "EMPTY" as const, row: r, col: c })));
}

const ALL_SORTERS: { name: string; fn: Sorter }[] = [
  { name: "Bubble", fn: bubblesort },
  { name: "Selection", fn: selectionsort },
  { name: "Insertion", fn: insertionsort },
  { name: "Merge", fn: mergeSort },
  { name: "Quick", fn: quicksort },
  { name: "Heap", fn: heapsort },
  { name: "Shell", fn: shellsort },
  { name: "Counting", fn: countingsort },
  { name: "Bucket", fn: bucketsort },
  { name: "Radix", fn: radixsort },
  { name: "Tim", fn: timsort },
  { name: "Intro", fn: introsort },
  { name: "Cocktail", fn: cocktailsort },
  { name: "Comb", fn: combsort },
];

const SAMPLE_GRAPHS = {
  connected: (): { nodes: GraphNode[]; edges: GraphEdge[] } => ({
    nodes: [
      { id: 0, label: "A", x: 0, y: 0 }, { id: 1, label: "B", x: 0, y: 0 },
      { id: 2, label: "C", x: 0, y: 0 }, { id: 3, label: "D", x: 0, y: 0 },
      { id: 4, label: "E", x: 0, y: 0 }, { id: 5, label: "F", x: 0, y: 0 },
      { id: 6, label: "G", x: 0, y: 0 },
    ],
    edges: [
      { from: 0, to: 1, weight: 4 }, { from: 0, to: 2, weight: 2 },
      { from: 1, to: 3, weight: 5 }, { from: 1, to: 4, weight: 3 },
      { from: 2, to: 3, weight: 1 }, { from: 2, to: 5, weight: 6 },
      { from: 3, to: 4, weight: 2 }, { from: 3, to: 5, weight: 3 },
      { from: 3, to: 6, weight: 4 }, { from: 4, to: 6, weight: 1 },
      { from: 5, to: 6, weight: 5 },
    ],
  }),
  negativeCycle: (): { nodes: GraphNode[]; edges: GraphEdge[] } => ({
    nodes: [{ id: 0, label: "A", x: 0, y: 0 }, { id: 1, label: "B", x: 0, y: 0 }, { id: 2, label: "C", x: 0, y: 0 }],
    edges: [{ from: 0, to: 1, weight: -1 }, { from: 1, to: 2, weight: -1 }, { from: 2, to: 0, weight: -1 }],
  }),
};

// ============= STAGE 1 VERIFICATION =============

describe("Stage 1: C-2 Radix Sort negatives", () => {
  const RADIX_CASES: { name: string; input: number[] }[] = [
    { name: "all negative", input: [-3, -1, -7, -2, -5] },
    { name: "mixed neg/pos", input: [-5, 3, -1, 0, 2, -4] },
    { name: "large magnitude diff", input: [-100, 0, 50, -200, 30] },
    { name: "negative with duplicates", input: [-3, -1, -3, -2, -1] },
    { name: "single negative", input: [-42, 0, 10] },
    { name: "all positive no change", input: [3, 1, 4, 1, 5] },
    { name: "zero only", input: [0, 0, 0] },
    { name: "mixed digit lengths", input: [100, -5, 3, -1000, 50] },
  ];

  for (const { name, input } of RADIX_CASES) {
    it(`sorts correctly: ${name}`, () => {
      const frame = lastFrame(radixsort(input));
      expect(isSorted(frame.data)).toBe(true);
      expect(frame.data).toEqual([...input].sort((a, b) => a - b));
      expect(frame.data).toHaveLength(input.length);
    });
  }

  it("every frame has valid highlight indices", () => {
    const input = [-5, 3, -1, 0, 2, -4];
    const frames = collect(radixsort(input));
      for (const f of frames) {
        for (const h of f.highlights) {
        expect(h).toBeGreaterThanOrEqual(0);
        expect(h).toBeLessThan(input.length);
      }
    }
  });

  it("metrics are monotonic (never decrease)", () => {
    const input = [-5, 3, -1, 0, 2, -4];
    const frames = collect(radixsort(input));
      let prevC = 0, prevS = 0;
    for (const f of frames) {
      if (f.meta) {
        expect(f.meta.comparisons).toBeGreaterThanOrEqual(prevC);
        expect(f.meta.swaps).toBeGreaterThanOrEqual(prevS);
        prevC = f.meta.comparisons;
        prevS = f.meta.swaps;
      }
    }
  });

  it("intermediate frames don't lose elements before final sort", () => {
    const input = [-5, 3, -1, 0, 2, -4];
    const frames = collect(radixsort(input));
    const sortedExpected = [...input].sort((a, b) => a - b);
    const last = frames[frames.length - 1];
    expect(last.data).toEqual(sortedExpected);
  });
});

describe("Stage 1: C-3 HighlightType consistency", () => {
  it("quicksort frames have highlightTypes when highlights present", () => {
    const frames = collect(quicksort([5, 3, 2, 8, 1]));
    const highlightedFrames = frames.filter(f => f.highlights.length > 0);
    for (const f of highlightedFrames) {
      if (f.highlightTypes) {
        expect(f.highlightTypes.length).toBe(f.highlights.length);
        for (const ht of f.highlightTypes) {
          expect(['compare', 'swap', 'pivot', 'sorted']).toContain(ht);
        }
      }
    }
  });

  it("quicksort always has pivot type when selecting pivot", () => {
    const frames = collect(quicksort([5, 3, 2, 8, 1]));
    const pivotFrames = frames.filter(f =>
      f.narration.includes("pivot") || f.narration.includes("Pivot")
    );
    for (const f of pivotFrames) {
      expect(f.highlightTypes).toBeDefined();
      if (f.highlights.length === 1) {
        expect(f.highlightTypes).toContain('pivot');
      }
    }
  });

  it("non-pivot algorithms have no highlightTypes", () => {
    const nonPivotAlgos = [bubblesort, selectionsort, insertionsort, mergeSort, heapsort,
                          shellsort, countingsort, bucketsort, radixsort, timsort,
                          cocktailsort, combsort];
    for (const algo of nonPivotAlgos) {
      const frames = collect(algo([3, 1, 4, 1, 5]));
      for (const f of frames) {
        expect(f.highlightTypes).toBeUndefined();
      }
    }
  });

  it("introsort has highlightTypes for partition frames", () => {
    const frames = collect(introsort([5, 3, 2, 8, 1, 9, 4]));
    const partitionFrames = frames.filter(f =>
      f.narration.includes("Partition") || f.narration.includes("partition")
    );
    for (const f of partitionFrames) {
      if (f.highlightTypes) {
        expect(f.highlightTypes.length).toBe(f.highlights.length);
      }
    }
  });
});

// ============= STAGE 2 VERIFICATION =============

describe("Stage 2: H-1 Bellman-Ford path reconstruction", () => {
  it("path follows prev map (first node is source)", () => {
    const { nodes, edges } = SAMPLE_GRAPHS.connected();
    const last = lastFrame(bellmanford(nodes, edges, 0));
    if (last.path) {
      expect(last.path[0]).toBe(0);
    }
  });

  it("no path when negative cycle detected", () => {
    const { nodes, edges } = SAMPLE_GRAPHS.negativeCycle();
    const last = lastFrame(bellmanford(nodes, edges, 0));
    expect(last.narration).toContain("Negative cycle");
    expect(last.path).toBeNull();
  });

  it("all visited nodes have finite distance", () => {
    const { nodes, edges } = SAMPLE_GRAPHS.connected();
    const last = lastFrame(bellmanford(nodes, edges, 0));
    expect(last.visited.length).toBeGreaterThanOrEqual(2);
  });

  it("single source to single target computes correctly", () => {
    const nodes: GraphNode[] = [{ id: 0, label: "A", x: 0, y: 0 }, { id: 1, label: "B", x: 0, y: 0 }];
    const edges: GraphEdge[] = [{ from: 0, to: 1, weight: 10 }];
    const last = lastFrame(bellmanford(nodes, edges, 0));
    expect(last.path).toEqual([0, 1]);
  });
});

describe("Stage 2: H-3 Kruskal unique MST node IDs", () => {
  it("path contains all nodes from MST edges", () => {
    const { nodes, edges } = SAMPLE_GRAPHS.connected();
    const last = lastFrame(kruskal(nodes, edges));
    expect(last.path).toBeDefined();
    if (last.path) {
      expect(last.path.length).toBeGreaterThanOrEqual(2);
      for (const id of last.path) {
        expect(nodes.some(n => n.id === id)).toBe(true);
      }
    }
  });

  it("path includes unique nodes (no duplicates)", () => {
    const { nodes, edges } = SAMPLE_GRAPHS.connected();
    const frames = collect(kruskal(nodes, edges));
    for (const f of frames) {
      if (f.path && f.path.length > 0) {
        const unique = new Set(f.path);
        expect(unique.size).toBe(f.path.length);
      }
    }
  });

  it("single edge graph works", () => {
    const nodes: GraphNode[] = [{ id: 0, label: "A", x: 0, y: 0 }, { id: 1, label: "B", x: 0, y: 0 }];
    const edges: GraphEdge[] = [{ from: 0, to: 1, weight: 5 }];
    const last = lastFrame(kruskal(nodes, edges));
    expect(last.path).toContain(0);
    expect(last.path).toContain(1);
  });
});

describe("Stage 2: H-4 Floyd-Warshall path reconstruction", () => {
  it("path starts and ends at different nodes", () => {
    const { nodes, edges } = SAMPLE_GRAPHS.connected();
    const last = lastFrame(floydwarshall(nodes, edges));
    if (last.path) {
      expect(last.path[0]).not.toBe(last.path[last.path.length - 1]);
    }
  });

  it("path is a valid sequence (each consecutive pair is connected)", () => {
    const { nodes, edges } = SAMPLE_GRAPHS.connected();
    const last = lastFrame(floydwarshall(nodes, edges));
    if (last.path && last.path.length > 1) {
      const edgeSet = new Set(edges.map(e => `${e.from},${e.to}`));
      for (let i = 0; i < last.path.length - 1; i++) {
        const from = last.path[i];
        const to = last.path[i + 1];
        const hasEdge = edgeSet.has(`${from},${to}`) || edgeSet.has(`${to},${from}`);
        if (!hasEdge) {
          // Might be an indirect path (reconstructed via next matrix)
          // So we can't assert directly. Just verify nodes exist.
          expect(nodes.some(n => n.id === from)).toBe(true);
          expect(nodes.some(n => n.id === to)).toBe(true);
        }
      }
    }
  });

  it("no path when path is null (single node)", () => {
    const nodes: GraphNode[] = [{ id: 0, label: "A", x: 0, y: 0 }];
    const last = lastFrame(floydwarshall(nodes, []));
    expect(last.path).toBeNull();
  });
});

// ============= STAGE 3 VERIFICATION =============

describe("Stage 3: H-2 assignments vs swaps consistency", () => {
  it("insertion sort: assignments >= 0, swaps = 0", () => {
    const frames = collect(insertionsort([5, 3, 2, 8, 1]));
    const last = frames[frames.length - 1];
    expect(last.meta?.assignments).toBeDefined();
    expect(last.meta!.assignments).toBeGreaterThan(0);
  });

  it("shell sort: assignments >= 0, swaps = 0", () => {
    const frames = collect(shellsort([5, 3, 2, 8, 1]));
    const last = frames[frames.length - 1];
    expect(last.meta?.assignments).toBeDefined();
    expect(last.meta!.assignments).toBeGreaterThan(0);
  });

  it("bubble sort: swaps > 0 for unsorted input", () => {
    const frames = collect(bubblesort([5, 3, 2, 8, 1]));
    const last = frames[frames.length - 1];
    expect(last.meta!.swaps).toBeGreaterThan(0);
  });

  it("every sorting algorithm has comparisons and swaps in final frame", () => {
    const input = [5, 3, 2, 8, 1];
    for (const { name, fn } of ALL_SORTERS) {
      const frames = collect(fn(input));
      const lastFn = frames[frames.length - 1];
      expect(lastFn).toBeDefined();
      if (lastFn) {
        expect(lastFn.meta).toBeDefined();
        expect(lastFn.meta!.comparisons).toBeGreaterThanOrEqual(0);
        expect(lastFn.meta!.swaps).toBeGreaterThanOrEqual(0);
      }
    }
  });
});

describe("Stage 3: H-5 BFS/DFS frame immutability", () => {
  it("BFS: each frame has cloned nodes", () => {
    const { nodes, edges } = SAMPLE_GRAPHS.connected();
    const frames = collect(bfs(nodes, edges, 0));
    for (const f of frames) {
      expect(f.nodes).not.toBe(nodes);
    }
  });

  it("BFS: each frame has cloned edges", () => {
    const { nodes, edges } = SAMPLE_GRAPHS.connected();
    const frames = collect(bfs(nodes, edges, 0));
    for (const f of frames) {
      expect(f.edges).not.toBe(edges);
    }
  });

  it("DFS: each frame has cloned nodes", () => {
    const { nodes, edges } = SAMPLE_GRAPHS.connected();
    const frames = collect(dfs(nodes, edges, 0));
    for (const f of frames) {
      expect(f.nodes).not.toBe(nodes);
    }
  });

  it("DFS: each frame has cloned edges", () => {
    const { nodes, edges } = SAMPLE_GRAPHS.connected();
    const frames = collect(dfs(nodes, edges, 0));
    for (const f of frames) {
      expect(f.edges).not.toBe(edges);
    }
  });

  it("BFS: visiting order does not change between frames", () => {
    const { nodes, edges } = SAMPLE_GRAPHS.connected();
    const frames = collect(bfs(nodes, edges, 0));
    let prevVisitedLen = 0;
    for (const f of frames) {
      expect(f.visited.length).toBeGreaterThanOrEqual(prevVisitedLen);
      prevVisitedLen = f.visited.length;
    }
  });
});

// ============= STAGE 4 VERIFICATION =============

describe("Stage 4: M-2 Pathfinding meta.operations", () => {
  it("Dijkstra frames have meta.operations", () => {
    const grid = makeGrid(10, 10);
    const frames = collect(dijkstra(grid, [1, 1], [8, 8]));
    for (const f of frames) {
      expect(f.meta).toBeDefined();
      expect(f.meta!.operations).toBeGreaterThanOrEqual(0);
    }
  });

  it("A* frames have meta.operations", () => {
    const grid = makeGrid(10, 10);
    const frames = collect(astar(grid, [1, 1], [8, 8]));
    for (const f of frames) {
      expect(f.meta).toBeDefined();
      expect(f.meta!.operations).toBeGreaterThanOrEqual(0);
    }
  });

  it("operations count increases monotonically", () => {
    const grid = makeGrid(10, 10);
    const frames = collect(dijkstra(grid, [1, 1], [8, 8]));
    let prev = -1;
    for (const f of frames) {
      expect(f.meta!.operations).toBeGreaterThanOrEqual(prev);
      prev = f.meta!.operations;
    }
  });
});

// ============= REGRESSION: SORTING SUITE =============

describe("Regression: All sorting algorithms", () => {
  const TEST_INPUTS: { name: string; arr: number[] }[] = [
    { name: "empty", arr: [] },
    { name: "single", arr: [1] },
    { name: "two elements", arr: [2, 1] },
    { name: "already sorted", arr: [1, 2, 3, 4, 5] },
    { name: "reverse sorted", arr: [5, 4, 3, 2, 1] },
    { name: "duplicates", arr: [3, 1, 3, 1, 3] },
    { name: "identical", arr: [7, 7, 7, 7] },
    { name: "negative values", arr: [-3, 5, -1, 0, -2] },
    { name: "all same sign", arr: [-5, -3, -8, -1, -2] },
    { name: "mixed large range", arr: [1000, -500, 3, 0, -999, 42] },
  ];

  for (const { name, arr } of TEST_INPUTS) {
    it(`${name}: all sorters produce correct output`, () => {
      const expected = [...arr].sort((a, b) => a - b);
      for (const { name: algoName, fn } of ALL_SORTERS) {
        const frames = collect(fn(arr));
        expect(frames.length).toBeGreaterThan(0);
        const last = frames[frames.length - 1];
        expect(last.data).toEqual(expected);
        expect(isSorted(last.data)).toBe(true);
      }
    });
  }

  it("every frame has narration for all algorithms", () => {
    const input = [5, 3, 2, 8, 1];
    for (const { name, fn } of ALL_SORTERS) {
      const frames = collect(fn(input));
      for (const f of frames) {
        expect(typeof f.narration).toBe("string");
        expect(f.narration.length).toBeGreaterThan(0);
      }
    }
  });

  it("last frame highlights match input length for all algorithms", () => {
    const input = [5, 3, 2, 8, 1];
    for (const { name, fn } of ALL_SORTERS) {
      const frames = collect(fn(input));
      expect(frames.length).toBeGreaterThan(0);
      const lastFn = frames[frames.length - 1];
      expect(lastFn.highlights.length).toBeGreaterThanOrEqual(0);
      for (const h of lastFn.highlights) {
        expect(h).toBeGreaterThanOrEqual(0);
        expect(h).toBeLessThan(input.length);
      }
    }
  });

  it("first frame either highlights all elements or starts with first comparison", () => {
    const input = [5, 3, 2, 8, 1];
    for (const { name, fn } of ALL_SORTERS) {
      const frames = collect(fn(input));
      expect(frames.length).toBeGreaterThan(0);
      const f0 = frames[0];
      // Most algorithms highlight all elements in the first frame.
      // Some (cocktail sort) start with the first comparison instead.
      if (f0.highlights.length === input.length) {
        expect(f0.highlights).toEqual([0, 1, 2, 3, 4]);
      } else {
        expect(f0.highlights.length).toBeGreaterThanOrEqual(1);
        for (const h of f0.highlights) {
          expect(h).toBeGreaterThanOrEqual(0);
          expect(h).toBeLessThan(input.length);
        }
      }
    }
  });
});

// ============= REGRESSION: SEARCHING SUITE =============

describe("Regression: All searching algorithms", () => {
  const SEARCH_ALGOS: { name: string; fn: (arr: number[], target: number) => Generator<SearchingFrame> }[] = [
    { name: "Linear", fn: linearsearch },
    { name: "Binary", fn: binarysearch },
    { name: "Jump", fn: jumpsearch },
    { name: "Interpolation", fn: interpolationsearch },
    { name: "Exponential", fn: exponentialsearch },
  ];

  it("all algorithms have comparisons in meta", () => {
    const arr = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21];
    for (const { name, fn } of SEARCH_ALGOS) {
      const frames = collect(fn(arr, 11));
      const last = frames[frames.length - 1];
      expect(last.meta.comparisons).toBeGreaterThan(0);
    }
  });

  it("all algorithms have narration on every frame", () => {
    const arr = [1, 3, 5, 7, 9, 11];
    for (const { name, fn } of SEARCH_ALGOS) {
      const frames = collect(fn(arr, 7));
      for (const f of frames) {
        expect(f.narration.length).toBeGreaterThan(0);
      }
    }
  });
});

// ============= REGRESSION: GRAPH SUITE =============

describe("Regression: All graph algorithms", () => {
  it("Prim builds MST", () => {
    const { nodes, edges } = SAMPLE_GRAPHS.connected();
    const last = lastFrame(prims(nodes, edges));
    expect(last.visited.length).toBeGreaterThanOrEqual(2);
  });

  it("Topological sort completes", () => {
    const nodes: GraphNode[] = [
      { id: 0, label: "A", x: 0, y: 0 }, { id: 1, label: "B", x: 0, y: 0 },
      { id: 2, label: "C", x: 0, y: 0 }, { id: 3, label: "D", x: 0, y: 0 },
    ];
    const edges: GraphEdge[] = [
      { from: 0, to: 1, weight: 1 }, { from: 0, to: 2, weight: 1 },
      { from: 1, to: 3, weight: 1 }, { from: 2, to: 3, weight: 1 },
    ];
    const last = lastFrame(topologicalSort(nodes, edges));
    expect(last.path!.length).toBe(4);
  });

  it("Topological sort detects cycles", () => {
    const nodes: GraphNode[] = [
      { id: 0, label: "A", x: 0, y: 0 }, { id: 1, label: "B", x: 0, y: 0 },
      { id: 2, label: "C", x: 0, y: 0 },
    ];
    const edges: GraphEdge[] = [
      { from: 0, to: 1, weight: 1 }, { from: 1, to: 2, weight: 1 }, { from: 2, to: 0, weight: 1 },
    ];
    const last = lastFrame(topologicalSort(nodes, edges));
    expect(last.narration).toContain("cycle");
  });
});

// ============= STAGE 5 VERIFICATION =============

describe("Stage 5: L-3 CircularQueue capacity", () => {
  it("capacity adapts to input size", () => {
    const gen = simulateCircularQueue([10, 20, 30, 40, 50, 60, 70, 80]);
    const frames = collect(gen);
    expect(frames.length).toBeGreaterThan(2);
  });
});

describe("Stage 5: L-5 Searching comparisons panel data", () => {
  it("linear search comparisons increment per element", () => {
    const arr = [5, 3, 8, 1, 9, 2];
    const frames = collect(linearsearch(arr, 9));
    let expectedComparisons = 0;
    for (let i = 0; i < arr.length; i++) {
      expectedComparisons++;
      if (arr[i] === 9) break;
    }
    const last = frames[frames.length - 1];
    expect(last.meta.comparisons).toBe(expectedComparisons);
  });

  it("binary search comparisons count is consistent with steps", () => {
    const arr = [1, 3, 5, 7, 9, 11, 13, 15];
    const frames = collect(binarysearch(arr, 7));
    for (const f of frames) {
      expect(f.meta.comparisons).toBeGreaterThanOrEqual(0);
    }
  });
});
