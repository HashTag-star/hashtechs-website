// Checks for the Hashtechs redesign. Usage: npm run build, node scripts/serve-local.mjs (port 4174), then node scripts/check.mjs
// 0) Pre-render: the four routes return 200 with their text in the HTML; old *.html links redirect per vercel.json;
//    with JavaScript off every page shows its text (nothing left hidden by entrance animations).
// 1) Copy integrity: every text string in src/data/content.ts exists word for word in the live-site source; legal text byte-identical.
// 2) Logo: public/hashtechs-logo.svg identical to the brand file; rendered without stretching.
// 3) Colours: only brand hex values (plus listed functional tints).
// 1b) Rendered text: every visible text and screen-reader label on each page also appears on the live page (owner decision).
// 4) Browser at 390 px and 1440 px: no sideways scroll, preview banner on home only, no console errors, GET only,
//    only localhost + images.unsplash.com, no cookies or storage (the cookie notice promises this); contact form; reduced motion.
import fs from "node:fs"
import path from "node:path"
import { pathToFileURL } from "node:url"
import { createRequire } from "node:module"
const require = createRequire(import.meta.url)
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..")
const LIVE_SRC = "C:/Users/iamhashtag/OpenBot/Agents/agent-bfd7612a-28dc-44cb-a91f-37210ab11553/repo-hashtechs/src"
const BRAND_LOGO = "C:/Users/iamhashtag/OpenBot/Shared/Transfers/generated/87fcdfbe-e69b-4a0a-8f41-a73e48988067/hashtechs-logo.svg"
const base = process.argv[2] || "http://localhost:4174"
const shots = path.join(root, "screenshots")
fs.mkdirSync(shots, { recursive: true })
const results = []
const ok = (name, pass, info = "") => { results.push({ name, pass, info }); console.log(`${pass ? "PASS" : "FAIL"}  ${name}${info ? "  - " + info : ""}`) }

