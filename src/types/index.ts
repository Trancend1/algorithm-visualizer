export type HighlightType = 'compare' | 'swap' | 'pivot' | 'sorted';

export interface Frame<T> {
  data: T[];
  highlights: number[];
  narration: string;
  highlightTypes?: HighlightType[];
  meta?: {
    comparisons: number;
    swaps: number;
    visits?: number;
    assignments?: number;
  };
}
export type SortingFrame = Frame<number>;
export type AlgorithmType =
  | "quicksort"
  | "mergesort"
  | "heapsort"
  | "radixsort"
  | "bubblesort"
  | "selectionsort"
  | "insertionsort"
  | "shellsort"
  | "countingsort"
  | "bucketsort"
  | "timsort"
  | "introsort"
  | "cocktailsort"
  | "combsort";
export interface AlgoMeta {
  best: string;
  average: string;
  worst: string;
  space: string;
}
export interface AlgoConfig {
  type: AlgorithmType;
  label: string;
  complexity: AlgoMeta;
  description: string;
}
export const ALGORITHM_CONFIGS: Record<AlgorithmType, AlgoConfig> = {
  quicksort: {
    type: "quicksort",
    label: "Quicksort",
    complexity: {
      best: "O(n log n)",
      average: "O(n log n)",
      worst: "O(n²)",
      space: "O(log n)",
    },
    description:
      "Divide-and-conquer algorithm that picks a pivot and partitions the array around it.",
  },
  mergesort: {
    type: "mergesort",
    label: "Merge Sort",
    complexity: {
      best: "O(n log n)",
      average: "O(n log n)",
      worst: "O(n log n)",
      space: "O(n)",
    },
    description:
      "Divide-and-conquer algorithm that splits the array, sorts each half, and merges them.",
  },
  heapsort: {
    type: "heapsort",
    label: "Heap Sort",
    complexity: {
      best: "O(n log n)",
      average: "O(n log n)",
      worst: "O(n log n)",
      space: "O(1)",
    },
    description:
      "Comparison-based sort using a binary heap data structure. Builds a max-heap then extracts elements.",
  },
  radixsort: {
    type: "radixsort",
    label: "Radix Sort",
    complexity: {
      best: "O(d(n+k))",
      average: "O(d(n+k))",
      worst: "O(d(n+k))",
      space: "O(n+k)",
    },
    description:
      "Non-comparison sort that processes digits individually. LSD variant sorts from least significant digit.",
  },
  bubblesort: {
    type: "bubblesort",
    label: "Bubble Sort",
    complexity: {
      best: "O(n)",
      average: "O(n²)",
      worst: "O(n²)",
      space: "O(1)",
    },
    description:
      "Repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.",
  },
  selectionsort: {
    type: "selectionsort",
    label: "Selection Sort",
    complexity: {
      best: "O(n²)",
      average: "O(n²)",
      worst: "O(n²)",
      space: "O(1)",
    },
    description:
      "Divides the input into a sorted and unsorted region, repeatedly selecting the smallest element from unsorted.",
  },
  insertionsort: {
    type: "insertionsort",
    label: "Insertion Sort",
    complexity: {
      best: "O(n)",
      average: "O(n²)",
      worst: "O(n²)",
      space: "O(1)",
    },
    description:
      "Builds the final sorted array one element at a time by repeatedly inserting an element into its correct position.",
  },
  shellsort: {
    type: "shellsort",
    label: "Shell Sort",
    complexity: {
      best: "O(n log n)",
      average: "O(n log² n)",
      worst: "O(n log² n)",
      space: "O(1)",
    },
    description:
      "In-place comparison sort that generalizes insertion sort by allowing the exchange of far-apart elements using gaps.",
  },
  countingsort: {
    type: "countingsort",
    label: "Counting Sort",
    complexity: {
      best: "O(n+k)",
      average: "O(n+k)",
      worst: "O(n+k)",
      space: "O(k)",
    },
    description:
      "Non-comparison sort that counts occurrences of each element, then uses prefix sums to place elements in order.",
  },
  bucketsort: {
    type: "bucketsort",
    label: "Bucket Sort",
    complexity: {
      best: "O(n+k)",
      average: "O(n+k)",
      worst: "O(n²)",
      space: "O(n+k)",
    },
    description:
      "Scatters elements into buckets, sorts each bucket individually, then concatenates them in order.",
  },
  timsort: {
    type: "timsort",
    label: "Tim Sort",
    complexity: {
      best: "O(n)",
      average: "O(n log n)",
      worst: "O(n log n)",
      space: "O(n)",
    },
    description:
      "Hybrid stable sorting algorithm derived from merge sort and insertion sort. Used by Python and Java.",
  },
  introsort: {
    type: "introsort",
    label: "Intro Sort",
    complexity: {
      best: "O(n log n)",
      average: "O(n log n)",
      worst: "O(n log n)",
      space: "O(log n)",
    },
    description:
      "Hybrid sorting algorithm that begins with quicksort, switches to heapsort when recursion depth exceeds log n.",
  },
  cocktailsort: {
    type: "cocktailsort",
    label: "Cocktail Shaker Sort",
    complexity: {
      best: "O(n)",
      average: "O(n²)",
      worst: "O(n²)",
      space: "O(1)",
    },
    description:
      "Bidirectional bubble sort that sorts from both ends, reducing the range on each pass.",
  },
  combsort: {
    type: "combsort",
    label: "Comb Sort",
    complexity: {
      best: "O(n log n)",
      average: "O(n²/2^p)",
      worst: "O(n²)",
      space: "O(1)",
    },
    description:
      "Improves on bubble sort by using a gap larger than 1, then shrinking it by a factor of 1.3 each pass.",
  },
};
export type CellState =
  | "EMPTY"
  | "WALL"
  | "START"
  | "END"
  | "FRONTIER"
  | "EXPLORED"
  | "PATH";
