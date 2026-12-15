import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CodeBlock({ code, language = "cpp", title }: { code: string; language?: string; title?: string }) {
  const [copied, setCopied] = useState(false);
  const onCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <div className="overflow-hidden rounded-xl border" style={{ borderColor: "var(--border)", background: "var(--code-bg)" }}>
      <div className="flex items-center justify-between gap-3 border-b px-4 py-2 text-xs" style={{ borderColor: "var(--border)", color: "var(--fg-muted)" }}>
        <span className="font-mono">{title ?? language}</span>
        <button onClick={onCopy} className="inline-flex items-center gap-1 rounded-md px-2 py-1 hover:opacity-80" aria-label="Copy code">
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-[13px] leading-6" style={{ color: "var(--fg)" }}>
        <code>{code}</code>
      </pre>
    </div>
  );
}
