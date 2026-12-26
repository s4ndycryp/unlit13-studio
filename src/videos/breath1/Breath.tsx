// "The Breathing": you stand in the bath behind the shower curtain (@hideorscream, 27 Dec). Shared engine: ../kit/Stage
import React from "react";
import * as THREE from "three";
import { CardShort, Card, Cfg, S, V, NOINK, ease, halo, painted, pbr, rnd, tex, toon, glow, Maps } from "../kit/Stage";
import { mk, words } from "../kit/build";
import lines from "./lines.json";

const T = lines.map((l) => l.start), E = lines.map((l) => l.end), at = words(lines);
export const BREATH_FRAMES = Math.round((lines[lines.length - 1].end + 0.9) * 30);
// beats shared with breath1/make.py
const HIT = E[0] + 0.1, IN1 = T[3] + 0.15, OUT1 = T[4] + 0.15, STOP = at(7, "stops"), SHUT = at(7, "clicks"), GONE = STOP + 0.3, MOVE = T[9] - 0.25, UP = at(12, "what"), REV = E[12] + 0.15, SCREAM = at(13, "scream") - 0.05, SUCK = at(14, "breathed") - 0.1, LUNGE = E[14] + 0.05;
// you stand in the bath (z 0.55, eyes 1.5); the curtain hangs at z -0.45; the room and its door are behind it (door z -3.2); the thing hangs over your shoulder (z 1.0)
const CZ = -0.45, DZ = -3.2, HB: V = [0, 1.9, 1.0], C: V = [0, 1.5, CZ];
const I2 = [at(10, "in"), at(10, "out"), at(10, "in", 1), at(10, "out", 1)];
const shots = [
  S(0, [0.1, 1.5, 0.8], [0.02, 1.55, 0.45], [0, 1.45, -1], [0, 1.6, -1], 52, [0, 1.5, CZ], 3),
  S(at(0, "something") - 0.05, [-0.12, 1.55, 0.45], [-0.04, 1.6, 0.3], [0.06, 1.62, -1], [0.05, 1.66, -1], 42, [0, 1.6, CZ], 4),
  S(HIT, [0, 1.5, -0.2], [0, 1.5, 0.0], [0, 1.6, 1], [0, 1.6, 1], 48, HB, 6),
  S(T[1], [0.1, 1.85, -0.4], [0.05, 1.7, -0.75], [0.05, 0.85, DZ], [0.05, 0.9, DZ], 64, [0, 1, -2.6], 1),
  S(at(1, "at") - 0.05, [-0.15, 1.25, -1.6], [-0.4, 1.1, -1.8], [-1.15, 0.86, -2.35], [-1.15, 0.84, -2.35], 46, [-1.1, 0.9, -2.3], 6),
  S(at(1, "and") - 0.05, [0.3, 1.3, -1.35], [0.35, 1.25, -1.85], [0.45, 1.15, DZ], [0.45, 1.15, DZ], 46, [0.45, 1.1, DZ], 4),
  S(T[2], [0.1, 1.55, 0.95], [0.05, 1.5, 0.8], [0, 1.25, -1], [0, 1.25, -1], 52, [0, 1.2, 0.35], 4),
  S(at(2, "only") - 0.05, [0, 1.55, 0.6], [0, 1.6, 0.42], [0, 1.55, -1], [0, 1.6, -1], 46, [0, 1.5, CZ], 4),
  S(at(2, "listening") - 0.35, [-0.15, 1.6, 0.35], [-0.08, 1.64, 0.2], [0.1, 1.68, -1], [0.1, 1.68, -1], 42, [0.1, 1.6, CZ], 5),
  S(T[3], [0.3, 1.5, 0.35], [0.24, 1.5, 0.25], [0, 1.5, CZ], [0, 1.5, CZ], 44, C, 6),
  S(at(3, "so") - 0.05, [0, 1.6, 0.98], [0, 1.52, 0.88], [0, 1.15, -0.5], [0, 1.15, -0.5], 48, [0, 1.2, 0.35], 5),
  S(T[4], [-0.34, 1.52, 0.5], [-0.3, 1.52, 0.62], [0, 1.5, CZ], [0, 1.5, CZ], 44, C, 6),
  S(at(4, "so") - 0.05, [0.04, 1.52, 0.86], [0, 1.6, 0.98], [0, 1.15, -0.5], [0, 1.18, -0.5], 48, [0, 1.2, 0.35], 5),
  S(T[5], [-0.55, 1.12, -1.75], [-0.75, 1.05, -1.95], [-1.1, 0.95, -2.42], [-1.1, 0.93, -2.42], 38, [-1.08, 0.95, -2.35], 7),
  S(at(5, "ten") - 0.05, [0.1, 1.5, 0.9], [0.05, 1.52, 0.6], [0, 1.45, -1], [0, 1.5, -1], 50, [0, 1.5, CZ], 3),
  S(at(5, "twenty") - 0.05, [0.0, 1.45, 0.5], [0.0, 1.25, 0.45], [0.02, 0.2, 0.12], [0.02, 0.2, 0.12], 48, [0, 0.3, 0.15], 5),
  S(T[6], [0.05, 1.56, 0.92], [0, 1.46, 0.72], [0, 1.22, -0.5], [0, 1.22, -0.5], 48, [0, 1.2, 0.35], 6),
  S(T[7], [-0.08, 1.55, 0.7], [0.0, 1.55, 0.55], [0, 1.5, -1], [0.1, 1.5, -1], 48, [0, 1.5, CZ], 3),
  S(at(7, "door") - 0.05, [0.2, 1.35, -1.5], [0.35, 1.2, -2.0], [0.45, 1.15, DZ], [0.6, 1.05, DZ], 46, [0.5, 1.1, DZ], 5),
  S(E[7] + 0.05, [-0.75, 1.75, -0.75], [-0.6, 1.6, -1.1], [0.35, 0.85, DZ], [0.4, 0.95, DZ], 60, [0.3, 1, DZ], 2),
  S(T[8], [0.06, 1.56, 1.0], [0, 1.52, 0.9], [0, 1.18, -0.5], [0, 1.12, -0.5], 50, [0, 1.2, 0.35], 5),
  S(T[9], [0.5, 1.35, 0.55], [0.42, 1.38, 0.35], [-0.15, 1.4, CZ], [-0.1, 1.4, CZ], 50, C, 4),
  S(E[9] - 0.35, [0.25, 1.25, -2.75], [0.1, 1.45, -2.15], [0, 1.2, CZ], [0, 1.5, CZ], 54, [0, 1.4, CZ], 2),
  S(I2[0] - 0.05, [0.3, 1.9, 0.2], [0.26, 1.9, 0.12], [0, 1.95, CZ], [0, 1.95, CZ], 46, [0, 1.95, CZ], 6),
  S(I2[2] - 0.05, [-0.2, 1.5, -2.0], [-0.08, 1.62, -1.6], [0, 1.62, CZ], [0, 1.75, CZ], 50, [0, 1.6, CZ], 3),
  S(T[11], [-0.3, 1.5, -1.6], [-0.6, 1.6, -1.8], [-1.6, 1.75, -1.75], [-1.6, 1.75, -1.75], 42, [-1.55, 1.7, -1.75], 6),
  S(at(11, "door") - 0.2, [0.45, 1.15, -2.2], [0.6, 1.12, -2.5], [0.78, 1.08, DZ], [0.78, 1.08, DZ], 36, [0.8, 1.08, DZ], 7),
  S(T[12], [0.05, 1.5, 0.95], [0, 1.5, 0.75], [0, 1.4, -1], [0, 1.45, -1], 52, [0, 1.4, CZ], 2),
  S(UP - 0.05, [0, 1.5, 0.98], [0, 1.5, 0.9], [0, 1.35, -0.5], [0, 1.4, -0.5], 54, [0, 1.4, 0.3], 4),
  S(REV - 0.1, [0, 1.4, -0.25], [0, 1.45, -0.18], [0, 1.0, 1], [0, 1.72, 1], 52, HB, 4),
  S(REV + 0.75, [0, 1.5, -0.12], [0, 1.52, 0.02], [0, 1.76, 1], [0, 1.76, 1], 46, HB, 6),
  S(T[13], [0.14, 1.45, -0.25], [0.05, 1.47, -0.15], [0, 1.7, 1], [0, 1.7, 1], 52, HB, 5),
  S(at(13, "until") - 0.05, [0, 1.58, 0.98], [0, 1.5, 0.88], [0, 1.2, -0.5], [0, 1.2, -0.5], 48, [0, 1.2, 0.35], 5),
  S(SCREAM, [0, 1.5, -0.06], [0, 1.52, 0.1], [0, 1.98, 1], [0, 1.98, 1], 50, HB, 6),
  S(T[14], [0, 1.5, -0.3], [0, 1.52, -0.2], [0, 2.06, 1], [0, 2.06, 1], 58, HB, 5),
];
// how far the curtain is pushed: + towards you (it breathes out), - away (it breathes in)
const puffAt = (t: number) => {
  const s = (a: number, d: number) => { const u = (t - a) / d; return u > 0 && u < 1 ? Math.sin(Math.PI * u) : 0; };
  if (t < T[3]) return 0.55 * Math.sin(t * 2.6);
  if (t < T[5]) return -1.25 * s(IN1, T[4] - IN1 - 0.1) + 1.35 * s(OUT1, T[5] - OUT1);
  if (t < STOP) return 0.75 * Math.sin((t - T[5]) * 1.5);
  if (t < MOVE) return 0;
  if (t >= T[10] - 0.1 && t < T[11]) return -1.1 * (s(I2[0], 0.75) + s(I2[2], 0.75)) + 1.2 * (s(I2[1], 0.8) + s(I2[3], 0.9));
  if (t >= SUCK) return -1.6 * ease((t - SUCK) / 0.6);
  return 0.8 * Math.sin((t - MOVE) * 2.4);
};
const cards = (t: number): Record<string, Card> => {
  const b = (a: number, z: number) => t >= a && t < z, tk = 0.005 * Math.sin(t * 23), away = ease((t - GONE) / 0.9), lg = ease((t - LUNGE) / 0.2), hit = b(HIT, T[1]);
  const over = hit || t >= REV - 0.12, inh = puffAt(t), come = hit ? 1 : ease((t - REV - 0.75) / 0.25), low = hit ? 0.2 : 0.42 * (1 - ease((t - REV + 0.1) / 0.55)) * -1 + 0.12 * come + (t >= T[14] ? 0.1 * ease((t - T[14]) / 1) : 0);
  return {
    sil: { show: b(0, HIT) || b(T[2], GONE + 0.9), tex: t < T[1] || b(at(2, "listening") - 0.35, T[3]) || b(at(5, "ten") - 0.05, T[6]) ? "s_listen" : "s_stand", pos: [0.02 * Math.sin(t * 0.8) + 1.5 * away, 0.0, t < HIT ? -2.1 + 1.45 * ease(t / 1.9) : -1.0 - 0.02 * inh], h: 2.05 * (1 + 0.012 * inh), roll: 0.012 * Math.sin(t * 1.1) },
    door: { show: b(at(1, "and") - 0.05, T[2]), tex: "s_stand", pos: [0.45, 0, DZ - 0.25 + 0.2 * ease((t - at(1, "walked")) / 0.7)], h: 1.95, roll: 0.05 * Math.sin(t * 3) },
    hold: { show: b(T[2], at(2, "only") - 0.05) || b(at(3, "so") - 0.05, T[4]) || b(at(4, "so") - 0.05, T[5]) || b(T[6], T[7]) || b(T[8], T[9]) || b(UP - 0.05, REV - 0.1) || b(at(13, "until") - 0.05, SCREAM), tex: "y_hold", pos: [0, 0.93 + (t > T[8] && t < T[9] ? -0.1 * ease((t - T[8] - 0.5) / 0.8) : 0) + 0.004 * Math.sin(t * 27) + 0.012 * inh, 0.35], h: 0.52 },
    face: { show: over, tex: hit || t >= SUCK ? "b_open" : t < REV + 0.75 ? "b_shut" : t >= LUNGE ? "b_open" : "b_grin", pos: [tk, 2.74, 1.0 - 0.12 * come - 0.3 * lg], h: (1.27 + low) * (1 + 0.03 * lg), roll: Math.PI + 0.05 * Math.sin(t * 1.4) + (t >= T[14] ? 0.03 * ease((t - T[14]) / 0.5) : 0) },
    me: { show: b(E[9] - 0.35, I2[0] - 0.05) || b(I2[2] - 0.05, T[11]), tex: "you", pos: [0.01 * Math.sin(t * 2), 0.12, CZ + 0.5], h: 1.62 },
    above: { show: b(E[9] - 0.35, I2[0] - 0.05) || b(I2[2] - 0.05, T[11]), tex: "above", pos: [0.02 * Math.sin(t * 1.3), 1.02 - 0.12 * ease((t - E[9] + 0.35) / 2) + 0.015 * Math.sin(t * 2.4), CZ + 0.62], h: 1.75, roll: 0.04 * Math.sin(t * 1.6) },
    rail: { show: b(I2[0] - 0.05, I2[2] - 0.05), tex: "hang", pos: [0.1 + 0.01 * Math.sin(t * 3), 3.15 - 0.32 * ease((t - I2[0]) / 0.9) + 0.01 * Math.sin(t * 7), CZ + 0.12], h: 1.0, roll: Math.PI + 0.12 + 0.03 * Math.sin(t * 4) },
    h1: { show: b(UP + 0.1, REV - 0.1) || (over && !hit), tex: "hang", pos: [-0.42 + 0.01 * Math.sin(t * 2.2), (over ? 3.45 : 3.1) - 0.75 * ease((t - UP - 0.1) / 0.8) + 0.02 * Math.sin(t * 1.7), over ? 0.9 : 0.18], h: over ? 1.85 : 1.35, roll: Math.PI - 0.1 },
    h2: { show: b(UP + 0.4, REV - 0.1) || (over && !hit), tex: "hang", pos: [0.42 + 0.01 * Math.sin(t * 1.9), (over ? 3.45 : 3.1) - 0.7 * ease((t - UP - 0.4) / 0.8) + 0.02 * Math.sin(t * 1.5 + 1), over ? 0.9 : 0.18], h: over ? 1.85 : 1.35, roll: Math.PI + 0.1 },
  };
};

