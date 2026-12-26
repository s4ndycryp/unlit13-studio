// "The Baby Monitor": your bed, a white door, and what is under the bed (@hideorscream, 27 Dec). Shared engine: ../kit/Stage
import React from "react";
import * as THREE from "three";
import { CardShort, Card, Cfg, S, V, NOINK, ease, halo, painted, pbr, rnd, tex, toon, glow, Maps } from "../kit/Stage";
import { mk, planks, words } from "../kit/build";
import lines from "./lines.json";

const T = lines.map((l) => l.start), E = lines.map((l) => l.end), at = words(lines);
export const BABY_FRAMES = Math.round((lines[lines.length - 1].end + 0.9) * 30);
// beats shared with baby1/make.py
const HIT = E[0] + 0.1, BAR1 = at(3, "lights"), FEET = at(5, "right"), STOP = E[6] - 0.1, GONE = E[7] + 0.35, OFF = at(8, "off"), BREATH = E[9] + 0.05, UNDER = at(11, "under"), REV = E[12] + 0.15, SCREAM = at(13, "scream") - 0.05, ROCK = at(14, "rocking"), LUNGE = E[14] + 0.05;
// you lie in bed (pillow z 1.6, foot of the bed z -0.65, mattress top 0.75) looking at the door (z -3.6)
const DZ = -3.6, DX = 0.2, FZ = -0.66, D: V = [DX, 1.0, DZ], UF: V = [0.12, 0.25, 0.1];
const shots = [
  S(0, [0.12, 1.42, 1.62], [0.03, 1.34, 1.42], [0, 1.26, 0.45], [0, 1.28, 0.45], 46, [0, 1.25, 0.45], 6),
  S(at(0, "you") - 0.05, [-0.5, 1.7, 1.7], [-0.4, 1.6, 1.3], [0.15, 0.85, -2], [0.15, 0.85, -2], 56, [0, 0.8, -1], 2),
  S(HIT, [1.05, 0.24, 0.22], [0.86, 0.24, 0.2], [0, 0.27, 0.08], [0, 0.27, 0.08], 40, UF, 5),
  S(T[1], [0.75, 1.9, 1.9], [0.55, 1.75, 1.3], [-0.05, 0.85, -2], [0, 0.85, -2], 58, [0, 0.8, -1.5], 1),
  S(at(1, "found") - 0.05, [-0.1, 1.4, 1.6], [0, 1.34, 1.42], [0, 1.24, 0.45], [0, 1.26, 0.45], 46, [0, 1.25, 0.45], 6),
  S(at(1, "never") - 0.05, [1.15, 0.62, 0.35], [1.3, 0.5, 0.2], [1.75, 0.12, -0.55], [1.78, 0.12, -0.6], 40, [1.75, 0.1, -0.55], 7),
  S(T[2], [0.1, 1.3, 0.4], [0.12, 1.25, -0.4], [DX, 1.05, DZ], [DX, 1.05, DZ], 46, D, 4),
  S(at(2, "don't") - 0.05, [0, 1.42, 1.62], [0, 1.38, 1.52], [0, 1.05, 0], [0, 1.05, 0], 48, [0, 1.05, 0.9], 5),
  S(at(2, "she") - 0.05, [0.04, 1.4, 1.25], [0.0, 1.38, 1.1], [0, 1.34, 0.45], [0, 1.35, 0.45], 42, [0, 1.25, 0.45], 7),
  S(T[3], [-0.08, 1.38, 1.5], [0.0, 1.32, 1.3], [0, 1.26, 0.45], [0, 1.27, 0.45], 44, [0, 1.25, 0.45], 6),
  S(at(3, "she's") - 0.05, [0.0, 1.38, 1.2], [0.0, 1.37, 1.02], [0, 1.35, 0.45], [0, 1.36, 0.45], 40, [0, 1.25, 0.45], 7),
  S(T[4], [0.08, 1.38, 1.45], [0.0, 1.36, 1.15], [0, 1.27, 0.45], [0, 1.33, 0.45], 44, [0, 1.25, 0.45], 6),
  S(at(4, "humming") - 0.3, [-0.35, 1.05, -0.9], [-0.2, 1.0, -1.6], [DX, 0.85, DZ], [DX, 0.8, DZ], 48, D, 5),
  S(T[5], [-0.05, 1.38, 1.4], [0.0, 1.37, 1.1], [0, 1.28, 0.45], [0, 1.34, 0.45], 44, [0, 1.25, 0.45], 6),
  S(FEET - 0.06, [0.5, 0.3, -2.0], [0.4, 0.24, -2.5], [DX, 0.16, DZ], [DX, 0.14, DZ], 42, [DX, 0.05, DZ], 6),
  S(T[6], [0, 1.42, 1.6], [0, 1.36, 1.35], [0.1, 1.05, -1], [0.1, 1.05, -1], 50, [0, 1.0, 0.9], 4),
  S(STOP, [0.3, 0.7, -2.0], [0.24, 0.5, -2.3], [DX, 0.5, DZ], [DX, 0.3, DZ], 44, [DX, 0.2, DZ], 5),
  S(T[7], [0.2, 1.15, -2.5], [0.34, 1.1, -2.85], [0.5, 1.0, DZ], [0.55, 1.0, DZ], 38, [0.58, 1.0, DZ], 7),
  S(E[7] + 0.05, [0.45, 0.32, -2.2], [0.35, 0.26, -2.5], [DX, 0.18, DZ], [DX, 0.16, DZ], 42, [DX, 0.05, DZ], 6),
  S(T[8], [0.06, 1.42, 1.6], [0.0, 1.36, 1.4], [0, 1.24, 0.45], [0, 1.2, 0.45], 44, [0, 1.25, 0.45], 6),
  S(at(8, "pull") - 0.05, [0.06, 1.5, 1.45], [0.02, 1.46, 1.32], [0, 1.02, 0.4], [0, 1.02, 0.4], 42, [0, 1.0, 0.72], 7),
  S(T[9], [0.5, 1.7, 1.8], [0.3, 1.55, 1.3], [0, 0.8, -1.2], [0, 0.8, -1.2], 54, [0, 0.8, -0.5], 2),
  S(at(9, "breathing") - 0.05, [1.6, 0.6, 1.0], [1.45, 0.42, 0.8], [0.55, 0.3, 0.05], [0.6, 0.2, 0.08], 42, [0.7, 0.15, 0.1], 5),
  S(T[10], [0.06, 1.5, 1.75], [0.0, 1.42, 1.55], [0, 1.14, 0.5], [0, 1.15, 0.5], 44, [0, 1.15, 0.5], 6),
  S(at(10, "mother") - 0.25, [-0.06, 1.24, 1.22], [-0.08, 1.2, 1.14], [-0.08, 1.12, 0.5], [-0.09, 1.11, 0.5], 40, [0, 1.12, 0.5], 7),
  S(at(10, "baby", 1) - 0.25, [0.08, 1.22, 1.16], [0.09, 1.18, 1.05], [0.09, 1.1, 0.5], [0.09, 1.09, 0.5], 38, [0, 1.12, 0.5], 7),
  S(T[11], [1.5, 1.35, 1.1], [1.6, 0.6, 0.7], [0.3, 0.75, 0], [0.3, 0.3, 0.05], 48, [0.5, 0.4, 0.05], 4),
  S(UNDER - 0.3, [1.6, 0.3, 0.5], [1.15, 0.2, 0.36], [0.4, 0.2, 0.26], [0.4, 0.18, 0.28], 40, [0.42, 0.15, 0.3], 6),
  S(T[12], [0.1, 1.6, 1.5], [0.6, 1.3, 1.1], [0.4, 0.75, 0.3], [0.9, 0.3, 0.2], 50, [0.6, 0.7, 0.3], 4),
  S(at(12, "from") - 0.05, [1.75, 0.3, 0.36], [1.45, 0.24, 0.26], [0.2, 0.24, 0.14], [0.2, 0.25, 0.12], 38, UF, 6),
  S(REV + 0.75, [1.15, 0.24, 0.22], [1.0, 0.24, 0.2], [0, 0.25, 0.08], [0, 0.26, 0.08], 36, UF, 6),
  S(T[13], [0, 1.46, 1.64], [0, 1.4, 1.5], [0, 1.02, 0], [0, 1.0, 0], 50, [0, 1.0, 0.9], 5),
  S(at(13, "down") - 0.05, [1.3, 0.25, 0.24], [1.12, 0.24, 0.2], [0, 0.25, 0.08], [0, 0.26, 0.08], 38, UF, 6),
  S(SCREAM, [0.08, 1.45, 1.3], [0.03, 1.4, 0.95], [0, 1.08, FZ], [0, 1.12, FZ], 48, [0, 1.0, FZ], 5),
  S(T[14], [0, 1.42, 1.5], [0, 1.38, 1.15], [0, 1.4, FZ], [0, 1.4, FZ], 50, [0, 1.2, FZ], 5),
];
const cards = (t: number): Record<string, Card> => {
  const b = (a: number, z: number) => t >= a && t < z, tk = 0.005 * Math.sin(t * 21), lg = ease((t - LUNGE) / 0.22);
  const scr = t < T[1] ? "m_lips" : t < T[2] ? "m_static" : t < T[3] ? "m_lips" : t < T[4] ? (t < BAR1 ? "m_static" : "m_1") : t < T[5] ? "m_2" : t < T[8] ? "m_3" : t < OFF ? "m_static" : "m_off";
  const monOn = b(0, at(0, "you") - 0.05) || b(at(1, "found") - 0.05, at(1, "never") - 0.05) || b(at(2, "she") - 0.05, at(4, "humming") - 0.3) || b(T[5], FEET - 0.06) || b(T[8], at(8, "pull") - 0.05);
  const flick = Math.sin(t * 61) > 0.93 && t < T[8] && t > T[1] ? "m_static" : scr, up = t >= SCREAM, rk = t >= ROCK ? 0.04 * Math.sin((t - ROCK) * 5.2) : 0;
  const uf = b(HIT, T[1]) || b(REV, T[13]) || b(at(13, "down") - 0.05, SCREAM);
  return {
    mon: { show: monOn, tex: flick, pos: [0.0 + tk * 0.4, 0.92 + tk, 0.45], h: 0.62, roll: 0.02 * Math.sin(t * 1.7) },
    batt: { show: b(at(8, "pull") - 0.05, T[9]), tex: "batt", pos: [0.02, 0.72 - 0.4 * (1 - ease((t - at(8, "pull") + 0.05) / 0.35)) + tk, 0.72], h: 0.6 },
    pack: { show: b(T[10], T[11]), tex: "pack", pos: [0, 0.94 - 0.4 * (1 - ease((t - T[10]) / 0.35)) + tk * 0.5, 0.5], h: 0.42 },
    hold: { show: b(at(2, "don't") - 0.05, at(2, "she") - 0.05) || b(T[6], STOP) || b(T[13], at(13, "down") - 0.05), tex: "y_hold", pos: [0, (t > T[13] ? 0.72 + 0.12 * ease((t - T[13]) / 0.7) : 0.74) + 0.004 * Math.sin(t * 27), 0.9], h: 0.5 },
    mon2: { show: b(HIT, T[1]) || b(T[11] - 0.1, SCREAM), tex: "m_baby", pos: [0.42, 0.0, 0.34], h: 0.27, roll: 0 },
    under: { show: uf, tex: t < T[1] ? "f_open" : t < REV + 0.7 ? "f_shut" : t < T[13] ? "f_grin" : "f_grin", pos: [UF[0] - 0.12, 0.02 + tk * 0.3, UF[2] - 0.02], h: 0.42, roll: (t < T[1] ? 0.1 : 0.16 + 0.05 * Math.sin(t * 1.2)) },
    foot: { show: up, tex: t >= LUNGE ? "f_open" : t < T[14] ? "f_shut" : "f_grin", pos: [rk * 0.5, -0.25 + 0.55 * ease((t - SCREAM - 0.45) / 0.7) + 0.47 * ease((t - T[14]) / 0.6) + 0.02 * lg, FZ - 0.16 + 0.75 * lg], h: 1.0, roll: 0.06 * Math.sin(t * 1.5) + rk },
    g1: { show: up && t < LUNGE + 0.05, tex: "grip", pos: [-0.31, 0.72 - 0.45 * (1 - ease((t - SCREAM - 0.05) / 0.22)), FZ - 0.07], h: 0.42, roll: 0.06 },
    g2: { show: up && t < LUNGE + 0.05, tex: "grip", pos: [0.31, 0.72 - 0.45 * (1 - ease((t - SCREAM - 0.3) / 0.22)), FZ - 0.07], h: 0.42, roll: -0.08 },
  };
};

