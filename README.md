# Hashtechs website redesign (Vercel × Supabase style) — branch `v4/redesign-prerender`, not deployed

This is an internal redesign of Hashtechs' own website, requested by Chief of Staff on 3 Dec 2026. It is **not deployed and not published**. The owner decides on publishing after review.

- **Correction (3 Dec 2026, from DevOps Engineer):** commit `4e4fb0d` on `v3/site-rebuild` is the **old site that is live now** (production deploy `dpl_AVXXHTKJcv42MtPCcsUm8PmmkcFr`). It is **not** the redesign. The redesign started as an uncommitted folder (`Shared/demos/hashtechs-website-redesign`) and is now committed only on this branch, `v4/redesign-prerender`, made from `main`.
- All copy and legal text were taken word for word from that live source (`4e4fb0d`). Nothing in the live site, `main` or `v3/site-rebuild` was changed.
- **Not deployed.** `vercel.json` sets `git.deploymentEnabled` to `false` for this branch, so pushing it does not start a Vercel deployment. **Remove that entry before the owner approves a deploy.**

## How to open
```
npm install                    # once
npm run build                  # typecheck, client build, server render, pre-render of all four pages into dist/
node scripts/serve-local.mjs   # http://localhost:4174/ - serves dist/ like Vercel, with the vercel.json redirects and real 404s
node scripts/check.mjs         # with serve-local running; writes screenshots/ and screenshots/check-results.json
```
`npm run dev` works for editing (no pre-render in dev).

## Pre-rendering and old links
- The build renders each page with React on the server (`src/entry-server.tsx`). `scripts/prerender.mjs` then writes `dist/index.html`, `dist/privacy/index.html`, `dist/terms/index.html` and `dist/cookies/index.html`, each with its own title and description from the live site. The browser hydrates that HTML. This is the same method the live site uses.
- **No JavaScript, or a slow or failed script:** all text is in the HTML and visible. Entrance animations only slide (no fade from invisible), so nothing waits for the script to appear. A `<noscript>` style draws the system diagram's lines in full.
- **Old links:** `vercel.json` keeps the live site's five redirects: `/work.html` → `/#services`, `/approach.html` → `/#approach`, `/privacy.html` → `/privacy/`, `/terms.html` → `/terms/`, `/cookies.html` → `/cookies/`. `/index.html` is served directly.
- **Owner decisions (3 Dec 2026, via Chief of Staff):** the "needs JavaScript" note, the "Local preview" footer line and "Local preview." in the home description are removed. The preview banner shows on the home page only, as on the live site. `noindex` stays; the owner has not decided on indexing.

## What changed and what did not
- **Text:** unchanged, apart from the owner-approved removals above. All copy is in `src/data/content.ts`, copied word for word from the live source. The check script loads that file and confirms every string exists in the live source. `src/data/legal.ts` (Privacy, Terms, Cookie Notice) is byte-identical to the live file. No claims, prices, client names, numbers or testimonials were added.
- **No new wording (owner decision):** every visible text and screen-reader label on each page also appears on the live page; the check script compares them. The interface sketches, the About code window and the system diagram are wordless drawings, marked hidden from screen readers. The contact message preview and the "Legal" label on legal pages are removed. The photo credit reads "Temporary photo by … on Unsplash", as on the live site.
- **Removed compared with the live site:** "Scroll ↓", five of the six temporary photos and their credits, and (owner decision) the "Local preview" footer line.
- **Behaviour:** the same as the live site. The contact form opens `wa.me/233509642787` with the same pre-written text, and the visitor still presses Send. The site sends and stores nothing, sets no cookies and uses no storage, so the Cookie Notice stays true. The only outside requests are Unsplash.
- **Photos:** cut from six temporary Unsplash photos to **one** (the Work section). Its text says "The photo beside this text is a temporary stand-in", so keeping it keeps that sentence true. The other photos were replaced by wordless interface sketches and a code-window sketch, in line with the brand kit's "real product screenshots… no stock clichés". No real Hashtechs product screenshots exist yet to use.
- **Logo:** the brand kit SVG is used unchanged (`public/hashtechs-logo.svg`, byte-identical), at its own 260:64 ratio. Its wordmark is charcoal, so in the dark footer it sits unchanged on a white tile instead of being recoloured.
- **Palette:** brand only: #1A3A6B, #D4A017 (CTAs and small highlights), #1A1A1A, #5A6270, #F2F4F7 and white, plus opacity tints of these. The exceptions are a red for form errors and two code-highlight tints of the blue and gold. Supabase's green is not used.
- **Type:** Inter and Roboto Mono, self-hosted (@fontsource, OFL-1.1). No font service is called.

## Stack
Vite 7, React 19, TypeScript, Tailwind CSS v4, shadcn/ui (Button, Input, Label, Textarea, Badge), Motion and Lenis. This is the stack used for the Bakers Bar concept. Docs were checked with Context7 on 3 Dec 2026 (Tailwind v4 `@theme`; shadcn/ui Vite install; Motion `useScroll` and reduced motion; Lenis React).

The live site's three.js scenes and GSAP are not used: the brief asked for Vercel's restraint. The first-load JS is 146 kB gzip, and the legal pages load on demand (3.4 kB).

