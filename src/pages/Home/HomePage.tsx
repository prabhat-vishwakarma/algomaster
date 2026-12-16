import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, CheckCircle2, Code2, Gamepad2, LineChart, Play, Sparkles } from "lucide-react";
import { stages } from "../../data/roadmap";
import { topics } from "../../data/topics";
import { problems } from "../../data/problems";
import { visualizers } from "../../visualizers/registry";
import { useProgress } from "../../hooks/useProgress";

export default function HomePage() {
  const { progress } = useProgress();
  const solved = progress.solvedProblemIds.length;
  const featuredTopics = topics.slice(0, 6);
  const featuredProblems = problems.slice(0, 6);

  return (
    <div>
      <section className="border-b" style={{ borderColor: "var(--border)", background: "linear-gradient(180deg, color-mix(in srgb, var(--primary-soft) 55%, var(--bg)) 0%, var(--bg) 100%)" }}>
        <div className="container-page grid gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-24">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)", color: "var(--primary)" }}>
              <Sparkles size={14} /> Free & open-source DSA learning
            </div>
            <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Learn Data Structures & Algorithms <span style={{ color: "var(--primary)" }}>the visual way.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8" style={{ color: "var(--fg-muted)" }}>
              AlgoMaster helps you go from beginner to interview-ready with clear explanations, step-by-step visualizations, and C++ solutions you can actually understand.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/roadmap" className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold" style={{ background: "var(--primary)", color: "var(--bg-elevated)" }}>
                Start Learning <ArrowRight size={16} />
              </Link>
              <Link to="/visualizers/binary-search" className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
                <Play size={16} /> Try a Visualizer
              </Link>
              <Link to="/games" className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
                <Gamepad2 size={16} /> Code Games
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { label: "Topics", value: topics.length },
                { label: "Problems", value: problems.length },
                { label: "Visualizers", value: visualizers.length },
                { label: "You solved", value: solved },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl border p-4" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
                  <div className="text-2xl font-bold">{s.value}</div>
                  <div className="mt-1 text-sm" style={{ color: "var(--fg-muted)" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border p-5 sm:p-6" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)", boxShadow: "var(--shadow)" }}>
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold">How AlgoMaster teaches</p>
              <span className="rounded-full px-2 py-1 text-xs" style={{ background: "var(--primary-soft)", color: "var(--primary)" }}>Beginner friendly</span>
            </div>
            <div className="mt-5 space-y-4">
              {[
                { icon: BookOpen, title: "Understand the concept", desc: "Simple explanations, real-world intuition, and common mistakes." },
                { icon: Play, title: "See it in action", desc: "Step-by-step visualizations show exactly what changes." },
                { icon: Code2, title: "Read C++ solutions", desc: "Clean implementations with time and space complexity." },
                { icon: CheckCircle2, title: "Practice & track", desc: "Solve curated problems and track progress locally." },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex gap-4 rounded-2xl p-3" style={{ background: "var(--bg-muted)" }}>
                    <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ background: "var(--bg-elevated)", color: "var(--primary)" }}>
                      <Icon size={18} />
                    </div>
                    <div>
                      <p className="font-medium">{item.title}</p>
                      <p className="mt-1 text-sm leading-6" style={{ color: "var(--fg-muted)" }}>{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-14">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold" style={{ color: "var(--primary)" }}>Roadmap</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight">A clear path from zero to advanced</h2>
            <p className="mt-2 max-w-2xl text-sm leading-7" style={{ color: "var(--fg-muted)" }}>Follow the stages in order, or jump to the topic you need.</p>
          </div>
          <Link to="/roadmap" className="hidden text-sm font-medium sm:inline-flex items-center gap-1" style={{ color: "var(--primary)" }}>View full roadmap <ArrowRight size={14} /></Link>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {stages.slice(0, 6).map((stage) => (
            <Link key={stage.id} to="/roadmap" className="rounded-2xl border p-5 transition-transform hover:-translate-y-0.5" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-sm font-bold text-white" style={{ background: stage.color }}>{stage.order}</span>
                <h3 className="font-semibold">{stage.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-6" style={{ color: "var(--fg-muted)" }}>{stage.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y" style={{ borderColor: "var(--border)", background: "var(--bg-muted)" }}>
        <div className="container-page py-14">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold" style={{ color: "var(--primary)" }}>Popular topics</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight">Start with the essentials</h2>
            </div>
            <Link to="/roadmap" className="hidden text-sm font-medium sm:inline-flex items-center gap-1" style={{ color: "var(--primary)" }}>All topics <ArrowRight size={14} /></Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {featuredTopics.map((t) => (
              <Link key={t.slug} to={`/topics/${t.slug}`} className="rounded-2xl border p-5" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
                <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--fg-muted)" }}>{t.stageId.replace(/-/g, " ")}</p>
                <h3 className="mt-2 text-lg font-semibold">{t.title}</h3>
                <p className="mt-2 text-sm leading-6" style={{ color: "var(--fg-muted)" }}>{t.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-14">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold" style={{ color: "var(--primary)" }}>Practice</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight">Curated coding problems</h2>
            <p className="mt-2 text-sm leading-7" style={{ color: "var(--fg-muted)" }}>Practice by topic and pattern with C++ solutions and complexity analysis.</p>
            <div className="mt-6 space-y-3">
              {featuredProblems.map((p) => (
                <Link key={p.id} to={`/problems/${p.slug}`} className="flex items-center justify-between gap-4 rounded-xl border px-4 py-3" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
                  <div>
                    <p className="font-medium">{p.title}</p>
                    <p className="mt-1 text-xs" style={{ color: "var(--fg-muted)" }}>{p.topicSlugs.slice(0,2).join(", ")}</p>
                  </div>
                  <span className="rounded-full px-2.5 py-1 text-xs font-medium" style={{ background: p.difficulty === "Easy" ? "#dcfce7" : p.difficulty === "Medium" ? "#fef3c7" : "#fee2e2", color: p.difficulty === "Easy" ? "#166534" : p.difficulty === "Medium" ? "#92400e" : "#991b1b" }}>{p.difficulty}</span>
                </Link>
              ))}
            </div>
            <Link to="/problems" className="mt-5 inline-flex items-center gap-1 text-sm font-medium" style={{ color: "var(--primary)" }}>Browse all problems <ArrowRight size={14} /></Link>
          </div>
          <div className="rounded-3xl border p-6" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
            <p className="text-sm font-semibold" style={{ color: "var(--primary)" }}>Why learn DSA?</p>
            <h3 className="mt-2 text-2xl font-bold">Skills that transfer everywhere</h3>
            <div className="mt-6 space-y-4">
              {[
                ["Solve problems systematically", "DSA teaches you to break big problems into smaller, logical steps."],
                ["Write efficient code", "You'll understand trade-offs and choose the right approach for the data size."],
                ["Do better in interviews", "Most technical interviews test DSA patterns and problem-solving."],
                ["Build stronger fundamentals", "Databases, compilers, networks, and apps all rely on these ideas."],
              ].map(([title, desc]) => (
                <div key={title} className="flex gap-3">
                  <CheckCircle2 size={18} style={{ color: "var(--primary)", marginTop: 2 }} />
                  <div>
                    <p className="font-medium">{title}</p>
                    <p className="mt-1 text-sm leading-6" style={{ color: "var(--fg-muted)" }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-2xl p-4" style={{ background: "var(--primary-soft)" }}>
              <div className="flex items-center gap-2 font-medium" style={{ color: "var(--primary)" }}><LineChart size={18} /> Your progress</div>
              <p className="mt-2 text-sm" style={{ color: "var(--fg-muted)" }}>You've solved {solved} problem{solved === 1 ? "" : "s"}. Progress is saved locally in your browser.</p>
              <Link to="/dashboard" className="mt-3 inline-flex text-sm font-medium" style={{ color: "var(--primary)" }}>Open dashboard →</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
