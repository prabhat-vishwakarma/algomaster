import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { visualizers } from "../../visualizers/registry";

export default function VisualizersPage() {
  const groups = Array.from(new Set(visualizers.map((v) => v.category)));
  return (
    <div className="container-page py-10">
      <p className="text-sm font-semibold" style={{ color: "var(--primary)" }}>Interactive visualizers</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight">See algorithms in action</h1>
      <p className="mt-4 max-w-3xl text-base leading-8" style={{ color: "var(--fg-muted)" }}>
        Step through algorithms one operation at a time. Watch pointers move, values change, and understand why each step happens.
      </p>
      <div className="mt-10 space-y-10">
        {groups.map((g) => (
          <section key={g}>
            <h2 className="text-xl font-semibold">{g}</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {visualizers.filter((v) => v.category === g).map((v) => (
                <Link key={v.slug} to={`/visualizers/${v.slug}`} className="rounded-2xl border p-5" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
                  <h3 className="font-semibold">{v.title}</h3>
                  <p className="mt-2 text-sm leading-6" style={{ color: "var(--fg-muted)" }}>{v.summary}</p>
                  <div className="mt-4 flex items-center justify-between text-xs" style={{ color: "var(--fg-muted)" }}>
                    <span>{v.complexity.time}</span>
                    <span className="inline-flex items-center gap-1 font-medium" style={{ color: "var(--primary)" }}>Open <ArrowRight size={13} /></span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
