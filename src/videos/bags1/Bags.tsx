// "Seven Sleeping Bags": your attic, a row of sleeping bags, a round window (@hideorscream, 26 Dec). Shared engine: ../kit/Stage
import React from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { CardShort, Card, Cfg, S, V, NOINK, ease, clamp, glow, halo, painted, pbr, rnd, tex, toon, Maps } from "../kit/Stage";
import lines from "./lines.json";

const T = lines.map((l) => l.start), E = lines.map((l) => l.end);
export const BAGS_FRAMES = Math.round((lines[lines.length - 1].end + 0.9) * 30);
const at = (i: number, k: string, n = 0) => ((lines as any)[i].w?.filter((x: any) => x[0] === k)[n]?.[1] ?? T[i]) as number;
// beats shared with bags1/make.py
const HIT = E[0] + 0.1, ZIP = at(3, "opens"), GRAB = E[4] + 0.35, ZIP2 = T[6] + 0.15, ZIP3 = at(6, "and"), GAP3 = E[6] + 0.1, STOP = E[8] - 0.1, WAKE = STOP + 0.75, TORCH = at(9, "torch"), REV = E[12] + 0.15, SCREAM = at(13, "scream") - 0.05, FOOT = at(14, "took") + 0.15, LUNGE = E[14] + 0.05;
// bags lie across the attic, heads on the left, one behind the other towards the window; yours is nearest
const BZ = [-4.1, -3.35, -2.6, -1.85, -1.1, -0.35, 0.45], COL = ["#d96a8a", "#2f8f8a", "#e2703a", "#7a5ac0", "#8cc63f", "#e0a02e", "#7d2b2e"], LIN = ["#f6c3d2", "#a8e0da", "#f9ccb0", "#cbbcf0", "#e4f5bd", "#fbe3a6", "#b0605c"], HAIR = ["#6b3a22", "#22202c", "#d9a441", "#8f2f22", "", "#2a2630"];
const X0 = 20, W: V = [0, 1.55, -6.2]; // X0 = the inside of the bag, built off to the side
const bag = (i: number, y = 0.3): V => [0, y, BZ[i]];
const shots = [
  S(0, [0.12, 2.3, 2.6], [0.05, 2.25, 2.35], [-0.02, 0.1, -1.05], [-0.02, 0.1, -1.1], 54, [0, 0.3, -1.5], 1),
  S(at(0, "there") - 0.05, [0.4, 0.9, 1.6], [0.24, 0.8, 1.4], [0.06, 0.42, 0.3], [0.06, 0.46, 0.3], 46, bag(6), 5),
  S(HIT, [X0, 0.1, 0.45], [X0, 0.08, 0.12], [X0, 0.06, -1], [X0, 0.04, -1], 46, [X0, 0, -1.0], 5),
  S(T[1], [0.55, 1.25, 1.5], [0.3, 1.15, 0.7], [0, 1.05, -4], [0, 1.05, -4], 58, [0, 0.8, -3], 1),
  S(at(1, "you're") - 0.04, [-0.35, 0.72, -0.5], [-0.2, 0.75, -1.1], [0.05, 1.2, -5], [0.05, 1.3, -5], 48, W, 4),
  S(at(1, "everyone") - 0.04, [-0.34, 0.74, 0.62], [-0.38, 0.66, 0.42], [-0.42, 0.33, -0.35], [-0.44, 0.33, -0.35], 40, [-0.45, 0.3, -0.35], 7),
  S(T[2], [-0.95, 1.05, 0.9], [-0.8, 0.95, 0.5], [-0.35, 0.3, -1.8], [-0.35, 0.3, -1.8], 50, [-0.5, 0.3, -1.3], 3),
  S(at(2, "don't") - 0.05, [0.1, 1.05, 0.95], [0.08, 1.0, 0.85], [0, 0.55, -0.4], [0, 0.55, -0.4], 48, [0, 0.55, 0.2], 6),
  S(at(2, "something") - 0.04, [0.9, 0.3, 0.75], [0.8, 0.28, 0.45], [0.35, 0.22, -2.0], [0.3, 0.24, -2.2], 48, [0.6, 0.15, -1.2], 5),
  S(T[3], [0.35, 1.0, -1.4], [0.2, 0.9, -2.0], [0, 0.65, -4.4], [0, 0.6, -4.4], 48, bag(0), 4),
  S(at(3, "all") - 0.05, [0.05, 0.82, -3.0], [0.4, 0.8, -3.0], [0.02, 0.37, -4.1], [0.5, 0.37, -4.1], 44, bag(0), 7),
  S(T[4], [0.15, 0.95, -2.2], [0.05, 0.95, -2.55], [-0.15, 0.85, -4.3], [-0.15, 0.85, -4.3], 48, [-0.2, 0.7, -4.1], 5),
  S(T[5], [-0.15, 1.35, -3.05], [-0.1, 1.2, -3.3], [-0.02, 0.18, -4.1], [-0.02, 0.18, -4.1], 44, bag(0, 0.15), 6),
  S(T[6], [-0.1, 0.82, -2.25], [0.4, 0.8, -2.25], [-0.12, 0.37, -3.35], [0.5, 0.37, -3.35], 44, bag(1), 7),
  S(ZIP3, [-0.3, 0.84, -1.5], [0.3, 0.8, -1.55], [-0.12, 0.37, -2.6], [0.45, 0.37, -2.6], 44, bag(2), 7),
  S(GAP3, [0.1, 1.95, -0.9], [0.05, 1.8, -1.3], [0, 0.2, -3.1], [0, 0.2, -3.2], 50, [0, 0.2, -3], 3),
  S(T[7], [0.95, 0.24, -0.35], [0.92, 0.26, 0.25], [0.6, 0.16, -2.2], [0.6, 0.18, -1.8], 46, [0.66, 0.12, -1.3], 6),
  S(at(7, "one") - 0.04, [-0.2, 0.78, -0.7], [-0.3, 0.72, -0.9], [-0.32, 0.5, -1.85], [-0.32, 0.52, -1.85], 48, [-0.55, 0.3, -1.85], 6),
  S(at(7, "straight") - 0.02, [0, 1.05, 1.35], [0, 1.0, 1.2], [0, 0.55, -0.8], [0, 0.55, -0.8], 52, [0, 0.6, 0.5], 5),
  S(T[8], [-0.98, 0.5, 0.35], [-0.92, 0.48, 0.0], [-0.42, 0.25, -2.2], [-0.42, 0.25, -2.4], 50, [-0.5, 0.2, -1.8], 4),
  S(WAKE - 0.02, [-0.3, 0.72, 0.6], [-0.38, 0.62, 0.3], [-0.42, 0.33, -0.35], [-0.44, 0.33, -0.35], 40, [-0.45, 0.3, -0.35], 7),
  S(T[9], [0.1, 1.1, 1.4], [0.1, 1.1, 1.2], [0.05, 0.8, -1.5], [0.05, 0.8, -1.5], 52, [0.1, 0.8, 0.3], 5),
  S(at(9, "keep") - 0.04, [0.02, 0.95, 1.4], [0, 0.88, 1.25], [0, 0.55, -0.6], [0, 0.5, -0.6], 50, [0, 0.55, 0.62], 5),
  S(at(9, "count") - 0.3, [0.1, 1.8, -1.0], [0.05, 1.75, 0.9], [0, 0.15, -3.9], [0, 0.15, -1.0], 50, [0, 0.2, -2.6], 1),
  S(T[10], [0.3, 1.05, 0.15], [0.36, 0.85, -0.05], [0.18, 0.22, -1.1], [0.32, 0.2, -1.0], 46, [0.25, 0.25, -1.0], 6),
  S(at(10, "name") - 0.04, [0.4, 0.78, -0.1], [0.39, 0.66, -0.26], [0.36, 0.13, -0.88], [0.36, 0.12, -0.87], 34, [0.36, 0.2, -0.95], 7),
  S(T[11], [-0.1, 1.45, -0.45], [-0.12, 1.15, -0.65], [-0.05, 0.12, -1.15], [-0.05, 0.12, -1.15], 46, bag(4, 0.12), 6),
  S(at(11, "been") - 0.04, [-0.5, 0.55, 0.62], [-0.46, 0.47, 0.3], [-0.42, 0.34, -0.3], [-0.41, 0.36, -0.3], 38, [-0.42, 0.35, -0.2], 7),
  S(T[12], [0.15, 1.3, 1.3], [0.1, 1.2, 1.0], [0, 0.35, -1.0], [0, 0.35, -1.0], 50, bag(4), 4),
  S(at(12, "whose") - 0.04, [0.05, 1.25, 1.35], [0.02, 1.0, 1.1], [0, 0.3, 0.45], [0, 0.2, 0.45], 46, bag(6), 6),
  S(REV, [X0, 0.22, 1.05], [X0, 0.16, 0.75], [X0, -0.02, -1], [X0, 0.0, -1], 50, [X0, 0, -0.9], 5),
  S(T[13], [X0 + 0.03, 0.18, 1.0], [X0, 0.14, 0.8], [X0, 0.02, -1], [X0, 0.03, -1], 46, [X0, 0, -0.8], 5),
  S(at(13, "zip") - 0.04, [0.12, 1.1, 1.45], [0.06, 1.02, 1.3], [0, 0.55, -0.2], [0, 0.55, -0.2], 48, [0, 0.55, 0.6], 6),
  S(SCREAM, [0.1, 1.15, 0.75], [0.05, 1.15, 0.2], [0, 0.85, -3.6], [0, 0.9, -3.6], 54, [0, 0.8, -2.5], 3),
  S(at(13, "knows") - 0.04, [X0 - 0.02, 0.16, 0.25], [X0, 0.14, 0.02], [X0, 0.1, -1], [X0, 0.1, -1], 40, [X0, 0, -0.8], 6),
  S(T[14], [X0, 0.2, 1.05], [X0, 0.15, 0.8], [X0, 0.0, -1], [X0, 0.05, -1], 50, [X0, 0, -0.6], 5),
];
const cards = (t: number): Record<string, Card> => {
  const b = (a: number, z: number) => t >= a && t < z, tun = b(HIT, T[1]) || b(REV, at(13, "zip") - 0.04) || t >= at(13, "knows") - 0.04, tk = 0.006 * Math.sin(t * 23);
  const lg = ease((t - LUNGE) / 0.22), near = b(HIT, T[1]) ? 1 : 0, big = near ? 0.2 : t >= T[14] ? 0.12 * ease((t - T[14]) / 1.5) + 0.42 * lg : 0.1 * ease((t - REV - 0.7) / 0.25);
  const drop = ease((t - GRAB - 0.42) / 0.3), sitUp = ease((t - T[4]) / 0.8);
  return {
    f: { show: tun && !(b(REV, REV + 0.28)), tex: near || t >= LUNGE ? "f_open" : t >= REV + 0.7 && t < T[13] + 90 ? "f_grin" : "f_shut", pos: [X0 + tk * 0.4, -0.42 - 0.12 * lg, -1.0 + big * 1.3], h: 0.86 + 0.14 * lg, roll: 0.05 * Math.sin(t * 1.3) + (t >= T[14] ? 0.12 * ease((t - T[14]) / 0.6) : 0) },
    legs: { show: tun && !near && !(t >= at(13, "knows") - 0.04 && t < T[14]) && t < LUNGE + 0.1, tex: t >= FOOT ? "legs_grab" : "legs", pos: [X0 + (t >= FOOT ? 0.03 * Math.sin(t * 31) * (1 - ease((t - FOOT) / 0.8)) : tk), -0.66, -0.1 - (t >= FOOT ? 0.08 * ease((t - FOOT) / 0.3) : 0)], h: 0.72 },
    sit: { show: b(T[4], GRAB + 0.72), tex: "sit", pos: [-0.22, 0.1 - 0.62 * (1 - sitUp) - 0.8 * drop, BZ[0]], h: 0.9, roll: 0.25 * (1 - sitUp) + (t > GRAB ? 0.05 * Math.sin(t * 34) : 0) },
    grab: { show: b(GRAB - 0.3, T[5]), tex: "clawg", pos: [-0.02 - 0.12 * ease((t - GRAB + 0.3) / 0.3), -1.55 + 0.72 * ease((t - GRAB + 0.3) / 0.3) - 1.1 * drop, BZ[0] + 0.45], h: 2.0, roll: 0.16 },
    creep: { show: b(at(0, "there"), HIT) || b(at(2, "something") - 0.04, T[3]) || b(at(7, "one") - 0.04, at(7, "straight") - 0.02) || b(SCREAM, at(13, "knows") - 0.04), tex: "claw", pos: b(at(7, "one") - 0.04, at(7, "straight")) ? [-0.38, -0.62 + 0.22 * ease((t - at(7, "one")) / 0.8), -2.12] : t < HIT ? [0.1, -0.62 + 0.46 * ease((t - at(0, "there") - 0.1) / 0.9), 0.32] : t < T[4] ? [0.42, -0.75 + 0.66 * ease((t - at(2, "takes") + 0.35) / 0.7), -0.52] : [-0.1, -1.2 + 0.85 * ease((t - SCREAM) / 0.45), -0.75], h: t < HIT ? 0.85 : t < T[4] ? 0.8 : 1.5, roll: (t < HIT ? 0.1 : -0.16) + 0.05 * Math.sin(t * 3) },
    pinch: { show: b(at(3, "all") - 0.05, T[4]) || b(T[6], GAP3), tex: "zhand", pos: (() => { const i = t < T[4] ? 0 : t < ZIP3 ? 1 : 2, k = prog(i, t); return [zx(k) + 0.1, -0.14, BZ[i] + 0.36] as V; })(), h: 0.884, roll: 0.02 * Math.sin(t * 17) },
    sleeper: { show: b(at(1, "everyone") - 0.04, T[2]) || b(WAKE - 0.02, T[9]) || b(at(11, "been") - 0.04, T[12]), tex: t < T[2] ? "l_blink" : t < WAKE + 0.32 ? "l_blink" : "l_shock", pos: [-0.4, 0.12 + (t < STOP ? 0.008 * Math.sin(t * 2.6) : 0), -0.2], h: 0.42 },
    hold: { show: b(at(2, "don't") - 0.05, at(2, "something") - 0.04) || b(at(7, "straight") - 0.02, T[8]) || b(at(9, "keep") - 0.04, at(9, "count") - 0.3) || b(at(13, "zip") - 0.04, SCREAM), tex: "y_hold", pos: [0, (t > T[13] ? 0.3 + 0.14 * ease((t - at(13, "zip")) / 0.8) : 0.3) - 0.06 + 0.004 * Math.sin(t * 27), 0.62], h: 0.52 },
    torch: { show: b(T[9], at(9, "keep") - 0.04) || b(T[12], at(12, "whose") - 0.04), tex: "y_torch", pos: [0.16 + 0.01 * Math.sin(t * 2), (t < T[10] ? 0.42 - 0.5 * (1 - ease((t - T[9]) / 0.35)) : 0.32) + tk, 0.55], h: 0.62, roll: 0.12 },
  };
};
// zips: how far each one is open; the hand pulls it from the head end to the foot end
const zx = (k: number) => -0.3 + 0.85 * k;
const Z0 = [[ZIP, T[4] - 0.1], [ZIP2, ZIP3 - 0.12], [ZIP3, GAP3 - 0.05]];
const prog = (i: number, t: number) => (i < 3 ? clamp((t - Z0[i][0]) / (Z0[i][1] - Z0[i][0])) : i === 4 ? ease((t - T[11] + 0.05) / 0.5) : 0);

