import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { BARS, Bars } from "./HashMark3D";
import { LightField } from "./LightField";
import { fitScale, isWideLayout } from "./SceneCanvas";
import { scrollState } from "./scrollState";

const { damp, clamp, lerp } = THREE.MathUtils;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * Hero: the Hashtechs hash mark assembles itself on load, then scrolling pulls the four bars apart and
 * brings them back together after one full turn. The cursor tilts it.
 */
function HashHero() {
  const tilt = useRef<THREE.Group>(null!);
  const spin = useRef<THREE.Group>(null!);
  const dots = useRef<THREE.InstancedMesh>(null!);
  const bars = useRef<THREE.Mesh[]>([]);
  const s = useRef({ p: 0, x: 0, y: 0, ox: 0, oy: 0, intro: 0 });

  const dotMatrices = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => {
        const a = (i / 30) * Math.PI * 2;
        const r = 2.7 + (i % 3) * 0.28;
        const m = new THREE.Matrix4();
        m.compose(
          new THREE.Vector3(Math.cos(a) * r, Math.sin(i * 1.9) * 0.9, Math.sin(a) * r),
          new THREE.Quaternion(),
          new THREE.Vector3().setScalar(0.018 + (i % 4) * 0.008),
        );
        return m;
      }),
    [],
  );
  const dotGeo = useMemo(() => new THREE.SphereGeometry(1, 10, 8), []);

  useLayoutEffect(() => {
    dotMatrices.forEach((m, i) => dots.current.setMatrixAt(i, m));
    dots.current.instanceMatrix.needsUpdate = true;
  }, [dotMatrices]);

  useFrame((state, dt) => {
    const k = s.current;
    const wide = isWideLayout();
    k.intro = Math.min(1, k.intro + dt / 1.6); // assemble over ~1.6 s on load
    k.p = damp(k.p, scrollState.hero.progress, 4, dt);
    k.x = damp(k.x, state.pointer.x, 3, dt);
    k.y = damp(k.y, state.pointer.y, 3, dt);
    k.ox = damp(k.ox, wide ? 2.0 : 0, 3, dt);
    k.oy = 0;

    const cam = state.camera as THREE.PerspectiveCamera;
    const halfW = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * cam.position.z * (state.size.width / state.size.height);
    const halfH = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * cam.position.z;
    const fit = Math.min(fitScale(Math.abs(k.ox) + 2.1, halfW), (halfH * 0.8) / 1.95); // fit both width and height
    tilt.current.scale.setScalar(fit);
    tilt.current.position.set(k.ox * fit, k.oy * fit, 0);
    tilt.current.rotation.set(-k.y * 0.25, 0, k.x * 0.08);

    // scroll: pull apart to a peak at p = 0.5, back together by p = 1; one full turn about Y.
    const apart = Math.sin(clamp(k.p, 0, 1) * Math.PI) * 0.6;
    spin.current.rotation.y = k.p * Math.PI * 2 + k.x * 0.4 + (1 - easeOut(k.intro)) * 0.8;

    const e = easeOut(k.intro);
    BARS.forEach((b, i) => {
      const m = bars.current[i];
      if (!m) return;
      const out = 1 - e; // 1 = scattered, 0 = home
      m.position.set(
        lerp(b.home[0], b.scatter[0], out) + (b.vertical ? Math.sign(b.home[0]) * apart : 0),
        lerp(b.home[1], b.scatter[1], out) + (!b.vertical ? Math.sign(b.home[1]) * apart : 0),
        lerp(b.home[2], b.scatter[2], out) + Math.sign(b.home[2]) * apart * 0.8,
      );
      m.rotation.x = b.spin[0] * out;
      m.rotation.y = b.spin[1] * out;
      m.rotation.z = (b.vertical ? 0 : Math.PI / 2) + b.spin[0] * out * 0.5;
    });
    dots.current.rotation.y = state.clock.elapsedTime * 0.12 + k.p * 2;
    state.camera.position.z = 7.5 - k.p * 0.4;
  });

  return (
    <group ref={tilt}>
      <group ref={spin}>
        <Bars ref={bars} />
        <instancedMesh ref={dots} args={[dotGeo, undefined, 30]}>
          <meshBasicMaterial color="#c4cddb" transparent opacity={0.55} />
        </instancedMesh>
      </group>
    </group>
  );
}

export function HeroScene() {
  return (
    <>
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 4, 5]} intensity={2.8} />
      <directionalLight position={[-4, 2, -3]} intensity={2.2} color="#7fa8ff" />
      <directionalLight position={[2, -3, 3]} intensity={0.8} color="#D4A017" />
      <LightField />
      <HashHero />
    </>
  );
}
