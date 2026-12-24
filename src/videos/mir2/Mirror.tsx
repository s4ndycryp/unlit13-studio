// What If Your Mirror Showed 3 Seconds Ahead? Timed from the narration (lines.json).
import React from "react";
import * as THREE from "three";
import { CardShort, Card, Cfg, S, V, ease, glow, rnd, tex, toon, Maps } from "../kit/Engine";
import lines from "./lines.json";

const T = lines.map((l) => l.start);
export const MIR_FRAMES = Math.round((lines[lines.length - 1].end + 0.9) * 30);

// the mirror is a real opening in the wall at z=1; the "reflection" lives in a second room behind it
const GLASS: V = [0, 1.6, 1.8], DOOR: V = [0.2, 1.4, -2.7];
const shots = [
  S(0, [0, 1.7, -1.75], [0, 1.68, -1.55], [0, 1.6, 1.8], [0, 1.62, 1.8], 40, GLASS, 5),
  S(T[1], [-0.15, 1.85, -2.5], [-0.05, 1.8, -1.9], [0.05, 1.45, 1.4], [0.05, 1.45, 1.4], 48, GLASS, 3),
  S(T[2], [0.3, 1.75, -1.95], [0.2, 1.72, -1.65], [0, 1.55, 1.8], [0, 1.55, 1.8], 40, GLASS, 6),
  S(T[3], [-0.15, 1.7, -1.8], [-0.05, 1.68, -1.45], [0, 1.6, 1.8], [0, 1.6, 1.8], 38, GLASS, 8),
  S(T[4], [0.0, 1.8, -2.0], [0.0, 1.78, -1.6], [0.1, 1.55, 1.4], [0.1, 1.55, 1.4], 48, GLASS, 3),
  S(T[5], [-0.25, 1.75, -1.85], [-0.15, 1.72, -1.6], [0, 1.6, 1.8], [0, 1.6, 1.8], 40, GLASS, 6),
  S(T[6], [0.4, 1.6, 0.4], [0.3, 1.55, -0.1], [0.2, 1.35, -2.8], [0.2, 1.35, -2.8], 50, DOOR, 3),
  S(T[7], [0.15, 1.78, -1.95], [0.1, 1.75, -1.65], [0, 1.5, 2.2], [0, 1.5, 2.2], 40, GLASS, 5),
  S(T[8], [0, 1.68, 0.1], [0, 1.68, 0.35], [0, 1.68, 2.4], [0, 1.68, 2.4], 38, [0, 1.68, 2.4], 8),
  S(T[9], [0.0, 1.3, -1.4], [-0.1, 1.25, -1.85], [-0.15, 1.15, -2.8], [-0.15, 1.1, -2.8], 40, [-0.15, 1.15, -2.7], 8),
  S(T[10], [0.5, 1.8, 0.5], [0.35, 1.75, 0.1], [0.1, 1.35, -2.4], [0.1, 1.35, -2.4], 50, DOOR, 4),
  S(T[11], [-0.15, 1.78, -1.95], [-0.08, 1.75, -1.6], [0.1, 1.55, 3.6], [0.1, 1.55, 3.6], 40, [0.3, 1.6, 4], 3),
  S(T[12], [0.2, 1.75, -0.1], [0.3, 1.95, 0.45], [0.35, 1.9, 3.0], [0.4, 2.05, 3.0], 38, [0.4, 2, 3], 6),
  S(T[13], [-0.3, 1.9, 0.7], [-0.25, 1.85, 0.3], [0.1, 1.35, -2.4], [0.1, 1.35, -2.4], 50, DOOR, 4),
  S(T[14], [0, 1.78, -1.95], [0, 1.75, -1.6], [0, 1.45, 3.5], [0, 1.45, 3.5], 40, [0.2, 1.5, 3.5], 3),
  S(T[15], [-0.1, 1.78, -1.9], [-0.05, 1.8, -1.5], [0.05, 1.65, 2], [0.05, 1.75, 2], 42, GLASS, 5),
  S(T[16], [0, 1.8, -1.9], [0, 1.82, -1.4], [0, 1.85, 2], [0, 1.9, 2], 42, GLASS, 4),
  S(T[17], [0, 1.85, -0.3], [0, 2.0, 0.55], [0.0, 1.95, 2.2], [0.0, 2.05, 2.2], 40, [0, 2.05, 2.2], 6),
];

