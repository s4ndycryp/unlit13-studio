// "The Countdown in the Kitchen": your kitchen, hall, bedroom and the inside of your wardrobe (@hideorscream, 27 Dec). Shared engine: ../kit/Stage
import React from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { CardShort, Card, Cfg, S, V, NOINK, ease, glow, halo, painted, pbr, rnd, tex, toon, Maps } from "../kit/Stage";
import lines from "./lines.json";

const T = lines.map((l) => l.start), E = lines.map((l) => l.end);
export const COUNT_FRAMES = Math.round((lines[lines.length - 1].end + 0.9) * 30);
const at = (i: number, k: string) => ((lines as any)[i].w?.find((x: any) => x[0] === k)?.[1] ?? T[i]) as number;
// beats shared with count1/make.py
const HIT = E[0] + 0.1, TURN = E[5] + 0.45, SHUT = at(9, "shut") - 0.1, THREE_ = at(11, "three"), TWO = at(12, "two"), BEHIND = at(13, "behind") - 0.05, SCREAM = at(14, "scream") - 0.05, LUNGE = at(15, "one") + 0.05;
// A: kitchen z -4.4..0, hall z 0..5. B: bedroom at x=40, wardrobe against z=-2 (inside z -2.75..-2.05), bedroom door in the wall z=2.6
const BX = 40, WZ = -2.05;
const shots = [
  S(0, [0.12, 1.45, 1.7], [0.08, 1.5, 1.25], [0, 1.3, -3], [0, 1.45, -3], 46, [0, 1.6, -1.8], 4),
  S(HIT, [0.1, 1.62, -0.05], [0.04, 1.66, -0.35], [0, 1.68, -1.6], [0, 1.72, -1.6], 42, [0, 1.9, -1.5], 6),
  S(T[1], [0.5, 1.6, 2.3], [0.35, 1.58, 1.7], [-0.1, 1.15, -3], [-0.1, 1.2, -3], 52, [0, 1.3, -3], 2),
  S(at(1, "glass") - 0.25, [0.2, 1.55, 1.3], [0.16, 1.52, 1.1], [0.05, 1.32, -1], [0.05, 1.36, -1], 44, [0.15, 1.3, 0.45], 8),
  S(T[2], [0.35, 1.8, -1.35], [0.12, 1.86, -1.75], [0, 1.86, -3], [0, 1.92, -3], 40, [0, 1.9, -3], 6),
  S(at(2, "only") - 0.05, [-0.85, 1.95, -2.1], [-0.65, 1.98, -2.3], [-0.05, 1.95, -3], [-0.05, 1.95, -3], 34, [0, 1.9, -3], 7),
  S(T[3], [0.1, 0.35, -0.8], [0.05, 0.5, -1.25], [0, 1.2, -3], [0, 1.4, -3], 56, [0, 1.6, -3], 3),
  S(T[4], [0.05, 1.55, 0.6], [0.05, 1.5, 3.1], [0, 1.35, -3], [0, 1.3, -3], 50, [0, 1.3, -2], 2),
  S(T[5], [0.25, 0.62, 3.6], [0.15, 0.5, 3.25], [0, 0, 2.5], [0, 0, 2.5], 48, [0, 0, 2.6], 6),
  S(TURN, [0.1, 1.55, 0.1], [0.06, 1.66, -0.75], [0, 1.75, -3], [0, 1.85, -3], 38, [0, 1.8, -3], 5),
  S(T[6], [0.1, 1.45, 4.4], [0.05, 1.4, 4.75], [0, 1.3, 0], [0, 1.35, 0], 52, [0, 1.3, 1.4], 3),
  S(T[7], [BX + 1.0, 1.6, 2.4], [BX + 0.7, 1.55, 1.5], [BX + 0.1, 1.15, -1], [BX - 0.1, 1.2, -2], 58, [BX, 1.2, -2], 2),
  S(T[8], [BX + 0.45, 1.5, 0.55], [BX + 0.1, 1.45, -0.55], [BX - 0.25, 1.35, -2.4], [BX - 0.25, 1.35, -2.4], 46, [BX - 0.2, 1.35, -2.3], 5),
  S(T[9], [BX, 1.42, -2.66], [BX, 1.42, -2.7], [BX, 1.36, 0], [BX, 1.36, 0], 66, [BX, 1.4, -1.9], 3),
  S(T[10], [BX + 0.02, 0.7, -2.62], [BX, 1.25, -2.62], [BX, 0.75, 0], [BX, 1.62, 0], 54, [BX, 0.8, 0.4], 5),
  S(T[11], [BX, 1.42, -2.55], [BX, 1.45, -2.42], [BX, 1.62, -0.6], [BX, 1.7, -0.6], 44, [BX, 1.7, -1.2], 6),
  S(THREE_ + 1.25, [BX + 0.03, 1.66, -2.3], [BX + 0.0, 1.68, -2.16], [BX + 0.08, 1.74, -0.9], [BX + 0.08, 1.75, -0.9], 27, [BX, 1.7, -1.1], 7),
  S(T[12], [BX, 1.56, -2.3], [BX, 1.58, -2.22], [BX, 1.71, -0.9], [BX, 1.72, -0.9], 29, [BX, 1.6, -1.1], 7),
  S(T[13], [BX + 0.5, 1.45, -2.4], [BX + 0.42, 1.45, -2.4], [BX - 0.7, 1.35, -2.42], [BX - 0.7, 1.38, -2.42], 54, [BX - 0.3, 1.4, -2.4], 6),
  S(BEHIND, [BX + 0.42, 1.44, -2.4], [BX + 0.26, 1.42, -2.4], [BX - 0.7, 1.4, -2.42], [BX - 0.7, 1.4, -2.42], 48, [BX - 0.3, 1.4, -2.4], 7),
  S(SCREAM, [BX, 1.45, -2.5], [BX, 1.5, -2.36], [BX, 1.66, -0.6], [BX, 1.7, -0.6], 42, [BX, 1.7, -1.3], 6),
  S(T[15], [BX + 0.32, 1.4, -2.4], [BX + 0.2, 1.38, -2.4], [BX - 0.7, 1.38, -2.42], [BX - 0.7, 1.36, -2.42], 46, [BX - 0.3, 1.4, -2.4], 7),
];
const on = (t: number, a: number, b = 99) => t >= T[a] && t < (b > 15 ? 1e9 : T[b]);
const cards = (t: number): Record<string, Card> => {
  const br = 0.006 * Math.sin(t * 2.2), hop = [0.62, 1.24, 1.9, 2.5].reduce((q, j) => q + ease((t - j) / 0.12), 0);
  let v: Card = { show: true, tex: "v_cover", pos: [0, br, -3.0], h: 2.28 };
  if (t < HIT) v = { show: true, tex: hop % 2 < 1 ? "v_cover" : "v_coverO", pos: [0, br, -3.5 + 0.42 * hop], h: 2.28, roll: 0.03 * Math.sin(hop * 2.4) };
  else if (t < T[1]) v = { show: true, tex: "v_open", pos: [0, 0, -1.6 + 0.12 * ease((t - HIT) / 0.2)], h: 2.28, roll: 0.02 * Math.sin(t * 40) };
  else if (on(t, 2, 3)) v = { show: true, tex: t < at(2, "only") - 0.05 ? "v_stand" : "v_listen", pos: [0, br, -3.0], h: 2.28, roll: t < at(2, "hears") ? 0 : -0.07 * ease((t - at(2, "hears")) / 0.2) };
  else if (on(t, 3, 4)) v = { show: true, tex: t < at(3, "zero") + 0.35 ? "v_coverO" : "v_open", pos: [0, br, -3.0], h: 2.28 };
  else if (on(t, 5, 6)) v = { show: t >= TURN, tex: t < TURN + 0.5 ? "v_cover" : "v_listen", pos: [0, br, -3.0], h: 2.28, roll: t < TURN + 0.5 ? 0 : -0.1 * ease((t - TURN - 0.5) / 0.12) };
  else if (on(t, 6, 7)) { const s = (t - T[6]) * 2.6, st = Math.floor(s) + ease((s % 1) / 0.5); v = { show: true, tex: Math.floor(s) % 2 ? "v_walk2" : "v_walk", pos: [0.05 * Math.sin(st * 3), 0.03 * Math.abs(Math.sin(s * Math.PI)), -1.2 + 0.72 * st], h: 2.28, roll: 0.05 * Math.sin(st * Math.PI) }; }
  else if (on(t, 7, 10)) v = { ...v, show: false };
  else if (on(t, 10, 11)) { const u = Math.max(0, t - T[10] - 0.7), s = u * 1.35, st = Math.floor(s) + ease((s % 1) / 0.45); v = { show: u > 0, tex: Math.floor(s) % 2 ? "v_walk2" : "v_walk", pos: [BX + 0.55 - Math.min(0.55, 0.16 * st), 0.02 * Math.abs(Math.sin(s * Math.PI)), Math.max(-0.75, 1.9 - 0.62 * st)], h: 2.2, roll: 0.04 * Math.sin(st * Math.PI) }; }
  else if (on(t, 11, 13) || (t >= SCREAM && t < T[15])) { const near = ease((t - THREE_ - 0.5) / 1.6); v = { show: true, tex: t < THREE_ + 0.25 ? "v_walk" : t >= SCREAM + 0.7 ? "v_open" : "v_listen", pos: [BX + 0.02 + (on(t, 12, 13) ? 0.2 : 0), br - 0.02, -0.75 - (t >= SCREAM ? 0.42 : 0.3 * near)], h: 2.2, roll: t < THREE_ + 0.25 ? 0 : -0.12 * near }; }
  else if (t >= T[13]) v = { ...v, show: false };
  const inside = (on(t, 13, 14) || t >= T[14]) && !(t >= SCREAM && t < T[15]), out = ease((t - BEHIND) / 0.3), lunge = ease((t - LUNGE) / 0.2);
  const wob = 0.004 * Math.sin(t * 9);
  return {
    v, w: { show: inside && t > BEHIND - 0.7, tex: t < BEHIND ? "f_calm" : t >= LUNGE ? "f_open" : t >= T[15] ? "f_o" : "f_grin", pos: [BX - 0.52 + 0.2 * out + 0.24 * lunge, 0.98 + br - 0.06 * lunge, -2.42], h: 0.74, roll: 0.1 * (1 - out) + wob },
    glass: { show: t >= at(1, "glass") - 0.25 && t < T[2], tex: "y_glass", pos: [0.24 + 0.004 * Math.sin(t * 31), 0.94 - 0.25 * (1 - ease((t - at(1, "glass") + 0.25) / 0.3)) + 0.003 * Math.sin(t * 37), 0.45], h: 0.52 },
    pull: { show: on(t, 9, 10) && t > SHUT - 1.2 && t < SHUT + 0.75, tex: "y_pull", pos: [BX, 0.86 - 0.3 * (1 - ease((t - SHUT + 1.2) / 0.3)) - 0.5 * ease((t - SHUT - 0.45) / 0.3), -2.22], h: 0.62 },
  };
};

