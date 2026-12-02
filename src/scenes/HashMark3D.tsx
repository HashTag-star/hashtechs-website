import { forwardRef, useMemo } from "react";
import * as THREE from "three";

export const BLUE = "#1A3A6B";
export const GOLD = "#D4A017";

// Proportions come from the logo (34 x 48 units): bars 6 wide, verticals at x=±8, horizontals at y=±9 from the centre.
// One world unit = 15 logo units, so the mark is 3.2 tall.
const U = 3.2 / 48;
export const BAR_R = 3 * U; // fully rounded ends, like the logo's rx=3
const V_LEN = 48 * U - 2 * BAR_R;
const H_LEN = 34 * U - 2 * BAR_R;

export type BarSpec = { id: string; vertical: boolean; home: [number, number, number]; scatter: [number, number, number]; spin: [number, number]; color: string };

export const BARS: BarSpec[] = [
  { id: "v1", vertical: true, home: [-8 * U, 0, -0.12], scatter: [-4.6, 2.6, -2.5], spin: [1.3, 0.9], color: BLUE },
  { id: "v2", vertical: true, home: [8 * U, 0, -0.12], scatter: [4.2, -2.8, 2.4], spin: [-1.1, -1.2], color: BLUE },
  { id: "h1", vertical: false, home: [0, 9 * U, 0.12], scatter: [-4.0, -2.9, 2.8], spin: [0.9, 1.4], color: GOLD },
  { id: "h2", vertical: false, home: [0, -9 * U, 0.12], scatter: [4.5, 2.5, -2.9], spin: [-1.4, 1.0], color: GOLD },
];

/** The four bars as capsules. The parent group animates them through the returned refs (see HeroScene). */
export const Bars = forwardRef<THREE.Mesh[], { materialBoost?: number }>(function Bars(_props, ref) {
  const vGeo = useMemo(() => new THREE.CapsuleGeometry(BAR_R, V_LEN, 6, 20), []);
  const hGeo = useMemo(() => new THREE.CapsuleGeometry(BAR_R, H_LEN, 6, 20), []);
  const blue = useMemo(() => new THREE.MeshStandardMaterial({ color: BLUE, roughness: 0.35, metalness: 0.25, emissive: "#102a55", emissiveIntensity: 0.55 }), []);
  const gold = useMemo(() => new THREE.MeshStandardMaterial({ color: GOLD, roughness: 0.3, metalness: 0.4, emissive: "#5a4000", emissiveIntensity: 0.25 }), []);
  const refs = ref as React.MutableRefObject<THREE.Mesh[]>;
  if (refs && !refs.current) refs.current = [];
  return (
    <>
      {BARS.map((b, i) => (
        <mesh
          key={b.id}
          ref={(m) => {
            if (m && refs) refs.current[i] = m;
          }}
          geometry={b.vertical ? vGeo : hGeo}
          material={b.color === BLUE ? blue : gold}
          rotation={[0, 0, b.vertical ? 0 : Math.PI / 2]}
        />
      ))}
    </>
  );
});
