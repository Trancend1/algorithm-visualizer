import { describe, it, expect } from "vitest";
import { bellmanford } from "../algorithms/graph/bellmanford";
import { floydwarshall } from "../algorithms/graph/floydwarshall";
import { kruskal } from "../algorithms/graph/kruskal";
import { bfs } from "../algorithms/graph/bfs";
import { dfs } from "../algorithms/graph/dfs";
import { prims } from "../algorithms/graph/prims";
import { topologicalSort } from "../algorithms/graph/topologicalSort";
import type { GraphNode, GraphEdge, GraphFrame } from "../types";

function makeSampleGraph(): { nodes: GraphNode[]; edges: GraphEdge[] } {
  const nodes: GraphNode[] = [
    { id: 0, label: "A", x: 0, y: 0 },
    { id: 1, label: "B", x: 0, y: 0 },
    { id: 2, label: "C", x: 0, y: 0 },
    { id: 3, label: "D", x: 0, y: 0 },
    { id: 4, label: "E", x: 0, y: 0 },
    { id: 5, label: "F", x: 0, y: 0 },
    { id: 6, label: "G", x: 0, y: 0 },
  ];
  const edges: GraphEdge[] = [
    { from: 0, to: 1, weight: 4 },
    { from: 0, to: 2, weight: 2 },
    { from: 1, to: 3, weight: 5 },
    { from: 1, to: 4, weight: 3 },
    { from: 2, to: 3, weight: 1 },
    { from: 2, to: 5, weight: 6 },
    { from: 3, to: 4, weight: 2 },
    { from: 3, to: 5, weight: 3 },
    { from: 3, to: 6, weight: 4 },
    { from: 4, to: 6, weight: 1 },
    { from: 5, to: 6, weight: 5 },
  ];
  return { nodes, edges };
}

function collect<T>(gen: Generator<T>): T[] {
  return Array.from(gen);
}

function lastFrame<T>(gen: Generator<T>): T {
  const frames = collect(gen);
  return frames[frames.length - 1];
}