const build = (maps: Maps) => {
  const root = new THREE.Group();
  const add = (geo: THREE.BufferGeometry, m: THREE.Material, p: V, par: THREE.Object3D = root) => { const o = new THREE.Mesh(geo, m); o.position.set(...p); o.castShadow = true; o.receiveShadow = true; par.add(o); return o; };
  const box = (p: V, d: V, m: THREE.Material, par?: THREE.Object3D) => add(new THREE.BoxGeometry(...d), m, p, par);
  const soft = (p: V, d: V, r: number, m: THREE.Material, par?: THREE.Object3D) => add(new RoundedBoxGeometry(...d, 4, r), m, p, par);
  const cyl = (p: V, r: number, h: number, m: THREE.Material, par?: THREE.Object3D, r2 = r, n = 24) => add(new THREE.CylinderGeometry(r2, r, h, n), m, p, par);
  const ball = (p: V, r: number, m: THREE.Material, par?: THREE.Object3D) => add(new THREE.SphereGeometry(r, 24, 18), m, p, par);
  const light = <L extends THREE.Light>(l: L, p: V) => { l.position.set(...p); root.add(l); return l; };
  const planks = (c: string, n: number, rx = 1, ry = 1) => painted(c, 512, 512, 1.7, (g) => { const w = 512 / n; for (let i = 0; i < n; i++) { g.fillStyle = `rgba(16,8,24,${rnd(0.03, 0.28)})`; g.fillRect(i * w, 0, w, 512); for (let k = 0; k < 5; k++) { g.strokeStyle = k % 2 ? "rgba(20,8,16,.3)" : "rgba(255,225,190,.1)"; g.lineWidth = rnd(1, 3); const x = i * w + rnd(6, w - 6); g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + 8, 170, x - 8, 340, x + 4, 512); g.stroke(); } g.fillStyle = "rgba(10,4,14,.85)"; g.fillRect(i * w, 0, 5, 512); g.fillRect(i * w, rnd(40, 470), w, 4); } }, rx, ry);
  // --- attic shell: boards, two sloping roofs, rafters, gable with the round window
  const floor = toon("#ffffff", planks("#70503f", 6, 2, 4)), roof = toon("#ffffff", planks("#53476e", 7, 2, 3)), beam = toon("#ffffff", planks("#6b4736", 2)), gable = toon("#ffffff", planks("#5b4d78", 8));
  box([0, -0.05, -2], [5.4, 0.1, 9.4], floor).castShadow = false;
  for (const s of [-1, 1]) { const r = box([s * 1.32, 1.72, -2], [3.6, 0.08, 9.4], roof); r.rotation.z = -s * 0.86; r.castShadow = false; for (let i = 0; i < 7; i++) { const b = box([s * 1.25, 1.66, -5.6 + i * 1.25], [3.5, 0.16, 0.12], beam); b.rotation.z = -s * 0.86; } box([s * 2.1, 0.3, -2], [0.1, 0.7, 9.4], gable); }
  for (let i = 0; i < 4; i++) soft([0, 2.42, -5.0 + i * 1.9], [1.5, 0.13, 0.13], 0.02, beam);
  const gs = new THREE.Shape(); gs.moveTo(-2.6, 0); gs.lineTo(2.6, 0); gs.lineTo(2.6, 0.4); gs.lineTo(0, 3.4); gs.lineTo(-2.6, 0.4); gs.lineTo(-2.6, 0); const wh = new THREE.Path(); wh.absarc(W[0], W[1], 0.62, 0, Math.PI * 2, true); gs.holes.push(wh); const gm = add(new THREE.ExtrudeGeometry(gs, { depth: 0.1, bevelEnabled: false, curveSegments: 40 }), toon("#5b4d78"), [0, 0, W[2] - 0.05]); gm.castShadow = false;
  const fr = toon("#d8c7a8"); add(new THREE.TorusGeometry(0.64, 0.06, 12, 48), fr, [W[0], W[1], W[2] + 0.08]); box([0, W[1], W[2] + 0.05], [1.24, 0.045, 0.04], fr); box([0, W[1], W[2] + 0.05], [0.045, 1.24, 0.04], fr);
  const sky = add(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ fog: false, map: tex(512, 512, (g) => { const q = g.createLinearGradient(0, 0, 0, 512); q.addColorStop(0, "#1c3b86"); q.addColorStop(1, "#7fb4e8"); g.fillStyle = q; g.fillRect(0, 0, 512, 512); g.fillStyle = "#fff"; for (let i = 0; i < 90; i++) g.fillRect(rnd(0, 512), rnd(0, 512), 2, 2); g.fillStyle = "#fdf6dc"; g.beginPath(); g.arc(276, 232, 36, 0, 7); g.fill(); g.fillStyle = "rgba(190,180,170,.5)"; for (const [x, y, r] of [[266, 224, 8], [288, 244, 6], [282, 218, 4]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } g.strokeStyle = "#0d1430"; g.lineCap = "round"; const br = (x: number, y: number, a: number, l: number, w: number) => { if (w < 1) return; const X = x + Math.cos(a) * l, Y = y + Math.sin(a) * l; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.lineTo(X, Y); g.stroke(); br(X, Y, a - rnd(0.2, 0.6), l * 0.75, w * 0.62); br(X, Y, a + rnd(0.2, 0.6), l * 0.75, w * 0.62); }; br(180, 400, -1.3, 60, 12); }) }), [0, W[1], W[2] - 0.6]); sky.castShadow = false;
  const mh = halo("#9cc8ff", 1, 3.4, 0.5); mh.position.set(0, W[1], W[2] + 0.4); root.add(mh);
  // --- attic junk along the walls
  const card = toon("#ffffff", painted("#b98a56", 256, 256, 1.8, (g) => { g.fillStyle = "rgba(255,235,190,.5)"; g.fillRect(108, 0, 40, 256); })); for (const [x, z, w, h, r] of [[-1.62, -5.3, 0.6, 0.5, 0.1], [-1.55, -5.2, 0.42, 0.9, -0.2], [1.6, -4.4, 0.62, 0.52, 0.2], [1.62, -2.1, 0.5, 0.42, -0.1], [-1.72, -2.2, 0.44, 0.4, 0.15]] as const) { const o = soft([x, h / 2, z], [w, h, 0.5], 0.015, card); o.rotation.y = r; }
  const trunk = soft([1.5, 0.28, -5.45], [0.95, 0.5, 0.55], 0.04, toon("#ffffff", planks("#3f6a72", 5))); trunk.rotation.y = -0.15; for (const x of [1.2, 1.8]) soft([x, 0.29, -5.17], [0.07, 0.52, 0.03], 0.01, pbr("#d0a34a", 0.3, 0.6));
  const dum = new THREE.Group(); dum.position.set(-1.25, 0, -5.55); root.add(dum); const linen = toon("#cdb79a"); const tors = add(new THREE.LatheGeometry([[0.02, 0], [0.17, 0.02], [0.2, 0.14], [0.14, 0.34], [0.2, 0.54], [0.19, 0.64], [0.07, 0.72], [0.06, 0.82], [0.001, 0.84]].map(([x, y]) => new THREE.Vector2(x, y)), 28), linen, [0, 0.8, 0], dum); tors.scale.z = 0.75; cyl([0, 0.42, 0], 0.025, 0.8, beam, dum); cyl([0, 0.03, 0], 0.2, 0.05, beam, dum);
  const pz = soft([1.15, 0.03, 0.15], [0.5, 0.045, 0.5], 0.01, toon("#e8dcc4")); pz.rotation.y = 0.4; for (const [x, z, c] of [[1.2, -0.75, "#d8383a"], [1.32, -0.95, "#3a7ad8"], [1.05, -1.5, "#3ab87a"]] as const) { cyl([x, 0.09, z], 0.05, 0.17, toon(c)); cyl([x, 0.18, z], 0.043, 0.01, pbr("#d8dde4", 0.3, 0.7)); }
  // --- fairy lights: they go out as the bags empty
  const bulbs: { m: THREE.MeshBasicMaterial; h: THREE.Sprite; z: number; c: THREE.Color }[] = []; const FC = ["#ffb347", "#ff6f91", "#ffe066", "#6fe0c8"]; for (const s of [-1, 1]) { const P: THREE.Vector3[] = []; for (let i = 0; i <= 40; i++) { const z = 0.8 - i * 0.165; P.push(new THREE.Vector3(s * 0.98, 1.86 - 0.1 * Math.abs(Math.sin((i / 40) * Math.PI * 5)), z)); } add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 120, 0.008, 5), toon("#1c2a22"), [0, 0, 0]); for (let i = 1; i < 40; i += 3) { const p = P[i], c = FC[(i + (s > 0 ? 1 : 0)) % 4], m = glow(c, 1.5); const o = add(new THREE.SphereGeometry(0.032, 10, 8), m, [p.x, p.y - 0.04, p.z]); o.scale.y = 1.4; const h = halo(c, 1, 0.34, 0.5); h.position.set(p.x, p.y - 0.04, p.z); root.add(h); bulbs.push({ m, h, z: p.z, c: new THREE.Color(c).multiplyScalar(1.5) }); } }
  // --- the bags
  const steel = pbr("#cfd5dc", 0.3, 0.7), dark = new THREE.MeshBasicMaterial({ color: "#0c0610", fog: false });
  const quilt = (c: string) => painted(c, 512, 256, 1.2, (g) => { for (let x = 0; x < 512; x += 64) { const q = g.createLinearGradient(x, 0, x + 64, 0); q.addColorStop(0, "rgba(14,4,24,.55)"); q.addColorStop(0.18, "rgba(255,255,255,.12)"); q.addColorStop(0.6, "rgba(255,255,255,.05)"); q.addColorStop(1, "rgba(14,4,24,.5)"); g.fillStyle = q; g.fillRect(x, 0, 64, 256); g.fillStyle = "rgba(10,4,16,.6)"; g.fillRect(x, 0, 3, 256); } });
  const bags = BZ.map((z, i) => {
    const G = new THREE.Group(); G.position.set(rnd(-0.04, 0.04), 0.01, z); G.rotation.y = i === 6 ? 0 : rnd(-0.06, 0.06); root.add(G);
    const n = 72, m = 28, geo = new THREE.PlaneGeometry(1, 1, n, m), P = geo.attributes.position, flat = i === 4;
    for (let a = 0; a <= n; a++) for (let b = 0; b <= m; b++) { const u = a / n, v = (b / m) * Math.PI, end = Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, 0.06 + u * 0.93))), 0.32), body = 0.8 + 0.2 * Math.exp(-(((u - 0.22) / 0.2) ** 2)) + 0.16 * Math.exp(-(((u - 0.9) / 0.07) ** 2)) - 0.12 * u, puffy = 1 + 0.05 * Math.abs(Math.sin(u * Math.PI * 8)), k = b * (n + 1) + a; P.setXYZ(k, -0.46 + 1.2 * u, (flat ? 0.1 : 0.24) * end * body * puffy * Math.pow(Math.sin(v), 0.75) + 0.004, 0.27 * end * (0.9 + 0.1 * body) * puffy * Math.cos(v)); }
    geo.computeVertexNormals(); const mat = toon("#ffffff", quilt(COL[i])); (mat as THREE.Material).side = THREE.DoubleSide; const body = add(geo, mat, [0, 0, 0], G);
    const lens = (w: number, l: number) => { const s = new THREE.Shape(); s.moveTo(-0.4, 0); s.quadraticCurveTo(-0.4 + l * 0.35, w, -0.4 + l, 0); s.quadraticCurveTo(-0.4 + l * 0.35, -w, -0.4, 0); const q = new THREE.ShapeGeometry(s, 24); q.rotateX(-Math.PI / 2); return q; };
    const slit = new THREE.Group(); G.add(slit); const li = toon(LIN[i]); (li as THREE.Material).side = THREE.DoubleSide; const a1 = add(lens(0.26, 1.02), li, [0, 0, 0], slit), a2 = add(lens(0.18, 0.92), dark, [0.02, 0.008, 0], slit); a1.castShadow = a2.castShadow = false; slit.visible = false;
    const zipm = new THREE.Group(); G.add(zipm); const teeth = soft([0.12, 0, 0], [0.98, 0.012, 0.022], 0.004, steel, zipm); const pull = new THREE.Group(); zipm.add(pull); soft([0, 0.012, 0], [0.05, 0.022, 0.035], 0.006, steel, pull); soft([0.0, 0.012, 0.045], [0.022, 0.01, 0.07], 0.004, steel, pull);
    const pil = soft([-0.64, 0.07, 0], [0.4, 0.13, 0.54], 0.06, toon("#ffffff", painted(["#e8e2f2", "#f4d9c4", "#cfe3f2"][i % 3], 256, 256, 0.35, (g) => { g.fillStyle = "rgba(90,110,190,.28)"; for (let x = 10; x < 256; x += 42) g.fillRect(x, 0, 12, 256); })), G); pil.rotation.z = 0.05;
    const hd = new THREE.Group(); hd.position.set(-0.57, 0.17, 0); G.add(hd); if (i < 6 && !flat) { const h = toon("#ffffff", painted(HAIR[i], 512, 256, 0.6, (g) => { for (let k = 0; k < 90; k++) { g.strokeStyle = k % 3 ? "rgba(8,2,10,.5)" : "rgba(255,225,180,.3)"; g.lineWidth = rnd(1, 5); const x = rnd(0, 512); g.beginPath(); g.moveTo(x, 0); g.quadraticCurveTo(x + rnd(-30, 30), 128, x + rnd(-14, 14), 256); g.stroke(); } })); ball([0.06, -0.02, 0], 0.092, toon("#d3a184"), hd); for (const [x, y, z, r, a] of [[0, 0.005, 0, 0.118, 0], [-0.05, 0.05, 0.06, 0.07, 0.6], [-0.06, 0.04, -0.06, 0.07, -0.5], [0.02, 0.085, 0.01, 0.06, 0.2], [-0.02, -0.03, 0.1, 0.055, 0.9]] as const) { const o = ball([x, y, z], r, h, hd); o.scale.set(0.92, 1.12, 0.92); o.rotation.set(0, a, Math.PI / 2 + 0.3); } }
    return { G, body, slit, zipm, pull, teeth, hd, pil, flat };
  });
  // your name tag on the green one
  const tag = add(new THREE.PlaneGeometry(0.27, 0.15), new THREE.MeshBasicMaterial({ map: tex(540, 300, (g) => { g.fillStyle = "#f7f1df"; g.fillRect(0, 0, 540, 300); g.strokeStyle = "#8a2a2a"; g.lineWidth = 12; g.strokeRect(14, 14, 512, 272); g.fillStyle = "#1c1a28"; g.font = "bold 190px 'Comic Sans MS','Chalkboard',sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("YOU", 270, 162); }) }), [0.36, 0.115, BZ[4] + 0.245]); tag.rotation.x = -0.75;
  const tagm = tag.material as THREE.MeshBasicMaterial;
  // --- the long arm on the floor: it comes from YOUR bag
  const skin = toon("#ffffff", painted("#c9cdb8", 256, 256, 1.2)), nail = toon("#3a352a");
  const arm = (() => { const g = new THREE.Group(); root.add(g); const c = new THREE.CatmullRomCurve3([[0.35, 0.12, 0.5], [0.78, 0.09, 0.25], [0.86, 0.07, -0.6], [0.8, 0.07, -1.5], [0.88, 0.07, -2.4], [0.84, 0.08, -3.1]].map((p) => new THREE.Vector3(...(p as V)))); const geo = new THREE.TubeGeometry(c, 160, 0.052, 12); const o = add(geo, skin, [0, 0, 0], g); const h = new THREE.Group(); g.add(h); const pm = ball([0, 0, 0], 0.075, skin, h); pm.scale.set(1.05, 0.5, 1.25); for (let i = 0; i < 5; i++) { const th = i === 0, L = th ? 0.11 : 0.16; let j: THREE.Object3D = new THREE.Group(); j.position.set((i - 2) * 0.026, 0.0, th ? 0.0 : -0.06); j.rotation.set(0.45, (2 - i) * 0.26 + (th ? 0.35 : 0), 0, "YXZ"); h.add(j); for (let q = 0; q < 3; q++) { const r = 0.025 - q * 0.004, s1 = add(new THREE.CapsuleGeometry(r, L, 4, 12), skin, [0, 0, -L / 2], j); s1.rotation.x = Math.PI / 2; ball([0, 0, 0], r * 1.18, skin, j); const n = new THREE.Group(); n.position.z = -L; n.rotation.x = q ? -0.15 : -0.75; j.add(n); j = n; } const nl = add(new THREE.ConeGeometry(0.016, 0.09, 8), nail, [0, 0, -0.04], j); nl.rotation.x = -Math.PI / 2; } return { g, c, o, h, n: geo.index!.count }; })();
  // --- inside the bag: a long quilted tunnel, dark at the end
  const tg = new THREE.CylinderGeometry(0.62, 0.42, 3, 40, 24, true); tg.rotateX(Math.PI / 2); { const P = tg.attributes.position; for (let i = 0; i < P.count; i++) { const z = P.getZ(i), r = 1 - 0.05 * Math.abs(Math.sin(z * 9)); P.setXY(i, P.getX(i) * r, P.getY(i) * r * 0.92); } tg.computeVertexNormals(); }
  const lin = toon("#ffffff", painted("#a8403c", 512, 512, 1.4, (g) => { for (let y = 0; y < 512; y += 64) { const q = g.createLinearGradient(0, y, 0, y + 64); q.addColorStop(0, "rgba(20,2,12,.7)"); q.addColorStop(0.3, "rgba(255,190,150,.16)"); q.addColorStop(1, "rgba(20,2,12,.6)"); g.fillStyle = q; g.fillRect(0, y, 512, 64); } for (let x = 0; x < 512; x += 128) { g.fillStyle = "rgba(20,2,12,.35)"; g.fillRect(x, 0, 4, 512); } }, 1, 1)); (lin as THREE.Material).side = THREE.BackSide; add(tg, lin, [X0, 0, -0.1]).castShadow = false; add(new THREE.CircleGeometry(0.6, 32), dark, [X0, 0, -1.58]).castShadow = false;
  const tl = light(new THREE.PointLight("#ffe2b0", 0, 3.4, 1.3), [X0 + 0.1, 0.32, 0.7]), tr = light(new THREE.PointLight("#ff5a48", 0, 2.4, 1.2), [X0, -0.3, -1.3]);
  // --- light
  const hemi = light(new THREE.HemisphereLight("#93a8ff", "#3a2050", 0.7), [0, 5, 0]), moon = light(new THREE.PointLight("#a8d0ff", 14, 9, 1.1), [0, 1.9, -5.2]), warm = [0.2, -1.8, -3.8].map((z) => light(new THREE.PointLight("#ffb060", 4.5, 4.2, 1.25), [0, 1.75, z])), torch = light(new THREE.PointLight("#fff0c4", 0, 2.6, 1.1), [0, 1.0, -1]);
  const lens = halo("#ffe9b0", 0.8, 0.34, 0.28), lens2 = halo("#fff6da", 0.9, 0.12, 0.7); root.add(lens, lens2); const near = light(new THREE.PointLight("#ffd2a0", 1.1, 1.6, 1.2), [0.35, 1.25, 1.25]);
  return { root, update: (t: number) => {
    const b = (a: number, z: number) => t >= a && t < z;
    const lit = (z: number) => (t >= STOP ? 0 : z < -3.7 && t >= T[5] - 0.6 ? 0 : z < -2.9 && t >= ZIP3 ? 0 : z < -2.0 && t >= GAP3 ? 0 : b(HIT - 0.4, HIT) ? 0.4 : 1);
    bulbs.forEach((x) => { const k = lit(x.z) * (0.88 + 0.12 * Math.sin(t * 3 + x.z * 9)); x.m.color.copy(x.c).multiplyScalar(0.12 + 0.88 * k); x.h.visible = k > 0.05; });
    const dark = t >= STOP, wide = b(SCREAM, T[14]); warm.forEach((l, i) => { l.intensity = 4.5 * lit([0.2, -1.8, -3.8][i]); }); hemi.intensity = dark ? 0.75 : 0.85; moon.intensity = dark ? 17 : 13;
    // torch: follows the count, then the tag, then your own bag
    const on = t >= TORCH, sweep = ease((t - at(9, "count") + 0.3) / (T[10] - at(9, "count") + 0.2)), tz = t < at(9, "count") - 0.3 ? -1.8 : t < T[10] ? -4.1 + 3.0 * sweep : t < at(11, "been") - 0.04 ? BZ[4] : t < T[12] ? 0.1 : t < at(12, "whose") - 0.04 ? BZ[4] : t < T[13] ? 0.45 : t < SCREAM ? -1.0 : -3.4;
    torch.position.set(0.05, 0.95, tz + 0.35); torch.intensity = on ? (wide ? 7 : 5.5) * (0.94 + 0.06 * Math.sin(t * 41)) : 0; const held = on && t < at(9, "keep") - 0.04 || b(T[12], at(12, "whose") - 0.04); lens.visible = lens2.visible = held; const ly = t < T[10] ? 0.94 : 0.84; lens.position.set(0.09, ly, 0.58); lens2.position.set(0.09, ly, 0.585); near.intensity = t < STOP ? 1.0 : 1.5;
    tl.intensity = b(HIT, T[1]) ? 2.2 : b(REV, REV + 0.28) ? 0.5 : t >= at(13, "knows") - 0.05 ? 1.9 * (Math.sin(t * 47) > 0.92 ? 0.3 : 1) : 1.8; tr.intensity = t >= T[14] ? 2.2 : 1.2;
    bags.forEach((o, i) => {
      const p = prog(i, t), gone = i === 0 ? t >= T[5] : i === 1 ? t >= ZIP3 : i === 2 ? t >= GAP3 : false, br = i < 6 && !o.flat && t < STOP && !gone ? 0.05 * Math.sin(t * 2.6 + i * 1.7) : 0;
      const up = i === 0 && t >= T[4] - 0.05, H = gone ? 0.42 : up ? 0.7 : 1 + br; o.body.scale.y = H; const top = (o.flat ? 0.084 : 0.203) * H, tilt = -(o.flat ? 0.035 : 0.08) * H; o.zipm.rotation.z = o.slit.rotation.z = tilt;
      o.zipm.position.y = top + 0.022; o.pull.position.x = zx(p); o.zipm.visible = !gone; o.teeth.position.x = (zx(p) + 0.55) / 2; o.teeth.scale.x = Math.max(0.02, (0.55 - zx(p)) / 0.98);
      o.slit.visible = p > 0.02; o.slit.scale.set(Math.max(0.05, p), 1, gone || i === 4 ? 0.95 : 0.4); o.slit.position.set(-0.4 * (1 - p), top + 0.02, 0); o.hd.visible = !(gone || up); o.hd.position.y = 0.17 + br * 0.12;
    });
    const hide = (i: number, v: boolean) => { bags[i].hd.visible = bags[i].hd.visible && !v; bags[i].pil.visible = !v; }; hide(5, b(at(1, "everyone") - 0.04, T[2])); hide(5, b(WAKE - 0.02, T[9]) || b(at(11, "been") - 0.04, T[12]));
    tag.visible = t >= T[10] - 0.6; tagm.color.setScalar(0.95);
    // the arm slides back down the row to you, then out again when you scream
    const av = b(GAP3, T[8]) || wide, k = wide ? 0.35 + 0.65 * ease((t - SCREAM) / 0.9) : t < T[7] ? 1 - 0.12 * ease((t - GAP3) / 1.2) : 0.88 - 0.5 * ease((t - T[7]) / Math.max(0.6, at(7, "one") - T[7])); arm.g.visible = av; if (av) { const q = Math.max(0.05, k); arm.o.geometry.setDrawRange(0, Math.floor((arm.n * q) / 72) * 72); const p = arm.c.getPointAt(q), d = arm.c.getTangentAt(q); arm.h.position.copy(p); arm.h.rotation.y = Math.atan2(-d.x, -d.z) + 0.12 * Math.sin(t * 7); arm.h.position.y += 0.01 * Math.sin(t * 13); }
  } };
};
const cfg: Cfg = { dir: "bags1", names: ["f_shut", "f_grin", "f_open", "claw", "clawg", "zhand", "y_torch", "y_hold", "legs", "legs_grab", "l_blink", "l_shock", "sit"], frames: BAGS_FRAMES, shots, cards, build, dim: /none/, hit: HIT, kick: FOOT, bg: "#0a0814", grade: { sat: [1.05, 1.1, 1.08] }, sway: () => 0.003, dust: "#cfdcff" };
export const BagsShort: React.FC = () => <CardShort cfg={cfg} />;
