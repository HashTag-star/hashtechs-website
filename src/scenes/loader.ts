// Tiny gatekeeper (no three.js here). Decides whether 3D is appropriate and loads it lazily, so the text and the
// static art render immediately and the page works without any of it.

import type { SceneKind } from "./scrollState";

const root = document.documentElement;

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function hasWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Visitors who explicitly turned on Data Saver keep the light static page.
 * We deliberately do NOT use `effectiveType` ("2g"/"3g"): Chrome guesses it from recent round-trip times, it flips
 * between visits on ordinary Wi-Fi and mobile networks (it switched the whole site to static on our own test machine),
 * and the 3D now loads only after the page is usable, so a slow link just means the 3D arrives a little later.
 */
function savingData(): boolean {
  const c = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return c?.saveData === true;
}

const stories = () => Array.from(document.querySelectorAll<HTMLElement>("[data-story]"));

/** Everything back to the plain layout + static art (reduced motion, no WebGL, data saver). */
function staticEverywhere(reason: string) {
  root.classList.remove("motion");
  stories().forEach((s) => (s.dataset.scene = `static:${reason}`));
}

/** Just one section falls back (its 3D failed); the rest of the page is unaffected. */
function failStory(story: HTMLElement, reason: string) {
  story.classList.remove("scene-ready");
  story.classList.add("scene-failed");
  story.dataset.scene = `static:${reason}`;
}

/**
 * Runs `fn` once: on the first scroll, pointer, touch or key interaction, or after `delayMs` once the browser is idle.
 * Shared by the 3D loader and the headline animation loader.
 */
export function whenSettled(fn: () => void, delayMs: number) {
  let done = false;
  const events = ["pointermove", "pointerdown", "touchstart", "wheel", "keydown", "scroll"] as const;
  const run = () => {
    if (done) return;
    done = true;
    events.forEach((ev) => window.removeEventListener(ev, run));
    fn();
  };
  events.forEach((ev) => window.addEventListener(ev, run, { once: true, passive: true }));
  const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
  setTimeout(() => (idle ? idle(run, { timeout: 2000 }) : run()), delayMs);
}

export function start3D() {
  // If the visitor turns on reduced motion while the page is open, drop back to the static version.
  window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", (e) => {
    if (e.matches) location.reload();
  });

  const go = () => {
    if (reducedMotion()) return staticEverywhere("reduced-motion");
    if (savingData()) return staticEverywhere("save-data");
    if (!hasWebGL()) return staticEverywhere("no-webgl");

    let entry: Promise<typeof import("./entry")> | undefined;
    const mount = (story: HTMLElement) => {
      const kind = story.dataset.story as SceneKind;
      entry ??= import("./entry");
      entry
        .then((m) => m.mountScene(kind, story, () => failStory(story, "scene-error")))
        .then(() => {
          story.classList.add("scene-ready");
          story.dataset.scene = "3d";
        })
        .catch((err) => {
          console.warn(`3D scene "${kind}" unavailable, using static fallback:`, err);
          failStory(story, "load-error");
        });
    };

    stories().forEach((story) => {
      if (story.dataset.story === "hero") {
        // The static art is already on screen, so the heavy 3D code can wait: it loads on the visitor's first
        // interaction, or after a quiet moment, whichever comes first. It never competes with the first paint.
        whenSettled(() => mount(story), 3500);
      } else {
        // every other section creates its WebGL context only when it is about to be scrolled into view
        const io = new IntersectionObserver(
          ([e]) => {
            if (e.isIntersecting) {
              io.disconnect();
              mount(story);
            }
          },
          { rootMargin: "60% 0px" },
        );
        io.observe(story);
      }
    });
  };

  if (document.readyState === "complete") go();
  else window.addEventListener("load", go, { once: true });
}
