import { MotionConfig, useReducedMotion } from "motion/react"
import { ReactLenis } from "lenis/react"
import { useEffect, useState } from "react"
import { Footer, Header, PreviewBanner } from "@/components/chrome"
import Home from "@/pages/home"
import Legal from "@/pages/legal"

// Same addresses as the live site: /, /privacy/, /terms/, /cookies/. Each is pre-rendered to its own HTML file at build time.
export type Page = "home" | "privacy" | "terms" | "cookies"
export const PAGES: Page[] = ["home", "privacy", "terms", "cookies"]
// Titles and descriptions carried over from the live site (src/App.tsx PAGE_META).
export const PAGE_META: Record<Page, { title: string; description: string; path: string }> = {
  home: { title: "Hashtechs: software for the way business moves", description: "Hashtechs is a software engineering studio in Accra, Ghana. Local preview.", path: "/" },
  privacy: { title: "Privacy Policy · Hashtechs", description: "How Hashtechs handles personal data (draft).", path: "/privacy/" },
  terms: { title: "Terms of Service · Hashtechs", description: "Terms for using the Hashtechs website (draft).", path: "/terms/" },
  cookies: { title: "Cookie Notice · Hashtechs", description: "Cookies on the Hashtechs website (draft).", path: "/cookies/" },
}
export function pageFromPath(p: string): Page {
  const seg = p.replace(/^\/+|\/+$/g, "").split("/")[0]
  return seg === "privacy" || seg === "terms" || seg === "cookies" ? seg : "home"
}

/** Smooth scroll starts only in the browser, after hydration, and never with reduced motion. */
function SmoothScroll() {
  const reduce = useReducedMotion()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  return mounted && !reduce ? <ReactLenis root options={{ lerp: 0.12, smoothWheel: true, anchors: { offset: -72 } }} /> : null
}

export function App({ page }: { page: Page }) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <PreviewBanner />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        {page === "home" ? <Home /> : <Legal slug={page} />}
      </main>
      <Footer />
    </MotionConfig>
  )
}
