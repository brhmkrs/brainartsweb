"use client";
/* eslint-disable react-hooks/immutability -- three.js uniforms are mutated every frame by design */
import { Component, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF, Environment, PerformanceMonitor } from "@react-three/drei";
import { EffectComposer, Bloom, SMAA } from "@react-three/postprocessing";
import * as THREE from "three";
import { getPose, onPose, type Lobe, type Pose } from "@/lib/stage";
import { LOBES } from "@/lib/copy";
import { buildShards, SHARD_MOVE, SHARD_PARS } from "./shards";
import { Splinters, Streams } from "./Streams";
import Loader from "./Loader";

type P = { x: number; y: number; s: number; rx: number; ry: number };
// x is a fraction of half the view width; the active lobe is turned to face the reader.
const POSES: Record<Pose, P> = {
  hero:       { x: 0.33, y: 0.0, s: 1.3, rx: 0.06, ry: -0.12 },
  layer:      { x: 0.3, y: 0.0, s: 0.72, rx: 0.08, ry: 0.15 }, // x and y follow [data-brain] in the page
  temporal:   { x: 0.25, y: 0.1, s: 1.26, rx: -0.05, ry: 0.1 },
  parietal:   { x: 0.25, y: -0.1, s: 1.26, rx: 0.62, ry: 0.55 },
  occipital:  { x: 0.25, y: 0.0, s: 1.26, rx: 0.08, ry: 1.15 },
  frontal:    { x: 0.23, y: -0.1, s: 1.26, rx: 0.22, ry: -0.85 },
  cerebellum: { x: 0.25, y: 0.3, s: 1.26, rx: -0.42, ry: 0.75 },
  ways:       { x: 0.0, y: 0.85, s: 0.95, rx: 0.12, ry: -0.3 },
  close:      { x: 0.0, y: 0.72, s: 0.9, rx: 0.1, ry: 0.0 },
  about:      { x: 0.55, y: -0.1, s: 1.4, rx: 0.05, ry: 0.45 },
  form:       { x: 0.42, y: 0.0, s: 1.35, rx: 0.1, ry: -0.5 },
};
const ANCHOR: Record<Lobe, [number, number, number]> = {
  temporal: [0.15, -0.35, 1.5], parietal: [-0.75, 1.35, 0.75], occipital: [-1.85, 0.1, 0.45], frontal: [1.55, 0.85, 0.75], cerebellum: [-1.05, -0.95, 0.75],
};
const isLobe = (p: Pose): p is Lobe => (LOBES as string[]).includes(p);
// mirror metal of the original site: resting, selected, and everything else while one is selected
const REST = { c: 0.48, env: 1.5, rough: 0.0, glow: 0.0 }, ON = { c: 0.69, env: 2.2, rough: 0.0, glow: 0.15 }, OFF = { c: 0.004, env: 0.1, rough: 0.42, glow: 0.0 };

