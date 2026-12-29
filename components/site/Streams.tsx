"use client";
/* eslint-disable react-hooks/immutability -- three.js uniforms are mutated every frame by design */
import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { getPose } from "@/lib/stage";

const MAX = 8, COMETS = 4, TRAIL = 46, LINE = 420;

// Light travelling between the glass nodes in the page (elements with data-port) and the brain in the scene.
export function Streams({ target, still }: { target: React.RefObject<THREE.Group | null>; still: boolean }) {
  const { camera, size, viewport } = useThree();
  const power = useRef(0);
  const { geo, mat } = useMemo(() => {
    const n = MAX * (COMETS * TRAIL + LINE), a = new Float32Array(n * 4);
    let i = 0;
    for (let c = 0; c < MAX; c++) {
      // x: curve, y: offset along it, z: 0..1 position in the comet tail (or -1 for the resting line), w: random
      for (let k = 0; k < COMETS; k++) { const w = Math.random(); for (let t = 0; t < TRAIL; t++, i++) a.set([c, k / COMETS + c * 0.137, t / TRAIL, w], i * 4); }
      for (let t = 0; t < LINE; t++, i++) a.set([c, t / LINE, -1, Math.random()], i * 4);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    geo.setAttribute("a", new THREE.BufferAttribute(a, 4));
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: {
        uA: { value: Array.from({ length: MAX }, () => new THREE.Vector4()) }, uB: { value: new THREE.Vector3() },
        uT: { value: 0 }, uPower: { value: 0 }, uPx: { value: 1 },
      },
      vertexShader: /* glsl */ `
        attribute vec4 a; uniform vec4 uA[${MAX}]; uniform vec3 uB; uniform float uT, uPower, uPx; varying float vI;
        void main() {
          vec4 s = uA[int(a.x + .5)];
          bool line = a.z < 0.;
          float back = step(.5, fract(a.y * 2. + .25)); // agents: every other comet carries the answer back; data (w = 2) only flows in
          float t = line ? a.y : fract(a.y + uT * (.13 + .03 * a.w)) * 1.35 - a.z * .2;
          float shown = line ? 1. : step(0., t) * step(t, 1.);
          t = clamp(t, 0., 1.); if (!line && back > .5 && s.w < 1.5) t = 1. - t;
          vec3 A = s.xyz, B = uB + vec3((A.x - uB.x) * .2, sign(A.y - uB.y) * .55, 0.);
          vec3 c1 = vec3(A.x, mix(A.y, B.y, .62), A.z), c2 = vec3(B.x, mix(A.y, B.y, .3), B.z);
          float q = 1. - t; vec3 p = q*q*q*A + 3.*q*q*t*c1 + 3.*q*t*t*c2 + t*t*t*B;
          float head = 1. - a.z;
          vI = line ? .3 : 1.25 * head * head;
          vI *= shown * min(s.w, 1.) * uPower * (line ? smoothstep(.62, .3, t) : smoothstep(.86, .56, t)) * smoothstep(0., .04, t);
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
          gl_PointSize = uPx * (line ? 2.1 : mix(1.6, 7.5, head * head));
        }`,
      fragmentShader: /* glsl */ `
        varying float vI;
        void main() { float d = length(gl_PointCoord - .5) * 2.; float g = exp(-d * d * 3.5) * (1. - smoothstep(.8, 1., d)); gl_FragColor = vec4(vec3(1.25, 1.28, 1.35) * g * vI, g * vI); }`,
    });
    return { geo, mat };
  }, []);
  useEffect(() => () => { geo.dispose(); mat.dispose(); }, [geo, mat]);
  const v = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, dt) => {
    const on = getPose() === "layer" ? 1 : 0, u = mat.uniforms;
    power.current += (on - power.current) * (still ? 1 : 1 - Math.exp(-Math.min(dt, 0.05) * 3));
    u.uPower.value = power.current;
    if (power.current < 0.01 || !target.current) return;
    u.uT.value = still ? 3.1 : state.clock.elapsedTime;
    u.uPx.value = state.gl.getPixelRatio();
    u.uB.value.copy(target.current.position).setZ(1.2);
    const ports = document.querySelectorAll<HTMLElement>("[data-port]");
    for (let i = 0; i < MAX; i++) {
      const s = u.uA.value[i] as THREE.Vector4, el = ports[i];
      if (!el) { s.w = 0; continue; }
      const r = el.getBoundingClientRect();
      const top = el.dataset.port === "top", x = r.left + r.width / 2, y = top ? r.bottom + 6 : r.top - 6;
      // screen point -> the plane z = 0.4 in front of the brain's centre
      v.set((x / size.width) * 2 - 1, 1 - (y / size.height) * 2, 0.5).unproject(camera).sub(camera.position).normalize();
      v.multiplyScalar((0.4 - camera.position.z) / v.z).add(camera.position);
      s.set(v.x, v.y, 0.4, Math.abs(v.y) > viewport.height * 0.75 ? 0 : top ? 1 : 2);
    }
  });
  return <points geometry={geo} material={mat} frustumCulled={false} renderOrder={2} />;
}

