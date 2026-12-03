// Local stand-in for Vercel static hosting: serves dist/ and applies the redirects in vercel.json.
// Like Vercel: /page/ serves dist/page/index.html, non-permanent redirects return 307, missing files return 404 (no SPA fallback).
// Usage: node scripts/serve-local.mjs [port]   (default 4174). Not a deployment; localhost only.
import fs from "node:fs"
import http from "node:http"
import path from "node:path"

const root = path.resolve(import.meta.dirname, "..")
const dist = path.join(root, "dist")
const { redirects = [] } = JSON.parse(fs.readFileSync(path.join(root, "vercel.json"), "utf8"))
const port = Number(process.argv[2] || 4174)
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".woff": "font/woff", ".json": "application/json" }

http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost")
  const r = redirects.find((x) => x.source === url.pathname)
  if (r) { res.writeHead(r.permanent ? 308 : 307, { location: r.destination }); return res.end() }
  let file = path.join(dist, decodeURIComponent(url.pathname))
  if (!file.startsWith(dist)) { res.writeHead(400); return res.end() }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html")
  if (!fs.existsSync(file)) { res.writeHead(404, { "content-type": "text/plain" }); return res.end("404") }
  res.writeHead(200, { "content-type": types[path.extname(file)] ?? "application/octet-stream" })
  fs.createReadStream(file).pipe(res)
}).listen(port, "127.0.0.1", () => console.log(`serving dist/ with vercel.json redirects on http://localhost:${port}`))