const build = (maps: Maps) => {
  const root = new THREE.Group(), { add, box, soft, cyl, ball, sheet, light, group } = mk(root); void maps;
  const tile = (c: string, line: string, n: number, rx: number, ry: number, k = 1.1) => painted(c, 512, 512, k, (g) => { const w = 512 / n; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { g.fillStyle = `rgba(${rnd(0, 1) > 0.5 ? "255,255,255" : "90,60,20"},${rnd(0.02, 0.13)})`; g.fillRect(x * w, y * w, w, w); g.fillStyle = "rgba(255,255,255,.3)"; g.fillRect(x * w + 5, y * w + 5, w - 14, 4); } g.fillStyle = line; for (let i = 0; i <= n; i++) { g.fillRect(i * w - 2, 0, 4, 512); g.fillRect(0, i * w - 2, 512, 4); } }, rx, ry);
  // --- shell: lemon tiles, white floor, plaster above
  const yel = toon("#ffffff", tile("#e8c65a", "#a8863a", 6, 4, 2)), flo = toon("#ffffff", tile("#d8dde2", "#8a95a2", 8, 2, 3)), plas = toon("#e2b8a0"), white = pbr("#f2f0ea", 0.3, 0), chrome = pbr("#d5dde6", 0.2, 0.75);
  box([0, -0.05, -1.0], [3.4, 0.1, 5], flo).castShadow = false; box([0, 2.65, -1.0], [3.4, 0.1, 5], plas).castShadow = false; for (const s of [-1, 1]) { sheet([s * 1.65, 0.95, -1], 5, 1.9, yel, -s * Math.PI / 2); sheet([s * 1.66, 2.25, -1], 5, 0.8, plas, -s * Math.PI / 2); soft([s * 1.63, 1.9, -1], [0.05, 0.06, 5], 0.01, toon("#3f8f9a")); }
  sheet([0, 1.3, 1.32], 3.4, 2.7, yel, Math.PI);
  for (const [x, w] of [[-0.85, 1.7], [1.27, 0.76]] as const) { box([x, 0.95, DZ - 0.05], [w, 1.9, 0.1], yel); box([x, 2.25, DZ - 0.05], [w, 0.8, 0.1], plas); soft([x, 1.9, DZ + 0.02], [w, 0.06, 0.05], 0.01, toon("#3f8f9a")); } box([0.45, 2.4, DZ - 0.05], [0.9, 0.5, 0.1], plas); box([0.45, 1.1, DZ - 0.6], [1.1, 2.2, 0.05], new THREE.MeshBasicMaterial({ color: "#4a6cae", fog: false })); const hh = halo("#8fb0ff", 1, 2.0, 0.5); hh.position.set(0.45, 1.3, DZ - 0.45); root.add(hh);
  // --- the door, hinged on the left
  const wood = toon("#ffffff", painted("#4fa39a", 256, 512, 1.6, (g) => { for (const y of [40, 280]) { g.strokeStyle = "rgba(10,40,44,.7)"; g.lineWidth = 8; g.strokeRect(40, y, 176, 190); } })), frame = toon("#efe6d8"); for (const s of [-1, 1]) soft([0.45 + s * 0.47, 1.07, DZ + 0.03], [0.09, 2.18, 0.12], 0.02, frame); soft([0.45, 2.16, DZ + 0.03], [1.03, 0.1, 0.12], 0.02, frame); const door = group([0.03, 0, DZ]); soft([0.42, 1.06, 0], [0.84, 2.1, 0.05], 0.01, wood, door); ball([0.74, 1.05, 0.06], 0.036, chrome, door); soft([0.76, 1.24, 0.04], [0.13, 0.05, 0.03], 0.01, chrome, door); soft([0.93, 1.24, DZ + 0.1], [0.08, 0.08, 0.04], 0.01, chrome);
  // --- basin with the tap, cabinet mirror, toilet, window with its latch, mat
  soft([-1.15, 0.8, -2.45], [0.66, 0.16, 0.46], 0.06, white); const bowl = cyl([-1.13, 0.885, -2.4], 0.2, 0.01, toon("#a9b8c4")); bowl.scale.z = 0.72; cyl([-1.15, 0.4, -2.5], 0.09, 0.8, white, root, 0.08); cyl([-1.15, 0.97, -2.6], 0.022, 0.2, chrome); const sp = cyl([-1.12, 1.05, -2.52], 0.018, 0.2, chrome); sp.rotation.x = Math.PI / 2; cyl([-1.12, 1.035, -2.43], 0.018, 0.05, chrome); for (const s of [-1, 1]) { cyl([-1.15 + s * 0.13, 0.94, -2.6], 0.018, 0.1, chrome); ball([-1.15 + s * 0.13, 1.0, -2.6], 0.03, toon(s < 0 ? "#d8483a" : "#3f7fd8")); } const drop = ball([-1.12, 1.0, -2.43], 0.013, pbr("#d8f2ff", 0.1, 0.1));
  soft([-1.15, 1.6, -3.12], [0.62, 0.72, 0.1], 0.02, frame); sheet([-1.15, 1.6, -3.06], 0.52, 0.62, new THREE.MeshBasicMaterial({ fog: false, map: tex(256, 300, (g) => { const q = g.createLinearGradient(0, 0, 256, 300); q.addColorStop(0, "#9cc6d2"); q.addColorStop(1, "#4f7f92"); g.fillStyle = q; g.fillRect(0, 0, 256, 300); g.fillStyle = "rgba(255,255,255,.3)"; g.beginPath(); g.moveTo(150, 0); g.lineTo(200, 0); g.lineTo(60, 300); g.lineTo(10, 300); g.fill(); }) })); for (const [x, c, h] of [[-1.36, "#e2703a", 0.12], [-0.92, "#5fae7a", 0.16]] as const) cyl([x, 0.88 + h / 2, -2.56], 0.035, h, toon(c));
  soft([1.2, 0.22, -2.7], [0.36, 0.42, 0.5], 0.08, white); const seat = cyl([1.2, 0.45, -2.6], 0.21, 0.05, toon("#e2857a")); seat.scale.z = 1.2; soft([1.2, 0.72, -3.0], [0.42, 0.5, 0.2], 0.04, white);
  soft([-1.62, 1.75, -1.75], [0.06, 0.86, 0.92], 0.02, frame); sheet([-1.585, 1.75, -1.75], 0.76, 0.7, new THREE.MeshBasicMaterial({ fog: false, map: tex(256, 240, (g) => { const q = g.createLinearGradient(0, 0, 0, 240); q.addColorStop(0, "#1a3570"); q.addColorStop(1, "#5f92c8"); g.fillStyle = q; g.fillRect(0, 0, 256, 240); for (let i = 0; i < 90; i++) { g.strokeStyle = "rgba(210,235,255,.35)"; g.beginPath(); const x = rnd(0, 256), y = rnd(0, 240); g.moveTo(x, y); g.lineTo(x - 3, y + rnd(8, 26)); g.stroke(); } }) }), Math.PI / 2); soft([-1.56, 1.75, -1.75], [0.04, 0.72, 0.045], 0.01, frame); soft([-1.52, 1.72, -1.75], [0.05, 0.06, 0.16], 0.012, chrome); cyl([-1.49, 1.72, -1.72], 0.02, 0.1, chrome).rotation.z = Math.PI / 2; ball([-1.46, 1.72, -1.72], 0.028, pbr("#d8a84a", 0.3, 0.6));
  const mat = soft([0, 0.02, -1.15], [1.1, 0.035, 0.6], 0.015, toon("#ffffff", painted("#d8605a", 256, 160, 2))); mat.castShadow = false; for (const [x, z, r] of [[0.75, -1.3, 0.3], [0.95, -1.15, 0.5]] as const) { const o = soft([x, 0.05, z], [0.11, 0.07, 0.26], 0.03, toon("#5a6fb0")); o.rotation.y = r; }
  // --- the bath you stand in, water in the bottom, duck, shower pipe, rail
  const tub = toon("#e58fa8"); soft([0, 0.3, -0.36], [2.5, 0.6, 0.12], 0.05, tub); soft([0, 0.3, 1.2], [2.5, 0.6, 0.12], 0.05, tub); for (const s of [-1, 1]) soft([s * 1.2, 0.3, 0.42], [0.12, 0.6, 1.6], 0.05, tub); box([0, 0.06, 0.42], [2.4, 0.06, 1.5], toon("#f2c3cf")); const wat = sheet([0, 0.17, 0.42], 2.3, 1.45, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.62, fog: false, map: painted("#7fd0d8", 512, 320, 0.3, (g) => { for (let i = 0; i < 26; i++) { g.strokeStyle = "rgba(255,255,255,.4)"; g.lineWidth = 3; g.beginPath(); g.ellipse(rnd(0, 512), rnd(0, 320), rnd(14, 60), rnd(5, 18), 0, 0, 7); g.stroke(); } }) })); wat.rotation.set(-Math.PI / 2, 0, 0);
  for (const s of [-1, 1]) { const f = soft([s * 0.13, 0.17, 0.3], [0.13, 0.12, 0.32], 0.05, toon("#d3a184")); f.rotation.y = -s * 0.12; for (let i = 0; i < 5; i++) ball([s * (0.09 + i * 0.024) , 0.18, 0.135 + Math.abs(i - 1) * 0.012], 0.021 - i * 0.002, toon("#d3a184")); cyl([s * 0.13, 0.42, 0.44], 0.075, 0.5, toon("#ffffff", painted("#e8edf2", 128, 128, 0.8, (g) => { g.fillStyle = "#5b86c4"; for (let x = 8; x < 128; x += 26) g.fillRect(x, 0, 9, 128); }))); }
  const duck = group([0.42, 0.2, 0.05]); const dy = toon("#ffd23f"); const bd = ball([0, 0.03, 0], 0.075, dy, duck); bd.scale.set(1.2, 0.8, 0.9); ball([-0.05, 0.12, 0], 0.05, dy, duck); add(new THREE.ConeGeometry(0.022, 0.05, 10), toon("#ff7a2a"), [-0.11, 0.115, 0], duck).rotation.z = Math.PI / 2; for (const s of [-1, 1]) ball([-0.075, 0.135, s * 0.03], 0.009, toon("#120a10"), duck);
  cyl([0.75, 1.4, 1.24], 0.018, 1.6, chrome); const arm = cyl([0.75, 2.2, 1.1], 0.016, 0.3, chrome); arm.rotation.x = Math.PI / 2; const hd = cyl([0.75, 2.16, 0.94], 0.1, 0.05, chrome, root, 0.05); hd.rotation.x = 0.3; const rail = cyl([0, 2.24, CZ], 0.017, 3.3, chrome); rail.rotation.z = Math.PI / 2; const rings = Array.from({ length: 13 }, (_, i) => { const o = add(new THREE.TorusGeometry(0.03, 0.006, 8, 18), chrome, [-1.32 + i * 0.22, 2.22, CZ]); o.rotation.y = Math.PI / 2; return o; });
  // --- the curtain
  const ct = tex(1536, 1024, (g) => { for (let x = 0; x < 1536; x += 2) { const w = (x / 1536 - 0.5) * 2.9, f = Math.sin(w * 24 + 0.9), sh = 0.5 + 0.5 * f, hi = Math.max(0, Math.sin(w * 24 + 2.1)) ** 6; g.fillStyle = `rgba(${26 + 60 * sh + 120 * hi},${62 + 84 * sh + 90 * hi},${78 + 84 * sh + 80 * hi},${0.9 - 0.42 * sh + 0.1 * hi})`; g.fillRect(x, 0, 2, 1024); } for (let i = 0; i < 18; i++) for (let j = 0; j < 13; j++) { g.fillStyle = "rgba(226,246,248,.6)"; g.beginPath(); g.ellipse(42 + i * 86, 70 + j * 78 + (i % 2) * 39, 11, 16, 0, 0, 7); g.fill(); } for (let i = 0; i < 200; i++) { g.fillStyle = "rgba(225,250,255,.5)"; g.beginPath(); g.ellipse(rnd(0, 1536), rnd(60, 1024), 2, rnd(3, 9), 0, 0, 7); g.fill(); } g.fillStyle = "rgba(200,232,238,.85)"; g.fillRect(0, 0, 1536, 30); });
  const cg = new THREE.PlaneGeometry(2.9, 1.95, 130, 44), cm = new THREE.MeshToonMaterial({ color: "#ffffff", map: ct, gradientMap: (toon("#fff") as THREE.MeshToonMaterial).gradientMap, transparent: true, opacity: 0.95, side: THREE.DoubleSide, depthWrite: false }), cur = add(cg, cm, [0, 1.22, CZ]); cur.castShadow = false; cur.renderOrder = 4; cur.layers.set(NOINK); const rest = (cg.attributes.position.array as Float32Array).slice();
  const pit = sheet([0, 2.592, 0.98], 1.7, 0.9, new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, map: tex(256, 160, (g) => { const q = g.createRadialGradient(128, 80, 8, 128, 80, 78); q.addColorStop(0, "rgba(6,3,14,1)"); q.addColorStop(0.72, "rgba(8,4,18,.96)"); q.addColorStop(1, "rgba(8,4,18,0)"); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = q; g.fillRect(0, 0, 256, 160); }) })); pit.rotation.x = Math.PI / 2; pit.layers.set(NOINK);
  // --- light: a buzzing tube over the basin, a soft one over the bath
  const tube = soft([-0.3, 2.56, -1.9], [1.1, 0.06, 0.12], 0.02, glow("#fff6dc", 1.4)); const tm = tube.material as THREE.MeshBasicMaterial, th = halo("#fff2d0", 1, 2.6, 0.35); th.position.set(-0.3, 2.5, -1.8); root.add(th);
  const hemi = light(new THREE.HemisphereLight("#fff0d8", "#5a4a78", 0.9), [0, 6, 0]), room = light(new THREE.PointLight("#fff0cc", 11, 6, 1.1), [-0.2, 2.3, -1.9]), bath = light(new THREE.PointLight("#bfe0ff", 2.4, 3.2, 1.2), [0.3, 2.1, 0.5]), low = light(new THREE.PointLight("#ffb0c8", 0, 2.4, 1.1), [0, 1.0, 0.2]);
  const back = light(new THREE.PointLight("#fff0c8", 0, 4, 1.0), [0, 1.7, 1.15]);
  return { root, update: (t: number) => {
    const p = puffAt(t), P = cg.attributes.position, dark = t >= SHUT, fl = Math.sin(t * 39) * Math.sin(t * 5.3) > 0.72 ? 0.5 : 1, deep = t >= REV - 0.12 || (t >= HIT && t < T[1]);
    for (let i = 0; i < P.count; i++) { const x = rest[i * 3], y = rest[i * 3 + 1], h = (0.975 - y) / 1.95, g = Math.exp(-((x * x) / 0.16 + (y - 0.3) ** 2 / 0.14)), all = 0.45 * h * (0.6 + 0.4 * Math.sin(x * 2 + t)), mouth = t < STOP ? g : 0.55 * g + 0.6 * all; P.setZ(i, 0.06 * Math.sin(x * 24 + 0.5 * Math.sin(y * 3)) * (1 - 0.6 * g * Math.min(1, Math.abs(p))) + 0.02 * Math.sin(x * 51) + p * (0.24 * mouth + 0.1 * all)); }
    P.needsUpdate = true; cg.computeVertexNormals(); rings.forEach((o, i) => { o.rotation.z = 0.15 * p * Math.sin(i); });
    pit.visible = t >= UP || (t >= HIT && t < T[1]);
    const outv = (t >= E[9] - 0.35 && t < I2[0] - 0.05) || (t >= I2[2] - 0.05 && t < T[11]); back.intensity = outv ? 9 : 0;
    tm.color.set("#fff6dc").multiplyScalar(dark ? 0.35 : 1.3 * fl); room.intensity = dark ? 3.4 : 6.2 * fl; th.visible = !dark; hemi.intensity = deep ? 0.38 : dark ? 0.42 : 0.5; bath.intensity = deep ? 1.5 : 1.7; low.intensity = deep ? 0.9 : 0; cm.opacity = 0.97;
    const op = t < at(1, "and") ? 0.06 : t < T[2] + 0.4 ? 1.15 * ease((t - at(1, "and")) / 0.8) : t < SHUT ? 0.75 * (1 - ease((t - SHUT + 0.45) / 0.45)) : 0; door.rotation.y = op;
    const d = (t * (t < T[5] ? 0.9 : 0.55)) % 1; drop.visible = t < SHUT; drop.position.y = 1.0 - (d > 0.6 ? 0.12 * ((d - 0.6) / 0.4) ** 2 * 1 : 0); drop.scale.setScalar(Math.min(1, d * 2)); duck.position.y = 0.2 + 0.008 * Math.sin(t * 2.4); duck.rotation.z = 0.06 * Math.sin(t * 2);
  } };
};
const cfg: Cfg = { dir: "breath1", names: ["b_shut", "b_grin", "b_open", "s_stand", "s_listen", "above", "you", "hang", "y_hold"], frames: BREATH_FRAMES, shots, cards, build, dim: /none/, hit: HIT, kick: LUNGE, bg: "#0c0a16", grade: { sat: [0.98, 1.02, 1.0] }, sway: (t) => (t >= T[6] && t < T[7] ? 0.012 : 0.003), dust: "#fff6e0" };
export const BreathShort: React.FC = () => <CardShort cfg={cfg} />;
