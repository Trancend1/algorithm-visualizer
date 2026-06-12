import { useState, useRef, useCallback } from 'react'

type ExplanationLevel = 'brief' | 'detailed' | 'technical'

const TERMS: Record<string, string> = {
  pivot: 'Element selected to partition the array. Values smaller go left, larger go right.',
  partition: 'Rearranging the array so all elements less than the pivot come before it, and all greater come after.',
  heuristic: 'A rule-of-thumb guiding search toward the goal.',
  recursion: 'A function that calls itself on smaller subproblems.',
  swap: 'Exchange the positions of two elements in the array.',
  comparison: 'Evaluating two elements to determine their relative order.',
  'max-heap': 'A binary tree where each parent >= its children.',
  heapify: 'Restoring the heap property after removing or inserting an element.',
  frontier: 'Set of discovered nodes waiting to be explored.',
  explored: 'Nodes whose neighbors have been examined.',
  'priority queue': 'Data structure where highest priority element is removed first.',
  backtracking: 'DFS-based algorithm that reverses decisions when reaching a dead end.',
  'call stack': 'Stack of function invocations. Each recursive call pushes a new frame.',
  memoization: 'Storing computed results to avoid redundant recursive calls.',
  'dynamic programming': 'Breaking a problem into overlapping subproblems and storing results.',
  mst: 'Minimum Spanning Tree: subset of edges connecting all vertices with minimum total weight.',
  dag: 'Directed Acyclic Graph: graph with directed edges and no cycles.',
  'topological sort': 'Linear ordering of DAG vertices such that every edge goes from earlier to later.',
  manhattan: 'Distance metric: |x1-x2| + |y1-y2|. Used as A* heuristic for grid-based movement.',
}

const termKeys = Object.keys(TERMS)

interface ExplanationPanelProps {
  narration: string
  algoLabel: string
  algoDescription: string
  complexity: string
  level: ExplanationLevel
  onLevelChange: (level: ExplanationLevel) => void
  algoType?: string
}

const levelLabels: Record<ExplanationLevel, string> = {
  brief: 'Brief',
  detailed: 'Detailed',
  technical: 'Technical',
}

function highlightTerms(
  text: string,
  hoveredTerm: string | null,
  onHover: (term: string | null) => void,
): React.ReactNode[] {
  const parts: React.ReactNode[] = []
  let remaining = text
  while (remaining.length > 0) {
    const lower = remaining.toLowerCase()
    let foundIdx = -1
    let foundTerm = ''
    for (const term of termKeys) {
      const idx = lower.indexOf(term.toLowerCase())
      if (idx !== -1 && (foundIdx === -1 || idx < foundIdx)) {
        foundIdx = idx
        foundTerm = term
      }
    }
    if (foundIdx === -1) {
      parts.push(remaining)
      break
    }
    if (foundIdx > 0) {
      parts.push(remaining.slice(0, foundIdx))
    }
    const matched = remaining.slice(foundIdx, foundIdx + foundTerm.length)
    const isHovered = hoveredTerm === foundTerm
    parts.push(
      <span
        key={`${foundIdx}-${foundTerm}`}
        onMouseEnter={() => onHover(foundTerm)}
        onMouseLeave={() => onHover(null)}
        style={{
          textDecoration: 'underline',
          textDecorationStyle: 'dotted',
          textUnderlineOffset: 3,
          cursor: 'help',
          position: 'relative',
          color: 'var(--accent)',
          fontWeight: 500,
        }}
      >
        {matched}
        {isHovered && (
          <span
            style={{
              position: 'absolute',
              bottom: '100%',
              left: '50%',
              transform: 'translateX(-50%)',
              background: 'var(--text-h)',
              color: 'var(--bg)',
              padding: '6px 10px',
              borderRadius: 'var(--radius-sm)',
              fontSize: 12,
              lineHeight: 1.4,
              whiteSpace: 'nowrap',
              zIndex: 100,
              pointerEvents: 'none',
              boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
              maxWidth: 280,
              fontWeight: 400,
            }}
          >
            {TERMS[foundTerm]}
          </span>
        )}
      </span>,
    )
    remaining = remaining.slice(foundIdx + foundTerm.length)
  }
  return parts
}

