import { useRef } from "react";
import { Link } from "react-router-dom";
import { Download, RotateCcw, Upload } from "lucide-react";
import { useProgress } from "../../hooks/useProgress";
import { problems } from "../../data/problems";
import { topics } from "../../data/topics";

export default function DashboardPage() {
  const { progress, exportToFile, importFromFile, resetProgress } = useProgress();
  const fileRef = useRef<HTMLInputElement>(null);

  const solved = progress.solvedProblemIds.length;
  const attempted = progress.attemptedProblemIds.length;
  const bookmarked = progress.bookmarkedProblemIds.length;
  const completedTopics = progress.completedTopicSlugs.length;
  const total = problems.length;
  const easyTotal = problems.filter(p=>p.difficulty==="Easy").length;
  const medTotal = problems.filter(p=>p.difficulty==="Medium").length;
  const hardTotal = problems.filter(p=>p.difficulty==="Hard").length;
  const easySolved = problems.filter(p=>p.difficulty==="Easy" && progress.solvedProblemIds.includes(p.id)).length;
  const medSolved = problems.filter(p=>p.difficulty==="Medium" && progress.solvedProblemIds.includes(p.id)).length;
  const hardSolved = problems.filter(p=>p.difficulty==="Hard" && progress.solvedProblemIds.includes(p.id)).length;

  const gameXp = progress.gameXp ?? 0;
  const gameCompleted = progress.gameCompletedIds ?? [];
  const gameAttempts = Object.values(progress.gameAttempts ?? {}).reduce((a, b) => a + b, 0);
  const gameLevel = Math.floor(gameXp / 100) + 1;
  const recent = progress.recentlyStudiedSlugs.map(s => topics.find(t=>t.slug===s)).filter(Boolean).slice(0,6);

  return (
    <div className="container-page py-10">
      <p className="text-sm font-semibold" style={{ color: "var(--primary)" }}>Progress dashboard</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight">Your learning progress</h1>
      <p className="mt-4 max-w-3xl text-base leading-8" style={{ color: "var(--fg-muted)" }}>
        Your progress is stored locally in this browser. You can export it as JSON and import it later.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Solved problems" value={`${solved} / ${total}`} />
        <Stat label="Attempted problems" value={String(attempted)} />
        <Stat label="Bookmarked" value={String(bookmarked)} />
        <Stat label="Learning streak" value={`${progress.streak.count} day${progress.streak.count === 1 ? "" : "s"}`} />
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Code Games XP" value={`${gameXp}`} />
        <Stat label="Game level" value={`L${gameLevel}`} />
        <Stat label="Challenges completed" value={String(gameCompleted.length)} />
        <Stat label="Game attempts" value={String(gameAttempts)} />
      </div>

      <div className="mt-6 rounded-2xl border p-6" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h2 className="text-lg font-semibold">Code Games</h2>
            <p className="mt-2 text-sm" style={{ color: "var(--fg-muted)" }}>Practice output prediction, debugging, ordering, and more.</p>
          </div>
          <Link to="/games" className="rounded-xl border px-4 py-2 text-sm font-medium" style={{ borderColor: "var(--border)" }}>Open Code Games</Link>
        </div>
        <div className="mt-4 h-3 overflow-hidden rounded-full" style={{ background: "var(--bg-muted)" }}>
          <div className="h-full rounded-full" style={{ width: `${(gameXp % 100)}%`, background: "var(--fg)" }} />
        </div>
        <p className="mt-2 text-xs" style={{ color: "var(--fg-muted)" }}>{gameXp % 100}/100 XP to next game level</p>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border p-6" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
          <h2 className="text-lg font-semibold">By difficulty</h2>
          <div className="mt-5 space-y-4">
            <Bar label="Easy" value={easySolved} total={easyTotal} color="#16a34a" />
            <Bar label="Medium" value={medSolved} total={medTotal} color="#d97706" />
            <Bar label="Hard" value={hardSolved} total={hardTotal} color="#dc2626" />
          </div>
        </div>

        <div className="rounded-2xl border p-6" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
          <h2 className="text-lg font-semibold">Topic completion</h2>
          <p className="mt-2 text-sm" style={{ color: "var(--fg-muted)" }}>{completedTopics} of {topics.length} topics marked complete.</p>
          <div className="mt-5 h-3 overflow-hidden rounded-full" style={{ background: "var(--bg-muted)" }}>
            <div className="h-full rounded-full" style={{ width: `${topics.length ? (completedTopics / topics.length) * 100 : 0}%`, background: "var(--primary)" }} />
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={exportToFile} className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium" style={{ borderColor: "var(--border)" }}><Download size={16} /> Export progress</button>
            <button onClick={() => fileRef.current?.click()} className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium" style={{ borderColor: "var(--border)" }}><Upload size={16} /> Import progress</button>
            <button onClick={() => { if (confirm("Reset all local progress? This cannot be undone.")) resetProgress(); }} className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium" style={{ borderColor: "var(--border)", color: "var(--danger)" }}><RotateCcw size={16} /> Reset</button>
            <input ref={fileRef} type="file" accept="application/json" className="hidden" onChange={async (e) => { const f = e.target.files?.[0]; if (f) { try { await importFromFile(f); alert("Progress imported."); } catch { alert("Invalid progress file."); } e.target.value = ""; } }} />
          </div>
          <p className="mt-4 text-xs" style={{ color: "var(--fg-muted)" }}>No account needed. Data stays in your browser.</p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border p-6" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
          <h2 className="text-lg font-semibold">Recently studied</h2>
          <div className="mt-4 space-y-2">
            {recent.length === 0 && <p className="text-sm" style={{ color: "var(--fg-muted)" }}>No topics studied yet. <Link to="/roadmap" style={{ color: "var(--primary)" }}>Start the roadmap</Link>.</p>}
            {recent.map((t) => t && (
              <Link key={t.slug} to={`/topics/${t.slug}`} className="flex items-center justify-between rounded-xl border px-4 py-3 text-sm" style={{ borderColor: "var(--border)", background: "var(--bg)" }}>
                <span className="font-medium">{t.title}</span>
                <span style={{ color: "var(--fg-muted)" }}>Study</span>
              </Link>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border p-6" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
          <h2 className="text-lg font-semibold">Bookmarked problems</h2>
          <div className="mt-4 space-y-2">
            {progress.bookmarkedProblemIds.length === 0 && <p className="text-sm" style={{ color: "var(--fg-muted)" }}>No bookmarks yet. Save problems you want to revisit.</p>}
            {progress.bookmarkedProblemIds.slice(0, 8).map((id) => {
              const p = problems.find((x) => x.id === id);
              if (!p) return null;
              return <Link key={id} to={`/problems/${p.slug}`} className="flex items-center justify-between rounded-xl border px-4 py-3 text-sm" style={{ borderColor: "var(--border)", background: "var(--bg)" }}><span className="font-medium">{p.title}</span><span style={{ color: "var(--fg-muted)" }}>{p.difficulty}</span></Link>;
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border p-5" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
      <p className="text-sm" style={{ color: "var(--fg-muted)" }}>{label}</p>
      <p className="mt-2 text-3xl font-bold">{value}</p>
    </div>
  );
}

function Bar({ label, value, total, color }: { label: string; value: number; total: number; color: string }) {
  const pct = total ? (value / total) * 100 : 0;
  return (
    <div>
      <div className="mb-1 flex justify-between text-sm"><span>{label}</span><span style={{ color: "var(--fg-muted)" }}>{value}/{total}</span></div>
      <div className="h-2.5 overflow-hidden rounded-full" style={{ background: "var(--bg-muted)" }}>
        <div className="h-full rounded-full" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
}
