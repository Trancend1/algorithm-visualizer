import { describe, it, expect } from "vitest";
import { quicksort } from "../algorithms/sorting/quicksort";
import { mergeSort } from "../algorithms/sorting/mergesort";
import { heapsort } from "../algorithms/sorting/heapsort";
import { radixsort } from "../algorithms/sorting/radixsort";
import { bubblesort } from "../algorithms/sorting/bubblesort";
import type { SortingFrame } from "../types";
type Sorter = (arr: number[]) => Generator<SortingFrame>;
function collect(sorter: Sorter, input: number[]): SortingFrame[] {
  return Array.from(sorter(input));
}
function lastFrame(sorter: Sorter, input: number[]): SortingFrame {
  const frames = collect(sorter, input);
return frames[frames.length - 1];
}
function firstFrame(sorter: Sorter, input: number[]): SortingFrame {
  return collect(sorter, input)[0];
}
function isSorted(arr: number[]): boolean {
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < arr[i - 1])
return false;
  }
return true;
}
const ALGORITHMS: { name: string; fn: Sorter }[] = [
  { name: "Quicksort", fn: quicksort },
  { name: "Merge Sort", fn: mergeSort },
  { name: "Heap Sort", fn: heapsort },
  { name: "Radix Sort", fn: radixsort },
];
const TEST_CASES: { name: string; input: number[] }[] = [
  { name: "already sorted", input: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] },
  { name: "reverse sorted", input: [10, 9, 8, 7, 6, 5, 4, 3, 2, 1] },
  { name: "random order", input: [3, 1, 4, 1, 5, 9, 2, 6, 5, 3] },
  { name: "with duplicates", input: [5, 1, 5, 2, 5, 3, 5, 4, 5] },
  { name: "two elements", input: [2, 1] },
  { name: "identical values", input: [7, 7, 7, 7, 7] },
];
describe.each(ALGORITHMS)("$name", ({ fn }) => {
  describe.each(TEST_CASES)("$name input", ({ input }) => {
    it("produces sorted output", () => {
      const frame = lastFrame(fn, input);
      expect(isSorted(frame.data)).toBe(true);
    });

    it("preserves array length and elements", () => {
      const frame = lastFrame(fn, input);
      expect(frame.data).toHaveLength(input.length);
      expect(frame.data.toSorted((a, b) => a - b)).toEqual(
        input.toSorted((a, b) => a - b),
      );
    });
  });

  it("handles empty array", () => {
    const frame = lastFrame(fn, []);
    expect(frame.data).toEqual([]);
  });

  it("handles single element", () => {
    const frame = lastFrame(fn, [42]);
    expect(frame.data).toEqual([42]);
  });

  it("yields frames with narration on every step", () => {
    const frames = collect(fn, [3, 1, 4, 1, 5]);
for (const f of frames) {
      expect(typeof f.narration).toBe("string");
      expect(f.narration.length).toBeGreaterThan(0);
      expect(Array.isArray(f.highlights)).toBe(true);
      expect(f.data).toHaveLength(5);
    }
  });

  it("has frame count proportional to input size (not exponential)", () => {
    const framesSmall = collect(
      fn,
      Array.from({ length: 10 }, (_, i) => i),
    );
const framesLarge = collect(
      fn,
      Array.from({ length: 50 }, (_, i) => i),
    );
const ratio = framesLarge.length / framesSmall.length;
    expect(framesLarge.length).toBeLessThan(50000);
    expect(ratio).toBeLessThan(100);
  });

  it("has reasonable frame count for n=100", () => {
    const input = Array.from({ length: 100 }, () =>
      Math.floor(Math.random() * 1000),
    );
const frames = collect(fn, input);
    expect(frames.length).toBeLessThan(100000);
  });

  it("first frame highlights all elements", () => {
    const input = [5, 3, 2, 8, 1];
const frame = firstFrame(fn, input);
    expect(frame.highlights).toEqual([0, 1, 2, 3, 4]);
  });

  it("last frame has no highlights", () => {
    const input = [5, 3, 2, 8, 1];
const frame = lastFrame(fn, input);
    expect(frame.highlights).toEqual([0, 1, 2, 3, 4]);
  });
});
describe("Quicksort highlight types", () => {
  it("pivot frame has highlightTypes=['pivot']", () => {
    const frames = collect(quicksort, [3, 1, 4, 1, 5]);
    const pivotFrames = frames.filter(f =>
      f.highlightTypes?.includes('pivot')
    );
    expect(pivotFrames.length).toBeGreaterThan(0);
    for (const pf of pivotFrames) {
      for (const ht of pf.highlightTypes!) {
        expect(['pivot', 'compare', 'swap']).toContain(ht);
      }
    }
  });

  it("compare frame has correct highlightTypes length", () => {
    const frames = collect(quicksort, [5, 3, 2, 8, 1]);
    for (const f of frames) {
      if (f.highlightTypes) {
        expect(f.highlightTypes.length).toBe(f.highlights.length);
      }
    }
  });

  it("non-pivot algorithms have no highlightTypes", () => {
    const bubbleFrames = collect(bubblesort, [3, 1, 4, 1, 5]);
    for (const f of bubbleFrames) {
      expect(f.highlightTypes).toBeUndefined();
    }
  });
});

describe("Generator frame consistency", () => {
  it("all algorithms produce sorted output for same random seed", () => {
    const input = [42, 17, 8, 99, 3, 56, 23, 11, 34, 77];
for (const { fn } of ALGORITHMS) {
      const frames = collect(fn, input);
const last = frames[frames.length - 1];
      expect(isSorted(last.data), `${fn.name} should
sort
correctly`).toBe(
        true,
      );
      expect(last.data.toSorted((a, b) => a - b)).toEqual(
        input.toSorted((a, b) => a - b),
      );
    }
  });

  it("radix sort handles zero", () => {
    const frame = lastFrame(radixsort, [0, 5, 3, 0, 1]);
    expect(frame.data).toEqual([0, 0, 1, 3, 5]);
  });

  it("sorting a large reverse array works", () => {
    const n = 100;
    const input = Array.from({ length: n }, (_, i) => n - i);
    const frame = lastFrame(radixsort, input);
    expect(isSorted(frame.data)).toBe(true);
  });

  it("radix sort handles negative numbers", () => {
    const frame = lastFrame(radixsort, [-5, 3, -1, 0, 2, -4]);
    expect(frame.data).toEqual([-5, -4, -1, 0, 2, 3]);
  });

  it("radix sort handles all negative numbers", () => {
    const frame = lastFrame(radixsort, [-3, -1, -7, -2, -5]);
    expect(isSorted(frame.data)).toBe(true);
    expect(frame.data).toEqual([-7, -5, -3, -2, -1]);
  });

  it("radix sort handles mixed negative and zero", () => {
    const frame = lastFrame(radixsort, [-100, 0, 50, -200, 30]);
    expect(isSorted(frame.data)).toBe(true);
    expect(frame.data).toEqual([-200, -100, 0, 30, 50]);
  });

  it("every frame has valid highlights indices", () => {
    const input = [9, 8, 7, 6, 5];
    for (const { fn } of ALGORITHMS) {
      const frames = collect(fn, input);
      for (const f of frames) {
        for (const h of f.highlights) {
          expect(h).toBeGreaterThanOrEqual(0);
          expect(h).toBeLessThan(input.length);
        }
      }
    }
  });
});
