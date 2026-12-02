import { useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollState } from "./scrollState";

/**
 * Hashtechs light field: a soft, slowly drifting wash of brand blue and gold behind the hero mark.
 * One plane, one cheap fragment shader (no textures, no loops, no extra render passes), drawn in screen space.
 * The gold light follows the cursor a little; scrolling cools the light from gold toward blue.
 */
const vertexShader = /* glsl */ `
  void main() {
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision mediump float;
  uniform vec2 uRes;
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uProgress;
  uniform vec3 uBlue;
  uniform vec3 uGold;

  float glow(vec2 p, vec2 c, float r) {
    float d = length(p - c);
    return exp(-(d * d) / (r * r));
  }

  void main() {
    // Aspect-correct coordinates, centred, roughly -1..1 vertically.
    vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
    float t = uTime * 0.12;

    vec2 goldC = vec2(0.55 + 0.12 * sin(t * 1.3), 0.18 + 0.10 * cos(t)) + uPointer * 0.12;
    vec2 blueA = vec2(-0.35 + 0.15 * cos(t * 0.9), -0.25 + 0.12 * sin(t * 1.1));
    vec2 blueB = vec2(0.85 + 0.10 * sin(t * 0.7), -0.45 + 0.08 * cos(t * 1.4));

    float g = glow(p, goldC, 0.42) * mix(0.55, 0.18, uProgress);
    float b = glow(p, blueA, 0.65) * 0.55 + glow(p, blueB, 0.5) * mix(0.35, 0.6, uProgress);

    vec3 col = uBlue * b + uGold * g;
    // fade out toward the bottom edge so the light never ends in a hard line (on phones the canvas is a short band)
    float edge = smoothstep(0.0, 0.4, gl_FragCoord.y / uRes.y);
    float a = clamp(b + g, 0.0, 0.85) * edge;
    col *= edge;
    // light dithering so the soft gradients do not band on 8-bit screens
    a += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
    gl_FragColor = vec4(min(col / max(a, 0.001), vec3(1.0)), a);
    #include <colorspace_fragment>
  }
`;

export function LightField() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
        depthTest: false,
        uniforms: {
          uRes: { value: new THREE.Vector2(1, 1) },
          uTime: { value: 0 },
          uPointer: { value: new THREE.Vector2() },
          uProgress: { value: 0 },
          uBlue: { value: new THREE.Color("#2E5AA8") },
          uGold: { value: new THREE.Color("#D4A017") },
        },
      }),
    [],
  );
  const geometry = useMemo(() => new THREE.PlaneGeometry(60, 40), []);

  useFrame((state, dt) => {
    const u = material.uniforms;
    const dpr = state.gl.getPixelRatio();
    u.uRes.value.set(state.size.width * dpr, state.size.height * dpr);
    u.uTime.value += dt;
    u.uPointer.value.lerp(state.pointer, Math.min(1, dt * 2));
    u.uProgress.value += (scrollState.hero.progress - u.uProgress.value) * Math.min(1, dt * 4);
  });

  // Far behind everything, drawn first.
  return <mesh geometry={geometry} material={material} position={[0, 0, -8]} renderOrder={-1} frustumCulled={false} />;
}