const build = (maps: Maps) => {
  const root = new THREE.Group(), { add, box, soft, cyl, ball, sheet, light, group } = mk(root); void maps;
  // --- shell: rose striped wallpaper, white panelling, honey boards
  const paper = toon("#ffffff", painted("#b5576b", 512, 512, 1.4, (g) => { for (let x = 0; x < 512; x += 64) { g.fillStyle = "rgba(255,214,200,.22)"; g.fillRect(x, 0, 26, 512); g.fillStyle = "rgba(255,235,200,.5)"; g.fillRect(x + 28, 0, 3, 512); } for (let y = 40; y < 512; y += 86) for (let x = 45; x < 512; x += 64) { g.fillStyle = "rgba(255,240,210,.55)"; g.beginPath(); g.arc(x, y + ((x / 64) % 2 | 0) * 43, 7, 0, 7); g.fill(); } }, 2, 1)), white = toon("#e9dcd8"), floor = toon("#ffffff", planks("#8a5a3a", 6, 2, 3));
  box([0, -0.05, -0.8], [5.4, 0.1, 6.4], floor).castShadow = false; box([0, 2.75, -0.8], [5.4, 0.1, 6.4], toon("#6a4a58")).castShadow = false;
  for (const s of [-1, 1]) { sheet([s * 2.5, 1.35, -0.8], 6.4, 2.8, paper, -s * Math.PI / 2); soft([s * 2.46, 0.42, -0.8], [0.06, 0.84, 6.4], 0.01, white); }
  for (const [x, w] of [[(-2.6 + DX - 0.5) / 2, DX - 0.5 + 2.6], [(2.6 + DX + 0.5) / 2, 2.6 - DX - 0.5]] as const) { box([x, 1.35, DZ - 0.06], [w, 2.8, 0.12], paper); soft([x, 0.42, DZ + 0.02], [w, 0.84, 0.05], 0.01, white); soft([x, 0.86, DZ + 0.04], [w, 0.05, 0.08], 0.01, white); }
  box([DX, 2.45, DZ - 0.06], [1.0, 0.66, 0.12], paper);
  // --- the door, the light under it, two feet
  for (const s of [-1, 1]) soft([DX + s * 0.52, 1.07, DZ + 0.03], [0.12, 2.2, 0.13], 0.02, white); soft([DX, 2.17, DZ + 0.03], [1.16, 0.13, 0.14], 0.02, white); const dm = toon("#d8c4c0"), pan = toon("#c2a6a6"); soft([DX, 1.1, DZ - 0.02], [0.94, 2.06, 0.06], 0.01, dm); for (const [y, h] of [[1.62, 0.78], [0.62, 0.86]] as const) for (const s of [-1, 1]) soft([DX + s * 0.21, y, DZ + 0.012], [0.32, h, 0.02], 0.008, pan);
  const brass = pbr("#d8a84a", 0.28, 0.6); ball([DX + 0.38, 1.0, DZ + 0.08], 0.045, brass); cyl([DX + 0.38, 1.0, DZ + 0.03], 0.045, 0.02, brass).rotation.x = Math.PI / 2;
  const gap = box([DX, 0.035, DZ + 0.02], [0.92, 0.075, 0.02], glow("#ffd98a", 1.3)); gap.castShadow = false; const gh = halo("#ffcf80", 1, 1.2, 0.5); gh.position.set(DX, 0.06, DZ + 0.12); gh.scale.set(1.5, 0.35, 1); root.add(gh); const feet = [-1, 1].map((s) => { const o = box([DX + s * 0.12, 0.035, DZ + 0.035], [0.14, 0.085, 0.02], new THREE.MeshBasicMaterial({ color: "#1a0c10", fog: false })); o.castShadow = false; o.userData.s = s; return o; });
  // --- the bed
  const oak = toon("#ffffff", planks("#e8d8cc", 3)), bed = group([0, 0, 0]); for (const x of [-0.8, 0.8]) for (const z of [FZ, 1.75]) soft([x, 0.48, z], [0.11, z > 0 ? 1.5 : 0.98, 0.11], 0.03, oak, bed); for (const x of [-0.8, 0.8]) soft([x, 0.52, 0.55], [0.07, 0.17, 2.4], 0.02, oak, bed); soft([0, 0.72, FZ], [1.55, 0.4, 0.07], 0.03, oak, bed); for (let i = 0; i < 7; i++) soft([-0.6 + i * 0.2, 0.72, FZ + 0.045], [0.05, 0.34, 0.02], 0.01, toon("#c9aeb0"), bed); for (const x of [-0.8, 0.8]) ball([x, 1.02, FZ], 0.075, oak, bed); for (let i = 0; i < 9; i++) box([0, 0.47, -0.45 + i * 0.26], [1.52, 0.03, 0.09], toon("#a07a5a"), bed);
  soft([0, 0.62, 0.55], [1.5, 0.22, 2.3], 0.08, toon("#f0e4dc"), bed); const quilt = toon("#ffffff", painted("#2f8f8a", 512, 512, 1.2, (g) => { for (let y = 0; y < 512; y += 128) for (let x = 0; x < 512; x += 128) { g.fillStyle = (x + y) % 256 ? "rgba(246,227,198,.75)" : "rgba(226,110,120,.75)"; g.beginPath(); g.moveTo(x + 64, y + 14); g.lineTo(x + 114, y + 64); g.lineTo(x + 64, y + 114); g.lineTo(x + 14, y + 64); g.fill(); g.strokeStyle = "rgba(8,30,40,.5)"; g.lineWidth = 3; g.strokeRect(x, y, 128, 128); } }, 2, 2)); (quilt as THREE.Material).side = THREE.DoubleSide;
  const qg = new THREE.PlaneGeometry(1.75, 2.0, 50, 60); qg.rotateX(-Math.PI / 2); { const P = qg.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i), leg = (c: number) => 0.13 * Math.exp(-(((x - c) / 0.12) ** 2)); P.setY(i, 0.02 + (leg(-0.18) + leg(0.2)) * (0.6 + 0.4 * ease((z + 0.95) / 0.3)) + 0.012 * Math.sin(x * 15 + z * 9) + 0.01 * Math.sin(z * 19) - 0.34 * Math.max(0, (Math.abs(x) - 0.74) / 0.14)); } qg.computeVertexNormals(); } add(qg, quilt, [0, 0.74, 0.38], bed);
  // --- what lies about: rug, unplugged plug and socket, drawers with lamp, toys nobody bought, window
  const rug = soft([0, 0.012, -2.0], [2.2, 0.02, 1.4], 0.008, toon("#ffffff", painted("#3f6f86", 512, 320, 1.4, (g) => { g.strokeStyle = "rgba(255,226,190,.65)"; g.lineWidth = 12; g.strokeRect(24, 24, 464, 272); for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(70 + i * 75, 160, 24, 0, 7); g.stroke(); } }))); rug.castShadow = false;
  soft([2.44, 0.3, -0.75], [0.03, 0.16, 0.24], 0.01, toon("#f7f2ea")); for (const z of [-0.79, -0.71]) box([2.42, 0.3, z], [0.02, 0.035, 0.012], toon("#2a1c26")); soft([1.75, 0.05, -0.55], [0.13, 0.08, 0.1], 0.02, toon("#f2dbe0")); for (const z of [-0.575, -0.525]) box([1.83, 0.05, z], [0.06, 0.03, 0.01], pbr("#d8dde4", 0.3, 0.7)); { const c = new THREE.CatmullRomCurve3([[1.69, 0.045, -0.55], [1.5, 0.02, -0.4], [1.62, 0.02, -0.1], [1.35, 0.02, 0.1], [1.1, 0.02, 0.3]].map((q) => new THREE.Vector3(...(q as V)))); add(new THREE.TubeGeometry(c, 60, 0.014, 8), toon("#e58fa8"), [0, 0, 0]); }
  soft([1.55, 0.36, -2.95], [0.95, 0.72, 0.5], 0.02, oak); for (const y of [0.2, 0.5]) { soft([1.55, y, -2.69], [0.84, 0.24, 0.02], 0.01, pan); for (const s of [-1, 1]) ball([1.55 + s * 0.22, y, -2.665], 0.022, brass); } cyl([1.75, 0.8, -2.95], 0.07, 0.16, toon("#3f8f9a")); cyl([1.75, 1.02, -2.95], 0.21, 0.27, glow("#ffd9a0", 0.95), root, 0.13); const lh = halo("#ffc890", 1, 1.7, 0.45); lh.position.set(1.7, 1.0, -2.7); root.add(lh); for (const [x, r, c] of [[1.32, 0.1, "#c98a5a"], [1.32, 0.075, "#c98a5a"]] as const) ball([x, r > 0.09 ? 0.82 : 0.97, -2.85], r, toon(c)); for (const s of [-1, 1]) { ball([1.32 + s * 0.055, 1.03, -2.85], 0.028, toon("#a86a42")); ball([1.32 + s * 0.028, 0.985, -2.782], 0.011, toon("#120a0c")); }
  for (const [x, y, w, h, c] of [[-1.35, 1.7, 0.46, 0.58, "#f0c9a0"], [-0.78, 1.85, 0.32, 0.4, "#9ac0c0"], [1.35, 1.75, 0.5, 0.4, "#e8b0a0"]] as const) { soft([x, y, DZ + 0.03], [w, h, 0.04], 0.01, brass); sheet([x, y, DZ + 0.056], w - 0.08, h - 0.08, toon("#ffffff", painted(c, 128, 150, 1.6, (g) => { g.fillStyle = "rgba(70,40,70,.75)"; g.beginPath(); g.ellipse(64, 64, 24, 28, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(64, 140, 48, 46, 0, 0, 7); g.fill(); }))); }
  soft([-2.44, 1.55, -1.5], [0.06, 1.3, 1.1], 0.02, white); const sky = sheet([-2.4, 1.55, -1.5], 0.96, 1.16, new THREE.MeshBasicMaterial({ fog: false, map: tex(256, 320, (g) => { const q = g.createLinearGradient(0, 0, 0, 320); q.addColorStop(0, "#1b3a78"); q.addColorStop(1, "#6fa8d8"); g.fillStyle = q; g.fillRect(0, 0, 256, 320); g.fillStyle = "#fff8dc"; g.beginPath(); g.arc(170, 90, 26, 0, 7); g.fill(); }) }), Math.PI / 2); void sky; soft([-2.38, 1.55, -1.5], [0.03, 1.16, 0.04], 0.01, white); soft([-2.38, 1.55, -1.5], [0.03, 0.04, 0.96], 0.01, white); for (const z of [-2.2, -0.8]) for (let i = 0; i < 4; i++) cyl([-2.34, 1.45, z + (z < -1.5 ? i : -i) * 0.07], 0.045, 1.75, toon("#e8a0a0"));
  // --- under the bed: the other monitor, dust, a lost slipper
  const m2h = halo("#58ff7a", 1, 0.7, 0.32); m2h.position.set(0.4, 0.2, 0.3); root.add(m2h);
  soft([0.55, 0.04, 0.75], [0.12, 0.07, 0.26], 0.03, toon("#e58fa8")).rotation.y = 0.5; for (let i = 0; i < 16; i++) ball([rnd(-0.6, 0.65), 0.012, rnd(-0.4, 1.3)], rnd(0.01, 0.03), toon("#8a7a80"));
  // her hand, flat on the boards, sliding out from under the bed
  const nails = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.42), new THREE.MeshLambertMaterial({ map: maps.grip, alphaTest: 0.5, emissive: new THREE.Color(0.12, 0.12, 0.13) })); nails.rotation.set(-Math.PI / 2, 0, -Math.PI / 2 + 0.12); nails.layers.set(NOINK); root.add(nails); const nsh = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.46), new THREE.MeshBasicMaterial({ map: maps.grip, color: "#000", transparent: true, opacity: 0.5, depthWrite: false })); nsh.rotation.copy(nails.rotation); nsh.layers.set(NOINK); root.add(nsh);
  // --- light
  const hemi = light(new THREE.HemisphereLight("#ffd0c8", "#3a2048", 0.62), [0, 5, 0]), lamp = light(new THREE.PointLight("#ffbf80", 7, 6, 1.2), [1.5, 1.4, -2.4]), moon = light(new THREE.PointLight("#9fc8ff", 5, 5, 1.2), [-1.9, 1.7, -1.4]), near = light(new THREE.PointLight("#ffd8c0", 2.2, 2.4, 1.2), [0.35, 1.7, 1.6]), door = light(new THREE.PointLight("#ffcf80", 1.6, 2, 1.3), [DX, 0.12, DZ + 0.4]), ul = light(new THREE.PointLight("#d4ffd8", 0, 1.8, 1.1), [0.75, 0.2, 0.28]);
  return { root, update: (t: number) => {
    const b = (a: number, z: number) => t >= a && t < z, dark = t >= OFF, hum = b(T[4], GONE);
    lamp.intensity = dark ? 0 : 7 * (0.94 + 0.06 * Math.sin(t * 13)); lh.visible = !dark; hemi.intensity = dark ? 0.5 : 0.62; moon.intensity = dark ? 7.5 : 5; near.intensity = t >= SCREAM ? 2.8 : 2.0;
    const lit = b(T[3], GONE) || t < 0; gap.visible = gh.visible = lit; door.intensity = lit ? (hum ? 2.4 : 1.6) : 0;
    feet.forEach((o) => { const k = ease((t - FEET - (o.userData.s > 0 ? 0 : 0.3)) / 0.35); o.visible = t >= FEET && t < GONE; o.position.x = DX + o.userData.s * 0.12 + 0.5 * (1 - k); });
    const uv = b(HIT, T[1]) || b(T[11] - 0.1, SCREAM), on = Math.sin(t * 37) > 0.9 ? 0.55 : 1; m2h.visible = uv && !(b(HIT, T[1]) || t >= REV); ul.intensity = uv ? (b(HIT, T[1]) || t >= REV ? 1.5 : 0.9) * on : b(at(9, "breathing") - 0.1, T[10]) ? 0.7 : 0;
    nails.visible = nsh.visible = b(BREATH - 0.6, T[10]); { const k = ease((t - BREATH + 0.1) / 1.4); nails.position.set(0.36 + 0.36 * k, 0.045 + 0.006 * Math.sin(t * 6), 0.2); nsh.position.set(nails.position.x - 0.02, 0.012, 0.225); }
    // the mattress lifts with something's breathing; at the end the whole bed rocks like a cradle
    const br = b(BREATH - 1, T[10]) ? 0.012 * Math.sin((t - BREATH) * 3.2) : 0; bed.position.y = br; bed.rotation.z = t >= ROCK ? 0.045 * Math.sin((t - ROCK) * 5.2) : 0;
  } };
};
const cfg: Cfg = { dir: "baby1", names: ["f_shut", "f_grin", "f_open", "m_lips", "m_static", "m_1", "m_2", "m_3", "m_off", "m_baby", "grip", "batt", "pack", "y_hold"], frames: BABY_FRAMES, shots, cards, build, dim: /none/, hit: HIT, kick: LUNGE, bg: "#140810", grade: { sat: [1.03, 1.08, 1.06] }, sway: (t) => (t > ROCK ? 0.03 : 0.003), dust: "#ffe0d0" };
export const BabyShort: React.FC = () => <CardShort cfg={cfg} />;