**Reduced motion:** Motion's `reducedMotion="user"` turns off movement, Lenis is not started, and all content shows at once.

## Style references
Screenshots of both references, captured 3 Dec 2026, are in `Shared/demos/references/` (`2026-12-03_vercel_*`, `2026-12-03_supabase_*`). Patterns only: no code, images or brand assets were copied.

| Pattern | From | Where |
| --- | --- | --- |
| Precise grid: hairline column guides, bordered cells, "+" corner marks | Vercel | Hero beats, every section edge, feature and values grids |
| Tight headings (−0.035 to −0.045 em), centred hero with one primary and one secondary button | Vercel | Hero, section titles |
| Frosted sticky header with a hairline that appears on scroll | Vercel | Header |
| Alternating dark and light sections | Vercel | Hero light, system map dark, values dark, footer dark |
| Restrained motion: short 10–12 px rise (text never starts invisible), a hairline diagram that draws in, Lenis smooth scroll | Vercel | Whole site |
| Code-window frame (wordless sketch) | Supabase | About section |
| Icon-led feature grid (icon tile, mono kicker, title, text) | Supabase | "What we build" |
| Product-UI sketches instead of photos | Supabase, Vercel | "Design for real conditions" |
| Soft brand-colour glow behind the hero | Supabase (in brand blue, not green) | Hero |

## Fixes after the change review of `1f6c259` (3 Dec 2026)
- **Blank page when the script is slow, blocked or fails (High):** `home.tsx` and `reveal.tsx` no longer start elements at opacity 0; they keep only the short slide. The pre-rendered home page now has 0 elements at opacity 0 (it had 36).
- **Typed contact text wiped when the script loads (High):** the contact fields are now uncontrolled, as on the live site, and read at submit. Wording, errors and the wa.me link are unchanged.
- **Phone menu links overshot by 121 px (High):** the open phone menu is now an overlay under the header (`absolute inset-x-0 top-full`), so closing it no longer moves the page while it scrolls.
- **Desktop links landed at 152 px (Low):** Lenis now uses `anchors: true`, so the 80 px header offset from `scroll-padding-top` is applied once.
- **Owner decisions, applied in the next commit:** all new wording removed (sketch labels, "At the centre / Useful software", "Legal", code-window labels and text, the contact preview and new screen-reader labels); the "needs JavaScript" note, the "Local preview" footer line and home description wording removed; the preview banner on the home page only. The `git` block in `vercel.json` stays until DevOps removes it at deploy.
- **Cookie Notice date:** it says "Draft updated: 2 December 2026", the same day as the technical check it cites, not later. Legal text was not changed; this is for Legal & Compliance.

## Checks (`node scripts/check.mjs`, results in `screenshots/check-results.json`)
72 of 72 pass:
- **Routes:** `/`, `/privacy/`, `/terms/`, `/cookies/` and `/index.html` return 200 with their heading in the served HTML.
- **Redirects:** all five return 307 to the right target, and the target returns 200. An unknown path returns 404.
- **No JavaScript:** every page shows its text with nothing hidden. Home has 4,340 characters in `main`; the live home had 4,519 (the difference is the removed photo credits and "Scroll ↓").
- **Rendered text:** on all four pages, every visible text and screen-reader label is also on the live page. No "needs JavaScript" or "Local preview" text in the built pages; banner on home only.
- **Copy:** 113 copy strings and the legal text match the live source. The logo file is identical, and only brand colours are used.
- **Every page at 390 and 1440 px:** no sideways scroll; h1 and title present; logo not stretched; phone menu works.
- No cookies or storage. Only GET requests, only to localhost and images.unsplash.com.
- No console errors, which also means no hydration mismatches.
- **Script blocked (JavaScript on):** at 390 and 1440 px the home hero and all 4,340 characters in `main` are visible, none hidden.
- **Menu landing, motion on:** each of the four section links ("What we build", "How we work", "About", "Work") lands with the section top at 80 px, at 390 px (phone menu, which also closes) and at 1440 px.
- **Early typing:** with the script held back 5 s, text typed into all four contact fields before it loads is still there afterwards and submits to the right wa.me link.
- The legal text and logo comparisons ignore Windows line endings (CRLF), which made them fail on the reviewer's checkout.
- The contact form validates and opens the same wa.me link as the live site (stubbed, nothing sent). Reduced motion is honoured.
- The redirect and 404 results come from `scripts/serve-local.mjs`, a local stand-in that reads `vercel.json`. They were not tested on Vercel itself.

**Lighthouse, mobile, local preview, 4 runs:** performance 90, 91, 62 and 61. The runs fell into two groups because this machine was busy, so treat the range as noisy. Accessibility 100, best practices 100. SEO 58, only because the preview is deliberately `noindex` and has no robots.txt.

## Not verified or not done
- Tested only in headless Chrome, not on real phones or in Safari or Firefox.
- "Placeholder" and "Temporary photo" items remain, as on the live site. Legal pages are still drafts pending Legal & Compliance review.
- Vercel's phone layout could not be captured (timed out), so phone design decisions lean on the desktop references.
- No Design Critic or QA review yet.
