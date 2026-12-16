import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ProgressState } from "../types";
import {
  defaultProgress,
  exportProgress,
  importProgress,
  loadProgress,
  recordStudy,
  saveProgress,
  toggleInList,
} from "../utils/progress";

interface ProgressContextValue {
  progress: ProgressState;
  toggleSolved: (problemId: string) => void;
  toggleAttempted: (problemId: string) => void;
  toggleBookmarked: (problemId: string) => void;
  toggleTopicComplete: (slug: string) => void;
  toggleLessonComplete: (lessonId: string) => void;
  toggleWatchedVideo: (videoId: string) => void;
  toggleSavedVideo: (videoId: string) => void;
  markStudied: (slug: string) => void;
  resetProgress: () => void;
  exportToFile: () => void;
  importFromFile: (file: File) => Promise<void>;
  recordGameAttempt: (challengeId: string) => void;
  completeGameChallenge: (challengeId: string, xpEarned: number) => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const value = useMemo<ProgressContextValue>(
    () => ({
      progress,
      toggleSolved: (problemId) =>
        setProgress((p) => {
          const solved = toggleInList(p.solvedProblemIds, problemId);
          const attempted = solved.includes(problemId)
            ? Array.from(new Set([...p.attemptedProblemIds, problemId]))
            : p.attemptedProblemIds;
          return { ...p, solvedProblemIds: solved, attemptedProblemIds: attempted };
        }),
      toggleAttempted: (problemId) =>
        setProgress((p) => ({ ...p, attemptedProblemIds: toggleInList(p.attemptedProblemIds, problemId) })),
      toggleBookmarked: (problemId) =>
        setProgress((p) => ({ ...p, bookmarkedProblemIds: toggleInList(p.bookmarkedProblemIds, problemId) })),
      toggleTopicComplete: (slug) =>
        setProgress((p) => ({ ...p, completedTopicSlugs: toggleInList(p.completedTopicSlugs, slug) })),
      toggleLessonComplete: (lessonId) =>
        setProgress((p) => ({ ...p, completedLessonIds: toggleInList(p.completedLessonIds, lessonId) })),
      toggleWatchedVideo: (videoId) =>
        setProgress((p) => ({ ...p, watchedVideoIds: toggleInList(p.watchedVideoIds, videoId) })),
      toggleSavedVideo: (videoId) =>
        setProgress((p) => ({ ...p, savedVideoIds: toggleInList(p.savedVideoIds, videoId) })),
      markStudied: (slug) => setProgress((p) => recordStudy(p, slug)),
      resetProgress: () => setProgress(defaultProgress()),
      exportToFile: () => {
        const blob = new Blob([exportProgress(progress)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "algomaster-progress.json";
        a.click();
        URL.revokeObjectURL(url);
      },
      importFromFile: async (file: File) => {
        const text = await file.text();
        const next = importProgress(text);
        setProgress(next);
      },
      recordGameAttempt: (challengeId: string) =>
        setProgress((p) => {
          const attempts = { ...(p.gameAttempts ?? {}) };
          attempts[challengeId] = (attempts[challengeId] ?? 0) + 1;
          return { ...p, gameAttempts: attempts };
        }),
      completeGameChallenge: (challengeId: string, xpEarned: number) =>
        setProgress((p) => {
          const completed = p.gameCompletedIds ?? [];
          const already = completed.includes(challengeId);
          const gameCompletedIds = already ? completed : [...completed, challengeId];
          const gameXp = (p.gameXp ?? 0) + (already ? 0 : xpEarned);
          return { ...p, gameCompletedIds, gameXp };
        }),
    }),
    [progress],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used within ProgressProvider");
  return ctx;
}
