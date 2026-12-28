// "The Other Engineer" (30 s test, 29 Dec 10:00): red drips from the lift roof, a tool bag that isn't mine, and somebody humming above the hatch. Shared engine: ../kit/Stage
import React from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { CardShort, Card, Cfg, S, V, NOINK, clamp, ease, glow, halo, painted, pbr, rnd, tex, toon, Maps } from "../kit/Stage";
import lines from "./lines_long.json";
import nl from "./lines.json";

const T = lines.map((l) => l.start), E = lines.map((l) => l.end);
export const LIFT2_FRAMES = Math.round((nl[nl.length - 1].end + 0.9) * 30);
const at = (i: number, k: string, n = 0) => ((lines as any)[i].w?.filter((x: any) => x[0] === k)?.[n]?.[1] ?? T[i]) as number;
const c4 = (x: number) => x - 0.04;
const ROOF = c4(at(0, "roof")), HIT = E[0] + 0.1, MID = c4(at(1, "it's")), ALONE = c4(at(1, "and")), G1 = E[1] + 0.2, G2 = E[2] + 0.25, G2B = E[2] + 1.6, KEEPS = c4(at(3, "it")), G3 = E[3] + 0.15, PAST = c4(at(4, "past", 1)), RIGHT = c4(at(5, "right")), G5 = E[5] + 0.3, G5B = E[5] + 1.7, HATCH = c4(at(6, "open")), DOORS = c4(at(6, "b")), WAIT = E[6] - 0.15, MOVES = c4(at(7, "the")), LUNGE = c4(at(7, "moved"));
// the lift: x -0.85 to 0.85, doors at z -0.85, back wall z 0.85, ceiling y 2.32 with the hatch at x -0.28 z 0.2; I stand at x 0.3 z 0 facing the doors (face y 1.5)
const MX = 0.3, MZ = 0, FY = 1.5, HX = -0.28, HZ = 0.2, CY = 2.32;
const me = (t: number, d = 1.05, dx = 0.12, v = 46): ReturnType<typeof S> => S(t, [MX + dx, FY + 0.02, MZ - d], [MX + dx * 0.4, FY + 0.02, MZ - d + 0.22], [MX, FY - 0.18, MZ], [MX, FY - 0.15, MZ], v, [MX, FY, MZ], 6);
const up = (t: number, a: V, b: V, v = 50, y = CY): ReturnType<typeof S> => S(t, a, b, [HX, y, HZ], [HX, y, HZ], v, [HX, y, HZ], 6);
const shots = [
  up(0, [0.12, 1.15, -0.45], [0.02, 1.35, -0.32], 56), up(ROOF, [-0.1, 1.72, -0.22], [-0.16, 1.8, -0.14], 50, CY + 0.12),
  S(HIT, [0.0, 1.5, -1.35], [0.0, 1.5, -1.2], [0, 1.5, 0], [0, 1.52, 0], 46, [0, 1.5, -0.1], 7),
  S(T[1], [0.2, 1.55, -2.5], [0.12, 1.5, -2.1], [0.02, 1.25, 0], [0.02, 1.25, 0], 58, [0.2, 1.3, 0], 2),
  S(MID, [-0.35, 1.75, 0.35], [-0.2, 1.9, 0.05], [0, 2.1, -0.84], [0, 2.1, -0.84], 48, [0, 2.1, -0.84], 6),
  me(ALONE, 1.05, -0.2, 48), S(G1, [0.15, 1.0, -0.6], [0.05, 0.8, -0.4], [-0.45, 0.2, 0.5], [-0.45, 0.22, 0.5], 52, [-0.45, 0.2, 0.5], 5),
  S(T[2], [0.1, 0.85, -0.55], [-0.08, 0.68, -0.35], [-0.46, 0.25, 0.5], [-0.46, 0.25, 0.5], 50, [-0.46, 0.25, 0.5], 7), me(G2, 1.0, 0.16),
  S(G2B, [-0.36, 0.55, -0.25], [-0.42, 0.45, -0.1], [-0.46, 0.22, 0.5], [-0.46, 0.2, 0.5], 46, [-0.46, 0.22, 0.5], 7),
  S(T[3], [0.15, 1.35, -0.1], [0.35, 1.28, -0.32], [0.68, 1.12, -0.82], [0.68, 1.12, -0.82], 46, [0.68, 1.12, -0.82], 7),
  S(KEEPS, [0.14, 1.8, 0.4], [0.06, 1.88, 0.2], [0, 2.1, -0.84], [0, 2.1, -0.84], 44, [0, 2.1, -0.84], 7), me(G3, 1.0, -0.12),
  S(T[4], [-0.12, 1.86, 0.3], [-0.04, 1.92, 0.12], [0, 2.1, -0.84], [0, 2.1, -0.84], 42, [0, 2.1, -0.84], 7),
  S(PAST, [0.25, 1.4, 0.55], [0.12, 1.45, 0.3], [0, 1.35, -0.84], [0, 1.4, -0.84], 56, [0, 1.4, -0.84], 4),
  me(T[5], 1.0, 0.14), up(RIGHT, [0.05, 1.45, -0.35], [-0.05, 1.6, -0.22], 52), up(G5, [-0.05, 1.68, -0.2], [-0.12, 1.76, -0.12], 48, CY + 0.05), me(G5B, 0.98, -0.12, 44),
  S(T[6], [-0.55, 1.4, -0.78], [-0.48, 1.42, -0.7], [0.2, 1.68, 0.1], [0.18, 1.72, 0.1], 72, [MX, 1.6, MZ], 4), up(HATCH, [0.0, 1.6, -0.3], [-0.08, 1.72, -0.18], 50),
  S(DOORS, [0.3, 1.6, 0.6], [0.12, 1.68, 0.35], [0, 1.78, -0.84], [0, 1.8, -0.84], 60, [0, 1.8, -0.84], 5), S(WAIT, [0.12, 1.84, 0.35], [0.04, 1.9, 0.15], [0, 2.1, -0.84], [0, 2.1, -0.84], 44, [0, 2.1, -0.84], 7),
  me(T[7], 1.0, 0.12), up(MOVES, [-0.02, 1.55, -0.32], [-0.1, 1.7, -0.2], 52),
  S(LUNGE, [0.1, 1.5, -1.6], [0.08, 1.48, -1.46], [0.05, 1.66, 0.1], [0.05, 1.66, 0.1], 62, [0.1, 1.6, 0], 4),
].sort((a, b) => a.t - b.t);
const inR = (t: number, ...r: number[][]) => r.some(([a, b]) => t >= a && t < b);
const cards = (t: number): Record<string, Card> => {
  const br = 0.006 * Math.sin(t * 4), sh = 0.003 * Math.sin(t * 43), fin = t >= LUNGE, l = ease((t - LUNGE) / 0.12);
  const show = inR(t, [T[1], MID], [ALONE, G1], [G2, G2B], [G3, T[4]], [T[5], RIGHT], [G5B, HATCH], [T[7], MOVES]) || fin, peek = inR(t, [ROOF, HIT], [RIGHT, G5B], [HATCH, DOORS], [MOVES, LUNGE]) || t < ROOF;
  return {
    me: { show, tex: t < G1 ? (Math.floor(t * 30) % 60 < 4 ? "g_blink" : "g_calm") : t < T[3] ? "g_side" : t < T[4] ? "g_stare" : t < G5B ? "g_look" : t < T[6] ? "g_stare" : t < HATCH ? "g_look" : fin ? "g_sideL" : "g_stare", pos: [MX + sh, -0.14 + br * 0.6, MZ], h: 1.76 },
    face: { show: t >= HIT && t < T[1], tex: "face", pos: [0, 1.86 - 0.1 * l * 0, -0.1 - 0.14 * ease((t - HIT) / 0.1)], h: 0.72, roll: Math.PI + 0.1 * ease((t - HIT - 0.12) / 0.4) },
    peek: { show: peek, tex: "face", pos: [HX + 0.02, CY + 0.62 - (t >= MOVES ? 0.12 * ease((t - MOVES) / 0.5) : t < HIT ? 0.1 * ease((t - ROOF) / 0.6) : 0), HZ + 0.12], h: 0.48, roll: Math.PI + 0.05 * Math.sin(t * 2.2) },
    grab: { show: fin, tex: "l_reach", pos: [-0.2, 3.62 - 0.66 * l, 0.16], h: 1.95, roll: Math.PI + 0.06 * (1 - l) + 0.015 * Math.sin(t * 5) },
    fing: { show: inR(t, [ROOF, HIT], [G5, G5B], [HATCH, DOORS], [MOVES, LUNGE]), tex: "fing", pos: [HX - 0.14, CY - 0.1, HZ - 0.33], h: 0.2, roll: 0 },
    tbag: { show: !(t >= HIT && t < T[1]), tex: "tbag", pos: [-0.46, 0.0, 0.5], h: 0.46 },
  };
};