// ---------- 1. copy integrity ----------
const walk = (d, out = []) => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); f.isDirectory() ? walk(p, out) : /\.(tsx?|ts)$/.test(f.name) && out.push(p) } return out }
const norm = (s) => s.replace(/\\n/g, "\n").replace(/\s+/g, " ").trim()
const liveText = norm(walk(LIVE_SRC).map((f) => fs.readFileSync(f, "utf8")).join("\n").replace(/[{}]?["']\s*["']?[{}]?/g, (m) => m))
// Load the copy module itself (Node strips the TypeScript types) and collect every string value in it.
const mod = await import(pathToFileURL(path.join(root, "src/data/content.ts")).href)
const collect = (v, out = []) => { if (typeof v === "string") out.push(v); else if (Array.isArray(v)) v.forEach((x) => collect(x, out)); else if (v && typeof v === "object") Object.values(v).forEach((x) => collect(x, out)); return out }
const strings = collect(Object.fromEntries(Object.entries(mod).filter(([, v]) => typeof v !== "function"))).map(norm)
  .filter((s) => !/^(\/#|\/[a-z]+\/$|https?:|mailto:|233\d+$)/.test(s))
// The live hero/contact sentences are split by JSX ({" "} and links), so also compare with JSX spacing removed.
const liveLoose = liveText.replace(/\{" "\}/g, " ").replace(/\s+/g, " ")
const missing = strings.filter((s) => !liveText.includes(s) && !liveLoose.includes(s))
ok("copy: every text string matches the live source word for word", missing.length === 0, `${strings.length} strings checked${missing.length ? "; missing: " + missing.slice(0, 4).join(" | ") : ""}`)
// Line endings are normalised: a Windows checkout can turn LF into CRLF without changing the text.
const lf = (s) => s.replace(/\r\n/g, "\n")
const legalSame = lf(fs.readFileSync(path.join(root, "src/data/legal.ts"), "utf8")) === lf(fs.readFileSync(path.join(LIVE_SRC, "data/legal.ts"), "utf8"))
ok("copy: legal text identical to the live source (privacy, terms, cookies)", legalSame)

// ---------- 2. logo file ----------
ok("logo: file identical to the brand kit SVG", lf(fs.readFileSync(path.join(root, "public/hashtechs-logo.svg"), "utf8")) === lf(fs.readFileSync(BRAND_LOGO, "utf8")))

// ---------- 3. colours ----------
const BRAND = ["#1a3a6b", "#d4a017", "#1a1a1a", "#5a6270", "#f2f4f7", "#ffffff", "#fff"]
const FUNCTIONAL = { "#b42318": "form error red (accessibility)", "#e9c766": "code-string tint of gold", "#8fb0e6": "code-keyword tint of blue" }
// data/photos.ts is copied unchanged from the live site; its hex values are the photos' placeholder colours, not UI colours.
const srcFiles = walk(path.join(root, "src")).filter((f) => !f.endsWith("photos.ts")).concat([path.join(root, "src/index.css")])
const hexes = new Set(srcFiles.flatMap((f) => [...fs.readFileSync(f, "utf8").matchAll(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g)].map((m) => m[0].toLowerCase())))
const other = [...hexes].filter((h) => !BRAND.includes(h) && !FUNCTIONAL[h])
ok("colours: only brand palette (+ listed functional tints); no Supabase green", other.length === 0 && !hexes.has("#3ecf8e"), `found ${[...hexes].join(", ")}`)

// ---------- 4. browser ----------
const puppeteer = require("C:/Users/iamhashtag/OpenBot/Agents/agent-bfd7612a-28dc-44cb-a91f-37210ab11553/perf-tools/node_modules/puppeteer-core")
const browser = await puppeteer.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", args: ["--headless=new", "--enable-gpu", "--ignore-gpu-blocklist", "--use-angle=d3d11"], protocolTimeout: 120000 })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const vps = { phone: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, desktop: { width: 1440, height: 900 } }
const pages = [["home", "/"], ["privacy", "/privacy/"], ["terms", "/terms/"], ["cookies", "/cookies/"]]
const net = { nonGet: [], hosts: new Set() }
const errors = []
async function open(vp, reduced = false) {
  const page = await browser.newPage()
  await page.setViewport(vp)
  if (reduced) await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }])
  page.on("request", (r) => { if (r.method() !== "GET") net.nonGet.push(`${r.method()} ${r.url()}`); try { const h = new URL(r.url()).host; if (h) net.hosts.add(h) } catch {} })
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text().slice(0, 160)) })
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 160)))
  return page
}
// Characters of text in <main> whose element (with its parents) has opacity below 0.5.
const textState = () => {
  const main = document.querySelector("main")
  let hidden = 0
  for (const el of main?.querySelectorAll("*") ?? []) {
    const own = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent.trim()).join("")
    if (!own) continue
    let e = el, op = 1
    while (e && e !== document.body) { op *= Number(getComputedStyle(e).opacity); e = e.parentElement }
    if (op < 0.5) hidden += own.length
  }
  const h1 = document.querySelector("h1")
  const hr = h1?.getBoundingClientRect()
  return { chars: (main?.innerText ?? "").replace(/\s+/g, " ").trim().length, hidden, h1: h1?.textContent ?? "", h1Visible: !!hr && hr.height > 0 && hr.top < innerHeight && Number(getComputedStyle(h1).opacity) > 0.5 }
}
// Waits until the window stops scrolling (smooth scroll finished).
async function settle(page) {
  let last = -1
  for (let i = 0; i < 40; i++) { await sleep(150); const y = await page.evaluate(() => scrollY); if (y === last) return y; last = y }
  return last
}
async function walkTo(page, y) {
  for (let s = 0; s <= y; s += 450) { await page.evaluate((v) => window.scrollTo(0, v), s); await sleep(50) }
  await page.evaluate((v) => window.scrollTo(0, v), y); await sleep(1100)
}

