import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { stages } from "../../data/roadmap";
import { getTopicsByStage } from "../../data/topics";
import { useProgress } from "../../hooks/useProgress";

export default function RoadmapPage() {
  const { progress } = useProgress();
  return (
    <div className="container-page py-10">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold" style={{ color: "var(--primary)" }}>Learning roadmap</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight">Your path to DSA mastery</h1>
        <p className="mt-4 text-base leading-8" style={{ color: "var(--fg-muted)" }}>
          Follow these stages in order if you're starting from scratch. Each topic includes explanations, visualizations, C++ code, and practice problems.
        </p>
      </div>

      <div className="mt-10 space-y-6">
        {stages.map((stage) => {
          const stageTopics = getTopicsByStage(stage.id);
          const doneCount = stageTopics.filter((t) => progress.completedTopicSlugs.includes(t.slug)).length;
          return (
            <section key={stage.id} className="rounded-2xl border p-5 sm:p-6" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white" style={{ background: stage.color }}>
                    {stage.order}
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold">{stage.title}</h2>
                    <p className="mt-1 text-sm leading-7" style={{ color: "var(--fg-muted)" }}>{stage.description}</p>
                  </div>
                </div>
                <div className="text-sm" style={{ color: "var(--fg-muted)" }}>
                  {doneCount}/{stageTopics.length} completed
                </div>
              </div>

              <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {stageTopics.map((topic) => {
                  const done = progress.completedTopicSlugs.includes(topic.slug);
                  return (
                    <Link key={topic.slug} to={`/topics/${topic.slug}`} className="group flex items-start gap-3 rounded-xl border px-4 py-3" style={{ borderColor: "var(--border)", background: "var(--bg)" }}>
                      <div className="mt-0.5" style={{ color: done ? "var(--success)" : "var(--fg-muted)" }}>
                        <CheckCircle2 size={18} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-medium">{topic.title}</p>
                          <ArrowRight size={14} style={{ color: "var(--fg-muted)" }} />
                        </div>
                        <p className="mt-1 line-clamp-2 text-xs leading-5" style={{ color: "var(--fg-muted)" }}>{topic.summary}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
