# Hashtechs website: Immersive 3D tier (preview)

Built from the `eatbites-3d-pilot` approach. Deployed on Vercel (project `hashtechs-website`) from branch `v3/site-rebuild`; build settings and redirects for the old `*.html` URLs are in `vercel.json`. Still a preview: placeholder copy, temporary photos and draft legal text are marked, and every page is `noindex`.

```
npm install --ignore-scripts
npm run dev        # http://localhost:5173 (no pre-render in dev)
npm run build      # typecheck + client build + server render + pre-render of all pages into dist/
npm run preview    # http://localhost:4173 (serves dist/)
```

## Pages

| Page | What it is |
| --- | --- |
| `/` | Hero (3D) · About · What we build (cards) · System-map showcase (3D) · Design for real conditions · How we work · Work (placeholder) · Values · Contact form |
| `/privacy/`, `/terms/`, `/cookies/` | Legal text carried over word-for-word from the earlier site. **Draft: needs Legal & Compliance review.** |

## How the 3D is kept in its place

- **shadcn/ui** (Radix base, Nova preset) does all ordinary UI: header + mobile menu (`Sheet`, lazy-loaded), buttons, cards, form fields, alerts, badges.
- **3D only in two sections**: the hero (the Hashtechs hash mark assembles on load, pulls apart and re-forms as you scroll, tilts with the cursor) and the showcase (a system map: customers, everyday work, reliable systems around the hash mark; the node matching the text on screen grows).
- All text is real HTML. The build pre-renders every page, so it reads fine with **JavaScript off**.
- **Falls back to a static picture + normal page flow** for: reduced motion, no WebGL, Data Saver turned on (not a slow-connection guess: Chrome's "2g" estimate is unreliable and used to switch the 3D off by mistake), a lost GPU context, or any 3D error. A failure in one section only affects that section. In those cases the 3D code (~293 kB gzip, incl. GSAP) is never downloaded.
- **Loads late, never blocks**: no loader screen. The hero 3D code is fetched on the visitor's first scroll/touch/key, or after ~3.5 s once the browser is idle. The showcase code is a separate small chunk fetched only when that section is about to scroll into view; each canvas stops rendering when off-screen.
- **Light field** (`src/scenes/LightField.tsx`, our own shader): one background plane behind the hero mark with soft drifting brand blue/gold light; follows the cursor slightly and cools toward blue as you scroll.
- **Headlines** (`src/motion/headlines.ts`, GSAP SplitText, part of gsap): section `h2`s rise line by line as they scroll in. Not the hero `h1`, not headings already on screen, not with reduced motion; the split is undone when each finishes. Loaded after the page settles.
- **Magnetic buttons** (`src/motion/magnetic.ts`, our own code): elements with `data-magnetic` (hero CTA, header CTA, contact submit) drift up to 7 px toward the cursor. Mouse/trackpad only, off with reduced motion.
- **Phone menu** dialog code is lazy-loaded on first touch of the menu button (keeps first-load JS down).

### Bundle budget (gzip, `npm run build`)

| Loaded | Chunks | Size |
| --- | --- | --- |
| First load | `index` + `react` + runtime | ~98 kB (budget 110) |
| Lazy 3D | `three-r3f` + `gsap` + entry + scenes | ~293 kB (budget 300) |
| Lazy headlines | `gsap-splittext` + `headlines` (+ shared `gsap`) | ~3.7 kB |
| Lazy phone menu | `MobileMenu` | ~13 kB |

## Placeholders and temporary photos

- `Placeholder` badges mark copy that is not final (work/case studies). Legal pages carry a "Draft" notice.
- Photos are **TEMP_IMAGE**: Unsplash stand-ins, hotlinked (not re-hosted), credit shown under each one and `data-temp-image="true"` on each figure. See `src/data/photos.ts`. Alt text is generic because exact locations of the photos are not verified. Replace with real Hashtechs photography before any launch.
- No Unsplash key is stored in this project.

## Contact form

Contact goes through **WhatsApp** (`https://wa.me/233509642787`); email `hashtechsinc@gmail.com` is the secondary route. Fields: name, work email, reason, message. With JavaScript the form validates first (focus moves to the first problem), then opens WhatsApp with all four written out as the pre-written text and shows a confirmation with a fallback link. The visitor still presses Send in their own WhatsApp. Without JavaScript it is a plain GET form to wa.me that passes only the message (the other fields have no `name`). The site sends and stores nothing and has no backend.

## Packages

See the report; key ones: three 0.187.0, @react-three/fiber 9.8.2, @react-three/drei 10.7.9, gsap 3.15.1 (GSAP Standard "no charge" licence), react 19.3.1, tailwindcss 4.3.5, radix-ui 1.8.1, lucide-react 1.86.0, shadcn 4.23.1, fonts Inter + Roboto Mono (self-hosted, OFL-1.1).

## Notes for the owner

- Contact email is `hashtechsinc@gmail.com` (changed 2 Dec 2026 on request).
- The Cookie Notice was rewritten on 2 Dec 2026 after a browser check of the built site: no cookies, no local/session storage, no IndexedDB, no service worker, no third-party scripts; the only outside requests are Unsplash photo loads. Still a DRAFT for Legal review. Privacy sections 2 and 8 were aligned with it (no cookies, no analytics, no tracking).
- Re-check the cookie notice whenever hosting, analytics or embeds are added.