// ---------- 0. routes, redirects, no-JavaScript text ----------
const ROUTES = [["/", "Software for the way business moves."], ["/privacy/", "Privacy Policy"], ["/terms/", "Terms of Service"], ["/cookies/", "Cookie Notice"]]
for (const [p, h1] of ROUTES) {
  const r = await fetch(base + p, { redirect: "manual" })
  const html = await r.text()
  ok(`route ${p}: 200 and its heading is in the served HTML`, r.status === 200 && html.includes(h1), `status ${r.status}`)
}
const idx = await fetch(base + "/index.html", { redirect: "manual" })
ok("route /index.html: 200 (old home link)", idx.status === 200 && (await idx.text()).includes(ROUTES[0][1]), `status ${idx.status}`)
const vercel = JSON.parse(fs.readFileSync(path.join(root, "vercel.json"), "utf8"))
for (const rd of vercel.redirects) {
  const r = await fetch(base + rd.source, { redirect: "manual" })
  const loc = r.headers.get("location")
  const dest = await fetch(base + rd.destination.split("#")[0], { redirect: "manual" })
  ok(`redirect ${rd.source} -> ${rd.destination}`, r.status === 307 && loc === rd.destination && dest.status === 200, `status ${r.status}, location ${loc}, target ${dest.status}`)
}
const missing404 = await fetch(base + "/no-such-page/", { redirect: "manual" })
ok("unknown path returns 404 (no catch-all)", missing404.status === 404, `status ${missing404.status}`)
ok("vercel.json: automatic Git deployments off for this branch", vercel.git?.deploymentEnabled?.["v4/redesign-prerender"] === false)
{
  const nojs = await browser.newPage()
  await nojs.setJavaScriptEnabled(false)
  await nojs.setViewport(vps.phone)
  const counts = {}
  for (const [p, h1] of ROUTES) {
    await nojs.goto(base + p, { waitUntil: "load", timeout: 60000 })
    const r = await nojs.evaluate(textState)
    counts[p] = r.chars
    ok(`no JavaScript ${p}: text readable, none hidden`, r.h1 === h1 && r.chars > 400 && r.hidden === 0, `${r.chars} chars in main, ${r.hidden} hidden`)
    await nojs.screenshot({ path: path.join(shots, `nojs-phone-${p === "/" ? "home" : p.replaceAll("/", "")}.png`) })
  }
  // Compare with the live site (public, read-only GET) with JavaScript off.
  await nojs.goto("https://hashtechs-website.vercel.app/", { waitUntil: "load", timeout: 60000 }).catch(() => {})
  const live = await nojs.evaluate(() => (document.querySelector("main")?.innerText ?? "").replace(/\s+/g, " ").trim().length).catch(() => 0)
  ok("no JavaScript home: about as much text as the live site (within 5%)", counts["/"] >= live * 0.95, `redesign ${counts["/"]} chars, live ${live} chars`)
  await nojs.close()
}

