import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clock3, Play } from "lucide-react";
import { topicsBySlug, getTopicsByStage } from "../../data/topics";
import { stageById } from "../../data/roadmap";
import { problems } from "../../data/problems";
import { useProgress } from "../../hooks/useProgress";
import { CodeBlock } from "../../components/code/CodeBlock";

export default function TopicPage() {
  const { slug } = useParams();
  const topic = slug ? topicsBySlug[slug] : undefined;
  const { progress, toggleTopicComplete, markStudied } = useProgress();

  useEffect(() => {
    if (topic) markStudied(topic.slug);
  }, [topic?.slug]); // eslint-disable-line

  if (!topic) {
    return (
      <div className="container-page py-16">
        <h1 className="text-2xl font-bold">Topic not found</h1>
        <Link to="/roadmap" className="mt-4 inline-flex items-center gap-2 text-sm" style={{ color: "var(--primary)" }}><ArrowLeft size={14} />Back to roadmap</Link>
      </div>
    );
  }

  const stage = stageById[topic.stageId];
  const stageTopics = getTopicsByStage(topic.stageId);
  const idx = stageTopics.findIndex((t) => t.slug === topic.slug);
  const prev = idx > 0 ? stageTopics[idx - 1] : undefined;
  const next = idx >= 0 && idx < stageTopics.length - 1 ? stageTopics[idx + 1] : undefined;
  const related = topic.relatedTopicSlugs.map((s) => topicsBySlug[s]).filter(Boolean);
  const relatedProblems = problems.filter((p) => topic.problemIds.includes(p.slug) || p.topicSlugs.includes(topic.slug)).slice(0, 6);
  const completed = progress.completedTopicSlugs.includes(topic.slug);

  return (
    <div className="container-page py-10">
      <div className="flex flex-wrap items-center gap-2 text-sm" style={{ color: "var(--fg-muted)" }}>
        <Link to="/roadmap" className="hover:underline">Roadmap</Link>
        <span>/</span>
        <span>{stage?.title}</span>
        <span>/</span>
        <span style={{ color: "var(--fg)" }}>{topic.title}</span>
      </div>

      <div className="mt-6 grid gap-8 xl:grid-cols-[minmax(0,1fr)_300px]">
        <div>
          <div className="rounded-2xl border p-6 sm:p-8" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
            <p className="text-sm font-semibold" style={{ color: "var(--primary)" }}>{stage?.title}</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{topic.title}</h1>
            <p className="mt-4 text-lg leading-8" style={{ color: "var(--fg-muted)" }}>{topic.summary}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button onClick={() => toggleTopicComplete(topic.slug)} className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-white" style={{ background: completed ? "var(--success)" : "var(--primary)" }}>
                <CheckCircle2 size={16} /> {completed ? "Completed" : "Mark as completed"}
              </button>
              {topic.visualizerSlug && (
                <Link to={`/visualizers/${topic.visualizerSlug}`} className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium" style={{ borderColor: "var(--border)" }}>
                  <Play size={16} /> Open visualizer
                </Link>
              )}
            </div>
          </div>

          <div className="mt-6 space-y-6">
            <Section title="Why this matters">
              <p>{topic.whyItMatters}</p>
            </Section>

            <Section title="Real-world applications">
              <ul>{topic.realWorld.map((r) => <li key={r}>{r}</li>)}</ul>
            </Section>

            {topic.sections.map((s) => (
              <Section key={s.heading} title={s.heading}>
                <p>{s.body}</p>
                {s.bullets && <ul>{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
              </Section>
            ))}

            <Section title="Pseudocode">
              <CodeBlock code={topic.pseudocode} language="pseudocode" title="Pseudocode" />
            </Section>

            <Section title="C++ implementation">
              <CodeBlock code={topic.cppCode} language="cpp" title="C++" />
            </Section>

            <Section title="Complexity">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border p-4" style={{ borderColor: "var(--border)", background: "var(--bg)" }}>
                  <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--fg-muted)" }}>Time</p>
                  <p className="mt-2 text-sm">{topic.timeComplexity}</p>
                </div>
                <div className="rounded-xl border p-4" style={{ borderColor: "var(--border)", background: "var(--bg)" }}>
                  <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--fg-muted)" }}>Space</p>
                  <p className="mt-2 text-sm">{topic.spaceComplexity}</p>
                </div>
              </div>
            </Section>

            <Section title="Common mistakes">
              <ul>{topic.commonMistakes.map((m) => <li key={m}>{m}</li>)}</ul>
            </Section>

            <Section title="Interview tips">
              <ul>{topic.interviewTips.map((m) => <li key={m}>{m}</li>)}</ul>
            </Section>

            {relatedProblems.length > 0 && (
              <Section title="Practice problems">
                <div className="space-y-2">
                  {relatedProblems.map((p) => (
                    <Link key={p.id} to={`/problems/${p.slug}`} className="flex items-center justify-between gap-3 rounded-xl border px-4 py-3" style={{ borderColor: "var(--border)", background: "var(--bg)" }}>
                      <span className="text-sm font-medium">{p.title}</span>
                      <span className="text-xs" style={{ color: "var(--fg-muted)" }}>{p.difficulty}</span>
                    </Link>
                  ))}
                </div>
              </Section>
            )}
          </div>

          <div className="mt-8 flex items-center justify-between gap-4 border-t pt-6" style={{ borderColor: "var(--border)" }}>
            {prev ? <Link to={`/topics/${prev.slug}`} className="inline-flex items-center gap-2 text-sm font-medium" style={{ color: "var(--primary)" }}><ArrowLeft size={15} /> {prev.title}</Link> : <span />}
            {next ? <Link to={`/topics/${next.slug}`} className="inline-flex items-center gap-2 text-sm font-medium" style={{ color: "var(--primary)" }}>{next.title} <ArrowRight size={15} /></Link> : <span />}
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border p-5" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
            <p className="text-sm font-semibold">Topic details</p>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex gap-2"><BookOpen size={16} style={{ color: "var(--primary)" }} /><span style={{ color: "var(--fg-muted)" }}>Stage:</span><span>{stage?.title}</span></div>
              <div className="flex gap-2"><Clock3 size={16} style={{ color: "var(--primary)" }} /><span style={{ color: "var(--fg-muted)" }}>Status:</span><span>{completed ? "Completed" : "In progress"}</span></div>
            </div>
          </div>
          {topic.prerequisites.length > 0 && (
            <div className="rounded-2xl border p-5" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
              <p className="text-sm font-semibold">Prerequisites</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {topic.prerequisites.map((s) => topicsBySlug[s] ? <Link key={s} to={`/topics/${s}`} className="rounded-full border px-3 py-1 text-xs" style={{ borderColor: "var(--border)" }}>{topicsBySlug[s].title}</Link> : <span key={s} className="text-xs">{s}</span>)}
              </div>
            </div>
          )}
          {related.length > 0 && (
            <div className="rounded-2xl border p-5" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
              <p className="text-sm font-semibold">Related topics</p>
              <div className="mt-3 space-y-2">
                {related.map((r) => <Link key={r.slug} to={`/topics/${r.slug}`} className="block text-sm hover:underline" style={{ color: "var(--primary)" }}>{r.title}</Link>)}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border p-6" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
      <h2 className="text-xl font-semibold">{title}</h2>
      <div className="prose-content mt-4 text-sm">{children}</div>
    </section>
  );
}