export interface GridCell {
  state: CellState;
  row: number;
  col: number;
}
export interface PathfindingFrame {
  grid: GridCell[][];
  visited: string[];
  frontier: string[];
  current?: string;
  path?: string[];
  narration: string;
  heuristic?: Record<string, { g: number; h: number; f: number }>;
  meta?: { operations: number };
}
export type PathAlgorithmType = "dijkstra" | "astar" | "bfsgrid";
export interface PathAlgoConfig {
  type: PathAlgorithmType;
  label: string;
  complexity: string;
  heuristic: string;
  description: string;
}
export const PATH_ALGORITHM_CONFIGS: Record<PathAlgorithmType, PathAlgoConfig> =
  {
    bfsgrid: {
      type: "bfsgrid",
      label: "BFS Grid",
      complexity: "O(V+E)",
      heuristic: "None (Queue)",
      description:
        "Explores the grid level by level. Guarantees the shortest path in unweighted graphs.",
    },
    dijkstra: {
      type: "dijkstra",
      label: "Dijkstra",
      complexity: "O(V log V + E)",
      heuristic: "None",
      description:
        "Finds the shortest path by exploring nodes in order of their distance from the start. Guarantees the shortest path.",
    },
    astar: {
      type: "astar",
      label: "A*",
      complexity: "O(E)",
      heuristic: "Manhattan",
      description:
        "Uses a heuristic (Manhattan distance) to guide exploration toward the goal. Usually faster than Dijkstra.",
    },
  };
export interface SearchingFrame {
  data: number[];
  highlights: number[];
  found: boolean;
  target: number;
  narration: string;
  meta: { comparisons: number };
}
export type SearchAlgorithmType =
  | "linear"
  | "binary"
  | "jump"
  | "interpolation"
  | "exponential";
export interface SearchAlgoConfig {
  type: SearchAlgorithmType;
  label: string;
  complexity: { best: string; average: string; worst: string; space: string };
  description: string;
}
export const SEARCH_ALGORITHM_CONFIGS: Record<
  SearchAlgorithmType,
  SearchAlgoConfig
> = {
  linear: {
    type: "linear",
    label: "Linear Search",
    complexity: { best: "O(1)", average: "O(n)", worst: "O(n)", space: "O(1)" },
    description:
      "Sequentially checks each element until the target is found or the list ends.",
  },
  binary: {
    type: "binary",
    label: "Binary Search",
    complexity: {
      best: "O(1)",
      average: "O(log n)",
      worst: "O(log n)",
      space: "O(1)",
    },
    description:
      "Repeatedly divides the search interval in half on a sorted array.",
  },
  jump: {
    type: "jump",
    label: "Jump Search",
    complexity: {
      best: "O(1)",
      average: "O(√n)",
      worst: "O(√n)",
      space: "O(1)",
    },
    description:
      "Jumps ahead by fixed steps then does linear search. Works on sorted arrays.",
  },
  interpolation: {
    type: "interpolation",
    label: "Interpolation Search",
    complexity: {
      best: "O(1)",
      average: "O(log log n)",
      worst: "O(n)",
      space: "O(1)",
    },
    description:
      "Estimates position using probe formula on uniformly distributed sorted arrays.",
  },
  exponential: {
    type: "exponential",
    label: "Exponential Search",
    complexity: {
      best: "O(1)",
      average: "O(log n)",
      worst: "O(log n)",
      space: "O(1)",
    },
    description:
      "Finds range by doubling then does binary search. Good for unbounded lists.",
  },
};
export interface GraphNode {
  id: number;
  label: string;
  x: number;
  y: number;
}
export interface GraphEdge {
  from: number;
  to: number;
  weight: number;
}
export interface GraphFrame {
  nodes: GraphNode[];
  edges: GraphEdge[];
  visited: number[];
  current: number | null;
  path: number[] | null;
  narration: string;
  meta?: { comparisons: number; operations: number };
}
export type GraphAlgorithmType =
  | "bfs"
  | "dfs"
  | "bellmanford"
  | "floydwarshall"
  | "kruskal"
  | "prim"
  | "topological";
