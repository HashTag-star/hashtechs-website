import { Check, Copy } from "lucide-react"
import { useState, type ReactNode } from "react"
import { cn } from "@/lib/utils"

// Tiny highlighter for the few TypeScript/text snippets on the page. Colours are tints of the brand blue and gold.
function highlight(line: string): ReactNode[] {
  const out: ReactNode[] = []
  const re = /(\/\/.*$)|("[^"]*"|`[^`]*`)|\b(export|const|type|return|function|import|from)\b|(\b\d+\b)/g
  let last = 0, m: RegExpExecArray | null, k = 0
  while ((m = re.exec(line))) {
    if (m.index > last) out.push(line.slice(last, m.index))
    const cls = m[1] ? "text-white/45 italic" : m[2] ? "text-[#e9c766]" : m[3] ? "text-[#8fb0e6]" : "text-[#e9c766]"
    out.push(<span key={k++} className={cls}>{m[0]}</span>)
    last = m.index + m[0].length
  }
  if (last < line.length) out.push(line.slice(last))
  return out
}

export type CodeFile = { name: string; code: string; lang?: "ts" | "text" }

/** Supabase-style code window: file tabs, line numbers, copy button. */
export function CodeBlock({ files, className, label, live = false }: { files: CodeFile[]; className?: string; label?: string; live?: boolean }) {
  const [i, setI] = useState(0)
  const [copied, setCopied] = useState(false)
  const f = files[i]
  const copy = async () => {
    try { await navigator.clipboard.writeText(f.code); setCopied(true); setTimeout(() => setCopied(false), 1500) } catch { /* clipboard blocked */ }
  }
  return (
    <figure className={cn("overflow-hidden rounded-xl border border-white/10 bg-charcoal text-[0.8rem] text-white/85 shadow-[0_24px_60px_-30px_rgba(26,58,107,0.55)]", className)}>
      <figcaption className="flex items-center justify-between gap-2 border-b border-white/10 bg-white/[0.03] pr-2">
        <div role="tablist" aria-label={label ?? "Files"} className="flex min-w-0 overflow-x-auto">
          {files.map((x, k) => (
            <button key={x.name} role="tab" type="button" aria-selected={k === i} onClick={() => setI(k)}
              className={cn("whitespace-nowrap border-r border-white/10 px-4 py-2.5 font-mono text-[0.75rem] transition-colors",
                k === i ? "bg-charcoal text-white shadow-[inset_0_-1px_0_#d4a017]" : "text-white/55 hover:text-white")}>{x.name}</button>
          ))}
        </div>
        <button type="button" onClick={copy} aria-label={copied ? "Copied" : `Copy ${f.name}`} className="grid size-8 shrink-0 place-items-center rounded-md text-white/60 hover:bg-white/10 hover:text-white">
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
        </button>
      </figcaption>
      <pre className="overflow-x-auto py-4 font-mono leading-6" aria-live={live ? "polite" : undefined} tabIndex={0}>
        <code>
          {f.code.split("\n").map((line, n) => (
            <span key={n} className="flex">
              <span aria-hidden className="w-10 shrink-0 select-none pr-4 text-right text-white/25">{n + 1}</span>
              <span className="whitespace-pre-wrap break-words pr-4">{f.lang === "text" ? line || " " : highlight(line)}</span>
            </span>
          ))}
        </code>
      </pre>
    </figure>
  )
}

/** Wordless code-window sketch (Supabase-style frame, blank lines of "code"). Decorative: adds no text to the page. */
export function CodeSketch({ className }: { className?: string }) {
  const lines: [number, number, string][] = [[0, 55, "bg-white/25"], [0, 38, "bg-[#8fb0e6]/70"], [1, 72, "bg-[#e9c766]/70"], [1, 64, "bg-[#e9c766]/70"], [1, 58, "bg-[#e9c766]/70"], [0, 8, "bg-white/40"], [0, 0, ""], [0, 46, "bg-[#8fb0e6]/70"], [1, 80, "bg-white/35"], [1, 66, "bg-white/35"], [0, 8, "bg-white/40"]]
  return (
    <figure aria-hidden className={cn("overflow-hidden rounded-xl border border-white/10 bg-charcoal shadow-[0_24px_60px_-30px_rgba(26,58,107,0.55)]", className)}>
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.03] px-4 py-3">
        {[0, 1, 2].map((k) => <span key={k} className="size-2.5 rounded-full bg-white/20" />)}
        <span className="ml-3 h-1.5 w-20 rounded-full bg-white/25 shadow-[0_6px_0_-4px_#d4a017]" />
      </div>
      <div className="space-y-3 py-5">
        {lines.map(([indent, w, tone], n) => (
          <div key={n} className="flex items-center">
            <span className="w-10 shrink-0 pr-4"><span className="ml-auto block h-1.5 w-2.5 rounded-full bg-white/15" /></span>
            <span className={cn("block h-1.5 rounded-full", tone)} style={{ width: `${w * 0.8}%`, marginLeft: indent * 20 }} />
          </div>
        ))}
      </div>
    </figure>
  )
}