const build = (maps: Maps) => {
  const root = new THREE.Group();
  const add = (geo: THREE.BufferGeometry, m: THREE.Material, p: V, par: THREE.Object3D = root) => { const o = new THREE.Mesh(geo, m); o.position.set(...p); o.castShadow = true; o.receiveShadow = true; par.add(o); return o; };
  const box = (p: V, d: V, m: THREE.Material, par?: THREE.Object3D) => add(new THREE.BoxGeometry(...d), m, p, par);
  const soft = (p: V, d: V, r: number, m: THREE.Material, par?: THREE.Object3D) => add(new RoundedBoxGeometry(...d, 4, r), m, p, par);
  const cyl = (p: V, r: number, h: number, m: THREE.Material, par?: THREE.Object3D, r2 = r, n = 24) => add(new THREE.CylinderGeometry(r2, r, h, n), m, p, par);
  const sheet = (p: V, w: number, h: number, m: THREE.Material, ry = 0, par?: THREE.Object3D) => { const o = add(new THREE.PlaneGeometry(w, h), m, p, par); o.rotation.y = ry; o.castShadow = false; return o; };
  const light = <L extends THREE.Light>(l: L, p: V) => { l.position.set(...p); root.add(l); return l; };
  // --- A: kitchen
  const checker = toon("#ffffff", painted("#c9cfae", 512, 512, 1.6, (g) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? "#3f6b58" : "#d0d2b0"; g.fillRect(x * 128, y * 128, 126, 126); } }, 2, 2));
  const tiles = toon("#ffffff", painted("#8fae98", 512, 512, 1.3, (g) => { g.fillStyle = "rgba(20,44,40,.55)"; for (let i = 0; i <= 512; i += 64) { g.fillRect(0, i, 512, 4); g.fillRect(i, 0, 4, 512); } g.fillStyle = "rgba(255,255,255,.16)"; for (let i = 0; i <= 512; i += 64) g.fillRect(0, i + 5, 512, 3); }, 2, 2));
  const wood = (c: string, rx = 1, ry = 1) => painted(c, 512, 512, 1.6, (g) => { for (let i = 0; i < 70; i++) { g.strokeStyle = i % 2 ? "rgba(20,8,6,.32)" : "rgba(255,220,170,.12)"; g.lineWidth = rnd(1, 4); const x = rnd(0, 512); g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + rnd(-14, 14), 170, x + rnd(-14, 14), 340, x + rnd(-8, 8), 512); g.stroke(); } }, rx, ry);
  const cab = toon("#ffffff", wood("#5f8f7f")), top = pbr("#d8cba6", 0.3, 0, painted("#d9cda9", 256, 256, 1.6)), steel = pbr("#aab6b8", 0.25, 0.6), brass = pbr("#d0a34a", 0.3, 0.6), dk = toon("#1b2126");
  box([0, -0.05, -2.2], [4.2, 0.1, 4.4], checker).castShadow = false; box([0, 1.3, -4.45], [4.2, 2.7, 0.1], tiles); for (const s of [-1, 1]) sheet([s * 2.05, 1.3, -2.2], 4.4, 2.7, tiles, -s * Math.PI / 2); box([0, 2.7, -2.2], [4.2, 0.1, 4.4], toon("#ffffff", painted("#5f6d5c", 256, 256, 1.5)));
  for (let i = 0; i < 5; i++) { const x = -0.95 + i * 0.68; soft([x, 0.45, -4.08], [0.66, 0.86, 0.62], 0.02, cab); soft([x, 0.45, -3.75], [0.5, 0.62, 0.03], 0.012, toon("#6fa392", cab.map!)); add(new THREE.SphereGeometry(0.025, 12, 10), brass, [x + 0.17, 0.62, -3.71]); if (i !== 1 && i !== 2) { soft([x, 1.98, -4.22], [0.66, 0.78, 0.4], 0.02, cab); soft([x, 1.98, -4.0], [0.5, 0.6, 0.03], 0.012, toon("#6fa392", cab.map!)); add(new THREE.SphereGeometry(0.022, 12, 10), brass, [x + 0.17, 1.76, -3.97]); } }
  soft([0.42, 0.91, -4.06], [3.42, 0.06, 0.7], 0.02, top); soft([1.72, 0.45, -2.6], [0.62, 0.86, 2.2], 0.02, cab); soft([1.7, 0.91, -2.6], [0.68, 0.06, 2.26], 0.02, top); for (const z of [-3.2, -2.5, -1.8]) { const d = soft([1.395, 0.45, z], [0.03, 0.62, 0.52], 0.012, toon("#6fa392", cab.map!)); d.castShadow = false; }
  // window over the sink with a moonlit garden
  sheet([0.08, 1.85, -4.38], 1.2, 0.95, new THREE.MeshBasicMaterial({ fog: false, map: tex(384, 300, (g) => { const q = g.createLinearGradient(0, 0, 0, 300); q.addColorStop(0, "#1b2f4c"); q.addColorStop(1, "#4d7f8c"); g.fillStyle = q; g.fillRect(0, 0, 384, 300); g.fillStyle = "#dff3e6"; g.beginPath(); g.arc(290, 70, 26, 0, 7); g.fill(); g.strokeStyle = "#0c1a24"; for (let i = 0; i < 26; i++) { g.lineWidth = rnd(3, 12); const x = rnd(0, 384); g.beginPath(); g.moveTo(x, 300); g.quadraticCurveTo(x + rnd(-40, 40), 180, x + rnd(-80, 80), rnd(60, 200)); g.stroke(); } }) })); for (const [p, d] of [[[0.08, 2.35, -4.36], [1.36, 0.08, 0.08]], [[0.08, 1.36, -4.34], [1.42, 0.07, 0.14]], [[-0.55, 1.85, -4.36], [0.08, 1.06, 0.08]], [[0.71, 1.85, -4.36], [0.08, 1.06, 0.08]], [[0.08, 1.85, -4.36], [0.05, 1.0, 0.05]]] as [V, V][]) soft(p, d, 0.012, toon("#e0dcc4")); for (const s of [-1, 1]) sheet([0.08 + s * 0.56, 1.86, -4.27], 0.34, 1.02, toon("#ffffff", painted("#c98a4a", 128, 256, 1.2, (g) => { for (let x = 0; x < 128; x += 22) { g.fillStyle = "rgba(60,20,10,.35)"; g.fillRect(x, 0, 8, 256); } })));
  soft([0.08, 0.925, -4.0], [0.62, 0.03, 0.42], 0.01, steel); const tap = add(new THREE.TorusGeometry(0.11, 0.018, 10, 20, Math.PI), steel, [0.08, 1.12, -4.12]); tap.rotation.y = Math.PI / 2; cyl([0.08, 1.02, -4.22], 0.018, 0.2, steel);
  // fridge: door open, the only light in the room
  soft([-1.62, 0.95, -4.0], [0.78, 1.9, 0.72], 0.05, toon("#ffffff", painted("#cfd6c4", 256, 512, 1.4))); sheet([-1.62, 0.98, -3.635], 0.66, 1.7, glow("#d8ffe6", 1.15)); for (const y of [0.45, 0.85, 1.25, 1.6]) { soft([-1.62, y, -3.62], [0.66, 0.02, 0.05], 0.006, steel); for (let i = 0; i < 4; i++) soft([-1.86 + i * 0.16, y + 0.08, -3.61], [0.09, rnd(0.09, 0.17), 0.06], 0.02, toon(["#b0483c", "#e0b24a", "#4f8a5a", "#d8d2c0"][(i + Math.round(y * 4)) % 4])); }
  const fd = new THREE.Group(); fd.position.set(-2.0, 0, -3.62); fd.rotation.y = -1.9; root.add(fd); soft([0.38, 0.95, 0], [0.76, 1.88, 0.08], 0.04, toon("#ffffff", painted("#cfd6c4", 256, 512, 1.4)), fd); const fh = halo("#c8ffe0", 0.9, 3.4, 0.42); fh.position.set(-1.5, 1.1, -3.1); root.add(fh);
  // little things on the counters: kettle, knife block, mugs, fruit, wall clock with no hands left
  soft([1.62, 1.07, -3.3], [0.42, 0.27, 0.3], 0.03, dk); sheet([1.6, 1.08, -3.14], 0.3, 0.18, glow("#0f3a2a", 1)); cyl([1.65, 1.05, -2.5], 0.1, 0.2, steel, root, 0.07); soft([0.95, 1.06, -4.1], [0.12, 0.24, 0.16], 0.02, toon("#6b3f2a")); for (let i = 0; i < 4; i++) soft([0.91 + (i % 2) * 0.07, 1.22, -4.13 + (i > 1 ? 0.07 : 0)], [0.025, 0.12, 0.025], 0.008, dk); for (let i = 0; i < 3; i++) cyl([-0.75 + i * 0.13, 1.0, -4.05], 0.045, 0.1, toon(["#b0483c", "#e6d9b0", "#3f6b8a"][i])); cyl([1.65, 0.97, -1.95], 0.17, 0.06, toon("#7c5a3a"), root, 0.2); for (let i = 0; i < 5; i++) add(new THREE.SphereGeometry(0.06, 14, 10), toon(["#c0392b", "#6f9a3c", "#d99a2b"][i % 3]), [1.65 + 0.08 * Math.cos(i * 1.3), 1.03, -1.95 + 0.08 * Math.sin(i * 1.3)]);
  const lampM = toon("#b0483c"); lampM.side = THREE.DoubleSide; const lampC = cyl([1.05, 2.4, -1.7], 0.005, 0.6, dk); lampC.castShadow = false; add(new THREE.ConeGeometry(0.26, 0.22, 26, 1, true), lampM, [1.05, 2.1, -1.7]).castShadow = false;
  // hall: door frame, wallpaper, long boards, pictures, runner
  const paper = toon("#ffffff", painted("#5a4660", 512, 512, 1.6, (g) => { for (let y = 0; y < 512; y += 64) for (let x = (y / 64) % 2 ? 0 : 32; x < 512; x += 64) { g.fillStyle = "rgba(230,180,150,.24)"; g.beginPath(); g.ellipse(x, y + 32, 9, 20, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(x, y + 32, 20, 6, 0, 0, 7); g.fill(); } }, 3, 1.6)), trim = toon("#ffffff", wood("#7a5240")), boards = toon("#ffffff", painted("#6b4632", 512, 512, 1.8, (g) => { for (let x = 0; x < 512; x += 85) { g.fillStyle = `rgba(20,8,6,${rnd(0.05, 0.3)})`; g.fillRect(x, 0, 85, 512); g.fillStyle = "rgba(10,4,4,.8)"; g.fillRect(x, 0, 5, 512); g.fillRect(x, rnd(40, 470), 85, 4); } for (let i = 0; i < 60; i++) { g.fillStyle = "rgba(255,210,160,.08)"; g.fillRect(rnd(0, 512), rnd(0, 512), 2, rnd(30, 120)); } }, 1, 2));
  box([0, -0.05, 2.7], [2.2, 0.1, 5.4], boards).castShadow = false; for (const s of [-1, 1]) { sheet([s * 1.02, 1.3, 2.7], 5.4, 2.7, paper, -s * Math.PI / 2); soft([s * 1.0, 0.1, 2.7], [0.05, 0.2, 5.4], 0.01, trim); box([s * 1.45, 1.3, 0.02], [1.1, 2.7, 0.12], paper); soft([s * 0.92, 1.12, 0.05], [0.12, 2.3, 0.2], 0.02, trim); } box([0, 2.52, 0.02], [2.0, 0.42, 0.12], paper); soft([0, 2.3, 0.05], [1.96, 0.13, 0.2], 0.02, trim); box([0, 2.7, 2.7], [2.2, 0.1, 5.4], toon("#3a3040")); box([0, 1.3, 5.45], [2.2, 2.7, 0.1], paper);
  for (const [s, z, c] of [[-1, 1.3, "#c9a26a"], [-1, 2.5, "#7fa08c"], [1, 1.8, "#a86a5a"]] as const) { soft([s * 0.99, 1.55, z], [0.04, 0.52, 0.42], 0.01, trim); sheet([s * 0.965, 1.55, z], 0.32, 0.42, toon("#ffffff", painted(c, 128, 160, 1.6, (g) => { g.fillStyle = "rgba(30,20,30,.7)"; g.beginPath(); g.arc(64, 66, 22, 0, 7); g.fill(); g.fillRect(34, 92, 60, 70); })), -s * Math.PI / 2); }
  const loose = soft([0.05, 0.012, 2.55], [0.36, 0.03, 1.3], 0.008, toon("#a06a4a", boards.map!));
  // your socks on the loose board
  const sock = toon("#ffffff", painted("#d8c9d6", 128, 128, 1.2, (g) => { g.fillStyle = "#8a5a86"; for (let y = 0; y < 128; y += 32) g.fillRect(0, y, 128, 13); })); const feet = [-1, 1].map((s) => { const g = new THREE.Group(); g.position.set(0.05 + s * 0.12, 0.05, 2.62 + (s > 0 ? 0.16 : 0)); const a = add(new THREE.SphereGeometry(0.062, 20, 14), sock, [0, 0.02, 0], g); a.scale.set(1, 0.85, 2.1); const b = cyl([0, 0.17, 0.08], 0.05, 0.3, sock, g, 0.056); b.rotation.x = 0.12; root.add(g); return g; });
  // --- B: bedroom
  const bp = toon("#ffffff", painted("#6a5688", 512, 512, 1.6, (g) => { for (let x = 0; x < 512; x += 64) { g.fillStyle = "rgba(240,190,220,.12)"; g.fillRect(x, 0, 30, 512); } }, 2, 1)); box([BX, -0.05, 0.3], [5, 0.1, 5.6], toon("#ffffff", painted("#7a5a78", 512, 512, 2.0))).castShadow = false; for (const s of [-1, 1]) sheet([BX + s * 2.4, 1.35, 0.3], 5.6, 2.8, bp, -s * Math.PI / 2); sheet([BX, 1.35, -2.85], 5, 2.8, bp); box([BX, 2.75, 0.3], [5, 0.1, 5.6], toon("#4a3f60"));
  for (const [x, w] of [[-1.35, 2.1], [1.75, 1.3]]) box([BX + x, 1.35, 2.7], [w, 2.8, 0.1], bp); box([BX + 0.4, 2.45, 2.7], [1.5, 0.6, 0.1], bp); for (const s of [-1, 1]) soft([BX + 0.4 + s * 0.72, 1.05, 2.66], [0.1, 2.15, 0.16], 0.02, trim); soft([BX + 0.4, 2.12, 2.66], [1.54, 0.1, 0.16], 0.02, trim); sheet([BX + 0.4, 1.05, 3.1], 2, 2.3, new THREE.MeshBasicMaterial({ fog: false, map: tex(256, 300, (g) => { g.fillStyle = "#1a1424"; g.fillRect(0, 0, 256, 300); g.fillStyle = "#2b2036"; g.beginPath(); g.moveTo(0, 0); g.lineTo(92, 70); g.lineTo(92, 210); g.lineTo(0, 300); g.fill(); g.fillStyle = "#3a2636"; g.beginPath(); g.moveTo(256, 0); g.lineTo(164, 70); g.lineTo(164, 210); g.lineTo(256, 300); g.fill(); g.fillStyle = "#3a2420"; g.beginPath(); g.moveTo(0, 300); g.lineTo(92, 210); g.lineTo(164, 210); g.lineTo(256, 300); g.fill(); const q = g.createRadialGradient(128, 145, 10, 128, 145, 120); q.addColorStop(0, "rgba(150,240,200,.95)"); q.addColorStop(0.35, "rgba(90,180,150,.5)"); q.addColorStop(1, "rgba(60,120,110,0)"); g.fillStyle = q; g.fillRect(0, 0, 256, 300); g.fillStyle = "#a8ecd0"; g.fillRect(98, 78, 60, 130); }) }), Math.PI); soft([BX - 0.95, 1.6, 2.63], [0.62, 0.8, 0.03], 0.01, trim); sheet([BX - 0.95, 1.6, 2.61], 0.52, 0.7, toon("#ffffff", painted("#c98a9a", 128, 170, 1.8, (g) => { g.fillStyle = "rgba(60,30,70,.7)"; g.beginPath(); g.arc(64, 70, 30, 0, 7); g.fill(); })), Math.PI);
  // wardrobe: carcass, back, rail, two doors, coats
  const wd = toon("#ffffff", wood("#8a5a34")), wdL = toon("#ffffff", wood("#a8713f")), inn = toon("#ffffff", wood("#5a3a26")); for (const s of [-1, 1]) soft([BX + s * 0.86, 1.08, -2.42], [0.06, 2.16, 0.78], 0.012, wd); soft([BX, 2.18, -2.42], [1.86, 0.09, 0.86], 0.02, wdL); soft([BX, 0.05, -2.42], [1.76, 0.1, 0.78], 0.012, wd); sheet([BX, 1.1, -2.79], 1.72, 2.1, inn); const rail = cyl([BX - 0.05, 2.0, -2.45], 0.018, 1.66, steel); rail.rotation.z = Math.PI / 2;
  const doors = [-1, 1].map((s) => { const g = new THREE.Group(); g.position.set(BX + s * 0.85, 0, WZ); root.add(g); soft([-s * 0.4, 1.1, 0], [0.8, 2.0, 0.05], 0.012, wd, g); for (const y of [0.58, 1.58]) for (const z of [-0.03, 0.03]) soft([-s * 0.4, y, z], [0.56, 0.78, 0.02], 0.01, wdL, g); add(new THREE.SphereGeometry(0.03, 14, 10), brass, [-s * 0.72, 1.1, 0.06], g); return g; });
  const coatM = [0, 1, 2, 3].map((k) => new THREE.MeshLambertMaterial({ map: maps[`c_${k}`], alphaTest: 0.5, side: THREE.DoubleSide, emissive: "#ffffff", emissiveMap: maps[`c_${k}`], emissiveIntensity: 0.07 }));
  const front = [[-0.62, 0], [-0.4, 1], [-0.16, 2], [0.1, 3], [0.36, 0], [0.6, 1]].map(([x, k], i) => { const o = sheet([BX + x, 1.42, -2.5 - (i % 2) * 0.08], 0.56, 1.1, coatM[k], (i % 2 ? 0.5 : -0.45)); o.layers.set(NOINK); return o; });
  const side = [[-0.6, -2.2, 0], [-0.62, -2.62, 3], [-0.36, -2.18, 1], [-0.34, -2.66, 2]].map(([x, z, k], i) => { const o = sheet([BX + x, 1.36, z], 0.62, 1.22, coatM[k], Math.PI / 2 + (i % 2 ? 0.25 : -0.25)); o.layers.set(NOINK); o.userData = { z, s: i % 2 ? -1 : 1, i }; return o; });
  for (let i = 0; i < 4; i++) soft([BX - 0.6 + i * 0.32, 0.16, -2.35], [0.12, 0.12, 0.3], 0.04, toon(["#5a2f2c", "#2d3a4e", "#d8c9b0", "#3a2a40"][i]));
  // the plant: four pale fingertips already round the coat
  const tips = [sheet([BX - 0.31, 1.47, -2.3], 0.2, 0.2, new THREE.MeshLambertMaterial({ map: maps.tips, alphaTest: 0.5, emissive: "#ffffff", emissiveMap: maps.tips, emissiveIntensity: 0.12 }))]; tips[0].layers.set(NOINK);
  // bed, lamp, rug
  soft([BX - 1.65, 0.28, 0.5], [1.3, 0.4, 2.3], 0.06, trim); soft([BX - 1.65, 0.52, 0.5], [1.26, 0.24, 2.24], 0.1, toon("#ffffff", painted("#d9c7dc", 256, 256, 1.2))); soft([BX - 1.62, 0.6, 0.85], [1.36, 0.2, 1.6], 0.09, toon("#ffffff", painted("#4f8a86", 256, 256, 1.4, (g) => { g.fillStyle = "rgba(255,235,200,.28)"; for (let x = 0; x < 256; x += 64) g.fillRect(x, 0, 14, 256); for (let y = 0; y < 256; y += 64) g.fillRect(0, y, 256, 14); }))); soft([BX - 1.7, 0.72, -0.35], [0.8, 0.2, 0.4], 0.09, toon("#efe4ee")); soft([BX - 1.95, 0.3, -1.05], [0.5, 0.6, 0.45], 0.02, wd); cyl([BX - 1.95, 0.72, -1.05], 0.05, 0.24, brass); cyl([BX - 1.95, 0.92, -1.05], 0.17, 0.2, glow("#ffb0a0", 0.95), root, 0.11); const bl = halo("#ff9aa0", 0.9, 1.7, 0.5); bl.position.set(BX - 1.9, 0.95, -0.95); root.add(bl);
  const rug = cyl([BX + 0.3, 0.012, 0.3], 0.85, 0.02, toon("#ffffff", painted("#b0607a", 256, 256, 1.6)), root, 0.85, 40); rug.castShadow = false; soft([BX + 1.95, 0.5, -1.4], [0.7, 1.0, 0.5], 0.02, wdL); for (const y of [0.25, 0.55, 0.85]) soft([BX + 1.95, y, -1.13], [0.62, 0.24, 0.03], 0.01, wd); sheet([BX + 2.36, 1.75, 0.3], 0.8, 0.6, toon("#ffffff", painted("#8a6f9e", 128, 96, 2)), -Math.PI / 2);
  // --- light
  const hemi = light(new THREE.HemisphereLight("#9ab8b0", "#3a3050", 1.1), [0, 5, 0]); const fridge = light(new THREE.PointLight("#c4ffe0", 11, 8, 1.3), [-1.25, 1.35, -2.9]), rim = light(new THREE.PointLight("#8fc8ff", 5, 5, 1.4), [0.5, 2.1, -3.7]), fill = light(new THREE.PointLight("#ffd0a0", 3, 6, 1.3), [0.6, 1.7, 0.2]); const hallL = light(new THREE.PointLight("#e8a06a", 4, 5, 1.4), [0, 2.3, 3.6]);
  const bed = light(new THREE.PointLight("#ffa090", 8, 6, 1.3), [BX - 1.6, 1.4, -0.7]), doorL = light(new THREE.PointLight("#8effd0", 5, 6, 1.3), [BX + 0.4, 1.5, 2.2]), roomF = light(new THREE.PointLight("#c8b0ff", 5, 7, 1.3), [BX + 0.8, 2.2, 0.6]); const inL = light(new THREE.PointLight("#ffb070", 0, 2.6, 1.3), [BX + 0.35, 1.75, -2.3]);
  const slit = sheet([BX - 0.1, 1.2, -2.78], 0.12, 2, new THREE.MeshBasicMaterial({ color: "#ffd0b0", transparent: true, opacity: 0.0, depthWrite: false })); slit.layers.set(NOINK);
  return { root, update: (t: number) => {
    const flick = Math.sin(t * 47) > 0.93 ? 0.55 : 1, A = t < T[7];
    fridge.intensity = A ? (t >= at(2, "only") - 0.05 && t < T[3] ? 3 : 6.2) * flick : 0; fh.visible = A; rim.intensity = A ? 3.4 : 0; fill.intensity = t < T[1] || (on(t, 2, 4)) || (on(t, 5, 6) && t >= TURN) ? 3.4 : 1.6; if (t < T[1]) fill.position.set(0.7, 1.9, t < HIT ? 0.6 : -0.3); else if (on(t, 2, 4) || on(t, 5, 6)) fill.position.set(0.8, 2.0, -1.5); else fill.position.set(0.6, 1.7, 0.6); if (!A) fill.intensity = 0;
    hallL.intensity = on(t, 5, 6) && t < TURN ? 12 : on(t, 6, 7) ? 9 : A ? 4 : 0; hallL.position.z = on(t, 5, 6) ? 2.9 : 3.8;
    const cr = on(t, 5, 6) ? Math.max(0, Math.sin((t - T[5]) * 3)) : 0; loose.rotation.x = 0.035 * cr; feet.forEach((g, i) => { g.visible = on(t, 5, 6); if (i) g.position.set(0.17, 0.05 + 0.1 * (1 - ease((t - T[5]) / 0.5)), 2.78 - 0.02 * cr); });
    const inside = t >= T[9], shut = ease((t - SHUT) / 0.45), open = inside ? 1.15 * (1 - shut) + 0.075 : 0;
    doors[0].rotation.y = inside ? -open : -1.2; doors[1].rotation.y = inside ? open : 0.06; const turned = t >= T[13] && !(t >= SCREAM && t < T[15]);
    front.forEach((o) => { o.visible = !inside; }); tips.forEach((o) => { o.visible = on(t, 7, 9); });
    const part = ease((t - BEHIND + 0.35) / 0.5); side.forEach((o) => { const u = o.userData; o.visible = turned; o.position.z = u.z + u.s * (0.17 * part - 0.2 * (1 - part)) ; o.rotation.z = 0.03 * Math.sin(t * 1.7 + u.i) * (1 + 2 * part); });
    bed.intensity = A ? 0 : 8; doorL.intensity = A ? 0 : on(t, 10, 11) ? 9 : 5; bed.position.z = on(t, 10, 11) ? -1.5 : -0.7; roomF.intensity = A ? 0 : 5; if (on(t, 11, 13) || (t >= SCREAM && t < T[15])) roomF.position.set(BX + 0.5, 1.9, -1.7); else if (on(t, 10, 11)) roomF.position.set(BX + 0.35, 1.9, -1.75); else roomF.position.set(BX + 0.8, 2.2, 0.6);
    inL.intensity = turned ? 2.2 + 1.2 * ease((t - BEHIND) / 0.2) : inside && t < T[10] ? 0.8 : on(t, 8, 9) ? 0.9 : 0; inL.position.set(BX + (turned ? 0.22 : 0.35), 1.7, turned ? -2.2 : -2.3);
    hemi.intensity = A ? 0.5 : turned ? 0.5 : inside ? 0.75 : 1.1;
  } };
};
const cfg: Cfg = { dir: "count1", names: ["v_cover", "v_coverO", "v_stand", "v_listen", "v_open", "v_walk", "v_walk2", "f_calm", "f_grin", "f_open", "f_o", "y_glass", "y_pull", "tips", "c_0", "c_1", "c_2", "c_3"], frames: COUNT_FRAMES, shots, cards, build, dim: /^[vw]/, hit: HIT, kick: BEHIND, bg: "#0a1412", grade: { sat: [1.0, 1.1, 1.08] }, sway: () => 0.004, dust: "#d8ffe8" };
export const CountShort: React.FC = () => <CardShort cfg={cfg} />;