const cards = (t: number): Record<string, Card> => {
  const on = (a: number, b = 99) => t >= T[a] && t < (b > 17 ? 1e9 : T[b]);
  const br = 0.006 * Math.sin(t * 4), shake = on(7, 8) ? 0.05 * Math.sin(t * 18) : 0;
  const refTex = t < T[1] ? "scream" : t >= T[4] + 0.25 && t < T[5] ? "up" : on(5, 6) ? "look" : on(7, 10) || on(14) ? "shock" : "calm";
  const back = ease((t - T[7]) / 2.5);
  const ref: V = on(7, 10) ? [shake, 0.15 + br, 1.8 + 0.9 * back] : on(14, 15) ? [-0.35, 0.15, 3.9] : on(15) ? [-0.2, 0.15 + br, 1.5] : [0, 0.15 + br, 1.8];
  const duck = ease((t - T[11] - 1.4) / 2);
  return {
    ref: { show: (t < T[17]) && !on(6, 7) && !on(9, 11) && !on(11, 14), tex: refTex, pos: ref, h: 1.72 },
    meBack: { show: on(1, 6) || on(15), tex: t >= T[4] + 2.8 && t < T[5] ? "back_up" : "back", pos: [0.4, 0.05, 0.35], h: 1.62 },
    meDoor: { show: on(10, 11) || on(13, 14), tex: "shock", pos: [on(13) ? 0.15 : -0.35, br, on(13) ? -2.35 - 0.3 * ease((t - T[13] - 0.3) / 0.25) : -2.5], h: 1.72 },
    tall: { show: on(11, 13), tex: t > T[12] + 1.4 ? "tall_grin" : "tall_shut", pos: [0.4, 0.0, on(12) ? 3.0 : 4.3 - 1.3 * duck], h: on(12) ? 2.45 : 1.9 + 0.55 * duck, roll: on(12) ? 0.12 * ease((t - T[12]) / 2) : 0.3 * (1 - duck) },
    behind: { show: on(15), tex: t > T[17] ? "tall_grin" : "tall_shut", pos: [0.22, -0.1 + 0.15 * ease((t - T[15]) / 3), t > T[16] ? 2.2 : 2.7], h: 2.55 },
  };
};

