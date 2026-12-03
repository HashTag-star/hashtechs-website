import { motion, useReducedMotion } from "motion/react"
import type { ReactNode } from "react"

/** Restrained entrance: short fade and 12px rise, once. Nothing moves under reduced motion. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.div className={className}
      initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 12 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1], delay }}>
      {children}
    </motion.div>
  )
}

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return <p className={"mono-label " + (dark ? "text-gold" : "text-brand")}>{children}</p>
}

/** Small "+" marks at a cell's corners, as on Vercel's grid. */
export function Corners({ dark = false }: { dark?: boolean }) {
  const c = dark ? "text-white/30" : "text-slate/40"
  const pos = ["-left-[5px] -top-[5px]", "-right-[5px] -top-[5px]", "-left-[5px] -bottom-[5px]", "-right-[5px] -bottom-[5px]"]
  return (
    <>
      {pos.map((p) => (
        <svg key={p} aria-hidden viewBox="0 0 10 10" className={`pointer-events-none absolute size-[10px] ${p} ${c}`}>
          <path d="M5 0v10M0 5h10" stroke="currentColor" strokeWidth="1" />
        </svg>
      ))}
    </>
  )
}
