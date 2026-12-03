import { motion, useReducedMotion } from "motion/react"
import { cn } from "@/lib/utils"

const nodes = [
  { x: 240, y: 70, label: "Customers" },
  { x: 410, y: 330, label: "Everyday work" },
  { x: 70, y: 330, label: "Reliable systems" },
]

/** Hairline system map: useful software at the centre, three things around it. `active` highlights one node. */
export function SystemMap({ active }: { active: number }) {
  const reduce = useReducedMotion()
  return (
    <svg viewBox="0 0 480 420" className="h-auto w-full" role="img" aria-label="Diagram: useful software at the centre, connected to customers, everyday work and reliable systems.">
      <defs>
        <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="rgba(255,255,255,0.08)" /></pattern>
      </defs>
      <rect width="480" height="420" fill="url(#dots)" />
      {nodes.map((n, i) => (
        <motion.line key={`l${i}`} x1="240" y1="220" x2={n.x} y2={n.y}
          stroke={i === active ? "#d4a017" : "rgba(255,255,255,0.22)"} strokeWidth={i === active ? 1.5 : 1} strokeDasharray={i === active ? "0" : "4 4"}
          initial={{ pathLength: reduce ? 1 : 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.15 * i }} />
      ))}
      {/* Centre */}
      <rect x="170" y="186" width="140" height="68" rx="10" fill="#1a3a6b" stroke="rgba(255,255,255,0.25)" />
      <text x="240" y="216" textAnchor="middle" className="fill-white font-mono text-[10px] uppercase tracking-[0.12em]">At the centre</text>
      <text x="240" y="236" textAnchor="middle" className="fill-white text-[15px] font-semibold">Useful software</text>
      {nodes.map((n, i) => (
        <g key={n.label}>
          <motion.rect x={n.x - 68} y={n.y - 22} width="136" height="44" rx="22"
            fill={i === active ? "rgba(212,160,23,0.14)" : "#1a1a1a"} stroke={i === active ? "#d4a017" : "rgba(255,255,255,0.22)"}
            animate={{ scale: i === active && !reduce ? 1.04 : 1 }} style={{ transformOrigin: `${n.x}px ${n.y}px` }} transition={{ duration: 0.3 }} />
          <text x={n.x} y={n.y + 5} textAnchor="middle" className={cn("text-[13px] font-medium", i === active ? "fill-white" : "fill-white/70")}>{n.label}</text>
        </g>
      ))}
    </svg>
  )
}
