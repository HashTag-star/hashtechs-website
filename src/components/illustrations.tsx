import { Check, CircleDot, Wifi, WifiOff } from "lucide-react"
import type { ReactNode } from "react"

// Small interface sketches that stand in for photos in "Design for real conditions".
// Decorative only: icons and blank bars, no words, so no copy is added to the live site's text.
function Frame({ children }: { children: ReactNode }) {
  return (
    <div aria-hidden className="relative border-b border-hairline bg-grey/70 p-5">
      <div className="mx-auto mt-4 max-w-[15rem] rounded-lg border border-hairline bg-white p-3 shadow-sm">{children}</div>
    </div>
  )
}
const Bar = ({ w, className = "bg-current/25" }: { w: string; className?: string }) => <span className={`block h-1.5 rounded-full ${className}`} style={{ width: w }} />
const Row = ({ icon, w, tone }: { icon: ReactNode; w: string; tone: string }) => (
  <div className={`flex items-center gap-2 rounded-md px-2 py-2 ${tone}`}>{icon}<Bar w={w} /></div>
)

export function NetworkSketch() {
  return (
    <Frame>
      <div className="space-y-1.5">
        <Row icon={<Wifi className="size-3.5" />} w="40%" tone="bg-brand/8 text-brand" />
        <Row icon={<WifiOff className="size-3.5" />} w="70%" tone="bg-grey text-charcoal" />
        <Row icon={<Check className="size-3.5" />} w="85%" tone="bg-brand/8 text-brand" />
      </div>
    </Frame>
  )
}

export function PaymentSketch() {
  const widths = ["70%", "40%", "80%"]
  return (
    <Frame>
      <ol className="space-y-2.5">
        {widths.map((w, i) => (
          <li key={i} className="flex items-center gap-2 text-charcoal">
            <span className={`grid size-5 shrink-0 place-items-center rounded-full ${i < 2 ? "bg-brand text-white" : "border border-gold"}`}>{i < 2 && <Check className="size-3" />}</span>
            <Bar w={w} className={i < 2 ? "bg-charcoal/25" : "bg-charcoal/45"} />
          </li>
        ))}
      </ol>
    </Frame>
  )
}

export function WorkSketch() {
  const tones = ["bg-slate/30", "bg-gold/60", "bg-brand/50"]
  return (
    <Frame>
      <div className="space-y-1.5">
        {tones.map((tone, i) => (
          <div key={i} className="flex items-center justify-between gap-2 border-b border-hairline pb-2 last:border-0">
            <span className="flex flex-1 items-center gap-2 text-slate"><CircleDot className="size-3.5" /><Bar w={["50%", "65%", "40%"][i]} className="bg-charcoal/20" /></span>
            <span className={`block h-4 w-14 rounded-full ${tone}`} />
          </div>
        ))}
      </div>
    </Frame>
  )
}
