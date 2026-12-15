import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import {
  defaultProgress,
  diffDays,
  exportProgress,
  importProgress,
  loadProgress,
  PROGRESS_KEY,
  recordStudy,
  toggleInList,
} from "./progress";

describe("progress utils", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-05-10T12:00:00Z"));
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it("toggleInList adds and removes ids", () => {
    expect(toggleInList([], "a")).toEqual(["a"]);
    expect(toggleInList(["a", "b"], "a")).toEqual(["b"]);
  });

  it("diffDays computes day difference", () => {
    expect(diffDays("2026-05-10", "2026-05-10")).toBe(0);
    expect(diffDays("2026-05-09", "2026-05-10")).toBe(1);
    expect(diffDays("2026-05-01", "2026-05-10")).toBe(9);
  });

  it("recordStudy sets streak and recent list", () => {
    const base = defaultProgress();
    const next = recordStudy(base, "arrays");
    expect(next.streak.count).toBe(1);
    expect(next.streak.lastStudyDate).toBe("2026-05-10");
    expect(next.recentlyStudiedSlugs[0]).toBe("arrays");

    const sameDay = recordStudy(next, "strings");
    expect(sameDay.streak.count).toBe(1);
    expect(sameDay.recentlyStudiedSlugs[0]).toBe("strings");

    vi.setSystemTime(new Date("2026-05-11T12:00:00Z"));
    const nextDay = recordStudy(sameDay, "strings");
    expect(nextDay.streak.count).toBe(2);
  });

  it("export/import round trips", () => {
    const base = defaultProgress();
    base.solvedProblemIds = ["p1"];
    base.bookmarkedProblemIds = ["p2"];
    const raw = exportProgress(base);
    const imported = importProgress(raw);
    expect(imported.solvedProblemIds).toEqual(["p1"]);
    expect(imported.bookmarkedProblemIds).toEqual(["p2"]);
    expect(imported.version).toBe(1);
  });

  it("loadProgress falls back on invalid data", () => {
    localStorage.setItem(PROGRESS_KEY, "{not json");
    const loaded = loadProgress();
    expect(loaded.version).toBe(1);
    expect(loaded.solvedProblemIds).toEqual([]);
  });

  it("loadProgress sanitizes shape", () => {
    localStorage.setItem(
      PROGRESS_KEY,
      JSON.stringify({ solvedProblemIds: ["ok", 2], streak: { lastStudyDate: "2026-05-10", count: 3 } }),
    );
    const loaded = loadProgress();
    // Mixed-type arrays are treated as invalid and fall back to empty for safety.
    expect(loaded.solvedProblemIds).toEqual([]);
    expect(loaded.streak.count).toBe(3);
    expect(loaded.streak.lastStudyDate).toBe("2026-05-10");
  });
});