const PSEUDOCODE: Record<string, string> = {
  quicksort: [
    'function quicksort(arr, low, high):',
    '  if low < high:',
    '    pivot = partition(arr, low, high)',
    '    quicksort(arr, low, pivot - 1)',
    '    quicksort(arr, pivot + 1, high)',
    '',
    'function partition(arr, low, high):',
    '  pivot = arr[high]',
    '  i = low - 1',
    '  for j = low to high - 1:',
    '    if arr[j] <= pivot:',
    '      i++',
    '      swap(arr[i], arr[j])',
    '  swap(arr[i + 1], arr[high])',
    '  return i + 1',
  ].join('\n'),
  mergesort: [
    'function mergesort(arr, left, right):',
    '  if left < right:',
    '    mid = (left + right) / 2',
    '    mergesort(arr, left, mid)',
    '    mergesort(arr, mid + 1, right)',
    '    merge(arr, left, mid, right)',
    '',
    'function merge(arr, left, mid, right):',
    '  leftArr = arr[left..mid]',
    '  rightArr = arr[mid+1..right]',
    '  i = j = 0, k = left',
    '  while i < len(leftArr) and j < len(rightArr):',
    '    if leftArr[i] <= rightArr[j]:',
    '      arr[k] = leftArr[i]; i++',
    '    else:',
    '      arr[k] = rightArr[j]; j++',
    '    k++',
    '  copy remaining elements',
  ].join('\n'),
  heapsort: [
    'function heapsort(arr):',
    '  n = len(arr)',
    '  for i = n/2 - 1 downto 0:',
    '    heapify(arr, n, i)',
    '  for i = n - 1 downto 1:',
    '    swap(arr[0], arr[i])',
    '    heapify(arr, i, 0)',
    '',
    'function heapify(arr, n, i):',
    '  largest = i',
    '  left = 2*i + 1',
    '  right = 2*i + 2',
    '  if left < n and arr[left] > arr[largest]:',
    '    largest = left',
    '  if right < n and arr[right] > arr[largest]:',
    '    largest = right',
    '  if largest != i:',
    '    swap(arr[i], arr[largest])',
    '    heapify(arr, n, largest)',
  ].join('\n'),
  radixsort: [
    'function radixsort(arr):',
    '  max = max(arr)',
    '  for digit = 0 to maxDigits:',
    '    buckets = [[], [], ..., []]',
    '    for each num in arr:',
    '      digitVal = (num / 10^digit) % 10',
    '      buckets[digitVal].push(num)',
    '    arr = flatten(buckets)',
    '  return arr',
  ].join('\n'),
  bubblesort: [
    'function bubblesort(arr):',
    '  n = len(arr)',
    '  for i = 0 to n-1:',
    '    swapped = false',
    '    for j = 0 to n-i-2:',
    '      if arr[j] > arr[j+1]:',
    '        swap(arr[j], arr[j+1])',
    '        swapped = true',
    '    if not swapped: break',
    '  return arr',
  ].join('\n'),
  selectionsort: [
    'function selectionsort(arr):',
    '  n = len(arr)',
    '  for i = 0 to n-1:',
    '    minIdx = i',
    '    for j = i+1 to n-1:',
    '      if arr[j] < arr[minIdx]:',
    '        minIdx = j',
    '    swap(arr[i], arr[minIdx])',
    '  return arr',
  ].join('\n'),
  insertionsort: [
    'function insertionsort(arr):',
    '  n = len(arr)',
    '  for i = 1 to n-1:',
    '    key = arr[i]',
    '    j = i - 1',
    '    while j >= 0 and arr[j] > key:',
    '      arr[j+1] = arr[j]',
    '      j--',
    '    arr[j+1] = key',
    '  return arr',
  ].join('\n'),
  shellsort: [
    'function shellsort(arr):',
    '  n = len(arr)',
    '  gap = n/2',
    '  while gap > 0:',
    '    for i = gap to n-1:',
    '      temp = arr[i]',
    '      j = i',
    '      while j >= gap and arr[j-gap] > temp:',
    '        arr[j] = arr[j-gap]',
    '        j -= gap',
    '      arr[j] = temp',
    '    gap /= 2',
    '  return arr',
  ].join('\n'),
  countingsort: [
    'function countingsort(arr):',
    '  if arr is empty: return arr',
    '  maxVal = max(arr)',
    '  count = array of size maxVal+1 filled with 0',
    '  for each num in arr:',
    '    count[num]++',
    '  for i = 1 to maxVal:',
    '    count[i] += count[i-1]',
    '  output = array of size len(arr)',
    '  for each num in arr (reverse):',
    '    output[count[num]-1] = num',
    '    count[num]--',
    '  return output',
  ].join('\n'),
  bucketsort: [
    'function bucketsort(arr):',
    '  n = len(arr)',
    '  buckets = array of n empty lists',
    '  for each num in arr:',
    '    idx = floor(num * n)',
    '    buckets[idx].append(num)',
    '  for each bucket in buckets:',
    '    sort(bucket)',
    '  return flatten(buckets)',
  ].join('\n'),
  timsort: [
    'function timsort(arr):',
    '  minRun = calcMinRun(len(arr))',
    '  for start = 0 to len(arr) step minRun:',
    '    end = min(start + minRun - 1, len(arr) - 1)',
    '    insertionSort(arr, start, end)',
    '  size = minRun',
    '  while size < len(arr):',
    '    for left = 0 to len(arr) step size*2:',
    '      mid = min(left + size - 1, len(arr)-1)',
    '      right = min(left + size*2 - 1, len(arr)-1)',
    '      if mid < right: merge(arr, left, mid, right)',
    '    size *= 2',
    '  return arr',
  ].join('\n'),
  introsort: [
    'function introsort(arr):',
    '  maxDepth = 2 * floor(log2(len(arr)))',
    '  introsortHelper(arr, 0, len(arr)-1, maxDepth)',
    '',
    'function introsortHelper(arr, lo, hi, depth):',
    '  if hi - lo <= 16:',
    '    insertionSort(arr, lo, hi)',
    '    return',
    '  if depth == 0:',
    '    heapSort(arr, lo, hi)',
    '    return',
    '  pivot = partition(arr, lo, hi)',
    '  introsortHelper(arr, lo, pivot-1, depth-1)',
    '  introsortHelper(arr, pivot+1, hi, depth-1)',
  ].join('\n'),
  cocktailsort: [
    'function cocktailsort(arr):',
    '  start = 0',
    '  end = len(arr) - 1',
    '  swapped = true',
    '  while swapped:',
    '    swapped = false',
    '    for i = start to end-1:',
    '      if arr[i] > arr[i+1]:',
    '        swap(arr[i], arr[i+1])',
    '        swapped = true',
    '    if not swapped: break',
    '    swapped = false',
    '    end--',
    '    for i = end-1 down to start:',
    '      if arr[i] > arr[i+1]:',
    '        swap(arr[i], arr[i+1])',
    '        swapped = true',
    '    start++',
    '  return arr',
  ].join('\n'),
  combsort: [
    'function combsort(arr):',
    '  n = len(arr)',
    '  gap = n',
    '  shrink = 1.3',
    '  sorted = false',
    '  while not sorted:',
    '    gap = floor(gap / shrink)',
    '    if gap <= 1:',
    '      gap = 1',
    '      sorted = true',
    '    for i = 0 to n-gap-1:',
    '      if arr[i] > arr[i+gap]:',
    '        swap(arr[i], arr[i+gap])',
    '        sorted = false',
    '  return arr',
  ].join('\n'),
  dijkstra: [
    'function dijkstra(graph, start):',
    '  dist[start] = 0',
    '  for each vertex v != start:',
    '    dist[v] = infinity',
    '  pq = priority queue ordered by dist',
    '  pq.push(start, 0)',
    '  while pq is not empty:',
    '    u = pq.pop()',
    '    for each neighbor v of u:',
    '      alt = dist[u] + weight(u, v)',
    '      if alt < dist[v]:',
    '        dist[v] = alt',
    '        pq.push(v, alt)',
    '  return dist',
  ].join('\n'),
  astar: [
    'function astar(start, goal, h):',
    '  openSet = {start}',
    '  g[start] = 0',
    '  f[start] = h(start)',
    '  while openSet is not empty:',
    '    current = node in openSet with lowest f',
    '    if current == goal: return reconstructPath',
    '    openSet.remove(current)',
    '    for each neighbor n of current:',
    '      tentativeG = g[current] + cost(current, n)',
    '      if tentativeG < g[n]:',
    '        g[n] = tentativeG',
    '        f[n] = g[n] + h(n)',
    '        if n not in openSet: openSet.add(n)',
    '  return failure',
  ].join('\n'),
  bfs: [
    'function bfs(graph, start):',
    '  queue = [start]',
    '  visited = {start}',
    '  while queue is not empty:',
    '    node = queue.dequeue()',
    '    for each neighbor of node:',
    '      if neighbor not visited:',
    '        visited.add(neighbor)',
    '        queue.enqueue(neighbor)',
    '  return visited',
  ].join('\n'),
  dfs: [
    'function dfs(graph, start):',
    '  stack = [start]',
    '  visited = {}',
    '  while stack is not empty:',
    '    node = stack.pop()',
    '    if node not visited:',
    '      visited.add(node)',
    '      for each neighbor of node:',
    '        stack.push(neighbor)',
    '  return visited',
  ].join('\n'),
  bellmanford: [
    'function bellmanFord(graph, source):',
    '  dist[source] = 0',
    '  for each vertex v != source:',
    '    dist[v] = infinity',
    '  for i = 1 to V-1:',
    '    for each edge (u, v) with weight w:',
    '      if dist[u] + w < dist[v]:',
    '        dist[v] = dist[u] + w',
    '  for each edge (u, v) with weight w:',
    '    if dist[u] + w < dist[v]:',
    '      return "Negative cycle detected"',
    '  return dist',
  ].join('\n'),
  floydwarshall: [
    'function floydWarshall(graph):',
    '  dist = matrix of size V x V',
    '  for i = 0 to V-1:',
    '    for j = 0 to V-1:',
    '      dist[i][j] = weight(i, j) if edge exists else infinity',
    '  for k = 0 to V-1:',
    '    for i = 0 to V-1:',
    '      for j = 0 to V-1:',
    '        if dist[i][k] + dist[k][j] < dist[i][j]:',
    '          dist[i][j] = dist[i][k] + dist[k][j]',
    '  return dist',
  ].join('\n'),
  kruskal: [
    'function kruskal(edges, V):',
    '  sort edges by weight ascending',
    '  parent = array of size V',
    '  for each vertex v: parent[v] = v',
    '  mst = []',
    '  for each edge (u, v, w) in sorted edges:',
    '    if find(u) != find(v):',
    '      union(u, v)',
    '      mst.append((u, v, w))',
    '  return mst',
    '',
    'function find(x):',
    '  if parent[x] != x: parent[x] = find(parent[x])',
    '  return parent[x]',
    '',
    'function union(x, y):',
    '  parent[find(x)] = find(y)',
  ].join('\n'),
  prim: [
    'function prim(graph, start):',
    '  mst = []',
    '  visited = {start}',
    '  edges = priority queue of edges from start',
    '  while edges is not empty:',
    '    (u, v, w) = edges.extractMin()',
    '    if v not visited:',
    '      visited.add(v)',
    '      mst.append((u, v, w))',
    '      for each neighbor n of v:',
    '        if n not visited:',
    '          edges.insert(v, n, weight(v,n))',
    '  return mst',
  ].join('\n'),
  topological: [
    'function topologicalSort(graph):',
    '  inDegree = array of size V filled with 0',
    '  for each edge (u, v): inDegree[v]++',
    '  queue = deque of nodes with inDegree == 0',
    '  result = []',
    '  while queue is not empty:',
    '    node = queue.dequeue()',
    '    result.append(node)',
    '    for each neighbor v of node:',
    '      inDegree[v]--',
    '      if inDegree[v] == 0:',
    '        queue.enqueue(v)',
    '  if len(result) != V: return "Cycle detected"',
    '  return result',
  ].join('\n'),
  linearsearch: [
    'function linearSearch(arr, target):',
    '  for i = 0 to len(arr)-1:',
    '    if arr[i] == target:',
    '      return i',
    '  return -1',
  ].join('\n'),
  binarysearch: [
    'function binarySearch(arr, target):',
    '  left = 0',
    '  right = len(arr) - 1',
    '  while left <= right:',
    '    mid = left + (right - left) / 2',
    '    if arr[mid] == target: return mid',
    '    if arr[mid] < target: left = mid + 1',
    '    else: right = mid - 1',
    '  return -1',
  ].join('\n'),
  jumpsearch: [
    'function jumpSearch(arr, target):',
    '  n = len(arr)',
    '  step = floor(sqrt(n))',
    '  prev = 0',
    '  while arr[min(step, n)-1] < target:',
    '    prev = step',
    '    step += floor(sqrt(n))',
    '    if prev >= n: return -1',
    '  for i = prev to min(step, n)-1:',
    '    if arr[i] == target: return i',
    '  return -1',
  ].join('\n'),
  interpolationsearch: [
    'function interpolationSearch(arr, target):',
    '  lo = 0, hi = len(arr) - 1',
    '  while lo <= hi and arr[lo] <= target <= arr[hi]:',
    '    pos = lo + (target - arr[lo]) * (hi - lo) / (arr[hi] - arr[lo])',
    '    if arr[pos] == target: return pos',
    '    if arr[pos] < target: lo = pos + 1',
    '    else: hi = pos - 1',
    '  return -1',
  ].join('\n'),
  exponentialsearch: [
    'function exponentialSearch(arr, target):',
    '  if arr[0] == target: return 0',
    '  i = 1',
    '  while i < len(arr) and arr[i] <= target:',
    '    i *= 2',
    '  return binarySearch(arr, target, i/2, min(i, len(arr)-1))',
  ].join('\n'),
  towerofhanoi: [
    'function towerOfHanoi(n, source, target, auxiliary):',
    '  if n == 1:',
    '    move disk 1 from source to target',
    '    return',
    '  towerOfHanoi(n-1, source, auxiliary, target)',
    '  move disk n from source to target',
    '  towerOfHanoi(n-1, auxiliary, target, source)',
  ].join('\n'),
  knapsack: [
    'function knapsack(weights, values, W):',
    '  n = len(weights)',
    '  dp = 2D array of size (n+1) x (W+1)',
    '  for i = 0 to n:',
    '    for w = 0 to W:',
    '      if i == 0 or w == 0: dp[i][w] = 0',
    '      else if weights[i-1] <= w:',
    '        dp[i][w] = max(values[i-1] + dp[i-1][w-weights[i-1]], dp[i-1][w])',
    '      else: dp[i][w] = dp[i-1][w]',
    '  return dp[n][W]',
  ].join('\n'),
  lcs: [
    'function LCS(X, Y):',
    '  m = len(X), n = len(Y)',
    '  dp = 2D array of size (m+1) x (n+1)',
    '  for i = 0 to m:',
    '    for j = 0 to n:',
    '      if i == 0 or j == 0: dp[i][j] = 0',
    '      else if X[i-1] == Y[j-1]: dp[i][j] = dp[i-1][j-1] + 1',
    '      else: dp[i][j] = max(dp[i-1][j], dp[i][j-1])',
    '  return dp[m][n]',
  ].join('\n'),
  coinchange: [
    'function coinChange(coins, amount):',
    '  dp = array of size amount+1 filled with infinity',
    '  dp[0] = 0',
    '  for i = 1 to amount:',
    '    for each coin in coins:',
    '      if coin <= i:',
    '        dp[i] = min(dp[i], dp[i-coin] + 1)',
    '  return dp[amount] == infinity ? -1 : dp[amount]',
  ].join('\n'),
  bfsgrid: [
    'function bfsGrid(grid, start, end):',
    '  queue = [start]',
    '  visited = {start}',
    '  parent = {}',
    '  while queue is not empty:',
    '    current = queue.dequeue()',
    '    if current == end: return reconstructPath',
    '    for each neighbor n of current (4-dir):',
    '      if n is valid and not visited and not wall:',
    '        visited.add(n)',
    '        parent[n] = current',
    '        queue.enqueue(n)',
    '  return failure',
  ].join('\n'),
}

