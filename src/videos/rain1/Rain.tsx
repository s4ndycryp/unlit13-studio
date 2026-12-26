// "What If It Never Stopped Raining": a third-floor flat over a drowned street (26 Dec). Shared engine: ../kit/Stage
import React from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { CardShort, Card, Cfg, S, V, NOINK, clamp, ease, glow, grime, halo, painted, pbr, rnd, tex, toon, Maps } from "../kit/Stage";
import lines from "./lines.json";

const T = lines.map((l) => l.start), E = lines.map((l) => l.end);
export const RAIN_FRAMES = Math.round((lines[lines.length - 1].end + 0.9) * 30);
const at = (i: number, k: string) => ((lines as any)[i].w?.find((x: any) => x[0] === k)?.[1] ?? T[i]) as number;
const HIT = E[0] + 0.1, STREET = at(1, "street") - 0.3, SKY = at(2, "two") - 0.05, TURN = at(14, "handle"), LUNGE = at(14, "turning") + 0.4, REACT = E[9] + 0.25;
const KNOCK = [0.3, 0.72, 1.14].map((q) => E[4] - 0.1 + q);
const OLD = at(2, "on") - 0.04; // OLD: he was already there 230 million years ago
// window wall at z=0 (hole x +-0.8, y 0.95..2.45), room z 0..4, street z<0 with the water at y=WL, flats opposite at z=-10
const WL = 0.35;
const shots = [
  S(0, [0.42, 1.66, 2.5], [0.24, 1.68, 1.75], [0, 1.68, -1], [0, 1.7, -1], 44, [0, 1.7, 0], 7),
  S(HIT, [0.16, 1.68, 0.95], [0.1, 1.68, 0.78], [0.02, 1.7, 0], [0.02, 1.71, 0], 46, [0, 1.7, 0], 7),
  S(T[1], [2.7, 3.1, -7.2], [1.9, 2.75, -6.1], [0.1, 1.55, 0], [0, 1.65, 0], 40, [0, 1.6, 0], 3),
  S(STREET, [-3.0, 2.15, -3.2], [-1.9, 1.8, -3.5], [4.5, 1.0, -6.4], [5, 1.0, -6.4], 56, [2.5, 0.8, -5.6], 3),
  S(T[2], [-0.9, 1.72, 2.4], [-1.15, 1.72, 1.7], [-1.5, 1.46, 0], [-1.5, 1.42, 0], 40, [-1.5, 1.7, 0], 5),
  S(SKY, [100.5, 1.9, 3.2], [100.1, 1.75, 1.8], [100, 1.9, -6], [99.8, 2.0, -6], 50, [100, 1.8, -6], 1),
  S(T[3], [1.1, 1.25, -2.0], [0.75, 1.05, -1.7], [0.05, 0.5, -0.55], [0, 0.5, -0.5], 46, [0, 0.45, -0.6], 7),
  S(T[4], [-0.35, 1.64, 1.9], [-0.1, 1.66, 1.25], [0, 1.66, 0], [0, 1.68, 0], 44, [0, 1.7, 0], 7),
  S(T[5], [0.14, 1.68, 1.35], [0.02, 1.7, 1.0], [0, 1.66, -0.5], [0, 1.62, -1], 46, [0, 1.7, 0], 5),
  S(T[6], [0.04, 1.72, 0.8], [0, 1.68, -0.1], [0, 1.45, -4.2], [0, 1.4, -4.2], 40, [0, 1.4, -4.2], 5),
  S(T[7], [0.75, 0.62, -2.55], [0.42, 0.7, -2.3], [0, 0.55, -4.2], [0, 1.1, -4.2], 46, [0, 0.6, -4.1], 5),
  S(T[8], [0.8, 1.9, -0.95], [0.4, 1.65, -1.45], [0.03, 1.42, -4.2], [0.03, 1.3, -4.2], 42, [0, 1.3, -4.1], 6),
  S(T[9], [0.14, 1.78, 1.55], [0.03, 1.86, 0.92], [0, 1.78, -0.5], [0, 1.86, -0.5], 42, [0, 1.85, -0.45], 5),
  S(REACT, [0.12, 1.55, 0.2], [0.06, 1.55, 0.42], [0, 1.42, 1.9], [0, 1.44, 1.9], 46, [0, 1.5, 1.85], 6),
  S(T[10], [-0.25, 1.75, 1.0], [0, 1.95, -0.7], [0.1, 2.3, -10], [0, 2.6, -10], 42, [0, 2.4, -10], 4),
  S(T[11], [0.5, 2.3, -3.3], [0.15, 2.65, -5.6], [0, 2.6, -10], [0, 2.7, -10], 48, [0, 2.6, -10], 3),
  S(T[12], [-0.42, 1.6, 0.12], [-0.3, 1.6, 0.42], [0.15, 1.55, 2.4], [0.2, 1.62, 2.4], 50, [0, 1.5, 1.8], 4),
  S(T[13], [0.3, 1.72, 1.9], [0.1, 1.76, 1.35], [0, 1.7, -0.3], [0, 1.74, -0.3], 44, [0, 1.8, -0.4], 5),
  S(T[14], [0.5, 1.72, 1.05], [0.46, 1.7, 0.86], [0.27, 1.72, 0], [0.29, 1.7, 0], 44, [0.4, 1.65, -0.05], 5),
  S(LUNGE, [0.05, 1.8, 0.95], [0.02, 1.84, 0.7], [0, 1.82, -0.3], [0, 1.86, -0.3], 46, [0, 1.85, -0.2], 6),
  // swipe check (user, 25 Dec): a new picture on a word wherever one shot sat for over ~3 s
  S(at(1, "ten") - 0.1, [0.42, 1.9, -1.55], [0.22, 1.8, -1.2], [0, 1.58, 0.4], [0, 1.6, 0.4], 38, [0, 1.6, 0.4], 6),
  S(at(1, "it's") - 0.04, [-0.6, 0.95, -3.3], [0.1, 0.8, -3.6], [2.9, 0.75, -5.9], [3.1, 0.8, -5.9], 50, [2.5, 0.8, -5.6], 4),
  S(at(2, "the") - 0.04, [98.2, 1.75, -2.2], [98.5, 2.0, -3.0], [98.75, 2.35, -5.2], [98.85, 2.42, -5.2], 40, [98.8, 2.4, -5.2], 5),
  S(OLD, [101.25, 0.8, -1.7], [101.1, 0.85, -2.7], [101.0, 1.45, -8], [101.0, 1.5, -8], 42, [101, 1.5, -8], 2),
  S(at(3, "bumping") - 0.04, [-0.95, 1.15, -1.75], [-0.7, 0.95, -1.5], [0.1, 0.55, -0.5], [0.05, 0.5, -0.5], 48, [0, 0.5, -0.6], 6),
  S(E[6] + 0.1, [0.16, 1.86, -2.5], [0.06, 1.88, -3.0], [0, 1.84, -4.2], [0, 1.86, -4.2], 34, [0, 1.85, -4.2], 7),
  S(at(8, "running") - 0.08, [0.75, 1.15, -2.9], [0.62, 0.95, -3.1], [0.3, 0.95, -4.2], [0.3, 0.8, -4.2], 34, [0.3, 0.95, -4.2], 7),
  S(at(9, "and") - 0.04, [0.12, 1.78, 0.45], [0.04, 1.82, 0.22], [0, 1.78, -0.55], [0, 1.8, -0.55], 34, [0, 1.8, -0.5], 6),
  S(at(10, "across") - 0.04, [0.5, 2.0, -3.2], [0.25, 1.9, -5.0], [-0.1, 1.85, -10], [0, 1.8, -10], 40, [0, 1.8, -10], 4),
  S(at(11, "single") - 0.06, [0.3, 1.9, -6.6], [0.1, 1.85, -7.7], [0, 1.75, -10], [0, 1.78, -10], 40, [0, 1.8, -10], 5),
  S(at(12, "through") - 0.04, [-0.3, 1.52, 0.6], [-0.2, 1.54, 1.0], [-0.1, 1.5, 1.9], [-0.1, 1.52, 1.9], 40, [-0.1, 1.5, 1.9], 7),
  S(at(13, "b") - 0.06, [-0.35, 1.5, 0.75], [-0.2, 1.52, 0.5], [0, 1.72, -0.5], [0, 1.76, -0.5], 46, [0, 1.75, -0.5], 6),
].sort((a, b) => a.t - b.t);
const on = (t: number, a: number, b = 99) => t >= T[a] && t < (b > 14 ? 1e9 : T[b]);
const JUMP = [0.55, 1.15, 1.8], manZ = (t: number) => t < T[1] ? [-5.2, -3.4, -1.9, -0.75][JUMP.filter((j) => t >= j).length] : t < T[9] ? -4.2 : t < T[10] ? -0.55 : t < T[13] ? -2.7 : t < LUNGE ? -0.5 : -0.5 + 0.38 * ease((t - LUNGE) / 0.22);
const cards = (t: number): Record<string, Card> => {
  const fr = Math.floor(t * 30), bob = 0.025 * Math.sin(t * 1.5), br = 0.006 * Math.sin(t * 4), sh = t > T[9] ? 0.003 * Math.sin(t * 43) : 0;
  const tap = KNOCK.reduce((m, k) => Math.max(m, t > k - 0.14 && t < k + 0.2 ? (t < k ? 1 + (t - k) / 0.14 : 1 - (t - k) / 0.2) : 0), 0);
  const slap = t >= HIT && t < T[1];
  const inWin = on(t, 1, 2) && t < STREET;
  return {
    man: { show: (t >= OLD && t < T[3]) || t < HIT || on(t, 6, 9) || on(t, 10, 11) || (on(t, 9, 10) && t < REACT) || on(t, 13), tex: t < T[9] || on(t, 10, 11) ? "m_far" : t < T[13] ? "m_near" : "m_grin", pos: [on(t, 2, 3) ? 101 : on(t, 10, 11) ? -0.66 : 0, WL - 0.02 + (t < T[9] ? bob : 0), on(t, 2, 3) ? -8 : manZ(t)], h: 1.92, roll: 0.015 * Math.sin(t * 1.1) },
    nate: { show: inWin || (t >= REACT && t < T[10]) || on(t, 12, 13), tex: inWin ? (fr % 70 < 4 ? "n_blink" : "n_look") : t < T[10] ? "n_stare" : t < T[12] + 1.0 ? "n_shock" : "n_side", pos: [inWin ? 0 : (t < T[10] ? 0 : -0.12) + sh, inWin ? 0.2 + br : br, inWin ? 0.4 : 1.9], h: 1.74 },
    hand: { show: slap || (on(t, 4, 5) && t > KNOCK[0] - 0.2), tex: "hand", pos: [slap ? 0.02 : 0.12, slap ? 1.36 + 0.03 * ease(1 - (t - HIT) / 0.12) - 0.05 * (t - HIT) : 1.38, slap ? -0.03 : -0.05 - 0.45 * (1 - tap)], h: slap ? 0.66 : 0.5, roll: slap ? -0.1 : 0.12 },
  };
};

