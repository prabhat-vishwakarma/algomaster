import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Lightbulb, RotateCcw, CheckCircle2, XCircle, ArrowUp, ArrowDown } from "lucide-react";
import { GAMES_META, type GameId } from "../../data/games/types";
import { challengesForGame, type Challenge } from "../../data/games/challenges";
import { CodeBlock } from "../../components/code/CodeBlock";
import { useProgress } from "../../hooks/useProgress";
import { CodeComparison } from "../../components/code/CodeComparison";
import { codeSamplesByGame } from "../../data/games/codeSamples";

function languageToCodeLang(lang?: string) {
  const map: Record<string, string> = { cpp: "cpp", python: "python", java: "java", javascript: "javascript", c: "c", csharp: "csharp" };
  return lang ? (map[lang] ?? "text") : "text";
}

function isArrange(c: Challenge): c is Extract<Challenge, { kind: "arrange" }> {
  return c.kind === "arrange";
}

export default function GamePlayPage() {
  const { gameId } = useParams();
  const meta = GAMES_META.find((g) => g.id === gameId);
  const { progress, recordGameAttempt, completeGameChallenge } = useProgress();

  const questions = useMemo<Challenge[]>(() => {
    if (!gameId) return [];
    return challengesForGame(gameId as GameId);
  }, [gameId]);

  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [order, setOrder] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [hintCount, setHintCount] = useState(0);

  if (!meta) {
    return (
      <div className="container-page py-10">
        <p className="text-sm" style={{ color: "var(--fg-muted)" }}>Game not found.</p>
        <Link to="/games" className="mt-4 inline-block underline">Back to Code Games</Link>
      </div>
    );
  }

  const q = questions[idx];
  if (!q) {
    return (
      <div className="container-page py-10">
        <Link to="/games" className="inline-flex items-center gap-2 text-sm" style={{ color: "var(--fg-muted)" }}>
          <ArrowLeft size={16} /> Back to Code Games
        </Link>
        <h1 className="mt-4 text-3xl font-bold">{meta.title}</h1>
        <p className="mt-3 text-base" style={{ color: "var(--fg-muted)" }}>{meta.description}</p>
        <div className="mt-8 rounded-2xl border p-6" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
          <p className="font-semibold">Coming soon</p>
          <p className="mt-2 text-sm" style={{ color: "var(--fg-muted)" }}>No challenges are available for this game yet. Try another game from Code Games.</p>
        </div>
      </div>
    );
  }

  const isArrangeQ = isArrange(q);
  const correct = submitted && (isArrangeQ ? order.join(",") === q.correctOrder.join(",") : selected === q.correctIndex);
  const completed = (progress.gameCompletedIds ?? []).includes(q.id);
  const xpEarned = 10 + Math.max(0, 4 - Math.min(hintCount, 4)) * 2;

  const handleSubmit = () => {
    if (submitted) return;
    const ok = isArrangeQ ? order.length === q.items.length && order.join(",") === q.correctOrder.join(",") : selected === q.correctIndex;
    if (!ok && !isArrangeQ && selected === null) return;
    if (!ok && isArrangeQ && order.length !== q.items.length) return;
    setSubmitted(true);
    recordGameAttempt(q.id);
    if (ok) completeGameChallenge(q.id, xpEarned);
  };

  const handleNext = () => {
    setIdx((i) => (i + 1) % questions.length);
    setSelected(null);
    setOrder([]);
    setSubmitted(false);
    setHintCount(0);
  };

  const handleReset = () => {
    setSelected(null);
    setOrder([]);
    setSubmitted(false);
    setHintCount(0);
  };

  const move = (pos: number, dir: -1 | 1) => {
    const next = [...order];
    const target = pos + dir;
    if (target < 0 || target >= next.length) return;
    [next[pos], next[target]] = [next[target], next[pos]];
    setOrder(next);
  };

  return (
    <div className="container-page py-8">
      <Link to="/games" className="inline-flex items-center gap-2 text-sm" style={{ color: "var(--fg-muted)" }}>
        <ArrowLeft size={16} /> Back to Code Games
      </Link>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--fg-muted)" }}>{meta.title}</p>
          <h1 className="mt-1 text-2xl font-bold sm:text-3xl">{q.title}</h1>
          <p className="mt-2 text-sm" style={{ color: "var(--fg-muted)" }}>
            Difficulty: Level {q.difficulty}{!isArrangeQ && q.language ? ` · Language: ${q.language.toUpperCase()}` : ""}
          </p>
        </div>
        <div className="text-sm" style={{ color: "var(--fg-muted)" }}>
          Challenge {idx + 1} / {questions.length} {completed && <span className="ml-2 font-medium" style={{ color: "var(--fg)" }}>✓ Completed</span>}
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="rounded-2xl border p-5" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
          <p className="text-sm font-semibold">{q.prompt}</p>

          {!isArrangeQ && q.code && (
            <div className="mt-3">
              <CodeBlock code={q.code} language={languageToCodeLang(q.language)} />
            </div>
          )}

          {isArrangeQ ? (
            <div className="mt-5 space-y-2">
              {order.length === 0 && (
                <button onClick={() => setOrder(q.items.map((_, i) => i).sort(() => Math.random() - 0.5))} className="rounded-xl border px-4 py-2 text-sm" style={{ borderColor: "var(--border)" }}>
                  Shuffle steps
                </button>
              )}
              {order.map((itemIdx, pos) => (
                <div key={itemIdx} className="flex items-center gap-3 rounded-xl border px-4 py-3" style={{ borderColor: "var(--border)", background: "var(--bg)" }}>
                  <span className="w-6 text-sm font-semibold" style={{ color: "var(--fg-muted)" }}>{pos + 1}</span>
                  <span className="flex-1 text-sm">{q.items[itemIdx]}</span>
                  <button onClick={() => move(pos, -1)} disabled={submitted} aria-label={`Move step ${pos + 1} up`} className="rounded-md border p-1.5 disabled:opacity-40" style={{ borderColor: "var(--border)" }}><ArrowUp size={14} /></button>
                  <button onClick={() => move(pos, 1)} disabled={submitted} aria-label={`Move step ${pos + 1} down`} className="rounded-md border p-1.5 disabled:opacity-40" style={{ borderColor: "var(--border)" }}><ArrowDown size={14} /></button>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-5 space-y-2">
              {q.options.map((opt, i) => (
                <label
                  key={i}
                  className="flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm"
                  style={{
                    borderColor: submitted
                      ? i === q.correctIndex ? "var(--fg)" : selected === i ? "var(--fg-muted)" : "var(--border)"
                      : selected === i ? "var(--fg)" : "var(--border)",
                    background: submitted && i === q.correctIndex ? "var(--primary-soft)" : "var(--bg)",
                  }}
                >
                  <input type="radio" name="game-option" checked={selected === i} onChange={() => !submitted && setSelected(i)} disabled={submitted} />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={handleSubmit} disabled={submitted || (!isArrangeQ && selected === null) || (isArrangeQ && order.length !== q.items.length)} className="rounded-xl px-4 py-2 text-sm font-semibold disabled:opacity-50" style={{ background: "var(--primary)", color: "var(--bg-elevated)" }}>
              Submit answer
            </button>
            <button onClick={handleReset} className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm" style={{ borderColor: "var(--border)" }}>
              <RotateCcw size={16} /> Reset
            </button>
            {submitted && <button onClick={handleNext} className="rounded-xl border px-4 py-2 text-sm font-medium" style={{ borderColor: "var(--border)" }}>Next challenge</button>}
          </div>

          {submitted && (
            <div className="mt-6 rounded-xl border p-4" style={{ borderColor: "var(--border)", background: "var(--bg-muted)" }}>
              <div className="flex items-center gap-2 font-semibold">
                {correct ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
                {correct ? "Correct!" : "Not quite."}
              </div>
              <p className="mt-2 text-sm leading-6">{q.explanation}</p>
              {q.relatedTopicSlug && <p className="mt-3 text-sm"><Link to={`/topics/${q.relatedTopicSlug}`} className="underline">Review related topic</Link></p>}
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border p-5" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
            <p className="text-sm font-semibold">Hints</p>
            <button onClick={() => setHintCount((c) => Math.min(c + 1, q.hints.length))} disabled={hintCount >= q.hints.length} className="mt-3 inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm disabled:opacity-50" style={{ borderColor: "var(--border)" }}>
              <Lightbulb size={16} /> Reveal hint ({hintCount}/{q.hints.length})
            </button>
            {hintCount > 0 && (
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm" style={{ color: "var(--fg-muted)" }}>
                {q.hints.slice(0, hintCount).map((h, i) => <li key={i}>{h}</li>)}
              </ul>
            )}
          </div>
          {submitted && (
            <div className="rounded-2xl border p-5" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
              <p className="text-sm font-semibold">Step-by-step</p>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm" style={{ color: "var(--fg-muted)" }}>
                {q.steps.map((s, i) => <li key={i}>{s}</li>)}
              </ol>
            </div>
          )}
          <div className="rounded-2xl border p-5" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
            <p className="text-sm font-semibold">XP (this attempt)</p>
            <p className="mt-2 text-2xl font-bold">{xpEarned}</p>
            <p className="mt-1 text-xs" style={{ color: "var(--fg-muted)" }}>Fewer hints used = more XP on first correct completion.</p>
          </div>
        </div>
      </div>

      {codeSamplesByGame[gameId as GameId] && (
        <div className="mt-8">
          <h2 className="text-lg font-semibold">Learn the concept in code</h2>
          <p className="mt-1 text-sm" style={{ color: "var(--fg-muted)" }}>Reference implementations in six languages.</p>
          <div className="mt-4 overflow-x-auto">
            <CodeComparison
              title={`${meta.title} in 6 languages`}
              samples={codeSamplesByGame[gameId as GameId]!}
              timeComplexity="Varies by challenge"
              spaceComplexity="Varies by challenge"
            />
          </div>
        </div>
      )}
    </div>
  );
}
