import { Link } from "react-router-dom";
import { Gamepad2, ArrowRight } from "lucide-react";
import { GAMES_META } from "../../data/games/types";
import { useProgress } from "../../hooks/useProgress";

export default function GamesIndexPage() {
  const { progress } = useProgress();
  const xp = progress.gameXp ?? 0;
  const completed = progress.gameCompletedIds?.length ?? 0;

  return (
    <div className="container-page py-10">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <p className="text-sm font-semibold" style={{ color: "var(--fg-muted)" }}>Interactive practice</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight">Code Games</h1>
          <p className="mt-4 max-w-2xl text-base leading-8" style={{ color: "var(--fg-muted)" }}>
            Learn programming and problem-solving through short, focused games. Progress is saved locally in your browser.
          </p>
        </div>
        <div className="rounded-2xl border p-4 min-w-[200px]" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
          <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--fg-muted)" }}>Your progress</p>
          <p className="mt-2 text-2xl font-bold">{xp} XP</p>
          <p className="mt-1 text-sm" style={{ color: "var(--fg-muted)" }}>{completed} challenges completed</p>
        </div>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {GAMES_META.map((g) => (
          <Link
            key={g.id}
            to={`/games/${g.id}`}
            className="rounded-2xl border p-5 transition-opacity hover:opacity-90"
            style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border" style={{ borderColor: "var(--border)", background: "var(--bg-muted)" }}>
                <Gamepad2 size={20} />
              </span>
              <h2 className="text-lg font-semibold">{g.title}</h2>
            </div>
            <p className="mt-3 text-sm leading-6" style={{ color: "var(--fg-muted)" }}>{g.description}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium">
              Play <ArrowRight size={14} />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