function getPseudocodeKey(algoLabel: string, algoType?: string): string {
  if (algoType && PSEUDOCODE[algoType]) return algoType
  const map: Record<string, string> = {
    Quicksort: 'quicksort',
    'Merge Sort': 'mergesort',
    'Heap Sort': 'heapsort',
    'Radix Sort': 'radixsort',
    'Bubble Sort': 'bubblesort',
    'Selection Sort': 'selectionsort',
    'Insertion Sort': 'insertionsort',
    'Shell Sort': 'shellsort',
    'Counting Sort': 'countingsort',
    'Bucket Sort': 'bucketsort',
    'Tim Sort': 'timsort',
    'Intro Sort': 'introsort',
    'Cocktail Shaker Sort': 'cocktailsort',
    'Comb Sort': 'combsort',
    Dijkstra: 'dijkstra',
    'A*': 'astar',
    'Linear Search': 'linearsearch',
    'Binary Search': 'binarysearch',
    'Jump Search': 'jumpsearch',
    'Interpolation Search': 'interpolationsearch',
    'Exponential Search': 'exponentialsearch',
    BFS: 'bfs',
    DFS: 'dfs',
    'Bellman-Ford': 'bellmanford',
    'Floyd-Warshall': 'floydwarshall',
    Kruskal: 'kruskal',
    Prim: 'prim',
    'Topological Sort': 'topological',
    'Tower of Hanoi': 'towerofhanoi',
    '0/1 Knapsack': 'knapsack',
    LCS: 'lcs',
    'Coin Change': 'coinchange',
  }
  return map[algoLabel] ?? ''
}

