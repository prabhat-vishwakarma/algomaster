import { describe, expect, it } from "vitest";
import { visualizers, visualizersBySlug } from "./registry";

const getVisualizerBySlug = (slug: string) => visualizersBySlug[slug];

describe("visualizer registry", () => {
  it("has unique ids and slugs", () => {
    const ids = new Set(visualizers.map((v) => v.id));
    const slugs = new Set(visualizers.map((v) => v.slug));
    expect(ids.size).toBe(visualizers.length);
    expect(slugs.size).toBe(visualizers.length);
  });

  it("resolves by slug", () => {
    const v = getVisualizerBySlug("binary-search");
    expect(v?.title).toBe("Binary Search");
  });

  it("every visualizer generates at least 2 steps with descriptions", () => {
    for (const v of visualizers) {
      const steps = v.generateSteps(v.defaultInput);
      expect(steps.length, `${v.slug} should produce steps`).toBeGreaterThanOrEqual(2);
      for (const step of steps) {
        expect(step.id, `${v.slug} step id`).toBeTruthy();
        expect(step.description.length, `${v.slug} step description`).toBeGreaterThan(0);
      }
    }
  });

  it("binary search finds target and ends with found message", () => {
    const v = getVisualizerBySlug("binary-search")!;
    const steps = v.generateSteps({ array: [1, 3, 5, 7, 9, 11, 13], target: 7 });
    const last = steps[steps.length - 1];
    expect(last.description.toLowerCase()).toContain("found");
    expect(last.activeIndices?.length ?? 0).toBeGreaterThan(0);
  });

  it("bubble sort ends sorted", () => {
    const v = getVisualizerBySlug("bubble-sort")!;
    const steps = v.generateSteps([5, 1, 4, 2]);
    const last = steps[steps.length - 1];
    expect(last.array).toEqual([1, 2, 4, 5]);
    expect(last.sortedIndices?.length).toBe(4);
  });

  it("merge sort ends sorted", () => {
    const v = getVisualizerBySlug("merge-sort")!;
    const steps = v.generateSteps([5, 2, 4, 6, 1, 3]);
    const last = steps[steps.length - 1];
    expect(last.array).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it("quick sort ends sorted", () => {
    const v = getVisualizerBySlug("quick-sort")!;
    const steps = v.generateSteps([10, 7, 8, 9, 1, 5]);
    const last = steps[steps.length - 1];
    expect(last.array).toEqual([1, 5, 7, 8, 9, 10]);
  });

  it("bfs visits all graph nodes", () => {
    const v = getVisualizerBySlug("graph-bfs")!;
    const steps = v.generateSteps();
    const last = steps[steps.length - 1];
    expect(last.visitedNodeIds?.length).toBe(6);
  });

  it("subsets generates power set count", () => {
    const v = getVisualizerBySlug("subsets")!;
    const steps = v.generateSteps();
    const last = steps[steps.length - 1];
    expect(last.metrics?.total).toBe(8);
  });

  it("heap sort ends sorted", () => {
    const v = getVisualizerBySlug("heap-sort")!;
    const steps = v.generateSteps([4, 10, 3, 5, 1]);
    const last = steps[steps.length - 1];
    expect(last.array).toEqual([1, 3, 4, 5, 10]);
    expect(last.sortedIndices?.length).toBe(5);
  });

  it("dijkstra finds shortest distance to F", () => {
    const v = getVisualizerBySlug("dijkstra")!;
    const steps = v.generateSteps();
    const last = steps[steps.length - 1];
    // Optimal path: A->B (4) -> E (5) -> F (9).
    expect(last.metrics?.distance).toBe(9);
    expect(last.edges?.some((e) => e.state === "path")).toBe(true);
  });

  it("n-queens finds solutions for 4x4 board", () => {
    const v = getVisualizerBySlug("n-queens")!;
    const steps = v.generateSteps();
    const last = steps[steps.length - 1];
    expect(Number(last.metrics?.solutions)).toBeGreaterThan(0);
    expect(last.grid?.length).toBe(4);
  });

  it("grid paths counts paths around a blocked cell", () => {
    const v = getVisualizerBySlug("grid-paths-dp")!;
    const steps = v.generateSteps();
    const last = steps[steps.length - 1];
    expect(Number(last.metrics?.paths)).toBeGreaterThan(0);
    expect(last.grid?.length).toBe(3);
  });
});
