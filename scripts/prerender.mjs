// Build step: turns dist/index.html into one fully rendered HTML file per page (home, privacy, terms, cookies).
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const { render } = await import(pathToFileURL(path.join(root, "dist-ssr", "entry-server.js")).href);

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

for (const page of ["home", "privacy", "terms", "cookies"]) {
  const { html, meta } = render(page);
  const head = `<title>${esc(meta.title)}</title>\n    <meta name="description" content="${esc(meta.description)}" />`;
  const out = template
    .replace("<!--head-->", head)
    .replace('data-page="home"', `data-page="${page}"`)
    .replace("<!--app-->", html);
  const file = page === "home" ? path.join(dist, "index.html") : path.join(dist, page, "index.html");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, out);
  console.log(`prerendered ${meta.path} (${(out.length / 1024).toFixed(1)} kB)`);
}
fs.rmSync(path.join(root, "dist-ssr"), { recursive: true, force: true });