for (const [mode, vp] of Object.entries(vps)) {
  const page = await open(vp)
  for (const [name, p] of pages) {
    await page.goto(base + p, { waitUntil: "networkidle0", timeout: 60000 }).catch(() => {})
    await sleep(1500)
    const info = await page.evaluate(() => {
      const logo = document.querySelector('header img[src="/hashtechs-logo.svg"]')
      const r = logo?.getBoundingClientRect()
      return {
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        banner: [...document.querySelectorAll('[role="note"]')].some((n) => n.textContent.includes("Preview.")),
        h1: document.querySelector("h1")?.textContent ?? "",
        title: document.title,
        logoRatio: r ? r.width / r.height : 0,
        logoLoaded: !!logo && logo.complete && logo.naturalWidth > 0,
        height: document.documentElement.scrollHeight,
      }
    })
    ok(`${mode} ${name}: no sideways scroll`, info.overflow <= 0, `overflow ${info.overflow}px`)
    ok(`${mode} ${name}: h1 and title; preview banner ${name === "home" ? "shown" : "not shown"} (as on the live site)`, info.banner === (name === "home") && !!info.h1 && !!info.title, `banner ${info.banner} | ${info.h1.slice(0, 40)} | ${info.title}`)
    ok(`${mode} ${name}: logo loaded and not stretched (260:64)`, info.logoLoaded && Math.abs(info.logoRatio - 260 / 64) < 0.06, info.logoRatio.toFixed(3))
    await page.screenshot({ path: path.join(shots, `${mode}-${name}-top.png`) })
    if (name === "home") {
      const ids = ["about", "services", "system", "context", "approach", "work", "values", "contact"]
      for (const id of ids) {
        const y = await page.evaluate((i) => (document.getElementById(i)?.getBoundingClientRect().top ?? 0) + window.scrollY - 64, id)
        await walkTo(page, Math.max(0, Math.round(y)))
        await page.screenshot({ path: path.join(shots, `${mode}-home-${id}.png`) })
      }
      if (mode === "phone") {
        await page.evaluate(() => window.scrollTo(0, 0)); await sleep(500)
        await page.click('button[aria-controls="mobile-nav"]'); await sleep(600)
        ok("phone: menu opens with all links", await page.evaluate(() => document.querySelectorAll("#mobile-nav a").length === 5))
        await page.screenshot({ path: path.join(shots, "phone-home-menu-open.png") })
      }
    }
  }
  const store = await page.evaluate(() => ({ cookies: document.cookie, local: localStorage.length, session: sessionStorage.length }))
  const cookies = await page.cookies()
  ok(`${mode}: no cookies, no local or session storage`, !store.cookies && store.local === 0 && store.session === 0 && cookies.length === 0, JSON.stringify(store))
  await page.close()
}

// ---------- rendered text matches the live site word for word (owner decision, 3 Dec 2026) ----------
{
  const LIVE = "https://hashtechs-website.vercel.app"
  const grab = () => {
    const out = []
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    while (w.nextNode()) { const p = w.currentNode.parentElement; if (!p || p.closest("script,style,noscript")) continue; const s = w.currentNode.textContent.replace(/\s+/g, " ").trim(); if (s) out.push(s) }
    for (const el of document.querySelectorAll("[aria-label],[alt],[title],[placeholder]")) for (const a of ["aria-label", "alt", "title", "placeholder"]) { const v = el.getAttribute(a)?.replace(/\s+/g, " ").trim(); if (v) out.push(v) }
    return { out, desc: document.querySelector('meta[name="description"]')?.content ?? "" }
  }
  const page = await browser.newPage(); await page.setViewport(vps.desktop)
  for (const [, p] of pages) {
    await page.goto(LIVE + p, { waitUntil: "networkidle0", timeout: 90000 }).catch(() => {})
    const L = await page.evaluate(grab).catch(() => ({ out: [] }))
    await page.goto(base + p, { waitUntil: "networkidle0", timeout: 60000 })
    const N = await page.evaluate(grab)
    const liveAll = L.out.join(" ¦ ")
    const extra = [...new Set(N.out.filter((s) => !liveAll.includes(s)))]
    ok(`text ${p}: every visible text and screen-reader label is on the live page`, L.out.length > 20 && extra.length === 0, `${N.out.length} strings checked against ${L.out.length} live${extra.length ? "; not on live: " + extra.slice(0, 6).join(" | ") : ""}`)
    if (p === "/") ok("home description has no \"Local preview\"", N.desc === "Hashtechs is a software engineering studio in Accra, Ghana.", N.desc)
  }
  await page.close()
  const built = ROUTES.map(([p]) => fs.readFileSync(path.join(root, "dist", p, "index.html"), "utf8")).join(" ")
  ok("built pages: no \"needs JavaScript\" note and no \"Local preview\" text", !/needs JavaScript|Local preview/i.test(built))
}