function Brain({ small, still, onReady }: { small: boolean; still: boolean; onReady: () => void }) {
  const { scene } = useGLTF("/brain_facet.glb");
  const group = useRef<THREE.Group>(null);
  const { viewport, camera, size, invalidate } = useThree();
  const cur = useRef<P | null>(null);
  const age = useRef(-1);
  const drag = useRef({ x: 0, y: 0 });

  const { shared, parts } = useMemo(() => {
    const shared = { uForm: { value: still ? 1 : 0 }, uPulse: { value: 9 }, uPulseAt: { value: new THREE.Vector3() } };
    const parts = buildShards(scene, [...LOBES, "brainstem"]).map(({ name, geo }) => {
      const open = { value: 0 }, look = { ...REST };
      const mat = new THREE.MeshStandardMaterial({ metalness: 1, flatShading: true, side: THREE.DoubleSide, emissive: "#334455" });
      mat.onBeforeCompile = (s) => {
        Object.assign(s.uniforms, shared, { uOpen: open });
        s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\n" + SHARD_PARS).replace("#include <begin_vertex>", SHARD_MOVE);
      };
      return { name, geo, mat, open, look };
    });
    return { shared, parts };
  }, [scene, still]);
  useEffect(() => () => parts.forEach((p) => { p.geo.dispose(); p.mat.dispose(); }), [parts]);

  useEffect(() => onPose((p) => {
    shared.uPulse.value = 0;
    shared.uPulseAt.value.fromArray(isLobe(p) ? ANCHOR[p] : [-2, 0, 0]);
  }), [shared]);
  useEffect(() => {
    const move = (e: PointerEvent) => { drag.current = { x: (e.clientX / innerWidth) * 2 - 1, y: (e.clientY / innerHeight) * 2 - 1 }; };
    if (!small && !still) addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, [small, still]);
  // reduced motion renders on demand only: when the pose changes or the page scrolls
  useEffect(() => {
    if (!still) return;
    const draw = () => invalidate();
    const off = onPose(draw);
    addEventListener("scroll", draw, { passive: true });
    draw();
    return () => { off(); removeEventListener("scroll", draw); };
  }, [still, invalidate]);

  const v = useMemo(() => new THREE.Vector3(), []);
  useFrame((state, rawDt) => {
    const g = group.current;
    if (!g) return;
    const dt = Math.min(rawDt, 0.05), t = state.clock.elapsedTime, pose = getPose();
    // phone: brain sits in the upper half, text below it
    const goal: P = small ? { ...POSES[pose], x: 0, y: 1.3, s: 0.58 } : { ...POSES[pose] };
    const seat = pose === "layer" ? document.querySelector("[data-brain]")?.getBoundingClientRect() : null;
    if (seat) {
      goal.x = ((seat.left + seat.width / 2) / size.width) * 2 - 1;
      goal.y = THREE.MathUtils.clamp((0.5 - (seat.top + seat.height / 2) / size.height) * viewport.height, -3, 3);
      goal.s = small ? 0.5 : POSES.layer.s;
    }
    // counts drawn time, not wall time, so a slow first second never skips the assembly
    if (age.current < 0) { age.current = 0; onReady(); } else age.current += dt;
    if (!cur.current) cur.current = { ...goal, ry: goal.ry - (still ? 0 : 1.1) };
    const c = cur.current, k = still ? 1 : 1 - Math.exp(-dt * 2.4);
    (Object.keys(c) as (keyof P)[]).forEach((key) => { c[key] += (goal[key] - c[key]) * k; });

    g.position.set(c.x * viewport.width * 0.5, c.y, 0);
    g.scale.setScalar(c.s * (small ? 1 : Math.min(1, viewport.width / 9.4)));
    g.rotation.set(c.rx + (still ? 0 : drag.current.y * 0.05), c.ry + (still ? 0 : Math.sin(t * 0.2) * 0.12 + drag.current.x * 0.1), 0);
    g.updateMatrixWorld();

    shared.uForm.value = still ? 1 : Math.min(1, age.current / 3.4);
    shared.uPulse.value = still ? 9 : shared.uPulse.value + dt * 2.3;
    const f = still ? 1 : 1 - Math.exp(-dt * 3.5);
    for (const { name, mat, open, look } of parts) {
      const to = !isLobe(pose) ? REST : name === pose ? ON : OFF;
      (Object.keys(look) as (keyof typeof look)[]).forEach((key) => { look[key] += (to[key] - look[key]) * f; });
      mat.color.setScalar(look.c); mat.envMapIntensity = look.env; mat.roughness = look.rough; mat.emissiveIntensity = look.glow;
      // the selected lobe breathes open a little so its pieces read as pieces
      const gap = to === ON ? 0.05 + (still ? 0 : Math.sin(t * 0.9) * 0.018) : 0;
      open.value += (gap - open.value) * f;
    }

    const line = document.getElementById("leader"), end = document.querySelector<HTMLElement>(`[data-leader="${pose}"]`);
    if (!line) return;
    if (!isLobe(pose) || !end || small) { line.style.opacity = "0"; return; }
    v.set(...ANCHOR[pose]).applyMatrix4(g.matrixWorld).project(camera);
    const ax = (v.x * 0.5 + 0.5) * size.width, ay = (-v.y * 0.5 + 0.5) * size.height;
    const r = end.getBoundingClientRect(), bx = r.right, by = Math.min(r.bottom - 40, Math.max(r.top + 56, ay - 70));
    line.style.opacity = r.top < size.height * 0.6 && r.bottom > size.height * 0.4 && bx < ax - 50 ? "1" : "0";
    const kx = Math.max(bx + 20, ax - Math.abs(by - ay) * 0.8);
    line.querySelector("polyline")!.setAttribute("points", `${bx},${by} ${kx},${by} ${ax},${ay}`);
    line.querySelector("g")!.setAttribute("transform", `translate(${ax} ${ay})`);
  }, -1); // before the streams and splinters, which follow the brain

  return (
    <>
      <group ref={group}>{parts.map((p) => <mesh key={p.name} geometry={p.geo} material={p.mat} />)}</group>
      <Streams target={group} still={still} />
      <Splinters target={group} still={still} count={small ? 26 : 64} />
    </>
  );
}

// No WebGL or a failed download must cost only the brain, never the page.
class Guard extends Component<{ onFail: () => void; children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFail(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function BrainStage() {
  const [env, setEnv] = useState<{ small: boolean; still: boolean } | null>(null);
  const [ready, setReady] = useState(false);
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    const a = matchMedia("(max-width: 899px)"), b = matchMedia("(prefers-reduced-motion: reduce)");
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    const read = () => (gl ? setEnv({ small: a.matches, still: b.matches }) : setReady(true));
    read();
    a.addEventListener("change", read); b.addEventListener("change", read);
    return () => { a.removeEventListener("change", read); b.removeEventListener("change", read); };
  }, []);
  return (
    <>
      <div className="stage" aria-hidden="true">
        {env && (
          <Guard onFail={() => setReady(true)}>
          <Canvas key={`${env.small}${env.still}`} frameloop={env.still ? "demand" : "always"} dpr={slow ? 1 : [1, env.small ? 1.5 : 1.75]} camera={{ position: [0, 0, 8], fov: 45 }}
            gl={{ antialias: env.small, powerPreference: "high-performance", toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.0 }}>
            <color attach="background" args={["#030303"]} />
            {!env.still && <PerformanceMonitor onDecline={() => setSlow(true)} />}
            <Suspense fallback={null}>
              <ambientLight intensity={0.4} />
              <directionalLight position={[5, 5, 5]} intensity={1} />
              <directionalLight position={[-5, -5, -5]} intensity={0.3} />
              <Environment files="/studio.hdr" />
              <Brain {...env} onReady={() => setReady(true)} />
              {!env.small && (
                <EffectComposer multisampling={0}>
                  <Bloom intensity={0.035} luminanceThreshold={0.95} luminanceSmoothing={0.6} mipmapBlur />
                  <SMAA />
                </EffectComposer>
              )}
            </Suspense>
          </Canvas>
          </Guard>
        )}
        <svg id="leader" className="leader">
          <polyline fill="none" stroke="currentColor" strokeWidth="1" />
          <g><path d="M0-10A10 10 0 0 0 10 0A10 10 0 0 0 0 10A10 10 0 0 0-10 0A10 10 0 0 0 0-10Z" fill="currentColor" /></g>
        </svg>
      </div>
      <Loader done={ready} />
    </>
  );
}
useGLTF.preload("/brain_facet.glb");
