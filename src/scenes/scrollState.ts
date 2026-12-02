// Shared, mutable scroll progress per scene (0 at the top of its section, 1 at the end).
// GSAP ScrollTrigger writes it; the render loop reads it. Deliberately NOT React state, so scrolling causes no re-renders.
export const scrollState = { hero: { progress: 0 }, showcase: { progress: 0 } };
export type SceneKind = keyof typeof scrollState;
