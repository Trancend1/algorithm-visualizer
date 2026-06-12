import { useState, useMemo, type ReactNode } from "react";
import { SortingVisualizer } from "./components/sorting/SortingVisualizer";
import { PathfindingVisualizer } from "./components/pathfinding/PathfindingVisualizer";
import { SearchingVisualizer } from "./components/searching/SearchingVisualizer";
import { GraphVisualizer } from "./components/graph/GraphVisualizer";
import { DataStructureVisualizer } from "./components/datastructures/DataStructureVisualizer";
import { TreeVisualizer } from "./components/tree/TreeVisualizer";
import { RecursionVisualizer } from "./components/recursion/RecursionVisualizer";
import { DPVisualizer } from "./components/dp/DPVisualizer";
type Category =
  | "sorting"
  | "searching"
  | "pathfinding"
  | "graph"
  | "datastructures"
  | "tree"
  | "recursion"
  | "dp";
interface NavItem {
  id: Category;
  label: string;
  icon: ReactNode;
  desc: string;
}

function NavIcon({ children }: { children: ReactNode }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flex: "0 0 auto" }}
    >
      {children}
    </svg>
  );
}

const ICONS = {
  sorting: (
    <NavIcon>
      <path d="M5 18V7" />
      <path d="M5 18h14" />
      <path d="M8 15h2" />
      <path d="M12 11h2" />
      <path d="M16 8h2" />
      <path d="M8 5h10" />
      <path d="m15 2 3 3-3 3" />
    </NavIcon>
  ),
  searching: (
    <NavIcon>
      <circle cx="10.5" cy="10.5" r="5.5" />
      <path d="m15 15 4 4" />
      <path d="M7.5 10.5h6" />
      <path d="M10.5 7.5v6" />
    </NavIcon>
  ),
  pathfinding: (
    <NavIcon>
      <path d="M4 18c3-7 6 1 8-6s5-5 8-6" />
      <circle cx="4" cy="18" r="2" />
      <circle cx="20" cy="6" r="2" />
      <path d="M9 4h2" />
      <path d="M13 20h2" />
    </NavIcon>
  ),
  graph: (
    <NavIcon>
      <circle cx="6" cy="7" r="2.5" />
      <circle cx="18" cy="7" r="2.5" />
      <circle cx="12" cy="18" r="2.5" />
      <path d="M8.2 8.3 10.8 16" />
      <path d="M15.8 8.3 13.2 16" />
      <path d="M8.5 7h7" />
    </NavIcon>
  ),
  datastructures: (
    <NavIcon>
      <rect x="4" y="5" width="16" height="4" rx="1" />
      <rect x="4" y="10" width="16" height="4" rx="1" />
      <rect x="4" y="15" width="16" height="4" rx="1" />
    </NavIcon>
  ),
  tree: (
    <NavIcon>
      <circle cx="12" cy="5" r="2.5" />
      <circle cx="7" cy="17" r="2.5" />
      <circle cx="17" cy="17" r="2.5" />
      <path d="M11 7.3 8 14.7" />
      <path d="m13 7.3 3 7.4" />
    </NavIcon>
  ),
  recursion: (
    <NavIcon>
      <path d="M17 3v5h-5" />
      <path d="M7 21v-5h5" />
      <path d="M17 8a7 7 0 0 0-11 2" />
      <path d="M7 16a7 7 0 0 0 11-2" />
    </NavIcon>
  ),
  dp: (
    <NavIcon>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
      <path d="M8 4v16" />
      <path d="M14 4v16" />
    </NavIcon>
  ),
};
const NAV_ITEMS: NavItem[] = [
  {
    id: "sorting",
    label: "Sorting",
    icon: ICONS.sorting,
    desc: "14 sorting algorithms with step-by-step visualization",
  },
  {
    id: "searching",
    label: "Searching",
    icon: ICONS.searching,
    desc: "Linear, Binary, Jump, Interpolation, Exponential",
  },
  {
    id: "pathfinding",
    label: "Pathfinding",
    icon: ICONS.pathfinding,
    desc: "Dijkstra & A* on a grid with maze generation",
  },
  {
    id: "graph",
    label: "Graph",
    icon: ICONS.graph,
    desc: "BFS, DFS, Bellman-Ford, Floyd-Warshall, Kruskal, Prim, Topological Sort",
  },
  {
    id: "datastructures",
    label: "Data Structures",
    icon: ICONS.datastructures,
    desc: "Array, Linked List, Stack, Queue, Deque, Circular Queue",
  },
  {
    id: "tree",
    label: "Tree Traversal",
    icon: ICONS.tree,
    desc: "Preorder, Inorder, Postorder, Level Order on BST",
  },
  {
    id: "recursion",
    label: "Recursion",
    icon: ICONS.recursion,
    desc: "Tower of Hanoi with call stack visualization",
  },
  {
    id: "dp",
    label: "Dynamic Prog.",
    icon: ICONS.dp,
    desc: "Knapsack, LCS, Coin Change with DP table",
  },
];
function App() {
  const [category, setCategory] = useState<Category>("sorting");
const content = useMemo(() => {
    switch (category) {
      case "sorting":
        return <SortingVisualizer />;
case "searching":
        return <SearchingVisualizer />;
case "pathfinding":
        return <PathfindingVisualizer />;
case "graph":
        return <GraphVisualizer />;
case "datastructures":
        return <DataStructureVisualizer />;
case "tree":
        return <TreeVisualizer />;
case "recursion":
        return <RecursionVisualizer />;
case "dp":
        return <DPVisualizer />;
    }
  }, [category]);
return (
    <div
style={{ minHeight: "100svh", display: "flex", flexDirection: "column" }}
    >
      <div
style={{
          background: "var(--bg-card)",
          borderBottom: "1px solid var(--border)",
          position: "sticky",
          top: 0,
          zIndex: 50,
        }}
      >
        <div
style={{
            maxWidth: 1280,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            padding: "0 12px",
            gap: 4,
            overflowX: "auto",
          }}
        >
          <div
style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "0 8px",
              fontSize: 14,
              fontWeight: 700,
              color: "var(--text-h)",
              letterSpacing: "-0.03em",
              whiteSpace: "nowrap",
            }}
          >
            <span
style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "var(--accent)",
                display: "inline-block",
              }}
            />
            AlgoViz
          </div>
          <div
style={{ display: "flex", gap: 0 }}>
            {NAV_ITEMS.map((item) => (
              <button
key={item.id}
                onClick={() => setCategory(item.id)}
                title={item.desc}
                style={{
                  padding: "10px 10px",
                  fontSize: 11,
                  fontWeight: 600,
                  cursor: "pointer",
                  border: "none",
                  borderBottom:
                    category === item.id
                      ? "2px solid var(--accent)"
                      : "2px solid transparent",
                  background: "transparent",
                  color: category === item.id ? "var(--accent)" : "var(--text)",
                  transition: "color 0.15s, border-color 0.15s",
                  marginBottom: -1,
                  letterSpacing: "0.01em",
                  whiteSpace: "nowrap",
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                <span
style={{ fontSize: 14 }}>{item.icon}</span>
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div
style={{ flex: 1 }}>{content}</div>
    </div>
  );
}
export default App;
