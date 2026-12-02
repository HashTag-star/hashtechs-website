import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { BARS, Bars, GOLD } from "./HashMark3D";
import { fitScale, isWideLayout } from "./SceneCanvas";
import { scrollState } from "./scrollState";

const { damp, lerp } = THREE.MathUtils;

// Three things sit around "useful software" at the centre: customers, everyday work, reliable systems.
const NODES = [
  { angle: Math.PI / 2, color: "#2E5AA8" },
  { angle: Math.PI / 2 + (Math.PI * 2) / 3, color: GOLD },
  { angle: Math.PI / 2 + (Math.PI * 4) / 3, color: "#5A6270" },
];
const RADIUS = 2.0;
const CORE_R = 0.78;
const NODE_R = 0.34;

function SystemMap() {
  const tilt = useRef<THREE.Group>(null!);
  const map = useRef<THREE.Group>(null!);
  const nodeRefs = useRef<(THREE.Mesh | null)[]>([]);
  const pulseRefs = useRef<(THREE.Mesh | null)[]>([]);
  const s = useRef({ p: 0, x: 0, y: 0, ox: 0, oy: 0, active: [1, 1, 1] });

  const ball = useMemo(() => new THREE.SphereGeometry(1, 28, 20), []);
  const link = useMemo(() => new THREE.CylinderGeometry(0.035, 0.035, 1, 10), []);
  const ring = useMemo(() => new THREE.TorusGeometry(CORE_R, 0.025, 8, 64), []);
  const linkMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#1A3A6B", roughness: 0.6, transparent: true, opacity: 0.55 }), []);

  useFrame((state, dt) => {
    const k = s.current;
    const wide = isWideLayout();
    k.p = damp(k.p, scrollState.showcase.progress, 4, dt);
    k.x = damp(k.x, state.pointer.x, 3, dt);
    k.y = damp(k.y, state.pointer.y, 3, dt);
    k.ox = damp(k.ox, wide ? 2.1 : 0, 3, dt);
    k.oy = 0;

    const cam = state.camera as THREE.PerspectiveCamera;
    const halfW = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * cam.position.z * (state.size.width / state.size.height);
    const halfH = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * cam.position.z;
    const fit = Math.min(fitScale(Math.abs(k.ox) + RADIUS + NODE_R + 0.2, halfW), (halfH * 0.8) / (RADIUS + NODE_R * 1.45 + 0.1));
    tilt.current.scale.setScalar(fit);
    tilt.current.position.set(k.ox * fit, k.oy * fit, 0);

    // The whole map swings gently as you scroll and leans toward the cursor.
    map.current.rotation.y = (k.p - 0.5) * 1.2 + k.x * 0.35;
    map.current.rotation.x = -k.y * 0.25 - 0.15;
    state.camera.position.z = 7.5 - k.p * 0.6;

    // The node described by the text on screen grows; the others settle back.
    const active = k.p < 0.29 ? 0 : k.p < 0.61 ? 1 : 2;
    NODES.forEach((_, i) => {
      k.active[i] = damp(k.active[i], i === active ? 1.45 : 1, 6, dt);
      const m = nodeRefs.current[i];
      if (m) {
        m.scale.setScalar(NODE_R * k.active[i]);
        (m.material as THREE.MeshStandardMaterial).emissiveIntensity = lerp(0.1, 0.9, (k.active[i] - 1) / 0.45);
      }
      const pulse = pulseRefs.current[i];
      if (pulse) {
        const t = (state.clock.elapsedTime * 0.35 + i / 3) % 1;
        const a = NODES[i].angle;
        const r = lerp(CORE_R, RADIUS - NODE_R, t);
        pulse.position.set(Math.cos(a) * r, Math.sin(a) * r, 0.02);
      }
    });
  });

  return (
    <group ref={tilt}>
      <group ref={map}>
        {/* centre: the hash mark inside a ring */}
        <mesh geometry={ring} rotation={[0, 0, 0]}>
          <meshStandardMaterial color="#1A3A6B" roughness={0.5} />
        </mesh>
        <group scale={0.36}>
          <MiniMark />
        </group>

        {NODES.map((n, i) => {
          const a = n.angle;
          const len = RADIUS - CORE_R - NODE_R;
          const mid = CORE_R + len / 2 + 0.0;
          return (
            <group key={i}>
              <mesh geometry={link} material={linkMat} position={[Math.cos(a) * mid, Math.sin(a) * mid, 0]} rotation={[0, 0, a - Math.PI / 2]} scale={[1, len, 1]} />
              <mesh
                ref={(m) => {
                  nodeRefs.current[i] = m;
                }}
                geometry={ball}
                position={[Math.cos(a) * RADIUS, Math.sin(a) * RADIUS, 0]}
                scale={NODE_R}
              >
                <meshStandardMaterial color={n.color} roughness={0.35} metalness={0.2} emissive={n.color} emissiveIntensity={0.1} />
              </mesh>
              <mesh
                ref={(m) => {
                  pulseRefs.current[i] = m;
                }}
                geometry={ball}
                scale={0.07}
              >
                <meshBasicMaterial color={GOLD} />
              </mesh>
            </group>
          );
        })}
      </group>
    </group>
  );
}

/** Static (non-animated) copy of the hash mark for the centre of the map. */
function MiniMark() {
  const bars = useRef<THREE.Mesh[]>([]);
  useFrame(() => {
    BARS.forEach((b, i) => {
      const m = bars.current[i];
      if (m) m.position.set(...b.home);
    });
  });
  return <Bars ref={bars} />;
}

export function ShowcaseScene() {
  return (
    <>
      <ambientLight intensity={1.0} />
      <directionalLight position={[3, 4, 5]} intensity={2.4} />
      <directionalLight position={[-4, -2, 3]} intensity={0.9} color="#D4A017" />
      <SystemMap />
    </>
  );
}
