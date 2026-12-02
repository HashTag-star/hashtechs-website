import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import { App, pageFromPath } from "./App";
import { start3D, whenSettled } from "./scenes/loader";
import { startMagnetic } from "./motion/magnetic";

const el = document.getElementById("root")!;
const page = pageFromPath(window.location.pathname);
const tree = <App page={page} />;

// The build pre-renders the HTML (readable without JS); hydrate it. In `npm run dev` there is no pre-render, so just render.
if (el.hasChildNodes()) hydrateRoot(el, tree);
else createRoot(el).render(tree);

startMagnetic();

if (page === "home") {
  start3D();
  // Headline animation is extra, so its code (GSAP + SplitText) loads only after the page has settled,
  // and never for visitors who asked for reduced motion (html.motion is set only when they have not).
  if (document.documentElement.classList.contains("motion")) {
    whenSettled(() => {
      import("./motion/headlines")
        .then((m) => m.animateHeadlines())
        .catch((err) => console.warn("Headline animation unavailable:", err));
    }, 2500);
  }
}
