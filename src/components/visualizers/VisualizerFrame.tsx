import { useEffect, useMemo, useState } from "react";
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from "lucide-react";
import type { VisualizerStep } from "../../types";

interface Props {
  title: string;
  description?: string;
  steps: VisualizerStep[];
  render: (step: VisualizerStep, index: number) => React.ReactNode;
  code?: string;
}

export function VisualizerFrame({ title, description, steps, render, code }: Props) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(700);

  const safeSteps = steps.length > 0 ? steps : [{ id: "empty", description: "No steps." }];
  const step = safeSteps[Math.min(index, safeSteps.length - 1)];

  useEffect(() => {
    setIndex(0);
    setPlaying(false);
  }, [steps]);

  useEffect(() => {
    if (!playing) return;
    if (index >= safeSteps.length - 1) {
      setPlaying(false);
      return;
    }
    const t = window.setTimeout(() => setIndex((i) => Math.min(i + 1, safeSteps.length - 1)), speed);
    return () => window.clearTimeout(t);
  }, [playing, index, safeSteps.length, speed]);

  const progress = useMemo(() => ((index + 1) / safeSteps.length) * 100, [index, safeSteps.length]);

  return (
    <div className="rounded-2xl border" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
      <div className="border-b px-4 py-4 sm:px-5" style={{ borderColor: "var(--border)" }}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold">{title}</h3>
            {description && <p className="mt-1 text-sm" style={{ color: "var(--fg-muted)" }}>{description}</p>}
          </div>
          <div className="text-xs" style={{ color: "var(--fg-muted)" }}>
            Step {index + 1} / {safeSteps.length}
          </div>
        </div>
      </div>

      <div className="grid gap-0 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="p-4 sm:p-5">
          <div className="rounded-xl border p-4" style={{ borderColor: "var(--border)", background: "var(--bg)" }}>
            {render(step, index)}
          </div>

          <div className="mt-4">
            <div className="h-2 overflow-hidden rounded-full" style={{ background: "var(--bg-muted)" }}>
              <div className="h-full rounded-full" style={{ width: `${progress}%`, background: "var(--primary)" }} />
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm" style={{ borderColor: "var(--border)" }} onClick={() => { setPlaying(false); setIndex(0); }}><RotateCcw size={15} />Reset</button>
              <button className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm" style={{ borderColor: "var(--border)" }} onClick={() => { setPlaying(false); setIndex((i) => Math.max(0, i - 1)); }}><SkipBack size={15} />Prev</button>
              <button className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-white" style={{ background: "var(--primary)" }} onClick={() => setPlaying((p) => !p)}>
                {playing ? <Pause size={15} /> : <Play size={15} />}{playing ? "Pause" : "Play"}
              </button>
              <button className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm" style={{ borderColor: "var(--border)" }} onClick={() => { setPlaying(false); setIndex((i) => Math.min(safeSteps.length - 1, i + 1)); }}><SkipForward size={15} />Next</button>
              <label className="ml-auto flex items-center gap-2 text-sm" style={{ color: "var(--fg-muted)" }}>
                Speed
                <input type="range" min={150} max={1400} step={50} value={1550 - speed} onChange={(e) => setSpeed(1550 - Number(e.target.value))} />
              </label>
            </div>
          </div>
        </div>

        <div className="border-t p-4 sm:p-5 lg:border-l lg:border-t-0" style={{ borderColor: "var(--border)" }}>
          <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--fg-muted)" }}>Current step</p>
          <p className="mt-2 text-sm leading-6">{step.description}</p>
          {step.message && <p className="mt-3 rounded-lg p-3 text-sm" style={{ background: "var(--bg-muted)", color: "var(--fg-muted)" }}>{step.message}</p>}
          {step.metrics && (
            <div className="mt-4">
              <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--fg-muted)" }}>Metrics</p>
              <div className="mt-2 space-y-1 text-sm">
                {Object.entries(step.metrics).map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-3"><span style={{ color: "var(--fg-muted)" }}>{k}</span><span className="font-mono">{String(v)}</span></div>
                ))}
              </div>
            </div>
          )}
          {code && (
            <details className="mt-4">
              <summary className="cursor-pointer text-sm font-medium" style={{ color: "var(--primary)" }}>Show C++ reference</summary>
              <pre className="mt-2 overflow-x-auto rounded-lg p-3 text-[11px] leading-5" style={{ background: "var(--code-bg)", color: "var(--fg-muted)" }}><code>{code}</code></pre>
            </details>
          )}
        </div>
      </div>
    </div>
  );
}