const build = (maps: Maps) => {
  const root = new THREE.Group();
  const add = (geo: THREE.BufferGeometry, m: THREE.Material, p: V, par: THREE.Object3D = root) => { const o = new THREE.Mesh(geo, m); o.position.set(...p); o.castShadow = true; o.receiveShadow = true; par.add(o); return o; };
  const box = (p: V, d: V, m: THREE.Material, par?: THREE.Object3D) => add(new THREE.BoxGeometry(...d), m, p, par);
  const soft = (p: V, d: V, r: number, m: THREE.Material, par?: THREE.Object3D) => add(new RoundedBoxGeometry(...d, 4, r), m, p, par);
  const cyl = (p: V, r: number, h: number, m: THREE.Material, par?: THREE.Object3D, r2 = r) => add(new THREE.CylinderGeometry(r2, r, h, 28), m, p, par);
  const sheet = (p: V, w: number, h: number, m: THREE.Material, ry = 0, par?: THREE.Object3D) => { const o = add(new THREE.PlaneGeometry(w, h), m, p, par); o.rotation.y = ry; o.castShadow = false; return o; };
  const flat = (map: THREE.Texture, o = 1) => new THREE.MeshBasicMaterial({ map, transparent: true, opacity: o, depthWrite: false });
  const label = (w: number, h: number, bg: string, fg: string, t: string, px: number, sub?: string) => toon("#ffffff", tex(w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.textAlign = "center"; g.font = `bold ${px}px Arial`; g.fillText(t, w / 2, sub ? h * 0.5 : h * 0.5 + px * 0.35); if (sub) { g.font = `bold ${px * 0.42}px Arial`; g.fillText(sub, w / 2, h * 0.8); } }));
  const steel = pbr("#b6c0c6", 0.28, 0.6), dark = pbr("#262b33", 0.45, 0.3), white = pbr("#ffffff", 0.3, 0.05, painted("#dfe5df", 512, 512, 1.3)), brass = pbr("#d6a043", 0.22, 0.6);
  const flatY = (o: THREE.Mesh) => { o.rotation.x = -Math.PI / 2; o.castShadow = false; return o; };
  // --- the cabin: scratched steel panels, rail, rubber floor, ceiling with the hatch
  const panel = pbr("#ffffff", 0.32, 0.35, painted("#9aa8b4", 1024, 1024, 1.5, (g) => { for (let i = 0; i < 4; i++) { g.fillStyle = i % 2 ? "#8c9aa8" : "#a8b4be"; g.fillRect(i * 256, 0, 256, 1024); g.fillStyle = "rgba(20,26,36,.7)"; g.fillRect(i * 256, 0, 7, 1024); } g.fillStyle = "#6a3a34"; g.fillRect(0, 640, 1024, 384); g.fillStyle = "rgba(20,10,14,.5)"; for (let i = 0; i < 8; i++) g.fillRect(i * 128, 640, 5, 384); g.fillStyle = "#c9d2da"; g.fillRect(0, 628, 1024, 14); g.strokeStyle = "rgba(240,248,255,.4)"; for (let i = 0; i < 40; i++) { g.lineWidth = rnd(1, 3); g.beginPath(); const x = rnd(0, 1024), y = rnd(100, 1000); g.moveTo(x, y); g.lineTo(x + rnd(-60, 60), y + rnd(-30, 30)); g.stroke(); } })); sheet([0, 1.16, 0.85], 1.7, 2.32, panel, Math.PI); for (const s of [-1, 1]) { sheet([s * 0.85, 1.16, 0], 1.7, 2.32, panel, -s * Math.PI / 2); const r = cyl([s * 0.8, 0.95, 0], 0.018, 1.3, steel); r.rotation.x = Math.PI / 2; } { const r = cyl([0, 0.95, 0.8], 0.018, 1.4, steel); r.rotation.z = Math.PI / 2; }
  flatY(sheet([0, 0, 0], 1.7, 1.7, pbr("#ffffff", 0.4, 0.05, painted("#3a4450", 512, 512, 1.5, (g) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { g.fillStyle = "rgba(150,170,190,.28)"; g.beginPath(); g.arc(x * 32 + 16, y * 32 + 16, 9, 0, 7); g.fill(); } })))).receiveShadow = true;
  const R = 0.33; { const s = new THREE.Shape(); s.moveTo(-0.85, -0.85); s.lineTo(0.85, -0.85); s.lineTo(0.85, 0.85); s.lineTo(-0.85, 0.85); s.lineTo(-0.85, -0.85); const h = new THREE.Path(); h.moveTo(HX - R, HZ - R); h.lineTo(HX - R, HZ + R); h.lineTo(HX + R, HZ + R); h.lineTo(HX + R, HZ - R); h.lineTo(HX - R, HZ - R); s.holes.push(h); const o = add(new THREE.ShapeGeometry(s), pbr("#8f9ca8", 0.35, 0.3), [0, CY, 0]); o.rotation.x = Math.PI / 2; } for (const [x, z, a, b] of [[HX, HZ - R, 2 * R + 0.06, 0.05], [HX, HZ + R, 2 * R + 0.06, 0.05], [HX - R, HZ, 0.05, 2 * R], [HX + R, HZ, 0.05, 2 * R]]) soft([x, CY - 0.005, z], [a, 0.05, b], 0.012, steel); const lid = soft([HX, CY + 0.035, HZ], [2 * R + 0.02, 0.03, 2 * R + 0.02], 0.01, pbr("#ffffff", 0.4, 0.3, painted("#b0453a", 256, 256, 1.4, (g) => { g.fillStyle = "#ffe9a8"; g.textAlign = "center"; g.font = "bold 46px Arial"; g.fillText("HATCH", 128, 142); })));
  const lamps = [[0.52, -0.5], [0.52, 0.45]].map(([x, z]) => { const m = glow("#f4fbff", 1.6), o = soft([x, CY - 0.012, z], [0.34, 0.02, 0.34], 0.02, m); o.castShadow = false; const h = halo("#dcecff", 1, 0.9, 0.35); h.position.set(x, CY - 0.06, z); root.add(h); return { m, h }; });
  // --- above the hatch: shaft wall, ropes, a red work lamp
  const shaft = toon("#ffffff", painted("#4a3a40", 512, 512, 2)); for (const [x, z, ry] of [[HX, HZ + 0.8, Math.PI], [HX - 0.8, HZ, Math.PI / 2], [HX + 0.8, HZ, -Math.PI / 2], [HX, HZ - 0.8, 0]] as const) sheet([x, CY + 1.4, z], 1.6, 2.7, shaft, ry); for (const x of [-0.12, 0.02, 0.16]) cyl([HX + x, CY + 1.5, HZ + 0.5], 0.014, 2.9, steel); const sl = light0("#ff3a28", 0, 3, [HX, CY + 0.9, HZ - 0.3]); function light0(c: string, k: number, d: number, p: V) { const l = new THREE.PointLight(c, k, d, 1.1); l.position.set(...p); root.add(l); return l; }
  // --- doors, floor display, button panel, stop button
  const front: THREE.Object3D[] = []; const dr = pbr("#ffffff", 0.3, 0.4, painted("#a4b0ba", 256, 512, 1.5)); for (const s of [-1, 1]) front.push(sheet([s * 0.29, 1.02, -0.845], 0.575, 2.04, dr)); for (const [x, w2] of [[-0.72, 0.27], [0.72, 0.27]]) sheet([x, 1.16, -0.843], w2, 2.32, panel); sheet([0, 2.19, -0.843], 1.2, 0.27, panel); const gapM = glow("#ff2a1c", 1.4), gap = sheet([0, 1.02, -0.84], 0.016, 2.04, gapM); gap.layers.set(NOINK); const gapH = halo("#ff2a1c", 1, 1.1, 0.4); gapH.position.set(0, 0.9, -0.78); root.add(gapH);
  const dc = document.createElement("canvas"); dc.width = 420; dc.height = 180; const dg = dc.getContext("2d")!, dT = new THREE.CanvasTexture(dc); dT.colorSpace = THREE.SRGBColorSpace; front.push(soft([0, 2.12, -0.85], [0.5, 0.23, 0.04], 0.015, dark)); const dm = glow("#ffffff", 1.1); dm.map = dT; front.push(sheet([0, 2.12, -0.826], 0.44, 0.188, dm));
  soft([0.69, 1.25, -0.845], [0.2, 0.6, 0.03], 0.012, pbr("#c4ced8", 0.25, 0.5)); const ring = new THREE.TorusGeometry(0.03, 0.006, 8, 24); for (const [k, n] of ["5", "4", "3", "2", "1", "G"].entries()) { const x = 0.655 + (k % 2) * 0.075, y = 1.47 - Math.floor(k / 2) * 0.085; const o = cyl([x, y, -0.826], 0.027, 0.012, toon("#f0e6c4")); o.rotation.x = Math.PI / 2; add(ring, steel, [x, y, -0.824]); sheet([x, y, -0.8185], 0.036, 0.036, new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: tex(64, 64, (g) => { g.fillStyle = "#1c1d26"; g.textAlign = "center"; g.font = "bold 52px Arial"; g.fillText(n, 32, 50); }) })); } const stopM = toon("#e0281e"); const stop = cyl([0.69, 1.12, -0.815], 0.055, 0.04, stopM); stop.rotation.x = Math.PI / 2; add(new THREE.TorusGeometry(0.062, 0.01, 10, 30), brass, [0.69, 1.12, -0.826]); sheet([0.69, 1.02, -0.828], 0.13, 0.045, label(260, 90, "#a3222c", "#fff3d8", "STOP", 72));
  const skin = pbr("#b98263", 0.6), finger = new THREE.Group(); root.add(finger); { const a = add(new THREE.CapsuleGeometry(0.02, 0.12, 8, 16), skin, [0, 0, 0.09], finger); a.rotation.x = Math.PI / 2; const h = soft([0.02, -0.03, 0.2], [0.11, 0.1, 0.13], 0.035, skin, finger); void h; for (let i = 0; i < 3; i++) { const o = add(new THREE.CapsuleGeometry(0.018, 0.04, 6, 12), skin, [0.012 + i * 0.03, -0.062, 0.14], finger); o.rotation.x = Math.PI / 2; } const c = cyl([0.03, -0.05, 0.36], 0.062, 0.24, toon("#2f7fb8"), finger); c.rotation.x = Math.PI / 2; }
  // --- drips: from the hatch to the floor, a pool, a trail to the bag
  const blood = pbr("#8a0e1a", 0.1, 0.1), blob = (r: number, k: number) => { const s = new THREE.Shape(); for (let i = 0; i <= 28; i++) { const a = (i / 28) * Math.PI * 2, q = r * (0.8 + 0.2 * Math.sin(a * 3 + k) + 0.12 * Math.sin(a * 5 + 1)); if (i) s.lineTo(Math.cos(a) * q * 1.3, Math.sin(a) * q); else s.moveTo(Math.cos(a) * q * 1.3, Math.sin(a) * q); } return new THREE.ShapeGeometry(s); }; const pool = flatY(add(blob(0.24, 1.3), blood, [HX, 0.012, HZ - 0.12])); const drops = [0, 1, 2, 3, 4].map((i) => { const o = add(new THREE.SphereGeometry(0.018, 12, 10), blood, [0, 0, 0]); o.scale.y = 1.8; return { o, i }; }), run = [-0.2, -0.06, 0.09, 0.2].map((x, i) => soft([HX + x, CY - 0.05 - 0.02 * (i % 3), HZ - R + 0.005], [0.018, 0.09 + 0.04 * (i % 3), 0.012], 0.005, blood)); void run;
  const L0 = <L extends THREE.Light>(l: L, p: V) => { l.position.set(...p); root.add(l); return l; };
  const hemi = L0(new THREE.HemisphereLight("#e4f0ff", "#5a5a66", 1.0), [0, 5, 0]), top = L0(new THREE.PointLight("#eaf4ff", 5, 4, 1.2), [0.4, 2.1, -0.2]), redL = L0(new THREE.PointLight("#ff2a1c", 0, 3, 1.2), [0, 1.2, -0.5]), key = L0(new THREE.PointLight("#fff0dc", 1.2, 3, 1.4), [0, 1.4, 0]);
  const bagL = L0(new THREE.PointLight("#ffe6c8", 0, 2.2, 1.1), [-0.2, 0.8, -0.1]);
  return { root, update: (t: number) => {
    let i = 0; while (i + 1 < shots.length && t >= shots[i + 1].t) i++; const s = shots[i], u1 = i + 1 < shots.length ? shots[i + 1].t : 99, pos = s.a.map((v, k) => v + (s.b[k] - v) * clamp((t - s.t) / (u1 - s.t))), hook = t < T[1], fin = t >= LUNGE;
    const op = fin ? 1 : hook ? 0.35 + 0.25 * ease((t - ROOF) / 0.5) : t >= MOVES ? 0.5 + 0.35 * ease((t - MOVES) / 0.4) : inR(t, [HATCH, DOORS]) ? 0.5 : t >= G5 ? 0.12 + 0.5 * ease((t - G5 - 0.2) / 0.7) : t >= RIGHT ? 0.12 : 0; lid.position.x = HX - 2 * R * op; lid.rotation.y = 0.05 * op; sl.intensity = 4 * op * (0.8 + 0.2 * Math.sin(t * 13));
    drops.forEach(({ o, i: k }) => { const v = (t * 1.35 + k * 0.23) % 1; o.visible = !(t >= HIT && t < T[1]); o.position.set(HX + [-0.2, 0.09, -0.06, 0.2, 0.02][k], CY - 0.1 - 2.2 * v * v, HZ - R + 0.02 + 0.04 * k); }); const pk = 0.5 + 0.5 * ease(t / 12); pool.scale.set(pk, pk, 1);
    const pr = ease((t - T[3] - 0.15) / 0.18) * (1 - ease((t - T[3] - 0.75) / 0.2)); finger.visible = inR(t, [T[3], KEEPS]); finger.position.set(0.69, 1.12, -0.63 - 0.15 * pr); stop.position.z = -0.815 - 0.018 * pr; stopM.color.set(pr > 0.8 ? "#ff6a50" : "#e0281e");
    { const g = dg, moving = t >= T[1], sec = t < T[3] ? 0 : t - T[3]; let f = "5"; if (t >= PAST) f = t < T[5] ? (t - PAST < 0.7 ? "B" : "-2") : "-" + Math.min(9, 2 + Math.floor((t - T[5]) / 1.6)); else if (t >= T[4]) f = "G"; else if (sec > 0) f = String(Math.max(1, 5 - Math.floor(sec * 1.5))); if (t >= DOORS && t < WAIT) f = t < DOORS + 0.8 ? "-8" : "-9"; g.fillStyle = "#12060a"; g.fillRect(0, 0, 420, 180); g.fillStyle = t >= T[4] ? "#ff2a1c" : "#ffb43a"; g.textAlign = "center"; g.font = "bold 150px Courier New"; g.fillText(t < T[3] && inR(t, [MID, ALONE]) ? "00:00".slice(0, 5) : f, t < T[3] && inR(t, [MID, ALONE]) ? 210 : 160, 140); if (!(t < T[3] && inR(t, [MID, ALONE])) && moving && Math.sin(t * 8) > -0.4) { g.beginPath(); g.moveTo(310, 60); g.lineTo(386, 60); g.lineTo(348, 126); g.fill(); } dT.needsUpdate = true; }
    const rd = t >= PAST ? 1 : 0; const inside = pos[2] > -0.84; front.forEach((o) => { o.visible = inside; }); gap.visible = gapH.visible = rd > 0 && inside; gapM.color.set("#ff2a1c").multiplyScalar(0.7 + 0.7 * Math.abs(Math.sin(t * 5))); gapH.material.opacity = 0.45 * rd; redL.intensity = rd * (1.2 + 0.6 * Math.sin(t * 5));
    const fl = Math.sin(t * 27) > 0.9 || (t >= T[4] && Math.sin(t * 41) > 0.75) ? 0.35 : 1, dim = t >= PAST ? 0.62 : 1, bolt = (t >= HIT && t < HIT + 0.08) || (t >= LUNGE && t < LUNGE + 0.08) ? 1 : 0; lamps.forEach(({ m, h }) => { m.color.set("#f4fbff").multiplyScalar(0.1 + 1.5 * dim * fl); h.material.opacity = 0.35 * dim * fl; }); hemi.intensity = 0.95 * dim * fl + 1.3 * bolt + (fin ? 0.45 : 0); top.intensity = 5 * dim * fl; bagL.intensity = inR(t, [G1, G2], [G2B, T[3]]) ? 1.9 : 0.6; key.position.set(pos[0] + 0.15, pos[1] + 0.2, pos[2]); key.intensity = (hook && t >= HIT ? 2.6 : fin ? 1.8 : 1.15) * fl;
  } };
};
// 27 Dec re-cut: the scene below still runs on the long version's timeline (lines_long.json); PLAY shows its shots under the new voice (lines.json)
const T2 = nl.map((l) => l.start), E2 = nl.map((l) => l.end), n = (i: number, k: string, q = 0) => (((nl as any)[i].w.filter((x: any) => x[0] === k)[q]?.[1] ?? T2[i]) as number) - 0.04;
const H2 = E2[0] + 0.05, PLAY: [number, number, number?][] = [[0, 0], [n(0, "roof"), ROOF], [H2, HIT], [T2[1], T[1]], [n(1, "came"), ALONE], [n(1, "but"), G1], [n(1, "bag"), T[2]], [T2[2], G2B], [n(2, "and"), G2],
  [T2[3], T[3]], [n(3, "keeps"), KEEPS], [n(3, "down"), G3], [T2[4], T[4]], [n(4, "past", 1), WAIT], [E2[4] - 0.6, G5B], [E2[4] + 0.75, T[6]], [T2[5], RIGHT], [n(5, "driving"), ROOF], [n(5, "and"), G5], [n(5, "humming"), T[5]],
  [T2[6], HATCH], [n(6, "b"), DOORS], [T2[7], T[7]], [n(7, "hatch"), MOVES], [n(7, "moved"), LUNGE]];
const cfg: Cfg = { dir: "lift2", names: ["face", "fing", "tbag", "l_reach", ...["look", "blink", "side", "stare", "sideL", "calm"].map((n) => `g_${n}`)], frames: LIFT2_FRAMES, shots, cards, build, dim: /peek/, play: PLAY, hit: H2, kick: n(7, "moved"), rim: ["#6b3510", "#1b3d78"], bg: "#0c1018", grade: { ky: [0, 0.09, 0.26, 0.56, 0.83, 0.95, 1], sat: [1.0, 1.14, 1.12] }, sway: (t) => (t > 3 ? 0.005 : 0.004), dust: "#e4ecf4" };
export const Lift2Short: React.FC = () => <CardShort cfg={cfg} />;
