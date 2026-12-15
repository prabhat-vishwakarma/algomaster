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
  markStudied: (slug: string) => void;
  resetProgress: () => void;
  exportToFile: () => void;
  importFromFile: (file: File) => Promise<void>;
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
