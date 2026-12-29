"use client";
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

// Loose splinters of the same metal, drifting around the brain.
export function Splinters({ target, still, count }: { target: React.RefObject<THREE.Group | null>; still: boolean; count: number }) {
  const g = useRef<THREE.Group>(null);
  const ref = useRef<THREE.InstancedMesh>(null);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#b8b8b8", metalness: 1, roughness: 0, envMapIntensity: 1.5, flatShading: true }), []);
  useEffect(() => {
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    let seed = 11;
    const r = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    for (let i = 0; i < count; i++) {
      const a = r() * Math.PI * 2, d = 2.15 + r() * 0.6, s = 0.014 + r() ** 3 * 0.07;
      m.compose(new THREE.Vector3(Math.cos(a) * d, (r() - 0.5) * 3.1, Math.sin(a) * d), q.setFromEuler(e.set(r() * 6, r() * 6, r() * 6)), new THREE.Vector3(s, s * (1 + r() * 2.5), s * 0.5));
      ref.current!.setMatrixAt(i, m);
    }
    ref.current!.instanceMatrix.needsUpdate = true;
  }, [count]);
  useFrame((s) => {
    if (!g.current || !target.current) return;
    g.current.position.copy(target.current.position);
    g.current.scale.setScalar(target.current.scale.x);
    if (!still) { g.current.rotation.y = s.clock.elapsedTime * 0.05; g.current.rotation.x = Math.sin(s.clock.elapsedTime * 0.09) * 0.08; }
  });
  return <group ref={g}><instancedMesh ref={ref} args={[undefined, mat, count]} frustumCulled={false}><tetrahedronGeometry args={[1, 0]} /></instancedMesh></group>;
}
