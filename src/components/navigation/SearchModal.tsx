import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, X } from "lucide-react";
import { topics } from "../../data/topics";
import { problems } from "../../data/problems";
import { patterns } from "../../data/patterns";
import { visualizers } from "../../visualizers/registry";

interface Props { open: boolean; onClose: () => void; }

export function SearchModal({ open, onClose }: Props) {
  const [q, setQ] = useState("");
  useEffect(() => { if (open) setQ(""); }, [open]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return [] as { type: string; title: string; subtitle: string; to: string }[];
    const out: { type: string; title: string; subtitle: string; to: string }[] = [];
    for (const t of topics) {
      if (t.title.toLowerCase().includes(query) || t.summary.toLowerCase().includes(query)) out.push({ type: "Topic", title: t.title, subtitle: t.summary, to: `/topics/${t.slug}` });
    }
    for (const p of problems) {
      if (p.title.toLowerCase().includes(query) || p.statement.toLowerCase().includes(query)) out.push({ type: "Problem", title: p.title, subtitle: `${p.difficulty} • ${p.patternSlugs.join(", ") || "problem"}`, to: `/problems/${p.slug}` });
    }
    for (const p of patterns) {
      if (p.title.toLowerCase().includes(query) || p.summary.toLowerCase().includes(query)) out.push({ type: "Pattern", title: p.title, subtitle: p.summary, to: `/patterns/${p.slug}` });
    }
    for (const v of visualizers) {
      if (v.title.toLowerCase().includes(query) || v.summary.toLowerCase().includes(query)) out.push({ type: "Visualizer", title: v.title, subtitle: v.category, to: `/visualizers/${v.slug}` });
    }
    return out.slice(0, 20);
  }, [q]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 p-4 pt-[10vh]" role="dialog" aria-modal="true" aria-label="Search">
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl border shadow-xl" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
        <div className="flex items-center gap-3 border-b px-4 py-3" style={{ borderColor: "var(--border)" }}>
          <Search size={18} style={{ color: "var(--fg-muted)" }} />
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search topics, problems, patterns..." className="w-full bg-transparent text-sm outline-none" style={{ color: "var(--fg)" }} />
          <button onClick={onClose} aria-label="Close search" className="rounded-md p-1" style={{ color: "var(--fg-muted)" }}><X size={18} /></button>
        </div>
        <div className="max-h-[60vh] overflow-y-auto p-2">
          {q.trim() === "" && <p className="px-3 py-6 text-sm" style={{ color: "var(--fg-muted)" }}>Type to search. Try “binary search”, “two pointers”, or “graph”.</p>}
          {q.trim() !== "" && results.length === 0 && <p className="px-3 py-6 text-sm" style={{ color: "var(--fg-muted)" }}>No results found.</p>}
          {results.map((r) => (
            <Link key={`${r.type}-${r.to}`} to={r.to} onClick={onClose} className="block rounded-xl px-3 py-3 hover:opacity-100" style={{ background: "transparent" }} onMouseEnter={(e) => (e.currentTarget.style.background = "var(--bg-muted)")} onMouseLeave={(e) => (e.currentTarget.style.background = "transparent") }>
              <div className="flex items-center gap-2">
                <span className="rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide" style={{ background: "var(--primary-soft)", color: "var(--primary)" }}>{r.type}</span>
                <span className="text-sm font-medium">{r.title}</span>
              </div>
              <p className="mt-1 line-clamp-1 text-xs" style={{ color: "var(--fg-muted)" }}>{r.subtitle}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
