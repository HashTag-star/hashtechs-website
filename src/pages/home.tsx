import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react"
import { ArrowRight, ArrowUpRight, Code2, Palette, PlugZap, ShieldCheck } from "lucide-react"
import { useRef, useState } from "react"
import { APPROACH, CONTACT, CONTEXT, EMAIL, HERO, INTRO, SERVICES, SYSTEM, VALUES, WA, WHATSAPP_DISPLAY, WORK } from "@/data/content"
import { PHOTOS } from "@/data/photos"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Corners, Eyebrow, Reveal } from "@/components/reveal"
import { CodeBlock } from "@/components/code-block"
import { SystemMap } from "@/components/system-map"
import { NetworkSketch, PaymentSketch, WorkSketch } from "@/components/illustrations"
import { ContactForm } from "@/components/contact-form"

const ease = [0.25, 0.1, 0.25, 1] as const

function Hero() {
  const reduce = useReducedMotion()
  const fade = (d: number) => ({ initial: { opacity: reduce ? 1 : 0, y: reduce ? 0 : 10 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, ease, delay: d } })
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden border-b border-hairline">
      <div aria-hidden className="grid-guides fade-mask pointer-events-none absolute inset-0" />
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-24 h-72 w-[46rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(26,58,107,0.14),transparent)]" />
      <div className="relative mx-auto max-w-6xl border-x border-hairline px-5 pb-0 pt-20 sm:pt-28">
        <div className="mx-auto max-w-3xl text-center">
          <motion.p {...fade(0)} className="mono-label inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-3 py-1 text-slate">
            <span aria-hidden className="size-1.5 rounded-full bg-gold" />{HERO.eyebrow}
          </motion.p>
          <motion.h1 {...fade(0.08)} id="hero-title" className="mt-6 text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.045em] text-charcoal sm:text-7xl">
            {HERO.title}
          </motion.h1>
          <motion.p {...fade(0.16)} className="mx-auto mt-6 max-w-xl text-lg text-slate">{HERO.text}</motion.p>
          <motion.div {...fade(0.24)} className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-11 w-full rounded-md bg-gold px-5 text-charcoal hover:bg-gold/90 sm:w-auto">
              <a href="#contact">{HERO.cta} <ArrowRight /></a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-11 w-full rounded-md border-hairline px-5 sm:w-auto">
              <a href="#services">{HERO.secondary}</a>
            </Button>
          </motion.div>
        </div>
        <ol aria-label={HERO.beatsLabel} className="relative mt-16 grid border-t border-hairline sm:mt-20 md:grid-cols-3">
          {HERO.beats.map(([t, d], i) => (
            <motion.li key={t} {...fade(0.32 + i * 0.06)} className={cn("relative p-6 sm:p-8", i > 0 && "border-t border-hairline md:border-l md:border-t-0")}>
              {i > 0 && <span className="hidden md:block"><Corners /></span>}
              <span className="mono-label text-brand">0{i + 1}</span>
              <strong className="mt-3 block font-semibold text-charcoal">{t}</strong>
              <span className="mt-1 block text-sm text-slate">{d}</span>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

const introCode = `// Local context, thoughtful engineering
export const howWeWork = [
  "asking better questions before writing code",
  "designing for the conditions your customers have",
  "staying accountable after launch",
]`

const beatsCode = `export const beats = {
  "Understand the work first.": "We ask better questions before we write any code.",
  "Build for real conditions.": "Connectivity, devices and local payment flows shape the design.",
  "Stay accountable after launch.": "Testing, handover and support are part of the job.",
}`

function Intro() {
  return (
    <section id="about" className="border-b border-hairline">
      <div className="mx-auto grid max-w-6xl items-center gap-12 border-x border-hairline px-5 py-20 md:grid-cols-2 md:py-28">
        <Reveal>
          <Eyebrow>{INTRO.eyebrow}</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold sm:text-[2.6rem] sm:leading-[1.1]">{INTRO.title}</h2>
          <p className="mt-5 text-slate">{INTRO.p1}</p>
          <p className="mt-4 text-slate">{INTRO.p2}</p>
          <a href="#approach" className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-brand underline-offset-4 hover:underline">{INTRO.link} <ArrowUpRight className="size-4" /></a>
        </Reveal>
        <Reveal delay={0.1}>
          <CodeBlock label="About Hashtechs" files={[{ name: "how-we-work.ts", code: introCode }, { name: "beats.ts", code: beatsCode }]} />
        </Reveal>
      </div>
    </section>
  )
}

const icons = [Code2, PlugZap, Palette, ShieldCheck]

function Services() {
  return (
    <section id="services" className="border-b border-hairline bg-grey/60">
      <div className="mx-auto max-w-6xl border-x border-hairline px-5 pt-20 md:pt-28">
        <Reveal className="max-w-2xl">
          <Eyebrow>{SERVICES.eyebrow}</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold sm:text-[2.6rem] sm:leading-[1.1]">{SERVICES.title}</h2>
          <p className="mt-4 text-slate">{SERVICES.text}</p>
        </Reveal>
      </div>
      <div className="mx-auto max-w-6xl border-x border-hairline">
        {/* Supabase-style feature grid on Vercel hairlines. */}
        <ul className="mt-12 grid border-t border-hairline bg-white sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.items.map((s, i) => {
            const Icon = icons[i]
            return (
              <li key={s.title} className={cn("group relative border-hairline p-6 transition-colors hover:bg-grey/50 sm:p-8",
                i > 0 && "border-t sm:border-t-0", i % 2 === 1 && "sm:border-l", i > 1 && "sm:border-t lg:border-t-0", i > 0 && "lg:border-l")}>
                <Reveal delay={i * 0.05}>
                  <span className="grid size-10 place-items-center rounded-lg border border-hairline bg-white text-brand transition-colors group-hover:border-brand/40">
                    <Icon aria-hidden className="size-5" strokeWidth={1.75} />
                  </span>
                  <p className="mono-label mt-6 text-slate">{s.kicker}</p>
                  <h3 className="mt-1 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate">{s.text}</p>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

function System() {
  const ref = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const [pinned, setPinned] = useState<number | null>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 60%"] })
  useMotionValueEvent(scrollYProgress, "change", (p) => setActive(Math.min(2, Math.max(0, Math.floor(p * 3)))))
  const on = pinned ?? active
  return (
    <section ref={ref} id="system" aria-labelledby="system-title" className="dark border-b border-white/10 bg-charcoal text-white">
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 border-x border-white/10 px-5 py-20 md:grid-cols-2 md:py-28">
        <div aria-hidden className="grid-guides-dark pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <Reveal className="relative">
          <Eyebrow dark>{SYSTEM.eyebrow}</Eyebrow>
          <h2 id="system-title" className="mt-3 text-3xl font-semibold sm:text-[2.6rem] sm:leading-[1.1]">{SYSTEM.title}</h2>
          <p className="mt-4 text-white/65">{SYSTEM.text}</p>
          <ol aria-label={SYSTEM.beatsLabel} className="mt-8 grid gap-2">
            {SYSTEM.beats.map(([t, d], i) => (
              <li key={t}>
                <button type="button" onMouseEnter={() => setPinned(i)} onMouseLeave={() => setPinned(null)} onFocus={() => setPinned(i)} onBlur={() => setPinned(null)}
                  aria-pressed={on === i}
                  className={cn("w-full rounded-lg border px-4 py-3 text-left transition-colors", on === i ? "border-gold/60 bg-white/[0.06]" : "border-white/10 hover:border-white/25")}>
                  <span className="mono-label text-gold">0{i + 1} / </span><strong className="font-semibold">{t}</strong>
                  <span className="block text-sm text-white/60">{d}</span>
                </button>
              </li>
            ))}
          </ol>
        </Reveal>
        <Reveal delay={0.1} className="relative rounded-xl border border-white/10 bg-white/[0.02] p-4">
          <SystemMap active={on} />
        </Reveal>
      </div>
    </section>
  )
}

function Context() {
  const sketches = [NetworkSketch, PaymentSketch, WorkSketch]
  return (
    <section id="context" aria-labelledby="context-title" className="border-b border-hairline">
      <div className="mx-auto max-w-6xl border-x border-hairline px-5 pt-20 md:pt-28">
        <Reveal>
          <Eyebrow>{CONTEXT.eyebrow}</Eyebrow>
          <h2 id="context-title" className="mt-3 text-3xl font-semibold sm:text-[2.6rem] sm:leading-[1.1]">{CONTEXT.title}</h2>
        </Reveal>
      </div>
      <ul className="mx-auto mt-12 grid max-w-6xl border-x border-t border-hairline md:grid-cols-3">
        {CONTEXT.items.map((c, i) => {
          const Sketch = sketches[i]
          return (
            <li key={c.title} className={cn("border-hairline", i > 0 && "border-t md:border-l md:border-t-0")}>
              <Reveal delay={i * 0.06}>
                <Sketch />
                <div className="p-6 sm:p-8">
                  <h3 className="text-lg font-semibold">{c.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate">{c.text}</p>
                </div>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function Approach() {
  return (
    <section id="approach" className="border-b border-hairline bg-grey/60">
      <div className="mx-auto grid max-w-6xl gap-12 border-x border-hairline px-5 py-20 md:py-28 lg:grid-cols-[1fr_1.25fr]">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>{APPROACH.eyebrow}</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold sm:text-[2.6rem] sm:leading-[1.1]">{APPROACH.title}</h2>
          <p className="mt-4 text-slate">{APPROACH.text}</p>
        </Reveal>
        <ol className="overflow-hidden rounded-xl border border-hairline bg-white">
          {APPROACH.steps.map(([n, t, d], i) => (
            <li key={n} className={cn("grid grid-cols-[3.5rem_1fr] gap-2 p-6", i > 0 && "border-t border-hairline")}>
              <Reveal delay={0.04 * i} className="contents">
                <span className="font-mono text-sm text-brand">{n}</span>
                <div>
                  <h3 className="font-semibold">{t}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate">{d}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Work() {
  const p = PHOTOS.work
  return (
    <section id="work" className="border-b border-hairline">
      <div className="mx-auto max-w-6xl border-x border-hairline px-5 py-20 md:py-28">
        <Reveal>
          <Eyebrow>{WORK.eyebrow}</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold sm:text-[2.6rem] sm:leading-[1.1]">{WORK.title}</h2>
        </Reveal>
        <div className="mt-10 grid items-center gap-8 md:grid-cols-2">
          <Reveal>
            <figure data-temp-image="true" className="overflow-hidden rounded-xl border border-hairline">
              <img src={p.regular} srcSet={`${p.small} 400w, ${p.regular} 1080w`} sizes="(min-width: 768px) 50vw, 100vw" alt={p.alt} width={p.width} height={p.height}
                loading="lazy" decoding="async" style={{ backgroundColor: p.color }} className="aspect-[4/3] w-full object-cover" />
              <figcaption className="flex flex-wrap items-center gap-x-2 border-t border-hairline bg-grey/60 px-4 py-2 text-xs text-slate">
                <span className="font-medium text-charcoal">Temporary photo</span> ·
                <span>Photo by <a className="underline underline-offset-2" href={p.photographerUrl} target="_blank" rel="noopener noreferrer">{p.photographer}</a> on <a className="underline underline-offset-2" href={p.photoUrl} target="_blank" rel="noopener noreferrer">Unsplash</a></span>
              </figcaption>
            </figure>
          </Reveal>
          <Reveal delay={0.08}>
            <Badge variant="outline" className="mb-3 border-hairline font-mono">{WORK.badge}</Badge>
            <h3 className="text-xl font-semibold">{WORK.h3}</h3>
            <p className="mt-3 text-slate">{WORK.text}</p>
            <a href="#services" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand underline-offset-4 hover:underline">{WORK.link} <ArrowUpRight className="size-4" /></a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Values() {
  return (
    <section id="values" aria-labelledby="values-title" className="dark border-b border-white/10 bg-charcoal text-white">
      <div className="mx-auto max-w-6xl border-x border-white/10 px-5 pt-20 md:pt-28">
        <Reveal>
          <Eyebrow dark>{VALUES.eyebrow}</Eyebrow>
          <h2 id="values-title" className="mt-3 text-3xl font-semibold sm:text-[2.6rem] sm:leading-[1.1]">{VALUES.title}</h2>
        </Reveal>
      </div>
      <ul className="mx-auto mt-12 grid max-w-6xl border-x border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4">
        {VALUES.items.map(([t, d], i) => (
          <li key={t} className={cn("relative p-6 sm:p-8", i > 0 && "border-t border-white/10 sm:border-t-0", i % 2 === 1 && "sm:border-l sm:border-white/10", i > 1 && "sm:border-t sm:border-white/10 lg:border-t-0", i > 0 && "lg:border-l lg:border-white/10")}>
            <Reveal delay={i * 0.05}>
              <span className="font-mono text-sm text-gold">0{i + 1}</span>
              <h3 className="mt-3 text-lg font-semibold">{t}</h3>
              <p className="mt-1 text-sm text-white/65">{d}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="relative border-b border-hairline">
      <div aria-hidden className="grid-guides pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_30%,transparent)] opacity-70" />
      <div className="relative mx-auto grid max-w-6xl gap-12 border-x border-hairline px-5 py-20 md:grid-cols-2 md:py-28">
        <Reveal>
          <Eyebrow>{CONTACT.eyebrow}</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold sm:text-[2.6rem] sm:leading-[1.1]">{CONTACT.title}</h2>
          <p className="mt-4 text-slate">{CONTACT.text}</p>
          <p className="mt-6 text-sm text-slate">
            Based in Accra, Ghana · WhatsApp{" "}
            <a className="font-medium text-brand underline underline-offset-4" href={WA} target="_blank" rel="noopener noreferrer">{WHATSAPP_DISPLAY}</a>{" "}
            · Email <a className="font-medium text-brand underline underline-offset-4" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
        </Reveal>
        <Reveal delay={0.08}><ContactForm /></Reveal>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Services />
      <System />
      <Context />
      <Approach />
      <Work />
      <Values />
      <Contact />
    </>
  )
}
