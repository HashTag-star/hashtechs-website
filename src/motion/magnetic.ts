/**
 * Magnetic buttons (our own code, ~40 lines, no library).
 * Elements marked [data-magnetic] drift a few pixels toward the cursor while it is over them.
 * Only for a real mouse or trackpad, and never when the visitor asked for reduced motion.
 * Uses `transform` (Tailwind's translate utilities use the separate `translate` property, so they still work).
 */
const MAX = 7; // px

export function startMagnetic() {
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!fine.matches || reduced.matches) return;

  document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
    let frame = 0;
    let tx = 0;
    let ty = 0;
    const apply = () => {
      frame = 0;
      el.style.transform = tx || ty ? `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)` : "";
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };

    el.style.transition = "transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)";
    el.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse" || reduced.matches) return;
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2); // -1..1
      const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      tx = Math.max(-1, Math.min(1, dx)) * MAX;
      ty = Math.max(-1, Math.min(1, dy)) * MAX * 0.6;
      queue();
    });
    const reset = () => {
      tx = 0;
      ty = 0;
      queue();
    };
    el.addEventListener("pointerleave", reset);
    el.addEventListener("blur", reset, true);
  });
}
