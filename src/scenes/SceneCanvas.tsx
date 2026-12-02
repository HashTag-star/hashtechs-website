import { Component, useEffect, useState, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";

class Boundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/**
 * One small transparent canvas for one section. It only renders while that section is near the viewport,
 * lowers its pixel ratio if frames get slow, and reports a lost GPU context so the page can fall back to the static art.
 */
export function SceneCanvas({
  story,
  onReady,
  onFail,
  children,
}: {
  story: HTMLElement;
  onReady: () => void;
  onFail: () => void;
  children: ReactNode;
}) {
  const [dpr, setDpr] = useState(1.5);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    io.observe(story);
    return () => io.disconnect();
  }, [story]);

  return (
    <Boundary onError={onFail}>
      <Canvas
        dpr={[1, dpr]}
        frameloop={visible ? "always" : "never"}
        camera={{ position: [0, 0, 7.5], fov: 35, near: 0.1, far: 30 }}
        gl={{ antialias: true, alpha: true, powerPreference: "default" }}
        // The canvas ignores pointer events (the page must scroll), so read the cursor across the whole section instead.
        eventSource={story}
        eventPrefix="client"
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            onFail();
          });
          onReady();
        }}
      >
        <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.5)} />
        {children}
      </Canvas>
    </Boundary>
  );
}

/** Side-by-side layout (3D on the right) from tablet width up; on phones the 3D has its own region above the text. */
export const isWideLayout = () => window.innerWidth >= 768;

/** Half the visible width at the object's distance, used to shrink objects so they never leave a narrow screen. */
export function fitScale(halfExtent: number, halfWidth: number, margin = 0.92) {
  return Math.min(1, (halfWidth * margin) / halfExtent);
}