export function ExplanationPanel({
  narration,
  algoLabel,
  algoDescription,
  complexity,
  level,
  onLevelChange,
  algoType,
}: ExplanationPanelProps) {
  const [hoveredTerm, setHoveredTerm] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const codeRef = useRef<HTMLPreElement>(null)

  const highlightedNarration = highlightTerms(narration, hoveredTerm, setHoveredTerm)

  const handleCopyCode = useCallback(() => {
    const code = codeRef.current?.textContent
    if (!code) return
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }, [])

  const pseudoKey = getPseudocodeKey(algoLabel, algoType)
  const pseudo = PSEUDOCODE[pseudoKey]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div
        style={{
          display: 'flex', gap: 4, background: 'var(--code-bg)',
          borderRadius: 'var(--radius-sm)', padding: 3,
        }}
      >
        {(['brief', 'detailed', 'technical'] as const).map((l) => (
          <button
            key={l}
            onClick={() => onLevelChange(l)}
            style={{
              flex: 1, padding: '5px 10px', fontSize: 11, fontWeight: 600,
              border: 'none', borderRadius: 4, cursor: 'pointer',
              background: level === l ? 'var(--bg-card)' : 'transparent',
              color: level === l ? 'var(--accent)' : 'var(--text)',
              boxShadow: level === l ? 'var(--shadow-sm)' : 'none',
              transition: 'all 0.15s ease',
            }}
          >
            {levelLabels[l]}
          </button>
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <div
          style={{
            fontWeight: 700, fontSize: 15, color: 'var(--text-h)',
            letterSpacing: '-0.02em',
          }}
        >
          {algoLabel}
        </div>
        <div
          style={{
            fontSize: 11, color: 'var(--text)',
            fontFamily: 'var(--mono)', opacity: 0.7,
          }}
        >
          {complexity}
        </div>
      </div>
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
        <div>{highlightedNarration}</div>
      </div>
      {level === 'detailed' && (
        <div
          style={{
            background: 'var(--code-bg)', borderRadius: 'var(--radius-md)',
            padding: '14px 16px', fontSize: 12, lineHeight: 1.6, color: 'var(--text)',
          }}
        >
          <div
            style={{
              fontSize: 10, fontWeight: 700, textTransform: 'uppercase',
              letterSpacing: '0.08em', color: 'var(--text)', opacity: 0.5, marginBottom: 6,
            }}
          >
            Description
          </div>
          <p style={{ margin: 0 }}>{algoDescription}</p>
        </div>
      )}
      {level === 'technical' && pseudo && (
        <div
          style={{
            background: 'var(--code-bg)', borderRadius: 'var(--radius-md)',
            padding: '14px 16px', position: 'relative',
          }}
        >
          <div
            style={{
              display: 'flex', justifyContent: 'space-between',
              alignItems: 'center', marginBottom: 8,
            }}
          >
            <div
              style={{
                fontSize: 10, fontWeight: 700, textTransform: 'uppercase',
                letterSpacing: '0.08em', color: 'var(--text)', opacity: 0.5,
              }}
            >
              Pseudocode
            </div>
            <button
              onClick={handleCopyCode}
              style={{
                padding: '3px 10px', fontSize: 10, fontWeight: 600,
                border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)',
                background: copied ? 'var(--accent-bg)' : 'var(--btn-bg)',
                color: copied ? 'var(--accent)' : 'var(--text)',
                cursor: 'pointer', transition: 'all 0.15s ease',
              }}
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <pre
            ref={codeRef}
            style={{
              margin: 0, fontSize: 12, lineHeight: 1.6,
              fontFamily: 'var(--mono)', color: 'var(--text-h)',
              whiteSpace: 'pre-wrap', overflowX: 'auto',
            }}
          >
            {pseudo}
          </pre>
        </div>
      )}
    </div>
  )
}
