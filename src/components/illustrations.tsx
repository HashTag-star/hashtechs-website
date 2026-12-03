import { Check, CircleDot, Wifi, WifiOff } from "lucide-react"
import type { ReactNode } from "react"

// Small interface sketches that stand in for photos in "Design for real conditions".
// They show design patterns, not a real product, and are marked "Illustration".
function Frame({ children }: { children: ReactNode }) {
  return (
    <div aria-hidden className="relative border-b border-hairline bg-grey/70 p-5">
      <span className="mono-label absolute right-3 top-3 text-[0.65rem] text-slate">Illustration</span>
      <div className="mx-auto mt-4 max-w-[15rem] rounded-lg border border-hairline bg-white p-3 text-[0.75rem] shadow-sm">{children}</div>
    </div>
  )
}
const Row = ({ icon, text, tone }: { icon: ReactNode; text: string; tone: string }) => (
  <div className={`flex items-center gap-2 rounded-md px-2 py-1.5 ${tone}`}>{icon}<span>{text}</span></div>
)

export function NetworkSketch() {
  return (
    <Frame>
      <div className="space-y-1.5">
        <Row icon={<Wifi className="size-3.5" />} text="Online" tone="bg-brand/8 text-brand" />
        <Row icon={<WifiOff className="size-3.5" />} text="Offline · your progress is kept" tone="bg-grey text-charcoal" />
        <Row icon={<Check className="size-3.5" />} text="Back online · picked up where you left off" tone="bg-brand/8 text-brand" />
      </div>
    </Frame>
  )
}

export function PaymentSketch() {
  const steps = ["Choose how to pay", "Confirm", "Confirmation received"]
  return (
    <Frame>
      <ol className="space-y-2">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center gap-2">
            <span className={`grid size-5 place-items-center rounded-full text-[0.65rem] font-semibold ${i < 2 ? "bg-brand text-white" : "border border-gold text-charcoal"}`}>{i < 2 ? <Check className="size-3" /> : 3}</span>
            <span className={i < 2 ? "text-charcoal" : "font-medium text-charcoal"}>{s}</span>
          </li>
        ))}
      </ol>
    </Frame>
  )
}

export function WorkSketch() {
  const rows: [string, string][] = [["Received", "bg-grey text-slate"], ["In progress", "bg-gold/20 text-charcoal"], ["Handed over", "bg-brand/8 text-brand"]]
  return (
    <Frame>
      <div className="space-y-1.5">
        {rows.map(([t, tone], i) => (
          <div key={t} className="flex items-center justify-between gap-2 border-b border-hairline pb-1.5 last:border-0">
            <span className="flex items-center gap-2 text-charcoal"><CircleDot className="size-3.5 text-slate" />Step {i + 1}</span>
            <span className={`rounded-full px-2 py-0.5 text-[0.7rem] font-medium ${tone}`}>{t}</span>
          </div>
        ))}
      </div>
    </Frame>
  )
}
