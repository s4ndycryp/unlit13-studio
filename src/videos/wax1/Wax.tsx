// "The Wax Figure That Breathes": a night guard counting figures in a seaside wax museum (28 Dec). Shared engine: ../kit/Stage
import React from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { CardShort, Card, Cfg, S, V, NOINK, clamp, ease, glow, halo, painted, pbr, rnd, tex, toon, Maps } from "../kit/Stage";
import lines from "./lines.json";

const T = lines.map((l) => l.start), E = lines.map((l) => l.end);
export const WAX_FRAMES = Math.round((lines[lines.length - 1].end + 0.9) * 30);
const at = (i: number, k: string) => ((lines as any)[i].w?.find((x: any) => x[0] === k)?.[1] ?? T[i]) as number;
const HIT = E[0] + 0.1, IN = at(1, "it's") - 0.1, THEY = at(2, "they") - 0.05, HEADS = at(3, "madame") - 0.05, GO = E[4] - 0.1, CLICK = T[5] + 0.1, LOCK = at(5, "there") - 0.1, LOOK = at(6, "somebody") - 0.1, DARK = E[7] + 0.05, FIND = at(8, "so") - 0.1, BLINK = E[8] + 0.55, CROWD = at(11, "breathe") - 0.15, REACT = CROWD + 1.25, BB = at(12, "b") - 0.1, FACE = at(13, "one") - 0.1, LUNGE = at(13, "face") + 0.1;
// gallery x +-2.5, z 4.5 -> -8.4, carpet down the middle. I walk from z 1.2; the empty stand is at z -7
const me0 = 1.2, me1 = -5.1, SZ = -7;
const third = (a: number, b: number, k: number) => a + ((b - a) * k) / 3;
const shots = [
  S(0, [0.05, 1.62, 1.5], [0, 1.6, 0.9], [0, 1.45, -3], [0, 1.45, -3], 50, [0, 1.5, -1.2], 4),
  S(HIT, [0.05, 1.86, -0.35], [0, 1.86, -0.62], [0, 1.88, -2], [0, 1.88, -2], 44, [0, 1.85, -1.4], 7),
  S(T[1], [0.4, 3.0, 4.3], [0.2, 2.5, 3.6], [0, 1.1, -3], [0, 1.2, -3], 58, [0, 1, 0], 1),
  S(IN, [-0.45, 1.5, 3.0], [-0.22, 1.54, 2.65], [0.1, 1.46, me0], [0.04, 1.5, me0], 44, [0, 1.5, me0], 5),
  S(T[2], [-0.15, 1.6, 2.95], [-0.5, 1.6, 2.8], [-2.46, 1.56, 2.7], [-2.46, 1.56, 2.7], 46, [-2.4, 1.6, 2.7], 5),
  S(THEY, [0.35, 1.7, 1.9], [0.2, 1.65, 1.1], [-1.5, 1.35, -1.4], [-1.4, 1.35, -1.4], 48, [-1.35, 1.4, -0.4], 4),
  S(T[3], [0.9, 1.6, -0.2], [0.4, 1.62, -0.35], [2.46, 1.62, -0.5], [2.46, 1.62, -0.5], 54, [2.4, 1.6, -0.5], 3),
  S(HEADS, [1.1, 1.85, -0.1], [1.45, 1.95, -0.2], [2.46, 1.98, -0.22], [2.46, 1.98, -0.22], 46, [2.4, 1.6, -0.5], 6),
  S(T[4], [0, 1.62, 1.6], [0, 1.62, 0.9], [0, 1.5, -4], [0, 1.5, -4], 56, [0, 1.5, -1], 3),
  S(GO, [0.08, 1.64, 1.7], [-0.05, 1.62, 0.9], [0, 1.52, -8], [0, 1.52, -8], 58, [0, 1.5, -5], 2),
  S(T[5], [0.06, 1.48, me0 - 0.98], [0, 1.46, me0 - 0.84], [0, 1.42, me0], [0, 1.42, me0], 40, [0, 1.4, me0], 8),
  S(LOCK, [0.25, 1.75, 2.1], [0, 1.68, 1.15], [0, 1.45, -4], [0, 1.45, -4], 56, [0, 1.5, -2], 3),
  S(T[6], [-0.35, 1.56, me0 - 1.35], [-0.2, 1.56, me0 - 1.15], [0.05, 1.46, me0], [0.02, 1.48, me0], 48, [0, 1.5, me0], 5),
  S(LOOK, [0, 1.6, 1.3], [0, 1.6, 0.7], [0.15, 1.45, -4], [0, 1.45, -4], 54, [0, 1.5, -1.5], 3),
  S(T[7], [0.2, 1.6, me0 - 1.0], [0.08, 1.6, me0 - 0.8], [0, 1.52, me0], [0, 1.54, me0], 42, [0, 1.5, me0], 7),
  S(DARK, [0, 1.6, 1.5], [0, 1.6, 0.9], [0, 1.45, -4], [0, 1.45, -4], 54, [0, 1.5, -2], 3),
  S(T[8], [-0.55, 1.95, -0.9], [-0.75, 1.95, -1.1], [-1.22, 1.92, -1.8], [-1.22, 1.92, -1.8], 38, [-1.3, 1.9, -1.8], 7),
  S(FIND, [0.5, 1.95, -0.1], [0.72, 1.95, -0.3], [1.22, 1.93, -1.1], [1.22, 1.93, -1.1], 38, [1.3, 1.9, -1.1], 7),
  S(at(8, "one") - 0.1, [-0.55, 1.75, 1.0], [-0.82, 1.72, 0.75], [-1.22, 1.68, 0.0], [-1.22, 1.68, 0.0], 38, [-1.3, 1.65, 0], 7),
  S(T[9], [0.25, 1.65, -2.2], [0, 1.6, -4.1], [0, 0.95, SZ], [0, 0.72, SZ], 50, [0, 1.2, SZ], 3),
  S(T[10], [0.2, 1.3, -4.25], [0.06, 1.15, -4.5], [0, 0.72, SZ + 0.55], [0, 0.66, SZ + 0.55], 42, [0, 0.66, SZ + 0.6], 6),
  S(T[11], [0.1, 1.56, me1 - 1.3], [0.06, 1.56, me1 - 1.4], [0, 1.5, me1], [0, 1.54, me1], 50, [0, 1.5, me1], 5),
  S(CROWD, [0, 1.72, me1 - 1.6], [0, 1.78, me1 - 1.85], [0, 1.6, me1 + 1], [0, 1.66, me1 + 1], 58, [0, 1.6, me1 + 0.5], 2),
  S(T[12], [0.3, 1.5, -4.4], [0.15, 1.45, -4.9], [0, 0.62, SZ], [0, 0.62, SZ], 48, [0, 1.1, SZ], 4),
  S(BB, [0.06, 1.48, me1 - 0.98], [0, 1.46, me1 - 0.84], [0, 1.42, me1], [0, 1.42, me1], 40, [0, 1.4, me1], 8),
  S(T[13], [0.1, 1.6, me1 - 1.25], [0.05, 1.6, me1 - 1.15], [0, 1.56, me1], [0, 1.58, me1], 46, [0, 1.5, me1], 6),
  S(FACE, [0, 1.75, me1 - 0.9], [0, 1.78, me1 - 0.65], [0, 2.0, -2], [0, 2.15, -2], 50, [0, 1.6, -3.4], 5),
];
const on = (t: number, a: number, b = 99) => t >= T[a] && t < (b > 13 ? 1e9 : T[b]);
const JUMP = [0.55, 1.15, 1.8, 2.5], fakeZ = (t: number) => -3.9 - 0.35 * ease((t - FACE) / 1.2) - 0.4 * ease((t - LUNGE) / 0.18);
const cards = (t: number): Record<string, Card> => {
  const fr = Math.floor(t * 30), br = 0.006 * Math.sin(t * 4), sh = t > T[5] ? 0.003 * Math.sin(t * 41) : 0, late = t >= T[9];
  const me = (t >= T[1] && t < T[2]) || (t >= T[6] && t < LOOK) || (t >= T[7] && t < DARK) || (t >= T[11] && t < T[12]) || (t >= T[13] && t < FACE), tal = (t >= T[5] && t < LOCK) || (t >= BB && t < T[13]);
  return {
    me: { show: me, tex: t < T[2] ? (fr % 80 < 4 ? "g_blink" : t < IN + 0.7 ? "g_look" : "g_side") : t < T[7] ? "g_side" : t < DARK ? "g_calm" : t < CROWD ? "g_stare" : t < REACT ? "g_sideL" : "g_stare", pos: [sh, br * (t >= T[7] && t < DARK ? 0 : 0.6), late ? me1 : me0], h: 1.76 },
    tally: { show: tal, tex: t < CLICK ? "t41" : t < CLICK + 0.14 ? "tp" : "t42", pos: [0.02 + sh, 1.08 + br, late ? me1 : me0], h: 0.64, roll: 0.03 * Math.sin(t * 1.3) },
    fake: { show: t >= FACE, tex: "fake", pos: [0, 0.12, fakeZ(t)], h: 1.95, roll: 0.05 * ease((t - FACE - 0.2) / 0.4) },
  };
};