// Loose splinters of the same metal, drifting around the brain. A flat triangle mirrors a single spot of the studio
// and often looks like dull grey paper, so each splinter is a many-sided chip that tumbles and catches light.
function chip() {
  // a long, slightly crooked double-ended crystal: 6 sides, two shoulders, two tips
  const ring = (y: number, r: number, turn: number) => Array.from({ length: 6 }, (_, i) => { const a = (i / 6) * Math.PI * 2 + turn, k = r * (i % 2 ? 0.72 : 1); return [Math.cos(a) * k, y, Math.sin(a) * k]; });
  const a = ring(0.32, 0.3, 0), b = ring(-0.26, 0.36, 0.45), top = [0.08, 1, -0.05], end = [-0.06, -0.85, 0.07], v: number[] = [];
  for (let i = 0; i < 6; i++) {
    const n = (i + 1) % 6;
    v.push(...top, ...a[n], ...a[i], ...a[i], ...a[n], ...b[i], ...b[i], ...a[n], ...b[n], ...b[i], ...b[n], ...end);
  }
  return new Float32Array(v);
}

// repeatable random numbers, so the cloud looks the same on every visit
function random(seed: number) {
  let n = seed;
  return () => ((n = (n * 16807) % 2147483647) - 1) / 2147483646;
}

function cloud(count: number) {
  const r = random(11);
  const at = new Float32Array(count * 4), spin = new Float32Array(count * 4), shape = new Float32Array(count * 2);
  for (let i = 0; i < count; i++) {
    const a = r() * Math.PI * 2, d = 2.2 + r() * 0.6;
    // w: size. Flattened towards the viewer so none of them drifts up to the lens.
    at.set([Math.cos(a) * d, (r() - 0.5) * 3.1, Math.sin(a) * d * 0.7 - 0.3, 0.022 + r() ** 3 * 0.062], i * 4);
    spin.set([r() - 0.5, r() - 0.5, r() - 0.5, 0.35 + r() * 0.75], i * 4);
    shape.set([0.55 + r() * 0.7, 0.35 + r() * 0.5], i * 2);
  }
  const geo = new THREE.InstancedBufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(chip(), 3));
  geo.setAttribute("aAt", new THREE.InstancedBufferAttribute(at, 4));
  geo.setAttribute("aSpin", new THREE.InstancedBufferAttribute(spin, 4));
  geo.setAttribute("aShape", new THREE.InstancedBufferAttribute(shape, 2));
  geo.instanceCount = count;
  return geo;
}

export function Splinters({ target, still, count }: { target: React.RefObject<THREE.Group | null>; still: boolean; count: number }) {
  const g = useRef<THREE.Group>(null);
  const { geo, mat, time } = useMemo(() => {
    const geo = cloud(count);
    const time = { value: 4 };
    const mat = new THREE.MeshStandardMaterial({ color: "#c4c7cc", metalness: 1, roughness: 0.04, envMapIntensity: 1.7, flatShading: true });
    mat.onBeforeCompile = (s) => {
      s.uniforms.uTime = time;
      s.vertexShader = s.vertexShader
        .replace("#include <common>", `#include <common>
          attribute vec4 aAt, aSpin; attribute vec2 aShape; uniform float uTime;`)
        .replace("#include <begin_vertex>", `
          vec3 k = normalize(aSpin.xyz + 1e-3), q = position * vec3(aShape.x, 1.25, aShape.y) * aAt.w;
          float an = uTime * aSpin.w + aSpin.x * 40., cs = cos(an), sn = sin(an);
          vec3 transformed = q * cs + cross(k, q) * sn + k * dot(k, q) * (1. - cs) + aAt.xyz;`);
      s.fragmentShader = s.fragmentShader.replace("#include <opaque_fragment>", `
        // neutral silver, more contrast between neighbouring faces, and a hard glint when a face swings past the key light
        float lum = dot(outgoingLight, vec3(.2126, .7152, .0722));
        lum = .035 + 1.5 * pow(lum, 1.25);
        vec3 R = reflect(-normalize(vViewPosition), normalize(normal));
        lum += 2.4 * pow(max(dot(R, normalize(vec3(.35, .75, .55))), 0.), 14.) + .9 * pow(max(dot(R, normalize(vec3(-.8, .2, .5))), 0.), 10.);
        outgoingLight = vec3(.97, .985, 1.03) * lum;
        #include <opaque_fragment>`);
    };
    return { geo, mat, time };
  }, [count]);
  useEffect(() => () => { geo.dispose(); mat.dispose(); }, [geo, mat]);
  useFrame((s) => {
    if (!g.current || !target.current) return;
    g.current.position.copy(target.current.position);
    g.current.scale.setScalar(target.current.scale.x);
    if (still) return;
    time.value = s.clock.elapsedTime;
    g.current.rotation.y = s.clock.elapsedTime * 0.05;
    g.current.rotation.x = Math.sin(s.clock.elapsedTime * 0.09) * 0.08;
  });
  return <group ref={g}><mesh geometry={geo} material={mat} frustumCulled={false} /></group>;
}