export interface GraphAlgoConfig {
  type: GraphAlgorithmType;
  label: string;
  complexity: string;
  description: string;
}
export const GRAPH_ALGORITHM_CONFIGS: Record<
  GraphAlgorithmType,
  GraphAlgoConfig
> = {
  bfs: {
    type: "bfs",
    label: "BFS",
    complexity: "O(V+E)",
    description:
      "Explores all neighbors at the present depth before moving to the next level.",
  },
  dfs: {
    type: "dfs",
    label: "DFS",
    complexity: "O(V+E)",
    description:
      "Explores as far as possible along each branch before backtracking.",
  },
  bellmanford: {
    type: "bellmanford",
    label: "Bellman-Ford",
    complexity: "O(VE)",
    description:
      "Finds shortest paths from a source, handling negative edge weights.",
  },
  floydwarshall: {
    type: "floydwarshall",
    label: "Floyd-Warshall",
    complexity: "O(V³)",
    description:
      "Finds shortest paths between all pairs of nodes using dynamic programming.",
  },
  kruskal: {
    type: "kruskal",
    label: "Kruskal",
    complexity: "O(E log E)",
    description:
      "Finds minimum spanning tree by selecting edges in increasing weight order.",
  },
  prim: {
    type: "prim",
    label: "Prim",
    complexity: "O(E log V)",
    description:
      "Finds minimum spanning tree by growing a single tree from a starting node.",
  },
  topological: {
    type: "topological",
    label: "Topological Sort",
    complexity: "O(V+E)",
    description:
      "Linear ordering of DAG vertices such that every edge goes from earlier to later.",
  },
};
export interface DSFrame {
  type:
    | "array"
    | "linkedlist"
    | "doublylinkedlist"
    | "stack"
    | "queue"
    | "circularqueue"
    | "deque";
  elements: (number | null)[];
  highlights: number[];
  pointers?: { label: string; index: number }[];
  narration: string;
  meta?: { operations: number };
}
export type DSAlgorithmType =
  | "array"
  | "singlylinkedlist"
  | "doublylinkedlist"
  | "stack"
  | "queue"
  | "circularqueue"
  | "deque";
export interface DSAlgoConfig {
  type: DSAlgorithmType;
  label: string;
  operations: string;
  description: string;
}
export const DS_ALGORITHM_CONFIGS: Record<DSAlgorithmType, DSAlgoConfig> = {
  array: {
    type: "array",
    label: "Array",
    operations: "O(1) access, O(n) insert/delete",
    description: "Contiguous memory storage with index-based O(1) access.",
  },
  singlylinkedlist: {
    type: "singlylinkedlist",
    label: "Singly Linked List",
    operations: "O(n) access, O(1) insert/delete at head",
    description: "Linear collection where each element points to the next.",
  },
  doublylinkedlist: {
    type: "doublylinkedlist",
    label: "Doubly Linked List",
    operations: "O(n) access, O(1) insert/delete at both ends",
    description:
      "Linear collection where each element points to both next and previous.",
  },
  stack: {
    type: "stack",
    label: "Stack",
    operations: "O(1) push/pop",
    description:
      "LIFO (Last-In-First-Out) data structure. Elements are added and removed from the top.",
  },
  queue: {
    type: "queue",
    label: "Queue",
    operations: "O(1) enqueue/dequeue",
    description:
      "FIFO (First-In-First-Out) data structure. Elements are added at the rear and removed from the front.",
  },
  circularqueue: {
    type: "circularqueue",
    label: "Circular Queue",
    operations: "O(1) enqueue/dequeue",
    description: "Fixed-size queue that reuses empty slots by wrapping around.",
  },
  deque: {
    type: "deque",
    label: "Deque",
    operations: "O(1) insert/delete at both ends",
    description:
      "Double-ended queue allowing insertion and deletion at both ends.",
  },
};
export interface TreeNodeData {
  id: number;
  value: number;
  x: number;
  y: number;
  left: number | null;
  right: number | null;
  highlight: boolean;
  color?: string;
}
export interface TreeFrame {
  nodes: TreeNodeData[];
  edges: { from: number; to: number }[];
  current: number | null;
  visited: number[];
  narration: string;
  meta?: { comparisons: number };
}
export interface RecursionFrame {
  callStack: { id: number; name: string; params: string; depth: number }[];
  highlightedCall: number | null;
  result: string | null;
  narration: string;
}
export interface DPFrame {
  table: { value: string; highlight: boolean }[][];
  rowLabels: string[];
  colLabels: string[];
  result: string | null;
  narration: string;
}
