// "The Voice Upstairs": your hall, thirteen stairs with a red runner, a tall gold mirror behind you (@hideorscream, 27 Dec). Shared engine: ../kit/Stage
import React from "react";
import * as THREE from "three";
import { CardShort, Card, Cfg, S, V, NOINK, ease, clamp, halo, painted, pbr, rnd, tex, toon, glow, Maps } from "../kit/Stage";
import { mk, planks, words } from "../kit/build";
import lines from "./lines.json";

const T = lines.map((l) => l.start), E = lines.map((l) => l.end), at = words(lines);
export const UPS_FRAMES = Math.round((lines[lines.length - 1].end + 0.9) * 30);
// beats shared with ups1/make.py
const HIT = E[0] + 0.1, S9 = at(5, "nine"), S12 = at(6, "twelve"), STOP = E[7] - 0.1, FOG = E[9] + 0.1, THIRT = at(10, "thirteen"), TURN = T[11], REV = E[12] + 0.15, SCREAM = at(13, "scream") - 0.05, HAND = at(14, "hand") - 0.1, LUNGE = E[14] + 0.05;
// stairs climb away from you (first riser z -1.0), you stand at z 1.2, the mirror hangs on the wall behind you (z 2.6)
const N = 13, RISE = 0.19, RUN = 0.27, SZ = -1.0, MZ = 2.6, STEP = (n: number): V => [0, (N - n + 1) * RISE, SZ - (N - n + 0.45) * RUN]; // n = 1 at the top, 13 = the lowest step
const st = (n: number, dy = 0, dz = 0): V => { const p = STEP(n); return [p[0], p[1] + dy, p[2] + dz]; };
const TOP: V = [0, 3.5, -4.9], ME: V = [0, 1.36, MZ + 0.35];
const LAND = [at(3, "creaks"), at(3, "another"), at(3, "another", 1), T[4] + 0.25, T[4] + 0.95, T[4] + 1.65, T[4] + 2.35, T[4] + 3.05, S9, at(6, "ten"), at(6, "eleven"), S12];
const cut = (n: number, dz = 1.0, dy = 1.3) => [st(n, dy, dz), st(n, dy * 0.8, dz * 0.85), st(n, 0.02, 0.05), st(n, 0.02, 0.03)] as [V, V, V, V];
const shots = [
  S(0, [0.1, 1.15, 1.3], [0.05, 1.3, 0.5], [0, 2.3, -3.6], [0, 2.9, -4.4], 54, [0, 2, -3], 1),
  S(at(0, "you") - 0.05, [0.12, 1.5, 0.75], [0.05, 1.5, 0.95], [0, 1.34, MZ], [0, 1.36, MZ], 48, ME, 5),
  S(HIT, [0, 3.2, -3.4], [0, 3.3, -3.75], [0, 3.72, -4.9], [0, 3.74, -4.9], 46, [0, 3.6, -4.9], 6),
  S(T[1], [0.35, 1.7, 2.3], [0.2, 1.6, 1.8], [0, 1.6, -3], [0, 1.6, -3], 60, [0, 1.4, -2], 1),
  S(at(1, "you're") - 0.05, [-0.3, 0.5, 0.6], [-0.15, 0.6, 0.2], [0, 1.0, -2.4], [0, 1.2, -2.6], 50, st(12), 3),
  S(at(1, "alone") - 0.65, [-0.35, 1.5, 0.75], [-0.1, 1.3, 0.55], [1.25, 1.1, -0.35], [1.22, 0.6, -0.35], 54, [1.2, 1, -0.35], 6),
  S(T[2], [0.4, 1.55, 0.1], [0.3, 1.5, 0.3], [0, 1.3, MZ], [0, 1.3, MZ], 56, [0, 1.3, MZ], 2),
  S(at(2, "never") - 0.05, [0.12, 1.46, 1.35], [0.05, 1.46, 1.5], [0, 1.42, MZ], [0, 1.43, MZ], 40, ME, 6),
  S(at(2, "wants") - 0.35, [0.1, 1.9, -1.6], [0.05, 2.2, -2.1], [0, 3.4, -4.9], [0, 3.55, -4.9], 44, [0, 3.4, -4.9], 4),
  S(T[3], ...cut(1), 44, st(1), 6), S(LAND[1] - 0.12, ...cut(2, 0.95, 1.2), 42, st(2), 6), S(LAND[2] - 0.12, ...cut(3, 0.9, 1.1), 40, st(3), 6),
  S(T[4], [0.45, 1.5, 0.1], [0.3, 1.45, -0.4], [0, 1.85, -3.3], [0, 1.5, -2.9], 50, st(6), 3),
  S(at(4, "counting") - 0.3, [-0.3, 2.6, -1.1], [-0.2, 2.2, -1.0], st(6, 0.05), st(8, 0.05), 46, st(8), 5),
  S(T[5], [0.1, 1.7, 1.7], [0.05, 1.65, 1.2], [0, 1.5, -3], [0, 1.4, -2.8], 58, [0, 1.3, -2], 1),
  S(S9 - 0.35, ...cut(9, 0.95, 1.2), 42, st(9), 6),
  S(T[6], ...cut(10, 0.95, 1.2), 42, st(10), 6), S(LAND[10] - 0.15, ...cut(11, 0.9, 1.05), 42, st(11), 6), S(S12 - 0.15, ...cut(12, 0.85, 0.95), 42, st(12), 7),
  S(T[7], [0.3, 1.35, 0.1], [0.12, 1.05, -0.15], st(12, 0.0, 0.1), st(12, 0.0, 0.16), 46, st(12), 6),
  S(T[8], [0, 1.35, 0.7], [0, 1.45, 0.4], st(12), [0, 3.3, -4.8], 50, [0, 1.8, -3], 2),
  S(at(8, "nobody") - 0.05, [0.05, 1.8, -1.2], [0, 2.1, -1.9], [0, 3.3, -4.9], [0, 3.4, -4.9], 46, [0, 3.4, -4.9], 4),
  S(T[9], [0, 1.45, 0.2], [0.05, 1.5, 1.7], [0, 1.4, -3], [0, 1.4, -3], 54, [0, 1.2, -2], 2),
  S(at(9, "mirror") - 0.55, [0.55, 1.6, 0.4], [0.45, 1.55, 0.6], [0, 1.35, MZ], [0, 1.35, MZ], 54, [0, 1.3, MZ], 3),
  S(T[10], [0, 1.52, 2.15], [0, 1.52, 1.95], [0, 1.15, -2], [0, 1.1, -2], 52, st(12), 4),
  S(at(10, "your") - 0.05, [0.22, 1.55, 1.5], [0.16, 1.54, 1.72], [0.02, 1.5, MZ], [0.02, 1.5, MZ], 36, [0, 1.5, MZ], 7),
  S(TURN, [0.1, 1.5, 1.05], [0.03, 1.48, 1.35], [0, 1.38, MZ], [0, 1.42, MZ], 46, ME, 5),
  S(at(11, "mouth") - 0.3, [0.02, 1.46, 1.95], [0.0, 1.46, 2.05], [0, 1.45, MZ], [0, 1.45, MZ], 34, ME, 7),
  S(T[12], [-0.14, 1.52, 1.2], [-0.05, 1.5, 1.45], [0, 1.4, MZ], [0, 1.42, MZ], 46, ME, 5),
  S(REV - 0.12, [0, 1.47, 1.7], [0, 1.47, 1.95], [0, 1.45, MZ], [0, 1.45, MZ], 38, ME, 7),
  S(T[13], [0.12, 1.5, 1.1], [0.05, 1.48, 1.3], [0, 1.36, MZ], [0, 1.38, MZ], 48, ME, 5),
  S(at(13, "face") - 0.2, [0, 1.48, 1.75], [0, 1.47, 1.92], [0, 1.44, MZ], [0, 1.44, MZ], 36, ME, 7),
  S(SCREAM, [0.05, 1.5, 0.9], [0.02, 1.48, 1.15], [0, 1.4, MZ], [0, 1.4, MZ], 48, ME, 4),
  S(T[14], [0, 1.52, 0.75], [0, 1.5, 0.95], [0, 1.58, MZ], [0, 1.56, MZ], 48, ME, 4),
];
const cards = (t: number): Record<string, Card> => {
  const b = (a: number, z: number) => t >= a && t < z, lg = ease((t - LUNGE) / 0.2), sh = b(0.7, at(0, "you") - 0.05) || b(HIT, T[1]) || b(at(2, "wants") - 0.35, T[3]);
  const talk = Math.sin(t * 17) + 0.6 * Math.sin(t * 29) > 0;
  const mt = t < REV ? "me_shut" : t < REV + 0.75 ? (talk ? "me_talk" : "me_shut") : t < SCREAM ? (talk ? "me_grin" : "me_talk") : t < T[14] ? "me_open" : t < LUNGE ? (talk ? "me_grin" : "me_open") : "me_open";
  const lean = t < REV ? 0 : 0.1 * ease((t - REV - 0.7) / 0.4) + (t >= T[14] ? 0.12 * ease((t - T[14]) / 1.2) : 0);
  return {
    me: { show: true, tex: mt, pos: [0.008 * Math.sin(t * 1.3), 0.05 + 0.004 * Math.sin(t * 2.2) - 0.06 * lg, MZ + 0.42 - lean - 0.3 * lg], h: 1.72 + 0.12 * lg, roll: t < REV + 0.7 ? 0 : 0.07 * Math.sin((t - REV) * 1.7) },
    shade: { show: sh, tex: "shade", pos: [0, t < HIT ? 2.47 - 1.1 * (1 - ease((t - 0.7) / 1.5)) : t < T[1] ? 2.47 : 2.47 - 0.9 * (1 - ease((t - at(2, "wants") + 0.2) / 0.8)), -4.9], h: 1.5, roll: 0.04 * Math.sin(t * 2) },
    reach: { show: t >= HAND, tex: "reach", pos: [0.2 - 0.04 * ease((t - HAND) / 0.6), 0.82 + 0.2 * ease((t - HAND) / 0.7) + 0.008 * Math.sin(t * 13), MZ - 0.02 - 0.62 * ease((t - HAND) / 0.7) - 0.12 * lg], h: 0.5, roll: 0.16 + 0.05 * Math.sin(t * 6) },
  };
};

