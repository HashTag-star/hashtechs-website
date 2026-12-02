import { createRoot } from "react-dom/client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SceneCanvas } from "./SceneCanvas";
import { scrollState, type SceneKind } from "./scrollState";

// Each scene is its own small chunk: the showcase code is only fetched when that section is about to be seen.
const loadScene = (kind: SceneKind) =>
  kind === "hero" ? import("./HeroScene").then((m) => m.HeroScene) : import("./ShowcaseScene").then((m) => m.ShowcaseScene);

gsap.registerPlugin(ScrollTrigger);

/**
 * Mounts one 3D scene into a story section and wires that section's scroll to it. Resolves once the canvas exists.
 * `onFail` is called if the scene breaks later (error or lost GPU context); this scene is then torn down.
 */
export async function mountScene(kind: SceneKind, story: HTMLElement, onFail: () => void): Promise<void> {
  const SceneContent = await loadScene(kind);
  const sceneEl = story.querySelector<HTMLElement>(".scene");
  if (!sceneEl) throw new Error("no .scene element");
  const beats = gsap.utils.toArray<HTMLElement>(".beat", story);
  const hint = story.querySelector<HTMLElement>(".scroll-hint");
  const animated = [...beats, hint].filter(Boolean) as HTMLElement[];

  // Mount into our own child so the static fallback art inside .scene is never wiped.
  const host = document.createElement("div");
  host.className = "gl-host";
  sceneEl.appendChild(host);
  const root = createRoot(host);

  let ready = false;
  const teardown = () => {
    ScrollTrigger.getAll()
      .filter((t) => t.trigger === story)
      .forEach((t) => t.kill());
    gsap.killTweensOf(animated);
    gsap.set(animated, { clearProps: "all" });
    root.unmount();
    host.remove();
    scrollState[kind].progress = 0;
  };
  const fail = () => {
    teardown();
    onFail();
  };

  ScrollTrigger.create({
    trigger: story,
    start: "top top",
    end: "bottom bottom",
    onUpdate: (self) => {
      scrollState[kind].progress = self.progress;
    },
  });

  if (beats.length === 3) {
    const [b0, b1, b2] = beats;
    gsap.set([b1, b2], { opacity: 0, y: 14 });
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: story, start: "top top", end: "bottom bottom", scrub: 0.6 },
    });
    if (hint) tl.to(hint, { opacity: 0, duration: 0.06 }, 0.02);
    tl.to(b0, { opacity: 0, y: -14, duration: 0.08 }, 0.26)
      .to(b1, { opacity: 1, y: 0, duration: 0.08 }, 0.32)
      .to(b1, { opacity: 0, y: -14, duration: 0.08 }, 0.58)
      .to(b2, { opacity: 1, y: 0, duration: 0.08 }, 0.64)
      .set({}, {}, 1); // pad to length 1 so the timeline maps exactly onto the scroll range
  }

  return new Promise<void>((resolve, reject) => {
    const timer = window.setTimeout(() => {
      if (!ready) {
        teardown();
        reject(new Error("WebGL canvas was not created in time"));
      }
    }, 6000);
    root.render(
      <SceneCanvas
        story={story}
        onReady={() => {
          ready = true;
          window.clearTimeout(timer);
          resolve();
        }}
        onFail={fail}
      >
        <SceneContent />
      </SceneCanvas>,
    );
  });
}
