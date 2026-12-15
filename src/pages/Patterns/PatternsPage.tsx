import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { patterns } from "../../data/patterns";

export default function PatternsPage() {
  return (
    <div className="container-page py-10">
      <p className="text-sm font-semibold" style={{ color: "var(--primary)" }}>DSA patterns</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight">Learn problem-solving patterns</h1>
      <p className="mt-4 max-w-3xl text-base leading-8" style={{ color: "var(--fg-muted)" }}>
        Patterns help you recognize what a problem is really asking. Learn when to use each pattern, how to spot it, and a C++ template to start from.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {patterns.map((p) => (
          <Link key={p.slug} to={`/patterns/${p.slug}`} className="rounded-2xl border p-5 hover:-translate-y-0.5 transition-transform" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
            <h2 className="text-lg font-semibold">{p.title}</h2>
            <p className="mt-2 text-sm leading-6" style={{ color: "var(--fg-muted)" }}>{p.summary}</p>
            <div className="mt-4 inline-flex items-center gap-1 text-sm font-medium" style={{ color: "var(--primary)" }}>Learn pattern <ArrowRight size={14} /></div>
          </Link>
        ))}
      </div>
    </div>
  );
}
