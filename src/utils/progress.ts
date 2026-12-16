import type { ProgressState } from "../types";

export const PROGRESS_KEY = "algomaster_progress_v1";

export function defaultProgress(): ProgressState {
  return {
    version: 1,
    solvedProblemIds: [],
    attemptedProblemIds: [],
    bookmarkedProblemIds: [],
    completedTopicSlugs: [],
    recentlyStudiedSlugs: [],
    streak: { lastStudyDate: null, count: 0 },
    completedLessonIds: [],
    watchedVideoIds: [],
    savedVideoIds: [],
    gameXp: 0,
    gameCompletedIds: [],
    gameAttempts: {},
    gameBadges: [],
    updatedAt: new Date().toISOString(),
  };
}

function isStringArray(v: unknown): v is string[] {
  return Array.isArray(v) && v.every((x) => typeof x === "string");
}

export function loadProgress(): ProgressState {
  if (typeof window === "undefined") return defaultProgress();
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (!raw) return defaultProgress();
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    const base = defaultProgress();
    const gameAttemptsRaw = (parsed as Partial<ProgressState>).gameAttempts;
    const gameAttempts = gameAttemptsRaw && typeof gameAttemptsRaw === "object" && !Array.isArray(gameAttemptsRaw)
      ? (gameAttemptsRaw as Record<string, number>)
      : {};
    return {
      ...base,
      ...parsed,
      version: 1,
      solvedProblemIds: isStringArray(parsed.solvedProblemIds) ? parsed.solvedProblemIds : [],
      attemptedProblemIds: isStringArray(parsed.attemptedProblemIds) ? parsed.attemptedProblemIds : [],
      bookmarkedProblemIds: isStringArray(parsed.bookmarkedProblemIds) ? parsed.bookmarkedProblemIds : [],
      completedTopicSlugs: isStringArray(parsed.completedTopicSlugs) ? parsed.completedTopicSlugs : [],
      recentlyStudiedSlugs: isStringArray(parsed.recentlyStudiedSlugs) ? parsed.recentlyStudiedSlugs : [],
      streak:
        parsed.streak && typeof parsed.streak === "object"
          ? {
              lastStudyDate:
                typeof (parsed.streak as ProgressState["streak"]).lastStudyDate === "string" ||
                (parsed.streak as ProgressState["streak"]).lastStudyDate === null
                  ? (parsed.streak as ProgressState["streak"]).lastStudyDate
                  : null,
              count:
                typeof (parsed.streak as ProgressState["streak"]).count === "number"
                  ? (parsed.streak as ProgressState["streak"]).count
                  : 0,
            }
          : base.streak,
      completedLessonIds: isStringArray((parsed as Partial<ProgressState>).completedLessonIds)
        ? (parsed as Partial<ProgressState>).completedLessonIds!
        : [],
      watchedVideoIds: isStringArray((parsed as Partial<ProgressState>).watchedVideoIds)
        ? (parsed as Partial<ProgressState>).watchedVideoIds!
        : [],
      savedVideoIds: isStringArray((parsed as Partial<ProgressState>).savedVideoIds)
        ? (parsed as Partial<ProgressState>).savedVideoIds!
        : [],
      gameXp: typeof (parsed as Partial<ProgressState>).gameXp === "number" ? (parsed as Partial<ProgressState>).gameXp! : 0,
      gameCompletedIds: isStringArray((parsed as Partial<ProgressState>).gameCompletedIds)
        ? (parsed as Partial<ProgressState>).gameCompletedIds!
        : [],
      gameAttempts,
      gameBadges: isStringArray((parsed as Partial<ProgressState>).gameBadges)
        ? (parsed as Partial<ProgressState>).gameBadges!
        : [],
      updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : base.updatedAt,
    };
  } catch {
    return defaultProgress();
  }
}

export function saveProgress(state: ProgressState) {
  window.localStorage.setItem(PROGRESS_KEY, JSON.stringify({ ...state, updatedAt: new Date().toISOString() }));
}

export function toggleInList(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
}

export function todayISO(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function diffDays(a: string, b: string): number {
  // a,b are YYYY-MM-DD
  const da = new Date(a + "T00:00:00");
  const db = new Date(b + "T00:00:00");
  return Math.round((db.getTime() - da.getTime()) / 86400000);
}

export function recordStudy(state: ProgressState, slug: string): ProgressState {
  const today = todayISO();
  let count = state.streak.count;
  const last = state.streak.lastStudyDate;
  if (last === today) {
    // keep
  } else if (last && diffDays(last, today) === 1) {
    count = count + 1;
  } else if (last === null) {
    count = 1;
  } else {
    count = 1;
  }
  const recent = [slug, ...state.recentlyStudiedSlugs.filter((s) => s !== slug)].slice(0, 12);
  return {
    ...state,
    recentlyStudiedSlugs: recent,
    streak: { lastStudyDate: today, count },
    updatedAt: new Date().toISOString(),
  };
}

export function exportProgress(state: ProgressState): string {
  return JSON.stringify(state, null, 2);
}

export function importProgress(raw: string): ProgressState {
  const parsed = JSON.parse(raw) as unknown;
  if (!parsed || typeof parsed !== "object") throw new Error("Invalid progress file.");
  // Reuse load logic by temporarily validating shape.
  const p = parsed as Partial<ProgressState>;
  const base = defaultProgress();
  const merged: ProgressState = {
    ...base,
    ...p,
    version: 1,
    solvedProblemIds: isStringArray(p.solvedProblemIds) ? p.solvedProblemIds : [],
    attemptedProblemIds: isStringArray(p.attemptedProblemIds) ? p.attemptedProblemIds : [],
    bookmarkedProblemIds: isStringArray(p.bookmarkedProblemIds) ? p.bookmarkedProblemIds : [],
    completedTopicSlugs: isStringArray(p.completedTopicSlugs) ? p.completedTopicSlugs : [],
    recentlyStudiedSlugs: isStringArray(p.recentlyStudiedSlugs) ? p.recentlyStudiedSlugs : [],
  };
  return merged;
}