// ---------- JavaScript on, but the script is blocked or fails (review finding 1) ----------
for (const [mode, vp] of Object.entries(vps)) {
  const page = await browser.newPage()
  await page.setViewport(vp)
  await page.setRequestInterception(true)
  page.on("request", (r) => (r.resourceType() === "script" ? r.abort() : r.continue()))
  await page.goto(base + "/", { waitUntil: "load", timeout: 60000 })
  await sleep(800)
  const r = await page.evaluate(textState)
  ok(`script blocked, ${mode} home: hero and all text in main visible`, r.h1Visible && r.chars > 400 && r.hidden === 0, `${r.chars} chars, ${r.hidden} hidden, hero visible ${r.h1Visible}`)
  await page.screenshot({ path: path.join(shots, `script-blocked-${mode}-home.png`) })
  await page.close()
}

// ---------- menu links land under the header (review findings 2 and 4), motion allowed ----------
const LANDING = [["/#services", "services"], ["/#approach", "approach"], ["/#about", "about"], ["/#work", "work"]]
for (const mode of ["phone", "desktop"]) {
  const page = await open(vps[mode])
  for (const [href, id] of LANDING) {
    await page.goto(base + "/", { waitUntil: "networkidle0", timeout: 60000 }); await sleep(900)
    if (mode === "phone") { await page.click('button[aria-controls="mobile-nav"]'); await sleep(700); await page.click(`#mobile-nav a[href="${href}"]`) }
    else await page.click(`header nav:not(#mobile-nav) a[href="${href}"]`)
    await sleep(400); await settle(page); await sleep(300)
    const top = await page.evaluate((i) => Math.round(document.getElementById(i).getBoundingClientRect().top), id)
    const menuOpen = await page.evaluate(() => !!document.getElementById("mobile-nav"))
    ok(`${mode} menu "${href}": section top lands under the header (80 px)`, Math.abs(top - 80) <= 12 && !menuOpen, `top ${top}px${menuOpen ? ", menu still open" : ""}`)
    if (id === "services") await page.screenshot({ path: path.join(shots, `${mode}-menu-landing-services.png`) })
  }
  await page.close()
}

// ---------- text typed before the script loads is kept (review finding 1, contact form) ----------
{
  const page = await open(vps.phone)
  await page.setRequestInterception(true)
  page.on("request", (r) => (r.resourceType() === "script" ? setTimeout(() => r.continue(), 5000) : r.continue()))
  const loading = page.goto(base + "/#contact", { waitUntil: "load", timeout: 60000 })
  await page.waitForSelector("#contact-name", { timeout: 30000 })
  const hydrated = () => page.evaluate(() => Object.keys(document.getElementById("contact-name")).some((k) => k.startsWith("__react")))
  const before = await hydrated()
  await page.type("#contact-name", "Early Visitor"); await page.type("#contact-email", "early@example.com")
  await page.select("#contact-reason", "A partnership"); await page.type("#contact-message", "Typed before the script finished loading.")
  await loading
  for (let i = 0; i < 40 && !(await hydrated()); i++) await sleep(250)
  await sleep(800)
  const s = await page.evaluate(() => ({ name: document.getElementById("contact-name").value, email: document.getElementById("contact-email").value, reason: document.getElementById("contact-reason").value, message: document.getElementById("contact-message").value }))
  const kept = s.name === "Early Visitor" && s.email === "early@example.com" && s.reason === "A partnership" && s.message === "Typed before the script finished loading."
  ok("contact: text typed before the script loads is kept after it loads", !before && (await hydrated()) && kept, JSON.stringify({ typedBeforeScript: !before, ...s }))
  await page.evaluate(() => { window.__opened = []; window.open = (u) => { window.__opened.push(u); return null } })
  await page.evaluate(() => document.querySelector('#contact form button[type="submit"]').click()); await sleep(600)
  const done = await page.evaluate(() => ({ opened: window.__opened, errs: document.querySelectorAll('#contact [id$="-error"]').length }))
  const expected = "https://wa.me/233509642787?text=" + encodeURIComponent("Hello Hashtechs,\n\nName: Early Visitor\nEmail: early@example.com\nReason: A partnership\n\nTyped before the script finished loading.")
  ok("contact: submitting that early text opens the right wa.me link, no errors (stubbed)", done.errs === 0 && done.opened.length === 1 && done.opened[0] === expected, JSON.stringify({ errs: done.errs, opened: done.opened.length }))
  await page.close()
}

