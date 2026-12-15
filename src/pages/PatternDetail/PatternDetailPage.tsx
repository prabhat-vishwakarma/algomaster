import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { patternsBySlug } from "../../data/patterns";
import { problemsById, problems } from "../../data/problems";
import { CodeBlock } from "../../components/code/CodeBlock";

export default function PatternDetailPage() {
  const { slug } = useParams();
  const pattern = slug ? patternsBySlug[slug] : undefined;
  if (!pattern) return <div className="container-page py-16"><h1 className="text-2xl font-bold">Pattern not found</h1><Link to="/patterns" className="mt-4 inline-flex items-center gap-2 text-sm" style={{ color: "var(--primary)" }}><ArrowLeft size={14} />Back</Link></div>;

  const exampleProblems = pattern.exampleProblemIds.map((id) => problemsById[id]).filter(Boolean);
  const more = problems.filter((p) => p.patternSlugs.includes(pattern.slug) && !pattern.exampleProblemIds.includes(p.id)).slice(0, 6);

  return (
    <div className="container-page py-10">
      <Link to="/patterns" className="inline-flex items-center gap-2 text-sm" style={{ color: "var(--primary)" }}><ArrowLeft size={14} />All patterns</Link>
      <h1 className="mt-4 text-4xl font-bold tracking-tight">{pattern.title}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-8" style={{ color: "var(--fg-muted)" }}>{pattern.summary}</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Block title="When to use it"><ul>{pattern.whenToUse.map((x) => <li key={x}>{x}</li>)}</ul></Block>
        <Block title="How to recognize it"><ul>{pattern.howToRecognize.map((x) => <li key={x}>{x}</li>)}</ul></Block>
      </div>
      <div className="mt-6 space-y-6">
        <Block title="How it works"><p>{pattern.howItWorks}</p></Block>
        <Block title="C++ template"><CodeBlock code={pattern.templateCpp} language="cpp" title="template.cpp" /></Block>
        <Block title="Common mistakes"><ul>{pattern.commonMistakes.map((x) => <li key={x}>{x}</li>)}</ul></Block>
        <Block title="Example problems">
          <div className="space-y-2">
            {[...exampleProblems, ...more].slice(0, 8).map((p) => (
              <Link key={p.id} to={`/problems/${p.slug}`} className="flex items-center justify-between rounded-xl border px-4 py-3 text-sm" style={{ borderColor: "var(--border)", background: "var(--bg)" }}>
                <span className="font-medium">{p.title}</span>
                <span style={{ color: "var(--fg-muted)" }}>{p.difficulty}</span>
              </Link>
            ))}
            {[...exampleProblems, ...more].length === 0 && <p style={{ color: "var(--fg-muted)" }}>Example problems coming soon.</p>}
          </div>
        </Block>
      </div>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="rounded-2xl border p-6" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}><h2 className="text-xl font-semibold">{title}</h2><div className="prose-content mt-4 text-sm">{children}</div></section>;
}