const build = (maps: Maps) => {
  const root = new THREE.Group();
  const add = (geo: THREE.BufferGeometry, m: THREE.Material, p: V, par: THREE.Object3D = root) => { const o = new THREE.Mesh(geo, m); o.position.set(...p); o.castShadow = true; o.receiveShadow = true; par.add(o); return o; };
  const box = (p: V, d: V, m: THREE.Material, par?: THREE.Object3D) => add(new THREE.BoxGeometry(...d), m, p, par);
  const soft = (p: V, d: V, r: number, m: THREE.Material, par?: THREE.Object3D) => add(new RoundedBoxGeometry(...d, 4, r), m, p, par);
  const cyl = (p: V, r: number, h: number, m: THREE.Material, par?: THREE.Object3D, r2 = r) => add(new THREE.CylinderGeometry(r2, r, h, 18), m, p, par);
  const sheet = (p: V, w: number, h: number, m: THREE.Material, ry = 0, par?: THREE.Object3D) => { const o = add(new THREE.PlaneGeometry(w, h), m, p, par); o.rotation.y = ry; o.castShadow = false; return o; };
  const flat = (map: THREE.Texture, o = 1) => new THREE.MeshBasicMaterial({ map, transparent: true, opacity: o, depthWrite: false });
  // --- outside: terraces of flats on both sides, rising straight out of the water
  const brick = (c: string[], rx: number, ry: number) => toon("#ffffff", painted("#4a3034", 512, 512, 1.4, (g) => { for (let y = 0; y < 512; y += 32) for (let x = (y / 32) % 2 ? -36 : 0; x < 512; x += 73) { g.fillStyle = c[Math.floor(rnd(0, c.length))]; g.fillRect(x + 3, y + 3, 67, 26); g.fillStyle = "rgba(220,235,255,.1)"; g.fillRect(x + 3, y + 3, 67, 3); } for (let i = 0; i < 24; i++) { g.fillStyle = "rgba(12,18,34,.28)"; g.fillRect(rnd(0, 512), 0, rnd(6, 26), 512); } }, rx, ry));
  const far = brick(["#7a4c48", "#6a4040", "#87574e", "#5d3a40"], 8, 3), near = brick(["#6d5a52", "#5c4c4a", "#7a665a", "#524448"], 2.2, 2.2), stone = toon("#ffffff", painted("#8f9298", 256, 256, 1.2));
  const FZ = -10; box([0, 3.2, FZ - 0.3], [34, 8.4, 0.5], far); for (const y of [1.55, 3.55, 5.55, 7.3]) box([0, y - 0.62, FZ], [34, 0.12, 0.16], stone);
  const coatT = maps.m_far.clone(); coatT.repeat.set(1, 0.5); coatT.offset.set(0, 0.5); coatT.needsUpdate = true;
  const them = new THREE.Group(), dark: THREE.Mesh[] = []; root.add(them);
  for (let r = 0; r < 3; r++) for (let c = -7; c <= 7; c++) { const x = c * 1.5, y = 1.7 + r * 2.0;
    dark.push(sheet([x, y, FZ + 0.01], 0.92, 1.24, glow(["#141c33", "#182240", "#111830"][(c + r + 9) % 3], 1))); for (const [dx, dy, w, h] of [[0, 0.66, 1.12, 0.1], [0, -0.68, 1.2, 0.12], [-0.5, 0, 0.09, 1.3], [0.5, 0, 0.09, 1.3]] as const) soft([x + dx, y + dy, FZ + 0.06], [w, h, 0.14], 0.02, stone);
    const w = sheet([x, y, FZ + 0.015], 0.92, 1.24, glow("#6e6238", 0.75), 0, them); w.userData.k = Math.abs(c) + r * 0.7; const q = sheet([x, y - 0.06, FZ + 0.03], 0.74, 0.8, new THREE.MeshBasicMaterial({ map: coatT, transparent: true, alphaTest: 0.4, color: "#b9b6a8", fog: false }), 0, them); q.scale.set(1.15, 1.3, 1); q.layers.set(NOINK); q.userData.k = w.userData.k; }
  sheet([0, 7, FZ - 2], 60, 22, new THREE.MeshBasicMaterial({ fog: false, map: tex(512, 512, (g) => { const q = g.createLinearGradient(0, 0, 0, 512); q.addColorStop(0, "#131a30"); q.addColorStop(0.5, "#27324f"); q.addColorStop(1, "#46536b"); g.fillStyle = q; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 60; i++) { const x = rnd(0, 512), y = rnd(0, 380), r = rnd(30, 110), z = g.createRadialGradient(x, y, 0, x, y, r); z.addColorStop(0, i % 2 ? "rgba(12,16,34,.4)" : "rgba(110,126,160,.22)"); z.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = z; g.fillRect(x - r, y - r, 2 * r, 2 * r); } }) }));
  for (const s of [-1, 1]) { const o = sheet([s * 17, 4, -5], 14, 12, new THREE.MeshBasicMaterial({ fog: false, map: tex(256, 256, (g) => { const q = g.createLinearGradient(0, 0, 0, 256); q.addColorStop(0, "#1b2540"); q.addColorStop(0.6, "#4a5a76"); q.addColorStop(1, "#7d8b9c"); g.fillStyle = q; g.fillRect(0, 0, 256, 256); g.fillStyle = "#2c3752"; for (let i = 0; i < 14; i++) { const h = rnd(30, 84); g.fillStyle = "#33405e"; g.fillRect(i * 19, 246 - h, 17, h); g.beginPath(); g.moveTo(i * 19 - 2, 246 - h); g.lineTo(i * 19 + 8, 236 - h); g.lineTo(i * 19 + 19, 246 - h); g.fill(); g.fillStyle = "#1f2942"; for (let k = 0; k < 4; k++) g.fillRect(i * 19 + 3 + (k % 2) * 7, 252 - h + (k >> 1) * 11, 4, 6); } }) }), -s * Math.PI / 2); o.rotation.y = -s * Math.PI / 2; }
  // water: moving swell with bright chop
  const wg = new THREE.PlaneGeometry(34, 9.85, 200, 62); wg.rotateX(-Math.PI / 2); const wm = pbr("#5f8598", 0.42, 0.08, tex(512, 512, (g) => { g.fillStyle = "#7f9aa8"; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 260; i++) { g.strokeStyle = i % 3 ? "rgba(20,40,60,.4)" : "rgba(225,240,250,.5)"; g.lineWidth = rnd(1, 4); const x = rnd(0, 512), y = rnd(0, 512), w = rnd(20, 70); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + w / 2, y - 8, x + w, y); g.stroke(); } }, 9, 3));
  const water = add(wg, wm, [0, WL, -5.05]); water.castShadow = false; const WP = wg.attributes.position;
  const wave = (x: number, z: number, t: number) => 0.035 * Math.sin(x * 1.6 + t * 1.5) + 0.03 * Math.sin(z * 2.3 - t * 1.9 + x * 0.6) + 0.012 * Math.sin(x * 5 + z * 4 + t * 3.1);
  // what still sticks out: lamp heads, a bus-stop sign, a car roof, a floating wheelie bin, driftwood
  const iron = pbr("#3a4048", 0.4, 0.5), float: { o: THREE.Object3D; x: number; z: number; y: number }[] = [];
  for (const [x, z] of [[2.2, -2.3], [6.4, -7.6], [-4.6, -7.6], [10.5, -2.3]] as const) { cyl([x, 1.2, z], 0.06, 2.2, iron); soft([x, 2.4, z], [0.2, 0.34, 0.2], 0.04, glow("#ffd48a", 1.7)); add(new THREE.ConeGeometry(0.2, 0.18, 6), iron, [x, 2.66, z]); const h = halo("#ffc170", 1, 2.2, 0.5); h.position.set(x, 2.4, z); root.add(h); }
  cyl([3.4, 0.9, -7.2], 0.035, 1.5, iron); const sg = sheet([3.4, 1.75, -7.2], 0.62, 0.5, toon("#ffffff", tex(256, 200, (g) => { g.fillStyle = "#a52a2a"; g.fillRect(0, 0, 256, 200); g.fillStyle = "#fff"; g.font = "bold 74px Arial"; g.textAlign = "center"; g.fillText("BUS", 128, 90); g.fillText("STOP", 128, 166); })), -0.9); (sg.material as THREE.Material).side = THREE.DoubleSide;
  const car = new THREE.Group(); soft([0, 0, 0], [1.3, 0.34, 1.9], 0.15, pbr("#7d2f35", 0.25, 0.3), car); soft([0, 0.12, 0], [1.16, 0.34, 1.5], 0.12, pbr("#1c2a40", 0.12, 0.3), car); soft([0, 0.33, 0], [1.14, 0.09, 1.42], 0.04, pbr("#b23c42", 0.25, 0.2), car); for (const s of [-1, 1]) for (const z of [-0.7, 0, 0.7]) soft([s * 0.57, 0.14, z], [0.05, 0.36, 0.07], 0.02, pbr("#b23c42", 0.25, 0.2), car); root.add(car); car.rotation.y = 1.2; float.push({ o: car, x: 1.7, z: -5.6, y: 0.06 });
  const bin = new THREE.Group(); soft([0, 0, 0], [0.5, 0.95, 0.55], 0.06, pbr("#2f6b4a", 0.4), bin); soft([0, 0.5, 0], [0.56, 0.09, 0.62], 0.04, pbr("#275a3e", 0.4), bin); bin.rotation.z = 1.25; root.add(bin); float.push({ o: bin, x: 3.6, z: -4.4, y: 0.05 });
  const wood = new THREE.Group(), bark = toon("#ffffff", painted("#6a4e3a", 128, 512, 1.8, (g) => { for (let i = 0; i < 40; i++) { g.fillStyle = "rgba(24,12,8,.4)"; g.fillRect(rnd(0, 128), rnd(0, 512), 3, rnd(40, 160)); } })); { const a = cyl([0, 0, 0], 0.1, 1.1, bark, wood, 0.075); a.rotation.z = Math.PI / 2; const b = cyl([0.2, 0.12, 0.05], 0.045, 0.42, bark, wood, 0.02); b.rotation.z = -0.7; const c = cyl([-0.25, 0.08, -0.1], 0.04, 0.34, bark, wood, 0.02); c.rotation.set(0.9, 0, 0.5); root.add(wood); float.push({ o: wood, x: 0.05, z: -0.62, y: 0.05 }); }
  const old = new THREE.Group(); old.position.set(100, 0, 0); root.add(old);
  sheet([0, 3, -12], 30, 16, new THREE.MeshBasicMaterial({ fog: false, map: tex(1024, 546, (g) => { const q = g.createLinearGradient(0, 0, 0, 546); q.addColorStop(0, "#1d3036"); q.addColorStop(0.55, "#5b7f74"); q.addColorStop(0.75, "#9db58d"); q.addColorStop(1, "#3c5a50"); g.fillStyle = q; g.fillRect(0, 0, 1024, 546); for (let i = 0; i < 50; i++) { const x = rnd(0, 1024), y = rnd(0, 240), a = rnd(50, 130), z = g.createRadialGradient(x, y, 0, x, y, a); z.addColorStop(0, i % 2 ? "rgba(14,26,32,.5)" : "rgba(130,160,150,.25)"); z.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = z; g.fillRect(x - a, y - a, 2 * a, 2 * a); } g.fillStyle = "#3f6259"; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(i * 130 - 90, 420); g.lineTo(i * 130 + 20, 420 - rnd(60, 130)); g.lineTo(i * 130 + 140, 420); g.fill(); } }) }), 0, old);
  const mud = add(new THREE.PlaneGeometry(26, 14, 1, 1), pbr("#6f9484", 0.35, 0.1, wm.map!), [0, 0.3, -5], old); mud.rotation.x = -Math.PI / 2; mud.castShadow = false;
  const fern = (x: number, z: number, h: number, c: string) => { const m = toon(c), g5 = new THREE.Group(); g5.position.set(x, 0.3, z); old.add(g5); cyl([0, h / 2, 0], 0.09 * h * 0.5, h, toon("#4a3a30"), g5, 0.05 * h * 0.5); for (let i = 0; i < 11; i++) { const a = i * 0.571, l = add(new THREE.SphereGeometry(1, 10, 6), m, [Math.cos(a) * h * 0.24, h + 0.02 * h - (i % 2) * 0.05 * h, Math.sin(a) * h * 0.24], g5); l.scale.set(h * 0.28, h * 0.018, h * 0.05); l.rotation.set(0, -a, -0.42); l.rotation.order = "YXZ"; } };
  for (const [x, z, h, c] of [[-2.6, -5, 3.4, "#3f7050"], [3.0, -6.2, 3.9, "#37634a"], [-4.2, -8, 4.4, "#2f5846"], [5.0, -8.5, 4.2, "#2f5846"], [-1.5, -1.6, 0.9, "#4d8258"], [1.7, -2.2, 1.0, "#4d8258"], [1.5, -8.8, 3.4, "#2f5846"]] as const) fern(x, z, h, c);
  const din = sheet([0, 1.55, -5.2], 3.3, 2.75, new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.4, fog: false, map: tex(660, 550, (g) => { const body = () => { g.beginPath(); g.moveTo(646, 236); g.quadraticCurveTo(520, 214, 420, 232); g.quadraticCurveTo(340, 196, 262, 214); g.quadraticCurveTo(204, 168, 196, 110); g.quadraticCurveTo(188, 60, 134, 58); g.quadraticCurveTo(76, 62, 34, 98); g.quadraticCurveTo(28, 114, 52, 118); g.lineTo(128, 122); g.quadraticCurveTo(140, 200, 178, 270); g.quadraticCurveTo(178, 300, 158, 326); g.lineTo(142, 356); g.lineTo(160, 352); g.lineTo(188, 318); g.lineTo(226, 330); g.quadraticCurveTo(268, 350, 292, 350); g.lineTo(276, 420); g.lineTo(306, 480); g.lineTo(262, 520); g.lineTo(336, 520); g.lineTo(334, 476); g.lineTo(318, 420); g.lineTo(368, 350); g.lineTo(392, 420); g.lineTo(424, 474); g.lineTo(392, 520); g.lineTo(464, 520); g.lineTo(456, 470); g.lineTo(426, 408); g.quadraticCurveTo(446, 320, 440, 290); g.quadraticCurveTo(540, 262, 646, 236); g.closePath(); }; body(); g.fillStyle = "#5d6b45"; g.fill(); g.save(); g.clip(); g.fillStyle = "rgba(24,34,30,.5)"; g.fillRect(0, 300, 660, 250); g.fillStyle = "rgba(200,190,120,.35)"; g.beginPath(); g.ellipse(230, 300, 90, 34, 0.3, 0, 7); g.fill(); g.fillStyle = "rgba(34,44,30,.75)"; for (let i = 0; i < 13; i++) { g.beginPath(); g.ellipse(210 + i * 33, 226, 7, 30, 0.1, 0, 7); g.fill(); } g.restore(); body(); g.strokeStyle = "#101812"; g.lineWidth = 7; g.stroke(); g.fillStyle = "#f2d060"; g.beginPath(); g.arc(122, 84, 9, 0, 7); g.fill(); g.fillStyle = "#101812"; g.beginPath(); g.arc(121, 84, 4, 0, 7); g.fill(); g.lineWidth = 4; g.beginPath(); g.moveTo(38, 106); g.lineTo(108, 104); g.stroke(); }) }), 0, old); din.layers.set(NOINK);
  // --- the window wall: brick outside, wallpaper inside
  const paper = toon("#ffffff", painted("#5f6f63", 512, 512, 1.3, (g) => { for (let x = 0; x < 512; x += 64) { g.fillStyle = "rgba(196,204,160,.2)"; g.fillRect(x, 0, 22, 512); for (let y = 24; y < 512; y += 64) { g.fillStyle = "rgba(222,196,130,.4)"; g.beginPath(); g.ellipse(x + 43, y + (x % 128 ? 32 : 0), 6, 11, 0, 0, 7); g.fill(); } } }, 1.4, 1));
  const wallPart = (x: number, y: number, w: number, h: number) => { const m = near.clone(); m.map = near.map!.clone(); m.map.repeat.set(w / 2.4, h / 2.4); m.map.offset.set((x - w / 2) / 2.4, (y - h / 2) / 2.4); m.map.needsUpdate = true; box([x, y, -0.09], [w, h, 0.18], m); sheet([x, y, 0.012], w, h, paper); };
  wallPart(-8.9, 2.4, 16.2, 6.4); wallPart(8.9, 2.4, 16.2, 6.4); wallPart(0, 0.05, 1.6, 1.8); wallPart(0, 4.0, 1.6, 3.1);
  for (let c = -5; c <= 5; c++) if (c) for (const y of [1.7, 3.9]) { sheet([c * 2.6, y, -0.19], 1.1, 1.4, glow(c === 2 && y < 2 ? "#5c4a34" : "#151d33", 1), Math.PI); for (const [dx, dy, w, h] of [[0, 0.74, 1.3, 0.1], [0, -0.76, 1.36, 0.12], [0, 0, 0.07, 1.4]] as const) soft([c * 2.6 + dx, y + dy, -0.22], [w, h, 0.12], 0.02, stone); }
  const white = toon("#ffffff", painted("#cfcbbd", 256, 256, 1.1)); for (const [x, y, w, h] of [[0, 2.49, 1.8, 0.1], [0, 0.9, 1.9, 0.1], [-0.82, 1.7, 0.09, 1.6], [0.82, 1.7, 0.09, 1.6]] as const) soft([x, y, -0.06], [w, h, 0.34], 0.025, white); soft([0, 0.93, 0.16], [1.96, 0.06, 0.3], 0.02, white);
  const sash = new THREE.Group(); root.add(sash); for (const [x, y, w, h] of [[0, 2.4, 1.56, 0.07], [0, 0.99, 1.56, 0.07], [-0.75, 1.7, 0.07, 1.44], [0.75, 1.7, 0.07, 1.44]] as const) soft([x, y, 0], [w, h, 0.07], 0.02, white, sash);
  const brass = pbr("#d6a043", 0.22, 0.6), handle = new THREE.Group(); handle.position.set(0.47, 1.6, 0.07); root.add(handle); const mull = soft([0.47, 1.7, 0.02], [0.06, 1.42, 0.06], 0.02, white), plate = soft([0.47, 1.6, 0.06], [0.05, 0.2, 0.02], 0.01, brass); soft([0.0, -0.075, 0.035], [0.034, 0.2, 0.03], 0.014, brass, handle); add(new THREE.SphereGeometry(0.03, 14, 10), brass, [0, 0, 0.03], handle);
  // running drops on the glass, and breath-fog that gets wiped
  const drops = tex(512, 512, (g) => { for (let i = 0; i < 130; i++) { const x = rnd(0, 512), y = rnd(0, 512), r = rnd(1.5, 4.5); g.fillStyle = "rgba(215,232,245,.55)"; g.beginPath(); g.ellipse(x, y, r, r * 1.4, 0, 0, 7); g.fill(); if (i % 4 === 0) { g.fillStyle = "rgba(200,222,240,.2)"; g.fillRect(x - 1.2, y - rnd(40, 120), 2.4, 110); } } }); const dg = sheet([0, 1.7, 0.005], 1.46, 1.38, flat(drops)); dg.layers.set(NOINK);
  const fc = document.createElement("canvas"); fc.width = fc.height = 256; const fx = fc.getContext("2d")!, fT = new THREE.CanvasTexture(fc), fogM = flat(fT); const fogP = sheet([0, 1.7, 0.015], 1.46, 1.38, fogM); fogP.layers.set(NOINK);
  const drawFog = (k: number) => { fx.globalCompositeOperation = "source-over"; fx.clearRect(0, 0, 256, 256); const q = fx.createLinearGradient(0, 0, 0, 256); q.addColorStop(0, "rgba(70,92,108,.62)"); q.addColorStop(1, "rgba(92,114,126,.8)"); fx.fillStyle = q; fx.fillRect(0, 0, 256, 256); if (k > 0) { fx.globalCompositeOperation = "destination-out"; fx.strokeStyle = "#000"; fx.lineWidth = 62; fx.lineCap = "round"; const n = Math.floor(60 * k); fx.beginPath(); for (let i = 0; i <= n; i++) { const u = i / 60, x = 128 + 86 * Math.sin(u * 15.7), y = 46 + 150 * u; if (i) fx.lineTo(x, y); else fx.moveTo(x, y); } fx.stroke(); } fT.needsUpdate = true; };
  // --- the room
  const boards = pbr("#ffffff", 0.35, 0.02, painted("#6b4c39", 512, 512, 1.4, (g) => { for (let y = 0; y < 512; y += 64) { g.fillStyle = "rgba(20,10,6,.7)"; g.fillRect(0, y, 512, 4); g.fillRect((y * 3) % 512, y, 4, 64); g.fillStyle = "rgba(255,220,170,.08)"; g.fillRect(0, y + 5, 512, 4); } }, 2, 2));
  box([0, -0.05, 2.1], [4.6, 0.1, 4.2], boards); const ceilT = toon("#ffffff", painted("#8f8c7c", 512, 512, 1.2)); box([0, 2.85, 2.1], [4.6, 0.1, 4.2], ceilT); for (const s of [-1, 1]) sheet([s * 2.25, 1.4, 2.1], 4.2, 2.9, paper, -s * Math.PI / 2); box([0, 1.4, 4.2], [4.6, 2.9, 0.1], paper);
  // tally of days beside the window
  sheet([-1.5, 1.74, 0.03], 1.02, 1.2, toon("#ffffff", painted("#d9d2b8", 512, 600, 1.2, (g) => { g.strokeStyle = "#2a2430"; g.lineCap = "round"; g.lineWidth = 5; for (let r = 0; r < 8; r++) for (let c = 0; c < 5; c++) { const x = 40 + c * 92, y = 34 + r * 48; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(x + k * 15, y + rnd(-3, 3)); g.lineTo(x + k * 15 + rnd(-3, 3), y + 34); g.stroke(); } g.beginPath(); g.moveTo(x - 8, y + 28); g.lineTo(x + 56, y + 6); g.stroke(); } g.fillStyle = "#a3222c"; g.font = "bold 92px Arial"; g.textAlign = "center"; g.fillText("DAY 200", 256, 520); })));
  const wdk = toon("#ffffff", painted("#4c352a", 256, 256, 1.4)); soft([1.5, 0.42, 0.42], [0.9, 0.8, 0.5], 0.03, wdk); for (const y of [0.26, 0.58]) { soft([1.5, y, 0.68], [0.8, 0.27, 0.03], 0.02, toon("#6a4a38")); soft([1.5, y, 0.71], [0.16, 0.03, 0.03], 0.01, brass); }
  cyl([1.68, 0.96, 0.42], 0.09, 0.26, toon("#3f6b70")); const shade = cyl([1.68, 1.24, 0.42], 0.23, 0.28, glow("#ffc777", 1.5), root, 0.15); shade.castShadow = false; const lh = halo("#ffb45a", 1, 1.9, 0.5); lh.position.set(1.68, 1.24, 0.5); root.add(lh); soft([1.3, 0.93, 0.44], [0.3, 0.2, 0.14], 0.03, toon("#8a3f3a")); cyl([1.42, 0.93, 0.52], 0.045, 0.01, brass).rotation.x = Math.PI / 2;
  // back of the room: sofa, bookcase, stacked water bottles, bucket under the leak
  const cloth = toon("#ffffff", painted("#7a4a4f", 256, 256, 1.3)); soft([-0.95, 0.3, 3.6], [1.7, 0.42, 0.8], 0.12, cloth); soft([-0.95, 0.72, 3.95], [1.7, 0.72, 0.26], 0.1, cloth); for (const x of [-1.85, -0.05]) soft([x, 0.46, 3.6], [0.24, 0.5, 0.84], 0.1, cloth);
  soft([1.62, 1.0, 4.0], [0.95, 2.0, 0.3], 0.02, wdk); for (let s = 0; s < 4; s++) for (let i = 0; i < 9; i++) soft([1.24 + i * 0.092, 0.34 + s * 0.45, 3.83], [0.07, 0.24 + rnd(0, 0.1), 0.16], 0.01, toon(["#a5503f", "#3f6b70", "#c49a4a", "#5a6b48", "#6b5478"][(i * 3 + s) % 5]));
  sheet([-0.95, 1.7, 4.14], 0.9, 0.62, toon("#ffffff", tex(256, 180, (g) => { g.fillStyle = "#3b2b22"; g.fillRect(0, 0, 256, 180); g.fillStyle = "#8fa9a6"; g.fillRect(14, 14, 228, 152); g.fillStyle = "#e6c877"; g.beginPath(); g.arc(180, 60, 22, 0, 7); g.fill(); g.fillStyle = "#4d6b52"; g.beginPath(); g.moveTo(14, 166); g.lineTo(80, 80); g.lineTo(140, 130); g.lineTo(190, 96); g.lineTo(242, 166); g.fill(); })), Math.PI);
  const LX = 0.5, LZ = 2.75; cyl([LX, 0.17, LZ], 0.16, 0.34, pbr("#8d959c", 0.3, 0.6), root, 0.2);
  const stain = sheet([LX, 2.79, LZ], 1.5, 1.3, flat(tex(256, 256, (g) => { for (let i = 0; i < 7; i++) { const q = g.createRadialGradient(128, 128, 10, 128, 128, 120 - i * 12); q.addColorStop(0, "rgba(40,28,18,.4)"); q.addColorStop(0.9, "rgba(64,44,24,.32)"); q.addColorStop(1, "rgba(64,44,24,0)"); g.fillStyle = q; g.fillRect(0, 0, 256, 256); } }))); stain.rotation.set(Math.PI / 2, 0, 0); stain.layers.set(NOINK);
  const wetM = new THREE.MeshBasicMaterial({ color: "#bfe0f2", transparent: true, opacity: 0.85 }), drips = Array.from({ length: 16 }, () => { const o = add(new THREE.SphereGeometry(0.02, 8, 6), wetM, [0, 0, 0]); o.scale.y = 2.6; o.layers.set(NOINK); o.castShadow = false; o.userData = { x: rnd(-0.28, 0.28), z: rnd(-0.2, 0.2), a: rnd(0, 1), n: 0 }; return o; }); drips.forEach((d, i) => { d.userData.n = i; });
  // water pouring out of his sleeves
  const pour = tex(64, 256, (g) => { for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(${i % 2 ? "225,242,252" : "120,170,196"},${rnd(0.3, 0.75)})`; g.fillRect(rnd(4, 58), rnd(-40, 256), rnd(2, 7), rnd(60, 200)); } }); const jets = [-1, 1].map((s) => { const o = sheet([s * 0.247, 0, 0], 0.115, 0.74, flat(pour, 0.92)); o.layers.set(NOINK); o.userData.s = s; return o; });
  const rings = Array.from({ length: 70 }, () => { const o = add(new THREE.RingGeometry(0.8, 1, 26), new THREE.MeshBasicMaterial({ color: "#cfe4f0", transparent: true, opacity: 0.5, depthWrite: false }), [0, 0, 0]); o.rotation.x = -Math.PI / 2; o.layers.set(NOINK); o.castShadow = false; o.userData = { x: rnd(-3.4, 5), z: rnd(-7.5, -0.5), a: rnd(0, 1) }; return o; });
  const feet = [0, 0.33, 0.66].flatMap((a) => [-1, 1].map((s) => { const o = add(new THREE.RingGeometry(0.88, 1, 36), new THREE.MeshBasicMaterial({ color: "#dcecf4", transparent: true, depthWrite: false }), [0, 0, 0]); o.rotation.x = -Math.PI / 2; o.layers.set(NOINK); o.castShadow = false; o.userData = { a, s }; return o; }));
  // rain
  const rg = new THREE.PlaneGeometry(0.011, 0.42), rm = new THREE.MeshBasicMaterial({ color: "#a9c3d8", transparent: true, opacity: 0.42, depthWrite: false, fog: false }), RN = 900, rain = new THREE.InstancedMesh(rg, rm, RN), rd = Array.from({ length: RN }, () => ({ x: rnd(-5, 7), y: rnd(0, 6), z: rnd(-9.6, -0.35), v: rnd(7, 10) })); rain.layers.set(NOINK); rain.frustumCulled = false; root.add(rain); const M4 = new THREE.Matrix4();
  // --- light
  const light = <L extends THREE.Light>(l: L, p: V) => { l.position.set(...p); root.add(l); return l; };
  const hemi = light(new THREE.HemisphereLight("#a4b8dc", "#56667a", 1.25), [0, 5, 0]); const sky = light(new THREE.DirectionalLight("#b4c8ee", 1.7), [4, 8, -3]); sky.target.position.set(0, 1, -6); root.add(sky.target);
  const lamp = light(new THREE.PointLight("#ffb765", 9, 6, 1.4), [1.4, 1.5, 0.9]); const fill = light(new THREE.PointLight("#ffd2a0", 5, 5, 1.4), [-0.4, 2.1, 1.2]); const street = light(new THREE.PointLight("#ffc37a", 9, 7, 1.4), [2.2, 2.3, -2.7]); const key = light(new THREE.PointLight("#cfe0f5", 7, 5, 1.4), [0.6, 2.4, -2.6]);
  return { root, update: (t: number) => {
    for (let i = 0; i < WP.count; i++) WP.setY(i, wave(WP.getX(i), WP.getZ(i), t)); WP.needsUpdate = true; wg.computeVertexNormals(); wm.map!.offset.set(t * 0.012, t * 0.02);
    for (const f of float) { f.o.position.set(f.x, WL + f.y + 1.2 * wave(f.x, f.z + 5.05, t), f.z); f.o.rotation.x = 0.07 * Math.sin(t * 1.4 + f.x); if (f.o === wood) { f.o.position.z = -0.5 + 0.16 * Math.sin((t - T[3]) * 3.4); f.o.rotation.y = 0.12 * Math.sin(t * 1.7); } }
    const past = t >= SKY && t < T[3]; din.position.y = 1.55 + 0.03 * Math.sin(t * 2.2); din.rotation.z = 0.02 * Math.sin(t * 1.1); rain.position.x = past ? 99 : 0; const mz = manZ(t), out = on(t, 6, 9), flood = on(t, 8, 9);
    rd.forEach((q, i) => { const y = 6 - ((q.y + t * q.v) % 6) + 0.2, near2 = (out && q.z > -2.2) || (on(t, 10, 12) && q.z > (t < T[11] ? -3.4 : -7)) || out && Math.abs(q.x) < 0.62 && Math.abs(q.z - mz) < 0.8 && y < 2.9; M4.makeRotationZ(0.06); M4.setPosition(q.x, near2 ? -9 : y, q.z); rain.setMatrixAt(i, M4); }); rain.instanceMatrix.needsUpdate = true;
    rings.forEach((o) => { const m = o.userData, u = (t * 1.5 + m.a) % 1, s = 0.02 + 0.13 * u; o.position.set(m.x, WL + 0.02 + wave(m.x, m.z + 5.05, t), m.z); o.scale.set(s, s, 1); (o.material as THREE.MeshBasicMaterial).opacity = 0.5 * (1 - u); o.visible = !(out && Math.abs(m.x) < 0.6 && Math.abs(m.z - mz) < 0.8); });
    feet.forEach((o) => { const m = o.userData, u = (t * 0.55 + m.a) % 1, s = 0.1 + 0.55 * u; o.visible = out; o.position.set(m.s * 0.09, WL + 0.045, mz + 0.03); o.scale.set(s, s, 1); (o.material as THREE.MeshBasicMaterial).opacity = 0.75 * (1 - u); });
    pour.offset.y = t * 2.3; pour.wrapT = THREE.RepeatWrapping; jets.forEach((o) => { o.visible = flood && t > at(8, "running") - 0.35; o.position.set(o.userData.s * 0.247, WL + 0.36, mz + 0.03); });
    drawFog(t < T[1] ? 0 : t < T[5] ? 0 : clamp((t - T[5] - 0.15) / (E[5] - T[5] + 0.25))); fogM.opacity = t < T[1] ? (t < HIT ? 0.34 : 0.22) : t < T[6] ? 1 : 0; dg.visible = !(on(t, 1, 4) || on(t, 6, 9));
    handle.rotation.z = -1.25 * ease((t - TURN - 0.35) / 1.0);
    const k = (t - T[11] + 0.05) / 0.07; them.children.forEach((o) => { o.visible = t >= T[11] - 0.05 && k > o.userData.k; });
    const leak = t >= T[12]; stain.visible = leak; const gr = 0.4 + 0.6 * ease((t - T[12]) / 3); stain.scale.set(gr, gr, 1); drips.forEach((d) => { const m = d.userData, u = (t * 1.25 + m.a) % 1; d.visible = leak && m.n < 2 + 14 * ease((t - T[12] - 0.6) / 3.2); d.position.set(LX + m.x * gr, 2.78 - 2.5 * u * u, LZ + m.z * gr); });
    const bolt = [...JUMP, SKY + 0.25, SKY + 0.42, OLD + 0.3, OLD + 1.1, T[11] + 0.02, LUNGE].some((q) => t >= q && t < q + 0.09) ? 1 : 0, fk = t >= T[12] && t < T[13] ? (Math.sin(t * 47) > 0.55 ? 0.45 : 1) : 1;
    hemi.intensity = (past ? 2.4 : on(t, 1, 4) || on(t, 6, 12) ? 2.3 : 1.5) + 2.2 * bolt; sky.intensity = 2.5 + 3 * bolt; lamp.intensity = 9 * fk; fill.intensity = 5 * fk * (t >= T[13] ? 0.5 : 1); key.position.set(0.7, 2.2, mz + 1.5); key.intensity = out ? 8 : t >= T[9] ? 5 : 3; street.intensity = 9;
  } };
};
const cfg: Cfg = { dir: "rain1", names: ["m_far", "m_near", "m_grin", "hand", ...["calm", "blink", "look", "shock", "side", "stare"].map((n) => `n_${n}`)], frames: RAIN_FRAMES, shots, cards, build, dim: /man|hand/, hit: HIT, kick: LUNGE, bg: "#1a2338", grade: { sat: [0.95, 1.04, 1.04] }, sway: () => 0.003, dust: "#cfe0ee" };
export const RainShort: React.FC = () => <CardShort cfg={cfg} />;
