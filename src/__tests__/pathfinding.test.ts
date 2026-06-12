import { describe, it, expect } from "vitest";
import { dijkstra } from "../algorithms/pathfinding/dijkstra";
import { astar } from "../algorithms/pathfinding/astar";
import { generateMaze } from "../algorithms/pathfinding/maze";
import type { GridCell, PathfindingFrame } from "../types";
function makeGrid(rows: number, cols: number): GridCell[][] {
  return Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => ({
      state: "EMPTY" as const,
      row: r,
      col: c,
    })),
  );
}
function collect(fn: Generator<PathfindingFrame>): PathfindingFrame[] {
  return Array.from(fn);
}
function lastFrame(fn: Generator<PathfindingFrame>): PathfindingFrame {
  const frames = collect(fn);
return frames[frames.length - 1];
}
function addWall(grid: GridCell[][], row: number, col: number) {
  grid[row][col].state = "WALL";
}
describe("Pathfinding algorithms", () => {
  const START: [number, number] = [1, 1];
const END: [number, number] = [18, 18];

  describe("Dijkstra", () => {
    it("finds path on empty grid", () => {
      const grid = makeGrid(20, 20);
const frame = lastFrame(dijkstra(grid, START, END));
      expect(frame.path).toBeDefined();
      expect(frame.path!.length).toBeGreaterThan(0);
      expect(frame.path![0]).toBe("1,1");
      expect(frame.path![frame.path!.length - 1]).toBe("18,18");
    });

    it("returns all frames with narration", () => {
      const grid = makeGrid(10, 10);
const frames = collect(dijkstra(grid, [1, 1], [8, 8]));
      expect(frames.length).toBeGreaterThan(0);
for (const f of frames) {
        expect(f.narration.length).toBeGreaterThan(0);
        expect(f.grid.length).toBe(10);
      }
    });

    it("reports no path when blocked by wall", () => {
      const grid = makeGrid(5, 5);
for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
          if (r === 3 || c === 3) addWall(grid, r, c);
        }
      }
      // Ensure start is open
      grid[1][1].state = "EMPTY";
      grid[3][3].state = "WALL";
const frame = lastFrame(dijkstra(grid, [1, 1], [3, 3]));
      expect(frame.path).toBeUndefined();
      expect(frame.narration).toContain("No path");
    });

    it("finds shortest path — direct route is shortest", () => {
      const grid = makeGrid(10, 10);
const frame = lastFrame(dijkstra(grid, [1, 1], [1, 8]));
      // Direct path along row 1: (1,1)→(1,2)→...→(1,8) = 7 steps
      expect(frame.path).toBeDefined();
      expect(frame.path!.length - 1).toBe(7);
    });
  });

  describe("A*", () => {
    it("finds path on empty grid", () => {
      const grid = makeGrid(20, 20);
const frame = lastFrame(astar(grid, START, END));
      expect(frame.path).toBeDefined();
      expect(frame.path!.length).toBeGreaterThan(0);
      expect(frame.path![0]).toBe("1,1");
      expect(frame.path![frame.path!.length - 1]).toBe("18,18");
    });

    it("includes heuristic data in frames", () => {
      const grid = makeGrid(10, 10);
const frames = collect(astar(grid, [1, 1], [8, 8]));
const hasHeuristic = frames.some(
        (f) => f.heuristic && Object.keys(f.heuristic).length > 0,
      );
      expect(hasHeuristic).toBe(true);
    });

    it("reports no path when blocked by wall", () => {
      const grid = makeGrid(5, 5);
for (let r = 0; r < 5; r++) {
        addWall(grid, r, 3);
      }
      grid[1][1].state = "EMPTY";
      grid[3][3].state = "WALL";
const frame = lastFrame(astar(grid, [1, 1], [3, 3]));
      expect(frame.path).toBeUndefined();
      expect(frame.narration).toContain("No path");
    });
  });

  describe("A* vs Dijkstra", () => {
    it("both find same path length on empty grid", () => {
      const grid = makeGrid(20, 20);
const dFrame = lastFrame(dijkstra(grid, START, END));
const aFrame = lastFrame(astar(grid, START, END));
      expect(dFrame.path).toBeDefined();
      expect(aFrame.path).toBeDefined();
      expect(dFrame.path!.length).toBe(aFrame.path!.length);
    });

    it("A* explores fewer or equal nodes than Dijkstra", () => {
      const grid = makeGrid(20, 20);
const dFrames = collect(dijkstra(grid, START, END));
const aFrames = collect(astar(grid, START, END));
const dLast = dFrames[dFrames.length - 1];
const aLast = aFrames[aFrames.length - 1];

      expect(aLast.visited.length).toBeLessThanOrEqual(dLast.visited.length);
    });

    it("both handle walls correctly — same path length", () => {
      const grid = makeGrid(20, 20);
for (let c = 0; c < 20; c++) {
        if (c !== 10) addWall(grid, 10, c);
      }
const dFrame = lastFrame(dijkstra(grid, START, END));
const aFrame = lastFrame(astar(grid, START, END));

      expect(dFrame.path).toBeDefined();
      expect(aFrame.path).toBeDefined();
      expect(dFrame.path!.length).toBe(aFrame.path!.length);
    });
  });

  describe("Maze generator", () => {
    it("produces a 20x20 grid", () => {
      const frames = collect(generateMaze(20, 20));
const last = frames[frames.length - 1];
      expect(last.grid.length).toBe(20);
      expect(last.grid[0].length).toBe(20);
    });

    it("yields frames with narration", () => {
      const frames = collect(generateMaze(10, 10));
      expect(frames.length).toBeGreaterThan(0);
for (const f of frames) {
        expect(f.narration.length).toBeGreaterThan(0);
      }
    });

    it("carves passages (some cells become EMPTY)", () => {
      const frames = collect(generateMaze(10, 10));
const last = frames[frames.length - 1];
const emptyCount = last.grid
        .flat()
        .filter((c) => c.state === "EMPTY").length;
      expect(emptyCount).toBeGreaterThan(0);
    });
  });

  describe("Frame consistency", () => {
    it("every frame has valid grid dimensions", () => {
      const grid = makeGrid(15, 15);
const frames = collect(dijkstra(grid, [1, 1], [13, 13]));
for (const f of frames) {
        expect(f.grid.length).toBe(15);
for (const row of f.grid) {
          expect(row.length).toBe(15);
        }
      }
    });

    it("grid rows and cols match visited coordinates", () => {
      const grid = makeGrid(8, 8);
const frames = collect(dijkstra(grid, [1, 1], [6, 6]));
for (const f of frames) {
        for (const v of f.visited) {
          const [r, c] = v.split(",").map(Number);
          expect(r).toBeGreaterThanOrEqual(0);
          expect(r).toBeLessThan(8);
          expect(c).toBeGreaterThanOrEqual(0);
          expect(c).toBeLessThan(8);
        }
      }
    });
  });
});
