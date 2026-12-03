import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react"
import { ArrowRight, Info, Menu, X } from "lucide-react"
import { useState } from "react"
import { FOOTER, NAV, PREVIEW_BANNER } from "@/data/content"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

/** The real logo file, unchanged (no stretch, recolour or effects). Kept at its own 260:64 ratio. */
export function Logo({ className, height = 30 }: { className?: string; height?: number }) {
  return <img src="/hashtechs-logo.svg" alt="Hashtechs" width={Math.round((height * 260) / 64)} height={height} className={cn("block", className)} />
}

export function PreviewBanner() {
  return (
    <div role="note" className="border-b border-hairline bg-grey">
      <div className="mx-auto flex max-w-6xl items-start gap-2 px-5 py-2 text-[0.8rem] text-charcoal sm:items-center">
        <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-brand sm:mt-0" />
        <p><strong>{PREVIEW_BANNER.strong}</strong> {PREVIEW_BANNER.text}</p>
      </div>
    </div>
  )
}

export function Header() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 8))
  return (
    <header className={cn("sticky top-0 z-40 border-b bg-white/85 backdrop-blur-md transition-colors", scrolled ? "border-hairline" : "border-transparent")}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-gold focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-charcoal">Skip to content</a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        {/* Clear space around the logo: at least the height of the "H". */}
        <a href="/" aria-label="Hashtechs home" className="rounded-md py-1 pr-2"><Logo height={30} /></a>
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="rounded-md px-3 py-2 text-sm text-slate transition-colors hover:bg-grey hover:text-charcoal">{n.label}</a>
          ))}
          <Button asChild className="ml-3 h-9 rounded-md bg-gold px-4 text-charcoal hover:bg-gold/90">
            <a href="/#contact">Start a conversation</a>
          </Button>
        </nav>
        <button type="button" className="grid size-10 place-items-center rounded-md border border-hairline md:hidden"
          aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-nav" aria-label="Main" className="absolute inset-x-0 top-full overflow-hidden border-y border-hairline bg-white shadow-lg md:hidden"
            initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.25 }}>
            <ul className="mx-auto max-w-6xl px-5 py-3">
              {NAV.map((n) => (
                <li key={n.href}><a href={n.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center justify-between border-b border-hairline text-base">{n.label}<ArrowRight aria-hidden className="size-4 text-slate" /></a></li>
              ))}
              <li className="pt-3"><Button asChild className="h-11 w-full bg-gold text-charcoal hover:bg-gold/90"><a href="/#contact" onClick={() => setOpen(false)}>Start a conversation</a></Button></li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="dark bg-charcoal text-white/70">
      <div className="mx-auto grid max-w-6xl gap-10 border-x border-white/10 px-5 py-14 md:grid-cols-4">
        <div>
          {/* The logo's wordmark is charcoal, so on dark it sits unchanged on a white tile. */}
          <a href="/" aria-label="Hashtechs home" className="inline-block rounded-md bg-white px-3 py-2"><Logo height={28} /></a>
          <p className="mt-4 max-w-xs text-sm">{FOOTER.line}</p>
        </div>
        {FOOTER.columns.map((c) => (
          <div key={c.title}>
            <p className="mono-label text-white">{c.title}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {c.links.map(([label, href]) => (
                <li key={href}><a href={href} className="underline-offset-4 hover:text-white hover:underline">{label}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-5 py-5 text-xs">
          <span>{FOOTER.copyright}</span>
          <span>{FOOTER.previewNote}</span>
        </div>
      </div>
    </footer>
  )
}