const build = (_maps: Maps) => {
  const root = new THREE.Group();
  const add = (geo: THREE.BufferGeometry, m: THREE.Material, p: V) => { const o = new THREE.Mesh(geo, m); o.position.set(...p); o.castShadow = true; o.receiveShadow = true; root.add(o); return o; };
  const box = (p: V, d: V, m: THREE.Material) => add(new THREE.BoxGeometry(...d), m, p);
  const cyl = (p: V, r: number, h: number, m: THREE.Material) => add(new THREE.CylinderGeometry(r, r, h, 20), m, p);
  const tiles = (a: string, b: string, rx: number, ry: number) => toon("#ffffff", tex(256, 256, (g) => { g.fillStyle = "#40524e"; g.fillRect(0, 0, 256, 256); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = rnd(0, 1) < 0.2 ? b : a; g.fillRect(x * 64 + 2, y * 64 + 2, 60, 60); } }, rx, ry));
  const wall = tiles("#8fc2b4", "#79ae9f", 2, 3), paint = toon("#5e7f86"), wood = toon("#d9d2bf"), trim = toon("#b88a3e"), porc = toon("#eef1ee"), dark = toon("#1c2427"), floor = tiles("#c9c2ae", "#7a4b46", 3, 4);
  // wall with the mirror opening x -0.75..0.75, y 0.95..2.55
  for (const s of [-1, 1]) box([s * 1.33, 1.7, 1], [1.54, 3.4, 0.1], wall);
  box([0, 0.475, 1], [1.12, 0.95, 0.1], wall); box([0, 2.975, 1], [1.12, 0.85, 0.1], wall);
  for (const y of [0.93, 2.57]) box([0, y, 0.93], [1.28, 0.09, 0.08], trim);
  for (const x of [-0.6, 0.6]) box([x, 1.75, 0.93], [0.09, 1.72, 0.08], trim);
  add(new THREE.PlaneGeometry(1.12, 1.6), new THREE.MeshBasicMaterial({ color: "#bfe6ff", transparent: true, opacity: 0.07, depthWrite: false }), [0, 1.75, 1.0]).rotation.y = Math.PI;
  // basin under the mirror
  box([0, 0.82, 0.76], [1.1, 0.16, 0.38], porc); cyl([0, 0.4, 0.78], 0.11, 0.8, porc); cyl([0, 0.98, 0.86], 0.025, 0.16, trim); box([0, 1.05, 0.8], [0.05, 0.04, 0.15], trim);
  cyl([0.42, 0.97, 0.82], 0.055, 0.14, toon("#c9556a")); box([0.42, 1.09, 0.82], [0.016, 0.18, 0.016], porc); box([-0.4, 0.93, 0.76], [0.14, 0.05, 0.09], toon("#e8c34a"));
  // the room around me (z<1) and the same room behind the glass (z>1), each with its door
  for (const [z0, z1] of [[-2.85, 0.95], [1.05, 4.7]] as const) {
    const zc = (z0 + z1) / 2, len = z1 - z0;
    box([0, -0.05, zc], [4.2, 0.1, len], floor); box([0, 3.45, zc], [4.2, 0.1, len], paint);
    for (const s of [-1, 1]) box([s * 2.1, 1.7, zc], [0.1, 3.4, len], wall);
  }
  const doors: THREE.Group[] = [], knobs: THREE.Object3D[] = [];
  for (const [z, f] of [[-2.85, 1], [4.7, -1]] as const) {
    box([-1.3, 1.7, z], [1.7, 3.4, 0.1], paint); box([1.55, 1.7, z], [1.2, 3.4, 0.1], paint); box([0.25, 2.9, z], [1.4, 1.0, 0.1], paint);
    add(new THREE.PlaneGeometry(1.4, 2.4), glow("#05070c", 1), [0.25, 1.2, z - f * 0.15]).rotation.y = f > 0 ? 0 : Math.PI;
    for (const x of [-0.5, 1.0]) box([x, 1.25, z + f * 0.07], [0.1, 2.5, 0.06], trim); box([0.25, 2.47, z + f * 0.07], [1.6, 0.1, 0.06], trim);
    const g = new THREE.Group(); g.position.set(0.95, 0, z + f * 0.02); root.add(g);
    const leaf = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.4, 0.07), wood); leaf.position.set(-0.7, 1.2, 0); leaf.castShadow = leaf.receiveShadow = true; g.add(leaf);
    for (const [y, h] of [[1.75, 0.8], [0.6, 0.7]]) { const p = new THREE.Mesh(new THREE.BoxGeometry(1.0, h, 0.02), toon("#c3bba6")); p.position.set(-0.7, y, f * 0.045); g.add(p); }
    const k = new THREE.Group(); k.position.set(-1.22, 1.15, f * 0.09); g.add(k);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 0.05), trim); bar.position.x = 0.08; k.add(bar); k.add(new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 10), trim));
    doors.push(g); knobs.push(k);
    box([-1.3, 1.5, z + f * 0.12], [0.6, 0.06, 0.1], trim); box([-1.3, 1.15, z + f * 0.14], [0.5, 0.7, 0.08], toon("#c9556a"));
  }
  const bulbs: THREE.Mesh[] = [];
  for (const z of [-0.9, 2.9]) { cyl([0, 3.3, z], 0.01, 0.3, dark); bulbs.push(add(new THREE.SphereGeometry(0.09, 14, 12), glow("#ffdfa0", 2.4), [0, 3.08, z])); }
  const light = <L extends THREE.Light>(l: L, p: V) => { l.position.set(...p); root.add(l); return l; };
  light(new THREE.HemisphereLight("#a9c4d8", "#1b2226", 0.8), [0, 5, 0]);
  const real = light(new THREE.PointLight("#ffd9a0", 6, 7, 1.4), [-0.3, 2.8, -0.9]), other = light(new THREE.PointLight("#bfe0ff", 6, 7, 1.4), [0.3, 2.8, 2.6]);
  light(new THREE.PointLight("#8fb6ff", 2.5, 4, 1.4), [-1.2, 2.0, 0.3]);
  return {
    root,
    update: (t: number) => {
      // the far door (in the glass) swings in first; mine only moves its handle
      doors[1].rotation.y = t >= T[11] + 0.5 && t < T[14] ? 1.25 * ease((t - T[11] - 0.5) / 1.1) : 0;
      doors[0].rotation.y = 0;
      knobs[0].rotation.z = t >= T[9] + 0.3 && t < T[10] ? 0.7 * ease((t - T[9] - 0.3) / 1.2) : 0;
      knobs[1].rotation.z = 0;
      const flick = (t > T[8] && t < T[9]) || (t > T[11] && t < T[11] + 1) || (t > T[15] && t < T[15] + 0.8) ? (Math.sin(t * 43) > 0.1 ? 0.3 : 1) : 1;
      other.intensity = (t >= T[11] ? 4.2 : 6) * flick; real.intensity = (t >= T[9] ? 4 : 6) * flick;
      bulbs.forEach((b) => (b.visible = flick === 1));
    },
  };
};

const cfg: Cfg = { dir: "mir2", names: ["calm", "look", "shock", "scream", "up", "back", "back_up", "tall_shut", "tall_grin"], frames: MIR_FRAMES, shots, cards, build, dim: /tall|behind/, kick: T[17], bg: "#0b1416" };
export const MirShort: React.FC = () => <CardShort cfg={cfg} />;
