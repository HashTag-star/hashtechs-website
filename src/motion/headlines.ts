// Lazy chunk: section headlines rise line by line as they scroll into view (GSAP SplitText, part of gsap 3.15).
// Rules: never the hero h1 (it is the page's main paint), never a heading already on screen (no flash or layout
// jump), text stays real text in the DOM (SplitText labels the heading for screen readers), and the split is undone
// as soon as each heading has finished, so the plain markup comes back.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

export async function animateHeadlines() {
  await document.fonts.ready; // split after the web font is in, so lines break where they will finally break
  const below = Array.from(document.querySelectorAll<HTMLElement>("main h2")).filter(
    (h) => h.getBoundingClientRect().top > window.innerHeight,
  );

  below.forEach((h) => {
    SplitText.create(h, {
      type: "lines",
      mask: "lines",
      autoSplit: true,
      onSplit(self) {
        return gsap.from(self.lines, {
          yPercent: 110,
          stagger: 0.08,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: h, start: "top 88%", once: true },
          onComplete: () => self.revert(),
        });
      },
    });
  });
  ScrollTrigger.refresh();
}