type Fig = { o: THREE.Mesh; kind: string; home: V; n: number };
const build = (maps: Maps) => {
  const root = new THREE.Group();
  const add = (geo: THREE.BufferGeometry, m: THREE.Material, p: V, par: THREE.Object3D = root) => { const o = new THREE.Mesh(geo, m); o.position.set(...p); o.castShadow = true; o.receiveShadow = true; par.add(o); return o; };
  const box = (p: V, d: V, m: THREE.Material, par?: THREE.Object3D) => add(new THREE.BoxGeometry(...d), m, p, par);
  const soft = (p: V, d: V, r: number, m: THREE.Material, par?: THREE.Object3D) => add(new RoundedBoxGeometry(...d, 4, r), m, p, par);
  const cyl = (p: V, r: number, h: number, m: THREE.Material, par?: THREE.Object3D, r2 = r) => add(new THREE.CylinderGeometry(r2, r, h, 32), m, p, par);
  const sheet = (p: V, w: number, h: number, m: THREE.Material, ry = 0, par?: THREE.Object3D) => { const o = add(new THREE.PlaneGeometry(w, h), m, p, par); o.rotation.y = ry; o.castShadow = false; return o; };
  const tube = (pts: V[], r: number, m: THREE.Material, n = 24) => add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q))), n, r, 9), m, [0, 0, 0]);
  const gold = pbr("#d9a441", 0.25, 0.55), wood = toon("#ffffff", painted("#4a2c24", 512, 256, 1.6, (g) => { for (let x = 0; x < 512; x += 128) { g.fillStyle = "rgba(16,6,6,.7)"; g.fillRect(x, 0, 5, 256); g.strokeStyle = "rgba(255,190,130,.22)"; g.lineWidth = 5; g.strokeRect(x + 22, 34, 84, 188); g.strokeStyle = "rgba(12,4,6,.6)"; g.strokeRect(x + 28, 40, 72, 176); } }, 5, 1));
  // --- shell: parquet, carpet runner, damask walls, coffered ceiling, curtains at both ends
  const parq = pbr("#ffffff", 0.24, 0.05, painted("#6b452c", 512, 512, 1.4, (g) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) for (let k = 0; k < 4; k++) { g.fillStyle = ["#7a4e30", "#5d3a26", "#86583a", "#68412a"][(x * 3 + y + k) % 4]; if ((x + y) % 2) g.fillRect(x * 64 + 1, y * 64 + k * 16 + 1, 62, 14); else g.fillRect(x * 64 + k * 16 + 1, y * 64 + 1, 14, 62); } }, 2.5, 6.5));
  box([0, -0.05, -2], [5.2, 0.1, 13.4], parq); const rug = toon("#ffffff", painted("#8e1f30", 256, 512, 1.2, (g) => { g.fillStyle = "#d9a441"; g.fillRect(14, 0, 8, 512); g.fillRect(234, 0, 8, 512); g.fillStyle = "#5a1020"; g.fillRect(28, 0, 4, 512); g.fillRect(224, 0, 4, 512); for (let y = 0; y < 512; y += 128) { g.fillStyle = "#d9a441"; g.beginPath(); g.moveTo(128, y + 24); g.lineTo(168, y + 64); g.lineTo(128, y + 104); g.lineTo(88, y + 64); g.fill(); g.fillStyle = "#4a0d1c"; g.beginPath(); g.moveTo(128, y + 40); g.lineTo(152, y + 64); g.lineTo(128, y + 88); g.lineTo(104, y + 64); g.fill(); } }, 1, 7)); box([0, 0.012, -1.6], [1.5, 0.02, 11.6], rug);
  const damask = toon("#ffffff", painted("#4b2348", 512, 512, 1.3, (g) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const X = x * 128 + (y % 2) * 64, Y = y * 128 + 64; g.fillStyle = "rgba(196,120,170,.32)"; for (const [dx, dy, a, b] of [[0, 0, 13, 40], [-24, 8, 9, 26], [24, 8, 9, 26], [0, -44, 9, 13], [0, 46, 22, 7]]) { g.beginPath(); g.ellipse(((X + dx) % 512 + 512) % 512, Y + dy, a, b, dx * 0.018, 0, 7); g.fill(); } } }, 5, 1.4));
  for (const s of [-1, 1]) { sheet([s * 2.5, 2.05, -2], 13.4, 2.9, damask, -s * Math.PI / 2); sheet([s * 2.48, 0.42, -2], 13.4, 0.85, wood, -s * Math.PI / 2); soft([s * 2.47, 0.88, -2], [0.07, 0.08, 13.4], 0.02, gold); soft([s * 2.45, 3.4, -2], [0.14, 0.16, 13.4], 0.04, gold); }
  box([0, 3.55, -2], [5.2, 0.1, 13.4], toon("#ffffff", painted("#38203a", 512, 512, 1.4, (g) => { g.strokeStyle = "#8a6230"; g.lineWidth = 9; for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) g.strokeRect(x * 256 + 22, y * 256 + 22, 212, 212); }, 2, 5)));
  const velvet = pbr("#ffffff", 0.75, 0, tex(1024, 512, (g) => { for (let x = 0; x < 1024; x += 64) { const q = g.createLinearGradient(x, 0, x + 64, 0); q.addColorStop(0, "#3a0714"); q.addColorStop(0.45, "#a11f36"); q.addColorStop(0.65, "#7c142a"); q.addColorStop(1, "#2c0510"); g.fillStyle = q; g.fillRect(x, 0, 64, 512); } g.fillStyle = "#d9a441"; g.fillRect(0, 484, 1024, 12); })); sheet([0, 1.75, -8.4], 5.2, 3.5, velvet); sheet([0, 1.75, 4.5], 5.2, 3.5, velvet, Math.PI); for (const z of [-8.32, 4.42]) for (let i = -3; i <= 3; i++) { const o = add(new THREE.SphereGeometry(0.44, 16, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), velvet, [i * 0.8, 3.42, z]); o.scale.set(1, 1, 0.2); }
  // portraits on the walls, death masks on the right, the rules on the left
  const frame = (x: number, y: number, z: number, w: number, h: number, m: THREE.Material) => { const s = x > 0 ? 1 : -1; soft([x, y, z], [0.06, h + 0.16, w + 0.16], 0.03, gold); return sheet([x - s * 0.036, y, z], w, h, m, -s * Math.PI / 2); };
  const portrait = (c: string, c2: string) => toon("#ffffff", painted(c, 256, 320, 1.6, (g) => { g.fillStyle = "rgba(0,0,0,.4)"; g.fillRect(0, 0, 256, 320); g.fillStyle = c2; g.beginPath(); g.ellipse(128, 330, 104, 130, 0, 0, 7); g.fill(); g.fillStyle = "#c9a27c"; g.beginPath(); g.ellipse(128, 136, 46, 60, 0, 0, 7); g.fill(); g.fillStyle = "#23161a"; g.beginPath(); g.ellipse(128, 92, 52, 32, 0, 0, 7); g.fill(); g.fillStyle = "#0a0506"; for (const k of [-1, 1]) { g.beginPath(); g.ellipse(128 + k * 18, 134, 9, 7, 0, 0, 7); g.fill(); } g.strokeStyle = "#4a1c1c"; g.lineWidth = 4; g.beginPath(); g.moveTo(112, 170); g.lineTo(146, 168); g.stroke(); }));
  for (const [x, z, a, b] of [[-2.46, 0.9, "#5a4636", "#2a3a52"], [-2.46, -1.1, "#4a5240", "#6a2430"], [-2.46, -3.1, "#5a3a44", "#28402c"], [-2.46, -5.1, "#46485a", "#4a2c50"], [2.46, 2.4, "#5a4a30", "#5a2430"], [2.46, -3.4, "#3e5050", "#3a2a4a"], [2.46, -5.4, "#5a4636", "#2a3a52"]] as const) frame(x, 1.95, z, 0.8, 1.0, portrait(a, b));
  const mk = [maps.mask0, maps.mask1].map((m) => new THREE.MeshLambertMaterial({ map: m, emissiveMap: m, emissive: new THREE.Color(0.2, 0.18, 0.18) })), masks: { o: THREE.Mesh; i: number }[] = []; for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) { const o = sheet([2.44, 1.38 + r * 0.6, 0.38 - c * 0.6], 0.55, 0.47, mk[0], -Math.PI / 2); o.scale.set(1.0, 1.06, 1); masks.push({ o, i: r * 4 + c }); } soft([2.42, 1.02, -0.52], [0.04, 0.13, 1.5], 0.015, gold); sheet([2.395, 1.02, -0.52], 1.4, 0.09, toon("#ffffff", tex(900, 58, (g) => { g.fillStyle = "#2a1810"; g.fillRect(0, 0, 900, 58); g.fillStyle = "#f0d48a"; g.font = "bold 40px Georgia"; g.textAlign = "center"; g.fillText("DEATH MASKS · PARIS · 1793", 450, 43); })), -Math.PI / 2);
  soft([-2.46, 1.62, 2.7], [0.06, 1.3, 1.02], 0.03, wood); sheet([-2.42, 1.62, 2.7], 0.92, 1.2, toon("#ffffff", painted("#e6d9b4", 460, 600, 0.9, (g) => { g.fillStyle = "#6e1424"; g.fillRect(0, 0, 460, 104); g.textAlign = "center"; g.fillStyle = "#fff0c8"; g.font = "bold 50px Georgia"; g.fillText("NIGHT GUARD", 230, 70); g.fillStyle = "#1f1712"; g.font = "bold 46px Arial"; g.fillText("1. COUNT THEM.", 230, 182); g.fillText("THERE ARE 40.", 230, 238); g.fillStyle = "#a3121e"; g.fillText("2. THEY ONLY", 230, 346); g.fillText("MOVE WHILE", 230, 402); g.fillText("YOU COUNT.", 230, 458); g.fillStyle = "#1f1712"; g.font = "italic 34px Georgia"; g.fillText("Good luck, Joe", 230, 552); })), Math.PI / 2);
  // --- stands, rope posts, and the forty figures
  const stand = (x: number, z: number, r = 0.42) => { cyl([x, 0.1, z], r + 0.05, 0.2, toon("#5a1a2a"), root, r); const o = add(new THREE.TorusGeometry(r, 0.018, 8, 40), gold, [x, 0.2, z]); o.rotation.x = Math.PI / 2; };
  const lam = (n: string) => new THREE.MeshLambertMaterial({ map: maps[n], alphaTest: 0.5, side: THREE.DoubleSide, emissiveMap: maps[n], emissive: new THREE.Color(0.11, 0.1, 0.11) }), KIND = ["queen", "soldier", "girl", "gent"], fm: Record<string, THREE.Material> = {}; for (const k of KIND) for (const m of ["shut", "open", "smile"]) fm[`${k}_${m}`] = lam(`${k}_${m}`);
  const figs: Fig[] = [], fgeo = new THREE.PlaneGeometry(1, 1); fgeo.translate(0, 0.5, 0); const fig = (kind: string, x: number, z: number) => { const o = add(fgeo, fm[`${kind}_shut`], [x, 0.2, z]); o.scale.set(0.985, 2.2, 1); o.layers.set(NOINK); figs.push({ o, kind, home: [x, 0.2, z], n: figs.length }); };
  const order = ["girl", "gent", "gent", "soldier", "queen", "girl", "soldier", "queen", "gent", "girl", "queen", "soldier"]; for (let i = 0; i < 12; i++) { const s = i % 2 ? 1 : -1, z = 0.0 - Math.floor(i / 2) * 0.9 - (s > 0 ? 0.2 : 0); fig(order[i], s * 1.22, i === 4 ? -1.8 : z); stand(s * 1.22, i === 4 ? -1.8 : z); }
  for (let i = 0; i < 10; i++) { const s = i % 2 ? 1 : -1, z = -0.5 - Math.floor(i / 2) * 1.25; fig(KIND[(i * 3 + 1) % 4], s * 2.05, z); stand(s * 2.05, z, 0.34); } for (const [x, z, k] of [[-1.35, 1.7, "soldier"], [1.35, 1.6, "queen"], [1.4, 3.0, "gent"], [-1.4, 3.6, "gent"]] as const) { fig(k, x, z); stand(x, z); }
  const rope = toon("#a3243a"); for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { const z = 2.6 - i * 1.05; cyl([s * 0.84, 0.36, z], 0.022, 0.72, gold); cyl([s * 0.84, 0.02, z], 0.1, 0.03, gold); add(new THREE.SphereGeometry(0.04, 14, 10), gold, [s * 0.84, 0.75, z]); if (i < 8) tube([[s * 0.84, 0.68, z], [s * 0.84, 0.53, z - 0.3], [s * 0.84, 0.5, z - 0.525], [s * 0.84, 0.53, z - 0.75], [s * 0.84, 0.68, z - 1.05]], 0.022, rope); }
  // the empty stand with my name on it
  stand(0, SZ, 0.62); cyl([0, 0.3, SZ], 0.56, 0.2, toon("#6a2030"), root, 0.54); { const o = add(new THREE.TorusGeometry(0.54, 0.02, 8, 44), gold, [0, 0.4, SZ]); o.rotation.x = Math.PI / 2; } for (const s of [-1, 1]) { const f = add(new THREE.SphereGeometry(0.075, 14, 10), toon("#2a1216"), [s * 0.14, 0.405, SZ + 0.05]); f.scale.set(0.8, 0.06, 1.7); }
  cyl([0, 0.3, SZ + 0.72], 0.02, 0.6, gold); cyl([0, 0.02, SZ + 0.72], 0.12, 0.04, gold); const sg = new THREE.Group(); sg.position.set(0, 0.68, SZ + 0.74); sg.rotation.x = -0.3; root.add(sg); soft([0, 0, -0.015], [0.74, 0.42, 0.03], 0.012, gold, sg); sheet([0, 0, 0.004], 0.68, 0.36, toon("#ffffff", tex(680, 360, (g) => { g.fillStyle = "#23120f"; g.fillRect(0, 0, 680, 360); g.fillStyle = "#f2d995"; g.textAlign = "center"; g.font = "bold 120px Georgia"; g.fillText("JOE BELL", 340, 142); g.font = "bold 52px Georgia"; g.fillText("NIGHT GUARD", 340, 220); g.fillStyle = "#ff6a5a"; g.font = "bold 58px Georgia"; g.fillText("1994 – TONIGHT", 340, 308); })), 0, sg);
  // spotlight cones, dust-soft
  const coneT = tex(8, 256, (g) => { const q = g.createLinearGradient(0, 0, 0, 256); q.addColorStop(0, "rgba(255,226,170,.55)"); q.addColorStop(1, "rgba(255,226,170,0)"); g.fillStyle = q; g.fillRect(0, 0, 8, 256); }), cone = (x: number, z: number, r: number, o: number) => { const c = add(new THREE.CylinderGeometry(0.07, r, 3.2, 28, 1, true), new THREE.MeshBasicMaterial({ map: coneT, transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false }), [x, 1.85, z]); c.layers.set(NOINK); c.castShadow = false; cyl([x, 3.44, z], 0.08, 0.14, toon("#1a1216")); const h = halo("#ffdf9e", 1, 0.5, 0.5); h.position.set(x, 3.36, z); root.add(h); return c; };
  const cones = [0, 2, 5, 7, 8, 11].map((i) => cone(figs[i].home[0], figs[i].home[2], 0.55, 0.14)); const end = cone(0, SZ, 0.85, 0.55);
  // --- light
  const light = <L extends THREE.Light>(l: L, p: V) => { l.position.set(...p); root.add(l); return l; };
  const hemi = light(new THREE.HemisphereLight("#c9a8d8", "#4a2c34", 1.2), [0, 5, 0]), dl = light(new THREE.DirectionalLight("#ffdcae", 0.9), [1.2, 6, 4]); dl.target.position.set(0, 0.8, -2); root.add(dl.target);
  const warm = light(new THREE.PointLight("#ffb765", 7, 6, 1.4), [0, 3.0, -1]), far = light(new THREE.PointLight("#ffd493", 9, 5, 1.4), [0, 2.9, SZ + 0.6]), blue = light(new THREE.PointLight("#7a8cff", 4, 6, 1.4), [0, 2.4, 3.6]), key = light(new THREE.PointLight("#fff0d2", 6, 6, 1.3), [0, 1.8, 2]);
  const SEAT: V[] = []; for (let r = 0; r < 5; r++) for (let c = 0; c < (r % 2 ? 4 : 5); c++) SEAT.push([(c - (r % 2 ? 1.5 : 2)) * 0.78, 0.0 + r * 0.06, me1 + 0.95 + r * 0.5]); SEAT.sort((a, b) => Math.abs(a[0]) + a[2] - Math.abs(b[0]) - b[2]);
  return { root, update: (t: number) => {
    let i = 0; while (i + 1 < shots.length && t >= shots[i + 1].t) i++; const c = shots[i].a, crowd = t >= CROWD && t < T[12] || t >= T[13], move = on(t, 4, 6);
    const jn = JUMP.filter((j) => t >= j).length, hook = t < T[1];
    for (const f of figs) {
      let [x, y, z] = f.home, st = t < T[4] ? "shut" : t < T[5] ? (t > GO + 0.15 + (f.n % 12) * 0.12 ? "open" : "shut") : "open"; const front = f.n < 12;
      if (hook) { st = "shut"; const lead = f.n === 3 ? 0 : f.n === 4 ? 1 : f.n === 5 ? 2 : -1; if (jn > lead && lead >= 0) st = "open"; if (f.n === 6) { st = jn >= 4 ? "smile" : jn >= 1 ? "open" : "shut"; x = 0; y = 0; z = t >= HIT ? -1.45 : [-4.6, -3.7, -2.9, -2.1, -1.5][jn]; if (t >= HIT) st = "smile"; } if (f.n < 3 && jn > f.n + 1) st = "open"; }
      if (move && front) { const k = Math.min(1, Math.max(0, Math.floor((t - GO - f.n * 0.1) / 0.32) / 5)); x -= Math.sign(x) * 0.5 * k; z += 0.25 * k; } if (t >= T[5] && t < T[9] && front) { x -= Math.sign(x) * 0.5; z += 0.25; }
      if (t >= T[8] && t < T[9] && front) { x = f.home[0]; z = f.home[2]; }
      if (f.n === 0 && t >= T[8] && t < T[9] && ((t > BLINK && t < BLINK + 0.16) || (t > BLINK + 0.34 && t < BLINK + 0.44))) st = "shut"; if (f.n === 0 && t > BLINK + 0.75 && t < T[9]) st = "smile";
      const dim = t >= T[9] && t < T[11]; if (dim) st = "shut";
      if (crowd) { const q = SEAT[f.n]; if (q) { [x, y, z] = q; st = "smile"; if (t >= FACE && Math.abs(x) < 0.5 && z < me1 + 2.0) x += (x >= 0 ? 1 : -1) * 0.6; } }
      const breath = (crowd && t < CROWD + 1.5 ? 0.05 * ease((t - CROWD) / 0.8) : on(t, 6, 7) && f.n === 0 ? 0.014 * Math.sin(t * 3) : 0); f.o.visible = !(on(t, 3, 4) && f.home[0] > 0) && !(on(t, 2, 3) && t < THEY && f.home[0] < 0) && !(t >= T[11] && t < CROWD) && !(hook && f.n > 21) && !(!crowd && t >= T[12]) ; f.o.material = fm[`${f.kind}_${st}`]; f.o.position.set(x, y, z); f.o.scale.set(0.985 * (1 + breath), 2.2 * (1 + breath * 0.5), 1); const back = crowd || f.n >= 22; f.o.rotation.y = back ? Math.atan2(c[0] - x, c[2] - z) : (st === "shut" && !hook ? -Math.sign(x) * 0.55 : Math.atan2(c[0] - x, c[2] - z)); }
    sg.visible = t >= T[9]; masks.forEach((m) => { m.o.material = mk[t > at(3, "heads") + 0.15 * ((m.i * 3) % 8) && t < T[4] ? 1 : 0]; });
    const fl = (on(t, 4, 5) || on(t, 11, 12)) && Math.sin(t * 53) > 0.7 ? 0.35 : 1, dark = t >= DARK && t < T[8] ? 0.35 : t >= T[11] && t < CROWD ? 0.4 : 1, bolt = [...(hook ? JUMP : []), CROWD, LUNGE].some((q) => t >= q && t < q + 0.08) ? 1 : 0;
    hemi.intensity = (hook ? 1.6 : 1.45) * (0.5 + 0.5 * dark) * (0.7 + 0.3 * fl) + 1.3 * bolt; dl.intensity = 0.9 * dark; warm.intensity = 7 * fl * dark; warm.position.z = Math.max(-5, c[2] - 1.5); far.intensity = 10; blue.intensity = 4 * dark; blue.position.z = Math.min(4, c[2] + 2.4); key.position.set(c[0] + 0.35, c[1] + 0.35, c[2]); key.intensity = (crowd ? 5 : (t >= T[5] && t < LOCK) || (t >= BB && t < T[13]) ? 1.6 : t >= T[9] && t < T[11] ? 3 : 4.2) * (0.4 + 0.6 * dark) * fl; cones.forEach((o) => { (o.material as THREE.MeshBasicMaterial).opacity = 0.14 * fl * dark; }); (end.material as THREE.MeshBasicMaterial).opacity = (t >= T[11] && t < T[12]) || t >= BB ? 0 : t >= T[9] ? 0.6 : 0.4;
  } };
};
const cfg: Cfg = { dir: "wax1", names: ["fake", "t41", "t42", "tp", "mask0", "mask1", ...["queen", "soldier", "girl", "gent"].flatMap((k) => ["shut", "open", "smile"].map((m) => `${k}_${m}`)), ...["look", "blink", "side", "shock", "stare", "sideL", "calm"].map((n) => `g_${n}`)], frames: WAX_FRAMES, shots, cards, build, dim: /fake/, hit: HIT, kick: LUNGE, bg: "#160a16", grade: { sat: [0.98, 1.06, 1.05] }, sway: () => 0.003, dust: "#ffe2b0" };
export const WaxShort: React.FC = () => <CardShort cfg={cfg} />;