// ---------- contact form ----------
{
  const page = await open(vps.phone)
  await page.goto(base + "/#contact", { waitUntil: "networkidle0" }); await sleep(1200)
  await page.evaluate(() => { window.__opened = []; window.open = (u) => { window.__opened.push(u); return null } })
  await page.evaluate(() => document.querySelector('#contact form button[type="submit"]').click()); await sleep(500)
  const e = await page.evaluate(() => ({ errs: document.querySelectorAll('#contact [id$="-error"]').length, focus: document.activeElement?.id, opened: window.__opened.length }))
  ok("contact: empty submit shows 4 errors, focuses first field, opens nothing", e.errs === 4 && e.focus === "contact-name" && e.opened === 0, JSON.stringify(e))
  await page.screenshot({ path: path.join(shots, "phone-contact-errors.png") })
  await page.type("#contact-name", "Test Person"); await page.type("#contact-email", "test@example.com")
  await page.select("#contact-reason", "A new project"); await page.type("#contact-message", "A short test message for the check.")
  await sleep(400)
  await page.screenshot({ path: path.join(shots, "phone-contact-filled.png") })
  await page.evaluate(() => document.querySelector('#contact form button[type="submit"]').click()); await sleep(600)
  const done = await page.evaluate(() => ({ opened: window.__opened, status: document.querySelector('#contact [role="status"]')?.textContent ?? "" }))
  const expected = "https://wa.me/233509642787?text=" + encodeURIComponent("Hello Hashtechs,\n\nName: Test Person\nEmail: test@example.com\nReason: A new project\n\nA short test message for the check.")
  ok("contact: valid submit opens the same wa.me link as the live site (stubbed, nothing sent)", done.opened.length === 1 && done.opened[0] === expected && done.status.includes("Your WhatsApp message is ready."))
  await page.screenshot({ path: path.join(shots, "phone-contact-ready.png") })
  await page.close()
}
// ---------- reduced motion ----------
{
  const page = await open(vps.desktop, true)
  await page.goto(base + "/", { waitUntil: "networkidle0" }); await sleep(1200)
  const r = await page.evaluate(() => ({ lenis: document.documentElement.classList.contains("lenis"), h1Opacity: getComputedStyle(document.querySelector("h1")).opacity }))
  ok("reduced motion: smooth scroll off, content visible at once", !r.lenis && r.h1Opacity === "1", JSON.stringify(r))
  await page.close()
}
await browser.close()

const hosts = [...net.hosts].filter((h) => !/^localhost(:\d+)?$|^images\.unsplash\.com$/.test(h))
ok("network: GET requests only", net.nonGet.length === 0, net.nonGet.slice(0, 3).join("; "))
ok("network: only localhost and images.unsplash.com (matches the cookie notice)", hosts.length === 0, hosts.join(", "))
ok("console: no errors", errors.length === 0, [...new Set(errors)].slice(0, 3).join(" | "))
const failed = results.filter((r) => !r.pass)
fs.writeFileSync(path.join(shots, "check-results.json"), JSON.stringify({ date: new Date().toISOString(), base, passed: results.length - failed.length, failed: failed.length, results }, null, 2))
console.log(`\n${results.length - failed.length}/${results.length} passed`)
process.exit(failed.length ? 1 : 0)
