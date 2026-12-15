import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { visualizersBySlug } from "../../visualizers/registry";
import { VisualizerFrame } from "../../components/visualizers/VisualizerFrame";
import type { VisualizerStep } from "../../types";

function ArrayView({ step }: { step: VisualizerStep }) {
  const arr = step.array ?? [];
  const max = Math.max(1, ...arr.map((n) => Math.abs(n)));
  return (
    <div>
      <div className="flex min-h-[220px] items-end gap-2">
        {arr.map((v, i) => {
          const active = step.activeIndices?.includes(i);
          const compared = step.comparedIndices?.includes(i);
          const sorted = step.sortedIndices?.includes(i);
          const color = active ? "var(--primary)" : compared ? "#f59e0b" : sorted ? "#22c55e" : "color-mix(in srgb, var(--primary) 25%, var(--bg-muted))";
          return (
            <div key={i} className="flex flex-1 flex-col items-center gap-2">
              <div className="text-xs font-mono" style={{ color: "var(--fg-muted)" }}>{v}</div>
              <div className="w-full rounded-t-md transition-all" style={{ height: `${Math.max(20, (Math.abs(v) / max) * 160)}px`, background: color }} />
              <div className="text-[10px]" style={{ color: "var(--fg-muted)" }}>{i}</div>
            </div>
          );
        })}
      </div>
      {step.pointers && (
        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          {Object.entries(step.pointers).map(([k, v]) => (
            <span key={k} className="rounded-full border px-2 py-1 font-mono" style={{ borderColor: "var(--border)" }}>{k}: {v}</span>
          ))}
        </div>
      )}
    </div>
  );
}

function StructureView({ step }: { step: VisualizerStep }) {
  const values = step.structureValues ?? [];
  return (
    <div>
      <p className="mb-3 text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--fg-muted)" }}>{step.structureLabel ?? "Structure"}</p>
      <div className="flex min-h-[120px] flex-wrap items-end gap-2">
        {values.length === 0 && <p className="text-sm" style={{ color: "var(--fg-muted)" }}>Empty</p>}
        {values.map((v, i) => {
          const active = step.activeIndices?.includes(i);
          return (
            <div key={`${i}-${String(v)}`} className="flex min-w-[56px] flex-col items-center rounded-xl border px-3 py-3" style={{ borderColor: active ? "var(--primary)" : "var(--border)", background: active ? "var(--primary-soft)" : "var(--bg-elevated)" }}>
              <span className="font-mono text-sm">{String(v)}</span>
              <span className="mt-1 text-[10px]" style={{ color: "var(--fg-muted)" }}>{i}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function GraphView({ step }: { step: VisualizerStep }) {
  const nodes = step.nodes ?? [];
  const edges = step.edges ?? [];
  const visited = new Set(step.visitedNodeIds ?? []);
  const active = new Set(step.activeNodeIds ?? []);
  const pathEdges = new Set(edges.filter((e) => e.state === "path").map((e) => `${e.from}-${e.to}`));
  return (
    <svg viewBox="0 0 360 280" className="w-full max-w-[520px]">
      {edges.map((e, i) => {
        const a = nodes.find((n) => n.id === e.from);
        const b = nodes.find((n) => n.id === e.to);
        if (!a || !b) return null;
        const onPath = pathEdges.has(`${e.from}-${e.to}`) || pathEdges.has(`${e.to}-${e.from}`);
        return (
          <g key={i}>
            <line
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke={onPath ? "var(--primary)" : e.state === "active" ? "#f59e0b" : "var(--border)"}
              strokeWidth={onPath ? 3 : 2}
              strokeDasharray={e.directed ? "6 4" : undefined}
            />
            {e.label !== undefined && (
              <text
                x={(a.x + b.x) / 2}
                y={(a.y + b.y) / 2 - 6}
                textAnchor="middle"
                fontSize="11"
                fill="var(--fg-muted)"
                fontFamily="ui-monospace, monospace"
              >
                {e.label}
              </text>
            )}
          </g>
        );
      })}
      {nodes.map((n) => {
        const isActive = active.has(n.id) || n.state === "active" || n.state === "frontier";
        const isVisited = visited.has(n.id) || n.state === "visited" || n.state === "path" || n.state === "found";
        const fill = isActive ? "var(--primary)" : isVisited ? "color-mix(in srgb, var(--primary) 25%, var(--bg-elevated))" : "var(--bg-elevated)";
        const stroke = isActive || isVisited ? "var(--primary)" : "var(--border)";
        const text = isActive ? "white" : "var(--fg)";
        return (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r="22" fill={fill} stroke={stroke} strokeWidth="2" />
            <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize="13" fill={text} fontFamily="ui-monospace, monospace">{n.label}</text>
          </g>
        );
      })}
    </svg>
  );
}

function GridView({ step }: { step: VisualizerStep }) {
  const grid = step.grid ?? [];
  const highlighted = new Set((step.highlightedCells ?? []).map(([r, c]) => `${r}-${c}`));
  return (
    <div className="overflow-x-auto">
      <table className="border-collapse font-mono text-sm">
        <tbody>
          {grid.map((row, r) => (
            <tr key={r}>
              {row.map((cell, c) => {
                const isActive = step.activeCell?.[0] === r && step.activeCell?.[1] === c;
                const isHighlighted = highlighted.has(`${r}-${c}`);
                return (
                  <td
                    key={c}
                    className="h-11 w-11 border text-center"
                    style={{
                      borderColor: "var(--border)",
                      background: isActive ? "var(--primary)" : isHighlighted ? "var(--primary-soft)" : "var(--bg-elevated)",
                      color: isActive ? "white" : "var(--fg)",
                    }}
                  >
                    {String(cell)}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function StepView({ step }: { step: VisualizerStep }) {
  if (step.nodes && step.nodes.length > 0) return <GraphView step={step} />;
  if (step.grid && step.grid.length > 0) return <GridView step={step} />;
  if (step.structureValues) return <StructureView step={step} />;
  return <ArrayView step={step} />;
}

export default function VisualizerDetailPage() {
  const { slug } = useParams();
  const viz = slug ? visualizersBySlug[slug] : undefined;
  const steps = useMemo(() => (viz ? viz.generateSteps(viz.defaultInput) : []), [viz]);

  if (!viz) {
    return <div className="container-page py-16"><h1 className="text-2xl font-bold">Visualizer not found</h1><Link to="/visualizers" className="mt-4 inline-flex items-center gap-2 text-sm" style={{ color: "var(--primary)" }}><ArrowLeft size={14} />Back</Link></div>;
  }

  return (
    <div className="container-page py-10">
      <Link to="/visualizers" className="inline-flex items-center gap-2 text-sm" style={{ color: "var(--primary)" }}><ArrowLeft size={14} />All visualizers</Link>
      <div className="mt-4 max-w-3xl">
        <p className="text-sm font-semibold" style={{ color: "var(--primary)" }}>{viz.category}</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight">{viz.title}</h1>
        <p className="mt-4 text-base leading-8" style={{ color: "var(--fg-muted)" }}>{viz.summary}</p>
        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          <span className="rounded-full border px-3 py-1" style={{ borderColor: "var(--border)" }}>Time: <span className="font-mono">{viz.complexity.time}</span></span>
          <span className="rounded-full border px-3 py-1" style={{ borderColor: "var(--border)" }}>Space: <span className="font-mono">{viz.complexity.space}</span></span>
        </div>
      </div>
      <div className="mt-8">
        <VisualizerFrame title={viz.title} description="Use the controls to step through the algorithm." steps={steps} render={(step) => <StepView step={step} />} />
      </div>
    </div>
  );
}
