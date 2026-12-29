import * as THREE from "three";

// Cuts each lobe into rigid shards. Every vertex carries its shard's centre and a random vector,
// so the vertex shader can fly whole pieces in and tilt them when a wave passes.
export function buildShards(scene: THREE.Object3D, names: string[]) {
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const out: { name: string; geo: THREE.BufferGeometry }[] = [];
  scene.updateMatrixWorld(true);
  scene.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return;
    let n: THREE.Object3D | null = o;
    while (n && !names.includes(n.name)) n = n.parent;
    if (!n) return;
    const pos = o.geometry.attributes.position, idx = o.geometry.index!, count = idx.count;
    const p = new Float32Array(count * 3), c = new Float32Array(count * 3), r = new Float32Array(count * 4);
    const v = new THREE.Vector3();
    for (let i = 0; i < count; i++) v.fromBufferAttribute(pos, idx.getX(i)).applyMatrix4(o.matrixWorld).toArray(p, i * 3);
    const faces = count / 3, k = Math.max(8, Math.round(faces / 95));
    const s = new Float32Array(k * 3), sum = new Float32Array(k * 4), own = new Uint16Array(faces);
    for (let j = 0; j < k; j++) { const f = Math.floor(rnd() * faces) * 9; s.set(p.subarray(f, f + 3), j * 3); }
    for (let f = 0; f < faces; f++) {
      const a = f * 9, x = (p[a] + p[a + 3] + p[a + 6]) / 3, y = (p[a + 1] + p[a + 4] + p[a + 7]) / 3, z = (p[a + 2] + p[a + 5] + p[a + 8]) / 3;
      let best = 1e9, b = 0;
      for (let j = 0; j < k; j++) {
        const dx = s[j * 3] - x, dy = s[j * 3 + 1] - y, dz = s[j * 3 + 2] - z, d = dx * dx + dy * dy + dz * dz;
        if (d < best) { best = d; b = j; }
      }
      own[f] = b; sum[b * 4] += x; sum[b * 4 + 1] += y; sum[b * 4 + 2] += z; sum[b * 4 + 3]++;
    }
    const rand = Float32Array.from({ length: k * 4 }, rnd);
    for (let i = 0; i < count; i++) {
      const b = own[Math.floor(i / 3)], m = sum[b * 4 + 3];
      for (let q = 0; q < 3; q++) c[i * 3 + q] = sum[b * 4 + q] / m;
      for (let q = 0; q < 4; q++) r[i * 4 + q] = rand[b * 4 + q];
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(p, 3));
    geo.setAttribute("aC", new THREE.BufferAttribute(c, 3));
    geo.setAttribute("aR", new THREE.BufferAttribute(r, 4));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 20);
    out.push({ name: n.name, geo });
  });
  return out;
}

export const SHARD_PARS = /* glsl */ `
attribute vec3 aC; attribute vec4 aR;
uniform float uForm, uPulse, uOpen; uniform vec3 uPulseAt;
vec3 turn(vec3 p, vec3 k, float a) { float c = cos(a), s = sin(a); return p * c + cross(k, p) * s + k * dot(k, p) * (1. - c); }`;

export const SHARD_MOVE = /* glsl */ `#include <begin_vertex>
{
  vec3 dir = normalize(aC + (aR.xyz - .5) * .6), axis = normalize(aR.yzx - .5 + 1e-3);
  // pieces arrive from the back of the head to the front, each with its own delay
  float t = clamp((uForm * 1.75 - (.35 * (aC.x + 2.) / 4. + .4 * aR.w)), 0., 1.);
  float away = 1. - t; away = away * away * away;
  float ring = distance(aC, uPulseAt) - uPulse;
  float wave = exp(-ring * ring * 5.) * smoothstep(5., 2.6, uPulse);
  vec3 q = turn(position - aC, axis, away * (3. + 5. * aR.x) + wave * (.3 + .5 * aR.y));
  vec3 swirl = cross(vec3(0., 1., 0.), dir) * away * 1.6;
  transformed = aC + q * (1. - .55 * away) + dir * (away * (2.2 + 3.2 * aR.z) + wave * .13 + uOpen * (.4 + aR.x)) + swirl;
}`;