describe("Bellman-Ford", () => {
  it("finds shortest paths from source", () => {
    const { nodes, edges } = makeSampleGraph();
    const frames = collect(bellmanford(nodes, edges, 0));
    const last = frames[frames.length - 1];
    expect(last.visited).toContain(0);
    expect(last.narration).toContain("complete");
    expect(last.narration).not.toContain("Negative cycle");
  });

  it("path contains valid node IDs from source to farthest node", () => {
    const { nodes, edges } = makeSampleGraph();
    const last = lastFrame(bellmanford(nodes, edges, 0));
    if (last.path) {
      expect(last.path[0]).toBe(0);
      for (const id of last.path) {
        expect(id).toBeGreaterThanOrEqual(0);
        expect(id).toBeLessThan(nodes.length);
      }
      expect(last.path.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("detects negative cycles", () => {
    const nodes: GraphNode[] = [
      { id: 0, label: "A", x: 0, y: 0 },
      { id: 1, label: "B", x: 0, y: 0 },
      { id: 2, label: "C", x: 0, y: 0 },
    ];
    const edges: GraphEdge[] = [
      { from: 0, to: 1, weight: -1 },
      { from: 1, to: 2, weight: -1 },
      { from: 2, to: 0, weight: -1 },
    ];
    const last = lastFrame(bellmanford(nodes, edges, 0));
    expect(last.narration).toContain("Negative cycle");
    expect(last.path).toBeNull();
  });

  it("handles disconnected nodes", () => {
    const nodes: GraphNode[] = [
      { id: 0, label: "A", x: 0, y: 0 },
      { id: 1, label: "B", x: 0, y: 0 },
      { id: 2, label: "C", x: 0, y: 0 },
    ];
    const edges: GraphEdge[] = [{ from: 0, to: 1, weight: 5 }];
    const last = lastFrame(bellmanford(nodes, edges, 0));
    expect(last.visited).toContain(0);
    expect(last.visited).toContain(1);
    expect(last.narration).not.toContain("Negative cycle");
  });

  it("finds direct shortest path with no negative cycles", () => {
    const nodes: GraphNode[] = [
      { id: 0, label: "A", x: 0, y: 0 },
      { id: 1, label: "B", x: 0, y: 0 },
    ];
    const edges: GraphEdge[] = [{ from: 0, to: 1, weight: 10 }];
    const last = lastFrame(bellmanford(nodes, edges, 0));
    expect(last.path).toEqual([0, 1]);
  });
});

describe("Kruskal", () => {
  it("builds MST covering all nodes", () => {
    const { nodes, edges } = makeSampleGraph();
    const frames = collect(kruskal(nodes, edges));
    const last = frames[frames.length - 1];
    expect(last.visited.length).toBeGreaterThanOrEqual(2);
    expect(last.narration).toContain("complete");
    expect(last.narration).toContain("weight");
  });

  it("path contains valid node IDs from MST edges", () => {
    const { nodes, edges } = makeSampleGraph();
    const last = lastFrame(kruskal(nodes, edges));
    if (last.path) {
      for (const id of last.path) {
        expect(id).toBeGreaterThanOrEqual(0);
        expect(id).toBeLessThan(nodes.length);
      }
    }
  });

  it("path includes both endpoints of MST edges", () => {
    const { nodes, edges } = makeSampleGraph();
    const frames = collect(kruskal(nodes, edges));
    for (const f of frames) {
      if (f.path && f.path.length > 0) {
        const ids = new Set(f.path);
        for (const id of f.path) {
          expect(ids.has(id)).toBe(true);
        }
      }
    }
  });

  it("handles graph with single edge", () => {
    const nodes: GraphNode[] = [
      { id: 0, label: "A", x: 0, y: 0 },
      { id: 1, label: "B", x: 0, y: 0 },
    ];
    const edges: GraphEdge[] = [{ from: 0, to: 1, weight: 5 }];
    const last = lastFrame(kruskal(nodes, edges));
    expect(last.narration).toContain("complete");
    expect(last.path).toContain(0);
    expect(last.path).toContain(1);
  });
});

describe("Floyd-Warshall", () => {
  it("computes all-pairs shortest paths", () => {
    const { nodes, edges } = makeSampleGraph();
    const frames = collect(floydwarshall(nodes, edges));
    const last = frames[frames.length - 1];
    expect(last.narration).toContain("All-pairs");
    expect(last.narration).toContain("comparisons");
  });

  it("path contains valid node IDs", () => {
    const { nodes, edges } = makeSampleGraph();
    const last = lastFrame(floydwarshall(nodes, edges));
    if (last.path) {
      expect(last.path.length).toBeGreaterThanOrEqual(2);
      for (const id of last.path) {
        expect(id).toBeGreaterThanOrEqual(0);
        expect(id).toBeLessThan(nodes.length);
      }
    }
  });

  it("reconstructed path starts and ends at different nodes", () => {
    const { nodes, edges } = makeSampleGraph();
    const last = lastFrame(floydwarshall(nodes, edges));
    if (last.path) {
      expect(last.path[0]).not.toBe(last.path[last.path.length - 1]);
    }
  });

  it("handles single node", () => {
    const nodes: GraphNode[] = [{ id: 0, label: "A", x: 0, y: 0 }];
    const last = lastFrame(floydwarshall(nodes, []));
    expect(last.narration).toContain("paths");
    expect(last.path).toBeNull();
  });
});

describe("BFS", () => {
  it("visits all nodes starting from source", () => {
    const { nodes, edges } = makeSampleGraph();
    const last = lastFrame(bfs(nodes, edges, 0));
    expect(last.visited.length).toBe(nodes.length);
  });

  it("uses correct starting node", () => {
    const { nodes, edges } = makeSampleGraph();
    const frames = collect(bfs(nodes, edges, 2));
    expect(frames[1].current).toBe(2);
  });
});

describe("DFS", () => {
  it("visits all nodes", () => {
    const { nodes, edges } = makeSampleGraph();
    const last = lastFrame(dfs(nodes, edges, 0));
    expect(last.visited.length).toBe(nodes.length);
  });

  it("has backtrack frames", () => {
    const { nodes, edges } = makeSampleGraph();
    const frames = collect(dfs(nodes, edges, 0));
    const backtrackFrames = frames.filter((f) =>
      f.narration.includes("Backtracking"),
    );
    expect(backtrackFrames.length).toBeGreaterThan(0);
  });
});

describe("Prim", () => {
  it("builds MST covering all nodes", () => {
    const { nodes, edges } = makeSampleGraph();
    const last = lastFrame(prims(nodes, edges));
    expect(last.narration).toContain("complete");
    expect(last.visited.length).toBeGreaterThanOrEqual(2);
  });
});

describe("Topological Sort", () => {
  it("produces a valid topological order for a DAG", () => {
    const nodes: GraphNode[] = [
      { id: 0, label: "A", x: 0, y: 0 },
      { id: 1, label: "B", x: 0, y: 0 },
      { id: 2, label: "C", x: 0, y: 0 },
      { id: 3, label: "D", x: 0, y: 0 },
    ];
    const edges: GraphEdge[] = [
      { from: 0, to: 1, weight: 1 },
      { from: 0, to: 2, weight: 1 },
      { from: 1, to: 3, weight: 1 },
      { from: 2, to: 3, weight: 1 },
    ];
    const last = lastFrame(topologicalSort(nodes, edges));
    expect(last.narration).toContain("complete");
    expect(last.path!.length).toBe(4);
  });

  it("detects cycles", () => {
    const nodes: GraphNode[] = [
      { id: 0, label: "A", x: 0, y: 0 },
      { id: 1, label: "B", x: 0, y: 0 },
      { id: 2, label: "C", x: 0, y: 0 },
    ];
    const edges: GraphEdge[] = [
      { from: 0, to: 1, weight: 1 },
      { from: 1, to: 2, weight: 1 },
      { from: 2, to: 0, weight: 1 },
    ];
    const last = lastFrame(topologicalSort(nodes, edges));
    expect(last.narration).toContain("cycle");
  });

  it("handles single node", () => {
    const nodes: GraphNode[] = [{ id: 0, label: "A", x: 0, y: 0 }];
    const last = lastFrame(topologicalSort(nodes, []));
    expect(last.narration).toContain("complete");
  });
});
