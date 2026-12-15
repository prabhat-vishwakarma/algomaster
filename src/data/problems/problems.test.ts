import { describe, expect, it } from "vitest";
import { problems } from "./index";

describe("problems catalog", () => {
  it("has at least 100 problems", () => {
    expect(problems.length).toBeGreaterThanOrEqual(100);
  });

  it("has unique ids and slugs", () => {
    expect(new Set(problems.map((p) => p.id)).size).toBe(problems.length);
    expect(new Set(problems.map((p) => p.slug)).size).toBe(problems.length);
  });

  it("every problem has required learning content", () => {
    for (const p of problems) {
      expect(p.title.length, p.slug).toBeGreaterThan(0);
      expect(p.statement.length, p.slug).toBeGreaterThan(10);
      expect(p.examples.length, p.slug).toBeGreaterThan(0);
      expect(p.constraints.length, p.slug).toBeGreaterThan(0);
      expect(p.hints.length, p.slug).toBeGreaterThan(0);
      expect(p.explanation.length, p.slug).toBeGreaterThan(10);
      expect(p.cppSolution.length, p.slug).toBeGreaterThan(10);
      expect(p.timeComplexity.length, p.slug).toBeGreaterThan(0);
      expect(p.spaceComplexity.length, p.slug).toBeGreaterThan(0);
      expect(p.timeComplexity.toLowerCase(), p.slug).not.toMatch(/see (the )?(approach|metadata)/);
      expect(p.spaceComplexity.toLowerCase(), p.slug).not.toMatch(/see (the )?(approach|metadata)/);
      expect(p.cppSolution, p.slug).not.toContain("See problem explanation for the step-by-step approach");
      expect(p.cppSolution, p.slug).not.toContain("Time/Space: see metadata");
      expect(["Easy", "Medium", "Hard"]).toContain(p.difficulty);
      expect(p.topicSlugs.length, p.slug).toBeGreaterThan(0);
    }
  });
});
