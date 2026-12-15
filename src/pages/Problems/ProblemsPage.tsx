import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Bookmark, BookmarkCheck, CheckCircle2, Search } from "lucide-react";
import { problems } from "../../data/problems";
import { topics } from "../../data/topics";
import { patterns } from "../../data/patterns";
import { useProgress } from "../../hooks/useProgress";

export default function ProblemsPage() {
  const { progress, toggleSolved, toggleBookmarked } = useProgress();
  const [q, setQ] = useState("");
  const [difficulty, setDifficulty] = useState("All");
  const [topic, setTopic] = useState("All");
  const [pattern, setPattern] = useState("All");
  const [status, setStatus] = useState("All");

  const filtered = useMemo(() => {
    return problems.filter((p) => {
      const query = q.trim().toLowerCase();
      if (query && !(p.title.toLowerCase().includes(query) || p.statement.toLowerCase().includes(query))) return false;
      if (difficulty !== "All" && p.difficulty !== difficulty) return false;
      if (topic !== "All" && !p.topicSlugs.includes(topic)) return false;
      if (pattern !== "All" && !p.patternSlugs.includes(pattern)) return false;
      const solved = progress.solvedProblemIds.includes(p.id);
      const bookmarked = progress.bookmarkedProblemIds.includes(p.id);
      if (status === "Solved" && !solved) return false;
      if (status === "Unsolved" && solved) return false;
      if (status === "Bookmarked" && !bookmarked) return false;
      return true;
    });
  }, [q, difficulty, topic, pattern, status, progress]);

  return (
    <div className="container-page py-10">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold" style={{ color: "var(--primary)" }}>Problem library</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight">Practice problems</h1>
        <p className="mt-4 text-base leading-8" style={{ color: "var(--fg-muted)" }}>
          Filter by topic, difficulty, and pattern. Mark problems solved and bookmark ones to revisit.
        </p>
      </div>

      <div className="mt-8 grid gap-3 rounded-2xl border p-4 md:grid-cols-5" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
        <label className="md:col-span-2">
          <span className="mb-1 block text-xs font-medium" style={{ color: "var(--fg-muted)" }}>Search</span>
          <div className="flex items-center gap-2 rounded-xl border px-3 py-2" style={{ borderColor: "var(--border)", background: "var(--bg)" }}>
            <Search size={15} style={{ color: "var(--fg-muted)" }} />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search problems..." className="w-full bg-transparent text-sm outline-none" />
          </div>
        </label>
        <Select label="Difficulty" value={difficulty} onChange={setDifficulty} options={["All", "Easy", "Medium", "Hard"]} />
        <Select label="Topic" value={topic} onChange={setTopic} options={["All", ...topics.map((t) => t.slug)]} labels={Object.fromEntries(topics.map(t=>[t.slug,t.title]))} />
        <Select label="Status" value={status} onChange={setStatus} options={["All", "Solved", "Unsolved", "Bookmarked"]} />
        <div className="md:col-span-5">
          <label className="mb-1 block text-xs font-medium" style={{ color: "var(--fg-muted)" }}>Pattern</label>
          <select value={pattern} onChange={(e) => setPattern(e.target.value)} className="w-full rounded-xl border px-3 py-2 text-sm" style={{ borderColor: "var(--border)", background: "var(--bg)", color: "var(--fg)" }}>
            <option value="All">All patterns</option>
            {patterns.map((p) => <option key={p.slug} value={p.slug}>{p.title}</option>)}
          </select>
        </div>
      </div>

      <div className="mt-4 text-sm" style={{ color: "var(--fg-muted)" }}>{filtered.length} problem{filtered.length === 1 ? "" : "s"}</div>

      <div className="mt-4 overflow-hidden rounded-2xl border" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
        <div className="hidden grid-cols-[48px_minmax(0,1fr)_140px_120px_120px] gap-3 border-b px-4 py-3 text-xs font-semibold uppercase tracking-wide md:grid" style={{ borderColor: "var(--border)", color: "var(--fg-muted)" }}>
          <span>Done</span><span>Title</span><span>Topic</span><span>Difficulty</span><span>Save</span>
        </div>
        {filtered.map((p) => {
          const solved = progress.solvedProblemIds.includes(p.id);
          const bookmarked = progress.bookmarkedProblemIds.includes(p.id);
          return (
            <div key={p.id} className="grid grid-cols-[40px_minmax(0,1fr)_auto] items-center gap-3 border-b px-4 py-3 last:border-b-0 md:grid-cols-[48px_minmax(0,1fr)_140px_120px_120px]" style={{ borderColor: "var(--border)" }}>
              <button aria-label={solved ? "Mark unsolved" : "Mark solved"} onClick={() => toggleSolved(p.id)} style={{ color: solved ? "var(--success)" : "var(--fg-muted)" }}>
                <CheckCircle2 size={20} />
              </button>
              <div className="min-w-0">
                <Link to={`/problems/${p.slug}`} className="font-medium hover:underline">{p.title}</Link>
                <div className="mt-1 flex flex-wrap gap-2 text-xs md:hidden" style={{ color: "var(--fg-muted)" }}>
                  <span>{p.difficulty}</span><span>•</span><span>{p.topicSlugs[0]}</span>
                </div>
              </div>
              <div className="hidden text-sm md:block" style={{ color: "var(--fg-muted)" }}>{p.topicSlugs[0]?.replace(/-/g, " ")}</div>
              <div className="hidden md:block">
                <span className="rounded-full px-2.5 py-1 text-xs font-medium" style={{ background: p.difficulty === "Easy" ? "#dcfce7" : p.difficulty === "Medium" ? "#fef3c7" : "#fee2e2", color: p.difficulty === "Easy" ? "#166534" : p.difficulty === "Medium" ? "#92400e" : "#991b1b" }}>{p.difficulty}</span>
              </div>
              <button aria-label={bookmarked ? "Remove bookmark" : "Bookmark"} onClick={() => toggleBookmarked(p.id)} className="inline-flex items-center gap-1 justify-self-end text-sm md:justify-self-start" style={{ color: bookmarked ? "var(--primary)" : "var(--fg-muted)" }}>
                {bookmarked ? <BookmarkCheck size={18} /> : <Bookmark size={18} />} <span className="hidden md:inline">{bookmarked ? "Saved" : "Save"}</span>
              </button>
            </div>
          );
        })}
        {filtered.length === 0 && <div className="px-4 py-10 text-center text-sm" style={{ color: "var(--fg-muted)" }}>No problems match your filters.</div>}
      </div>
    </div>
  );
}

function Select({ label, value, onChange, options, labels }: { label: string; value: string; onChange: (v: string) => void; options: string[]; labels?: Record<string, string> }) {
  return (
    <label>
      <span className="mb-1 block text-xs font-medium" style={{ color: "var(--fg-muted)" }}>{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="w-full rounded-xl border px-3 py-2 text-sm" style={{ borderColor: "var(--border)", background: "var(--bg)", color: "var(--fg)" }}>
        {options.map((o) => <option key={o} value={o}>{labels?.[o] ?? o}</option>)}
      </select>
    </label>
  );
}