const build = (maps: Maps) => {
  const root = new THREE.Group(), { add, box, soft, cyl, ball, sheet, light, group } = mk(root); void maps;
  // --- shell: deep teal damask, dark panelling, black and cream tiles
  const paper = toon("#ffffff", painted("#1f6a70", 512, 512, 1.5, (g) => { for (let y = 0; y < 512; y += 128) for (let x = (y / 128) % 2 ? 64 : 0; x < 576; x += 128) { g.strokeStyle = "rgba(232,190,96,.5)"; g.lineWidth = 6; g.beginPath(); g.moveTo(x, y + 8); g.bezierCurveTo(x + 52, y + 40, x + 30, y + 84, x, y + 116); g.bezierCurveTo(x - 30, y + 84, x - 52, y + 40, x, y + 8); g.stroke(); g.fillStyle = "rgba(232,190,96,.35)"; g.beginPath(); g.ellipse(x, y + 62, 13, 24, 0, 0, 7); g.fill(); } }, 3, 2)), wood = toon("#ffffff", planks("#5a3326", 3)), dark = toon("#ffffff", planks("#3c2420", 4, 2, 1));
  const tiles = toon("#ffffff", painted("#d9ccb0", 512, 512, 1.6, (g) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) if ((x + y) % 2) { g.fillStyle = "#2a2a3a"; g.fillRect(x * 64, y * 64, 64, 64); } }, 2, 2)); box([0, -0.05, 0.6], [4.4, 0.1, 4.4], tiles).castShadow = false;
  for (const s of [-1, 1]) { sheet([s * 1.55, 2.6, -1.3], 8.4, 5.4, paper, -s * Math.PI / 2); soft([s * 1.52, 0.5, 0.9], [0.06, 1.0, 3.6], 0.01, dark); soft([s * 1.5, 1.02, 0.9], [0.09, 0.07, 3.6], 0.01, wood); }
  box([0, 5.2, -1.3], [4, 0.1, 8.6], toon("#33262c")).castShadow = false;
  // --- the stairs
  const runner = toon("#ffffff", painted("#a3202c", 512, 256, 1.5, (g) => { for (const x of [18, 474]) { g.fillStyle = "rgba(240,200,110,.8)"; g.fillRect(x, 0, 20, 256); } g.strokeStyle = "rgba(240,200,110,.4)"; g.lineWidth = 6; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(100 + i * 100, 70); g.lineTo(140 + i * 100, 128); g.lineTo(100 + i * 100, 186); g.lineTo(60 + i * 100, 128); g.closePath(); g.stroke(); } })), brass = pbr("#d8a84a", 0.28, 0.6);
  const steps = Array.from({ length: N }, (_, i) => { const n = N - i, g = group([0, 0, 0]), p = STEP(n); box([0, p[1] - RISE / 2 - 0.02, p[2] - 0.0], [2.0, RISE, RUN], dark, g); soft([0, p[1] - 0.02, p[2] + 0.015], [2.02, 0.04, RUN + 0.03], 0.012, wood, g); soft([0, p[1] + 0.004, p[2] + 0.02], [1.12, 0.014, RUN + 0.02], 0.006, runner, g).castShadow = false; box([0, p[1] - RISE / 2 - 0.02, p[2] + RUN / 2 + 0.004], [1.12, RISE - 0.03, 0.012], runner, g); const rod = cyl([0, p[1] - RISE + 0.03, p[2] + RUN / 2 + 0.02], 0.009, 1.2, brass, g); rod.rotation.z = Math.PI / 2; g.userData.n = n; return g; });
  for (const s of [-1, 1]) { for (let i = 0; i < N; i++) { const p = STEP(N - i); for (const q of [-0.07, 0.07]) cyl([s * 0.86, p[1] + 0.38, p[2] + q], 0.018, 0.78, wood); } const L = Math.hypot(N * RISE, N * RUN), r = soft([s * 0.86, N * RISE / 2 + 0.92, SZ - N * RUN / 2], [0.08, 0.08, L + 0.1], 0.03, wood); r.rotation.x = Math.atan2(RISE, RUN); soft([s * 0.86, 0.55, SZ + 0.16], [0.14, 1.1, 0.14], 0.03, wood); ball([s * 0.86, 1.17, SZ + 0.16], 0.095, brass); }
  // --- the landing: a dark open doorway
  box([0, N * RISE - 0.05, -5.0], [3.2, 0.1, 1.1], wood); for (const s of [-1, 1]) { box([s * 1.1, 3.9, -5.4], [1.1, 3, 0.1], paper); soft([s * 0.55, 3.4, -5.33], [0.12, 1.95, 0.12], 0.02, wood); } box([0, 4.75, -5.4], [1.2, 1.0, 0.1], paper); soft([0, 4.36, -5.33], [1.24, 0.12, 0.12], 0.02, wood); box([0, 3.4, -5.6], [1.1, 2.0, 0.05], new THREE.MeshBasicMaterial({ color: "#05040c", fog: false })); const th = halo("#5a78c8", 1, 2.2, 0.35); th.position.set(0, 3.5, -5.2); root.add(th);
  for (const [s, y, z, c] of [[-1, 2.3, -1.6, "#c98a5a"], [-1, 2.9, -2.7, "#7a9a8a"], [1, 2.4, -2.0, "#a86a5a"], [1, 3.1, -3.1, "#c9a25a"]] as const) { soft([s * 1.51, y, z], [0.04, 0.6, 0.48], 0.01, brass); sheet([s * 1.485, y, z], 0.4, 0.52, toon("#ffffff", painted(c, 128, 160, 1.8, (g) => { g.fillStyle = "rgba(30,16,30,.85)"; g.beginPath(); g.ellipse(64, 62, 24, 30, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(64, 150, 50, 52, 0, 0, 7); g.fill(); })), -s * Math.PI / 2); }
  // --- one coat, one pair of shoes: you live alone
  soft([1.48, 1.62, -0.35], [0.05, 0.12, 0.8], 0.01, wood); for (const z of [-0.65, -0.35, -0.05]) cyl([1.42, 1.6, z], 0.012, 0.1, brass).rotation.z = Math.PI / 2; const coat = add(new THREE.LatheGeometry([[0.02, 0.72], [0.1, 0.7], [0.17, 0.6], [0.2, 0.3], [0.24, 0]].map(([x, y]) => new THREE.Vector2(x, y)), 20), toon("#ffffff", painted("#3f5f8a", 256, 256, 1.6, (g) => { for (let i = 0; i < 9; i++) { g.fillStyle = "rgba(8,10,30,.35)"; g.fillRect(i * 30, 0, 8, 256); } })), [1.36, 0.88, -0.35]); coat.scale.x = 0.55; for (const z of [-0.45, -0.28]) { soft([1.25, 0.05, z], [0.27, 0.09, 0.1], 0.035, toon("#c8503a")); soft([1.34, 0.1, z], [0.1, 0.1, 0.095], 0.03, toon("#c8503a")); soft([1.24, 0.012, z], [0.29, 0.024, 0.11], 0.01, toon("#efe6d0")); }
  const tb = soft([-1.32, 0.72, 0.5], [0.34, 0.05, 0.8], 0.015, wood); void tb; for (const z of [0.2, 0.8]) for (const x of [-1.44, -1.2]) cyl([x, 0.35, z], 0.022, 0.7, wood); cyl([-1.32, 0.84, 0.35], 0.055, 0.2, toon("#c8503a"), root, 0.04); for (let i = 0; i < 6; i++) cyl([-1.32 + 0.05 * Math.cos(i), 1.05, 0.35 + 0.05 * Math.sin(i)], 0.007, 0.3, toon("#4f7a45")).rotation.z = 0.25 * Math.cos(i); for (let i = 0; i < 6; i++) ball([-1.32 + 0.1 * Math.cos(i), 1.2 + 0.02 * (i % 3), 0.35 + 0.1 * Math.sin(i)], 0.036, toon("#f0d9b0"));
  // --- the mirror wall behind you: a hole in the wall, the "reflection" lives behind it
  const mw = new THREE.Shape(); mw.moveTo(-1.6, 0); mw.lineTo(1.6, 0); mw.lineTo(1.6, 5.2); mw.lineTo(-1.6, 5.2); mw.lineTo(-1.6, 0); const arch = (w: number, y0: number, y1: number) => { const h = new THREE.Path(); h.moveTo(-w, y0); h.lineTo(w, y0); h.lineTo(w, y1); h.quadraticCurveTo(w, y1 + 0.32, 0, y1 + 0.36); h.quadraticCurveTo(-w, y1 + 0.32, -w, y1); h.lineTo(-w, y0); return h; }; mw.holes.push(arch(0.52, 0.42, 1.72)); const wg = new THREE.ShapeGeometry(mw, 24); wg.rotateY(Math.PI); { const uv = wg.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 2.4, uv.getY(i) / 2.4); } const wm = paper.clone() as THREE.MeshToonMaterial; add(wg, wm, [0, 0, MZ]).castShadow = false; soft([0, 0.2, MZ - 0.03], [3.1, 0.4, 0.06], 0.01, dark);
  const fs = new THREE.Shape(); const ou = arch(0.64, 0.3, 1.78); fs.curves = ou.curves; fs.holes.push(arch(0.52, 0.42, 1.72)); const fg = new THREE.ExtrudeGeometry(fs, { depth: 0.07, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 4, curveSegments: 24 }); add(fg, brass, [0, 0, MZ - 0.1]); for (let i = 0; i < 9; i++) { const a = Math.PI * (0.1 + i * 0.1), o = ball([0.6 * Math.cos(a), 1.82 + 0.33 * Math.sin(a), MZ - 0.07], 0.05 + 0.02 * (i % 2), brass); o.scale.z = 0.6; } ball([0, 2.24, MZ - 0.08], 0.1, brass);
  const back = sheet([0, 1.3, MZ + 1.5], 2.6, 3.0, new THREE.MeshBasicMaterial({ fog: false, map: tex(520, 600, (g) => { const q = g.createLinearGradient(0, 0, 0, 600); q.addColorStop(0, "#0b1c2c"); q.addColorStop(0.55, "#1c4a58"); q.addColorStop(1, "#122a34"); g.fillStyle = q; g.fillRect(0, 0, 520, 600); for (let i = 0; i < 13; i++) { const w = 150 - i * 6, y = 520 - i * 30; g.fillStyle = i % 2 ? "#3a2024" : "#4a282a"; g.fillRect(260 - w, y - 30, 2 * w, 30); g.fillStyle = i % 2 ? "#6e1a26" : "#84202c"; g.fillRect(260 - w * 0.56, y - 30, 1.12 * w, 30); } g.fillStyle = "#04060c"; g.fillRect(222, 40, 76, 100); }) }), Math.PI); void back; for (const s of [-1, 1]) sheet([s * 0.95, 1.3, MZ + 0.8], 1.6, 3, toon("#17424c"), -s * Math.PI / 2); box([0, 0.0, MZ + 0.8], [2, 0.05, 1.6], tiles);
  const gl = sheet([0, 1.25, MZ - 0.005], 1.06, 1.72, new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, map: tex(256, 420, (g) => { g.fillStyle = "rgba(170,220,235,.07)"; g.fillRect(0, 0, 256, 420); g.fillStyle = "rgba(235,250,255,.13)"; for (const [x, w] of [[30, 34], [84, 12], [176, 20]]) { g.beginPath(); g.moveTo(x + 70, 0); g.lineTo(x + 70 + w, 0); g.lineTo(x + w - 40, 420); g.lineTo(x - 40, 420); g.fill(); } }) }), Math.PI); gl.layers.set(NOINK); gl.renderOrder = 5;
  const fogT = (n: boolean) => tex(512, 440, (g) => { const q = g.createRadialGradient(256, 220, 20, 256, 220, 218); q.addColorStop(0, "rgba(225,242,250,.72)"); q.addColorStop(0.65, "rgba(215,236,246,.55)"); q.addColorStop(1, "rgba(215,236,246,0)"); g.fillStyle = q; g.fillRect(0, 0, 512, 440); if (n) { g.globalCompositeOperation = "destination-out"; g.lineCap = "round"; g.lineJoin = "round"; g.lineWidth = 30; g.beginPath(); g.moveTo(150, 150); g.lineTo(196, 112); g.lineTo(192, 318); g.moveTo(262, 134); g.bezierCurveTo(330, 84, 392, 150, 318, 206); g.bezierCurveTo(412, 224, 380, 338, 262, 302); g.stroke(); for (const [x, y, l] of [[192, 318, 60], [300, 316, 44], [350, 290, 70]]) { g.lineWidth = 9; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 2, y + l); g.stroke(); } } }), fog13 = fogT(true);
  const fog = sheet([0.05, 1.5, MZ - 0.012], 0.5, 0.42, new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, map: fogT(false) }), Math.PI); fog.layers.set(NOINK); fog.renderOrder = 6;
  const cracks = sheet([0.2, 0.98, MZ - 0.014], 0.7, 0.7, new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, map: tex(400, 400, (g) => { g.strokeStyle = "rgba(240,252,255,.95)"; for (let i = 0; i < 15; i++) { let a = (i / 15) * 6.28, x = 200, y = 200; g.lineWidth = 4; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) { a += rnd(-0.35, 0.35); x += Math.cos(a) * rnd(24, 44); y += Math.sin(a) * rnd(24, 44); g.lineTo(x, y); } g.stroke(); } g.lineWidth = 2; for (const r of [50, 92, 140]) { g.beginPath(); for (let i = 0; i <= 15; i++) { const a = (i / 15) * 6.28, q = r * rnd(0.85, 1.15); g.lineTo(200 + Math.cos(a) * q, 200 + Math.sin(a) * q); } g.stroke(); } }) }), Math.PI); cracks.layers.set(NOINK); cracks.renderOrder = 7;
  // --- wet footprints, one pair for each stair
  const foot = tex(256, 160, (g) => { for (const s of [0, 1]) { const x = 70 + s * 116; g.save(); g.translate(x, 84); g.scale(s ? -1 : 1, 1); g.fillStyle = "rgba(190,232,255,.95)"; g.beginPath(); g.moveTo(0, 74); g.bezierCurveTo(20, 74, 18, 48, 17, 28); g.bezierCurveTo(16, 8, 27, -4, 25, -22); g.bezierCurveTo(22, -44, -20, -46, -23, -24); g.bezierCurveTo(-25, -4, -7, 8, -9, 32); g.bezierCurveTo(-16, 54, -18, 74, 0, 74); g.fill(); [[-18, -52, 8], [-5, -58, 6], [6, -56, 5.5], [16, -51, 5], [24, -43, 4.5]].forEach(([a, b, r]) => { g.beginPath(); g.ellipse(-a, b, r * 1.05, r * 1.3, 0, 0, 7); g.fill(); }); g.restore(); } });
  const prints = LAND.map((w, i) => { const p = STEP(i + 1), o = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.25), new THREE.MeshBasicMaterial({ map: foot, transparent: true, depthWrite: false, fog: false })); o.rotation.set(-Math.PI / 2, 0, Math.PI); o.position.set(0.02 * Math.sin(i * 5), p[1] + 0.014, p[2] + 0.02); o.layers.set(NOINK); o.renderOrder = 3; root.add(o); o.userData.w = w; return o; });
  // --- light
  const lampG = group([-1.42, 1.95, 0.0]); cyl([0, 0, 0], 0.05, 0.02, brass, lampG).rotation.z = Math.PI / 2; const shadeM = glow("#ffd08a", 1.0); cyl([0.12, 0.08, 0], 0.13, 0.2, shadeM, lampG, 0.08); const lh = halo("#ffb860", 1, 1.8, 0.5); lh.position.set(-1.25, 2.02, 0.05); root.add(lh);
  const hemi = light(new THREE.HemisphereLight("#c0dcf0", "#5a2c38", 1.0), [0, 6, 0]), lamp = light(new THREE.PointLight("#ffbe78", 8, 6, 1.2), [-0.9, 2.0, 0.1]), top = light(new THREE.PointLight("#7aa0ff", 5, 5, 1.2), [0, 4.2, -4.4]), mid = light(new THREE.PointLight("#ffd8b0", 2.4, 4, 1.2), [0.3, 2.6, -1.6]), mir = light(new THREE.PointLight("#ffe6c8", 2.4, 2.6, 1.1), [0.25, 1.9, 1.7]), inn = light(new THREE.PointLight("#bfe8ff", 1.1, 2, 1.2), [-0.5, 1.9, MZ + 0.5]);
  return { root, update: (t: number) => {
    const dead = t >= STOP, fl = !dead && t > S9 ? (Math.sin(t * 43) > 0.6 ? 0.45 : 1) : 1; lamp.intensity = dead ? 1.6 : 13 * fl * (0.95 + 0.05 * Math.sin(t * 9)); lh.visible = !dead; shadeM.color.set("#ffd08a").multiplyScalar(dead ? 0.18 : fl); hemi.intensity = dead ? 0.85 : 1.05; mid.intensity = dead ? 2.6 : 5; top.intensity = dead ? 7 : 5; mir.intensity = dead ? 2.6 : 2.4; inn.intensity = t >= REV ? 2.2 : 1.1;
    steps.forEach((g) => { const n = g.userData.n as number, w = LAND[n - 1]; g.position.y = w !== undefined && t >= w ? -0.022 * Math.exp(-(t - w) * 3) * Math.cos((t - w) * 16) : 0; });
    prints.forEach((o) => { const k = t - o.userData.w; o.visible = k >= 0; (o.material as THREE.MeshBasicMaterial).opacity = clamp(k * 9) * (0.5 + 0.4 * Math.exp(-k * 0.35)); });
    const f = t >= FOG ? ease((t - FOG) / 0.9) * (t > TURN ? 1 - ease((t - TURN) / 0.8) : 1) : 0; fog.visible = f > 0.01; { const m = fog.material as THREE.MeshBasicMaterial; if (t >= THIRT && m.map !== fog13) { m.map = fog13; m.needsUpdate = true; } } fog.scale.setScalar(0.4 + 0.75 * f); (fog.material as THREE.MeshBasicMaterial).opacity = f * (0.8 + 0.2 * Math.sin(t * 5));
    cracks.visible = t >= HAND; cracks.scale.setScalar(0.4 + 0.75 * ease((t - HAND) / 0.18));
  } };
};
const cfg: Cfg = { dir: "ups1", names: ["me_shut", "me_talk", "me_grin", "me_open", "shade", "reach"], frames: UPS_FRAMES, shots, cards, build, dim: /none/, hit: HIT, kick: HAND, bg: "#081014", grade: { sat: [1.04, 1.08, 1.06] }, sway: () => 0.003, dust: "#d8ecff" };
export const UpsShort: React.FC = () => <CardShort cfg={cfg} />;
