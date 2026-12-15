import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Bookmark, BookmarkCheck, CheckCircle2, ExternalLink } from "lucide-react";
import { problems, problemsBySlug } from "../../data/problems";
import { topicsBySlug } from "../../data/topics";
import { useProgress } from "../../hooks/useProgress";
import { CodeBlock } from "../../components/code/CodeBlock";

export default function ProblemDetailPage() {
  const { slug } = useParams();
  const problem = slug ? problemsBySlug[slug] : undefined;
  const { progress, toggleSolved, toggleBookmarked } = useProgress();

  if (!problem) {
    return <div className="container-page py-16"><h1 className="text-2xl font-bold">Problem not found</h1><Link to="/problems" className="mt-4 inline-flex items-center gap-2 text-sm" style={{ color: "var(--primary)" }}><ArrowLeft size={14} />Back to problems</Link></div>;
  }

  const solved = progress.solvedProblemIds.includes(problem.id);
  const bookmarked = progress.bookmarkedProblemIds.includes(problem.id);
  const related = problems.filter((p) => p.id !== problem.id && p.topicSlugs.some((t) => problem.topicSlugs.includes(t))).slice(0, 8);

  return (
    <div className="container-page py-8">
      <div className="flex flex-wrap items-center gap-2 text-sm" style={{ color: "var(--fg-muted)" }}>
        <Link to="/problems" className="hover:underline">Problems</Link><span>/</span><span style={{ color: "var(--fg)" }}>{problem.title}</span>
      </div>

      <div className="mt-5 grid gap-6 xl:grid-cols-[260px_minmax(0,1fr)_minmax(0,1fr)]">
        {/* Left: list */}
        <aside className="rounded-2xl border p-4 xl:max-h-[calc(100vh-8rem)] xl:overflow-auto" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
          <p className="text-sm font-semibold">Problems</p>
          <p className="mt-1 text-xs" style={{ color: "var(--fg-muted)" }}>Same topic</p>
          <div className="mt-3 space-y-1">
            {related.length === 0 && <p className="text-sm" style={{ color: "var(--fg-muted)" }}>No related problems.</p>}
            {related.map((p) => (
              <Link key={p.id} to={`/problems/${p.slug}`} className="flex items-center justify-between gap-2 rounded-lg px-2 py-2 text-sm" style={{ background: p.slug === problem.slug ? "var(--primary-soft)" : "transparent", color: p.slug === problem.slug ? "var(--primary)" : "var(--fg)" }}>
                <span className="truncate">{p.title}</span>
                <span className="shrink-0 text-[10px]" style={{ color: "var(--fg-muted)" }}>{p.difficulty[0]}</span>
              </Link>
            ))}
          </div>
        </aside>

        {/* Center: statement */}
        <div className="space-y-5">
          <div className="rounded-2xl border p-6" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-bold">{problem.title}</h1>
                  <span className="rounded-full px-2.5 py-1 text-xs font-medium" style={{ background: problem.difficulty === "Easy" ? "#dcfce7" : problem.difficulty === "Medium" ? "#fef3c7" : "#fee2e2", color: problem.difficulty === "Easy" ? "#166534" : problem.difficulty === "Medium" ? "#92400e" : "#991b1b" }}>{problem.difficulty}</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-2 text-xs" style={{ color: "var(--fg-muted)" }}>
                  {problem.topicSlugs.map((t) => <Link key={t} to={`/topics/${t}`} className="rounded-full border px-2 py-1 hover:underline" style={{ borderColor: "var(--border)" }}>{topicsBySlug[t]?.title ?? t}</Link>)}
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => toggleSolved(problem.id)} className="inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm" style={{ borderColor: "var(--border)", color: solved ? "var(--success)" : "var(--fg)" }}>
                  <CheckCircle2 size={16} /> {solved ? "Solved" : "Mark solved"}
                </button>
                <button onClick={() => toggleBookmarked(problem.id)} className="inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm" style={{ borderColor: "var(--border)", color: bookmarked ? "var(--primary)" : "var(--fg)" }}>
                  {bookmarked ? <BookmarkCheck size={16} /> : <Bookmark size={16} />} {bookmarked ? "Saved" : "Bookmark"}
                </button>
              </div>
            </div>

            <div className="prose-content mt-6">
              <h3>Problem statement</h3>
              <p>{problem.statement}</p>

              <h3>Examples</h3>
              {problem.examples.map((ex, i) => (
                <div key={i} className="mb-3 rounded-xl border p-4" style={{ borderColor: "var(--border)", background: "var(--bg)" }}>
                  <p><strong>Input:</strong> <span className="font-mono text-[13px]">{ex.input}</span></p>
                  <p><strong>Output:</strong> <span className="font-mono text-[13px]">{ex.output}</span></p>
                  {ex.explanation && <p><strong>Explanation:</strong> {ex.explanation}</p>}
                </div>
              ))}

              <h3>Constraints</h3>
              <ul>{problem.constraints.map((c) => <li key={c} className="font-mono text-[13px]">{c}</li>)}</ul>

              {problem.hints.length > 0 && (
                <>
                  <h3>Hints</h3>
                  <ul>{problem.hints.map((h) => <li key={h}>{h}</li>)}</ul>
                </>
              )}

              <h3>Explanation</h3>
              <p>{problem.explanation}</p>

              {problem.externalLinks.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-3">
                  {problem.externalLinks.map((l) => (
                    <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm underline" style={{ color: "var(--primary)" }}>
                      Practice on {l.label} <ExternalLink size={13} />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: code */}
        <div className="space-y-5">
          <div className="rounded-2xl border p-5" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
            <h2 className="text-lg font-semibold">C++ solution</h2>
            <div className="mt-4">
              <CodeBlock code={problem.cppSolution} language="cpp" title="solution.cpp" />
            </div>
          </div>
          <div className="rounded-2xl border p-5" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
            <h2 className="text-lg font-semibold">Complexity</h2>
            <div className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between gap-4"><span style={{ color: "var(--fg-muted)" }}>Time</span><span className="font-mono">{problem.timeComplexity}</span></div>
              <div className="flex justify-between gap-4"><span style={{ color: "var(--fg-muted)" }}>Space</span><span className="font-mono">{problem.spaceComplexity}</span></div>
            </div>
          </div>
          {problem.isOriginalPractice && <p className="text-xs" style={{ color: "var(--fg-muted)" }}>Original practice exercise.</p>}
        </div>
      </div>
    </div>
  );
}
