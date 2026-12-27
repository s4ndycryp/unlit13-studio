// "The Breathing", told properly (27 Dec): it breaks in, you hide, the rule is tested, you fail, it tricks you. Set from breath1; new drawings: breath2/poses.py
import React from "react";
import * as THREE from "three";
import { CardShort, Card, Cfg, S, V, NOINK, ease, halo, painted, pbr, rnd, tex, toon, glow, Maps } from "../kit/Stage";
import { mk, words } from "../kit/build";
import lines from "./lines.json";

const T = lines.map((l) => l.start), E = lines.map((l) => l.end), at = words(lines);
export const BREATH2_FRAMES = Math.round((lines[lines.length - 1].end + 0.9) * 30);
// beats shared with breath2/make.py
const HIT = E[0] + 0.03, BRK = T[1] + 0.32, SO = at(1, "so") - 0.05, HID = at(1, "behind") - 0.05, HEAR = at(2, "but") - 0.05, RULE = at(2, "only") - 0.35, IN1 = T[3], YIN = at(3, "you") - 0.05, OUT1 = at(3, "it", 1) - 0.05, YOUT = at(3, "so") - 0.05;
const LONG = at(4, "waits") - 0.05, GASP = at(4, "gasp") - 0.12, NEAR = GASP + 0.6, KNOW = T[5] - 0.45, DOOR = at(5, "but") - 0.05, SHUT = at(5, "clicks"), GONE = at(5, "so") - 0.05, ABOVE = at(6, "and") - 0.05, SMELL = at(6, "it") - 0.05, REV = E[6] + 0.1;
const TRICK = at(7, "it", 1) - 0.05, WHY = at(7, "so") - 0.05, HIDE = T[8] - 0.05, PASS = at(8, "pass") - 0.05, SCREAM = at(8, "or") - 0.05, LUNGE = E[8] + 0.05;
// you stand in the bath (z 0.7); the curtain hangs at z -0.45; the room and its door are behind it (door z -3.2)
const CZ = -0.45, DZ = -3.2, HB: V = [0, 1.9, 1.0], C: V = [0, 1.5, CZ], ME: V = [0, 1.5, 0.7];
const shots = [
  S(0, [0.1, 1.5, 0.8], [0.02, 1.55, 0.45], [0, 1.45, -1], [0, 1.6, -1], 52, [0, 1.5, CZ], 3),
  S(0.62, [0.12, 1.52, -0.22], [0.05, 1.53, -0.08], [0, 1.46, 0.7], [0, 1.48, 0.7], 50, ME, 3),
  S(at(0, "something") - 0.05, [-0.12, 1.55, 0.45], [-0.04, 1.6, 0.3], [0.06, 1.62, -1], [0.05, 1.66, -1], 42, [0, 1.6, CZ], 4),
  S(HIT, [0, 1.5, -0.2], [0, 1.5, 0.0], [0, 1.6, 1], [0, 1.6, 1], 48, HB, 6),
  S(BRK, [0.25, 1.5, -0.9], [0.32, 1.52, -1.35], [0.4, 1.3, DZ], [0.42, 1.42, DZ], 52, [0.45, 1.4, DZ + 0.4], 4),
  S(SO, [0.55, 1.5, -2.7], [0.35, 1.5, -2.2], [0, 1.35, CZ], [0, 1.4, CZ], 50, [0, 1.4, CZ], 3),
  S(HID, [-0.16, 1.48, -0.3], [-0.08, 1.52, -0.18], [0, 1.44, 0.7], [0, 1.47, 0.7], 54, ME, 3),
  S(T[2], [0.0, 1.66, -2.15], [0.12, 1.7, -1.9], [0.22, 1.7, -1.05], [0.22, 1.72, -1.05], 40, [0.22, 1.7, -1.05], 5),
  S(HEAR, [0.75, 1.4, -2.75], [0.55, 1.45, -2.5], [0.02, 1.35, -0.8], [0.02, 1.42, -0.8], 50, [0.1, 1.5, -0.8], 2),
  S(RULE, [0.1, 1.55, 0.98], [0.04, 1.55, 0.82], [0, 1.32, -0.5], [0, 1.42, -0.5], 54, [0, 1.4, CZ], 3),
  S(IN1, [-0.25, 1.6, -2.2], [-0.05, 1.62, -1.85], [0.1, 1.6, -0.95], [0.1, 1.64, -0.95], 44, [0.1, 1.6, -0.95], 4),
  S(YIN, [0.1, 1.5, -0.12], [0.03, 1.52, 0.0], [0, 1.44, 0.7], [0, 1.46, 0.7], 48, ME, 4),
  S(OUT1, [-0.2, 1.52, 0.75], [-0.1, 1.55, 0.95], [0, 1.45, CZ], [0, 1.45, CZ], 48, C, 4),
  S(YOUT, [-0.1, 1.48, -0.12], [-0.03, 1.5, 0.0], [0, 1.43, 0.7], [0, 1.45, 0.7], 48, ME, 4),
  S(T[4] - 0.05, [-0.3, 1.5, -2.1], [-0.1, 1.62, -1.75], [0.2, 1.62, -1.05], [0.22, 1.68, -1.05], 42, [0.22, 1.68, -1.05], 4),
  S(LONG, [0.08, 1.52, -0.05], [0.0, 1.53, 0.16], [0, 1.5, 0.7], [0, 1.52, 0.7], 42, ME, 5),
  S(GASP, [0, 1.44, -0.2], [0, 1.46, 0.02], [0, 1.4, 0.7], [0, 1.42, 0.7], 52, ME, 4),
  S(NEAR, [0.05, 1.55, 0.7], [0, 1.6, 0.42], [0, 1.6, -1], [0, 1.66, -1], 46, C, 4),
  S(KNOW, [0.05, 1.62, -1.95], [0.02, 1.7, -1.5], [0.1, 1.66, -0.95], [0.1, 1.7, -0.95], 44, [0.1, 1.7, -0.95], 5),
  S(DOOR, [0.05, 1.6, -0.6], [0.2, 1.62, -1.1], [0.4, 1.55, DZ], [0.48, 1.6, DZ], 56, [0.45, 1.5, DZ], 3),
  S(GONE, [0.16, 1.5, -0.3], [0.06, 1.5, -0.14], [0, 1.45, 0.7], [0, 1.46, 0.7], 52, ME, 3),
  S(T[6], [-0.06, 1.5, -0.02], [0, 1.52, 0.08], [0, 1.46, 0.7], [0, 1.46, 0.7], 44, ME, 5),
  S(ABOVE, [0.3, 1.4, -2.75], [0.12, 1.62, -2.3], [0, 1.36, CZ], [0, 1.44, CZ], 46, [0, 1.5, CZ], 2),
  S(SMELL, [0, 1.42, -0.32], [0, 1.5, -0.3], [0, 1.55, 0.7], [0, 1.72, 0.7], 58, ME, 3),
  S(REV, [0, 1.5, -0.06], [0, 1.53, 0.12], [0, 1.78, 1], [0, 1.78, 1], 48, HB, 6),
  S(T[7], [0.14, 1.45, -0.32], [0.04, 1.5, -0.2], [0, 1.72, 1], [0, 1.76, 1], 60, HB, 4),
  S(TRICK, [0.04, 1.5, -0.2], [0.06, 1.58, -0.45], [0.06, 1.62, DZ], [0.08, 1.66, DZ], 62, [0.2, 1.7, -2.5], 2),
  S(WHY, [0.06, 1.42, -0.36], [0, 1.46, -0.24], [0, 1.6, 0.7], [0, 1.64, 0.7], 58, ME, 3),
  S(HIDE, [-0.12, 1.5, -0.1], [-0.03, 1.52, 0.06], [0, 1.5, 0.7], [0, 1.52, 0.7], 46, ME, 4),
  S(PASS, [0.08, 1.44, -0.36], [0, 1.5, -0.26], [0, 1.58, 0.7], [0, 1.62, 0.7], 58, ME, 3),
  S(SCREAM, [0, 1.5, -0.1], [0, 1.52, 0.05], [0, 1.92, 1], [0, 1.9, 1], 52, HB, 6),
  S(LUNGE + 0.02, [0, 1.5, -0.24], [0, 1.52, -0.14], [0, 1.98, 1], [0, 1.98, 1], 58, HB, 5),
];
// how far the curtain is pushed: + towards you (it breathes out), - away (it breathes in)
const puffAt = (t: number) => {
  const s = (a: number, d: number) => { const u = (t - a) / d; return u > 0 && u < 1 ? Math.sin(Math.PI * u) : 0; };
  if (t < T[3]) return 0.55 * Math.sin(t * 2.6);
  if (t < T[4]) return -1.35 * s(IN1 - 0.1, OUT1 - IN1) + 1.45 * s(OUT1 - 0.1, T[4] - OUT1 + 0.1);
  if (t < NEAR) return 0;
  if (t < DOOR) return 1.1 * ease((t - NEAR) / 0.3);
  return t < ABOVE ? 0.1 * Math.sin(t * 2) : 0.7 * Math.sin((t - ABOVE) * 3);
};
const isIn = (t: number, ...w: [number, number][]) => w.some(([a, z]) => t >= a && t < z);
// camera in the curtain looking at you; camera in the room with the light behind the curtain
const front = (t: number) => isIn(t, [0.62, at(0, "something") - 0.05], [HID, T[2]], [YIN, OUT1], [YOUT, T[4] - 0.05], [LONG, NEAR], [GONE, ABOVE], [SMELL, REV], [WHY, SCREAM]);
const outside = (t: number) => isIn(t, [SO, HID], [T[2], RULE], [IN1, YIN], [T[4] - 0.05, LONG], [KNOW, DOOR], [ABOVE, SMELL]);
const cards = (t: number): Record<string, Card> => {
  const b = (a: number, z: number) => t >= a && t < z, inh = puffAt(t), hit = b(HIT, BRK), jit = 0.004 * Math.sin(t * 29), come = ease((t - REV) / 0.25), lg = ease((t - LUNGE) / 0.2), dark = b(NEAR, KNOW);
  const over = hit || b(REV, TRICK) || t >= SCREAM, peek = b(SMELL, REV) || b(WHY, SCREAM), dn = b(SMELL, REV) ? ease((t - SMELL) / (REV - SMELL)) : 1;
  const mine = t < BRK || b(HID, T[2]) ? "y_held" : b(YIN, OUT1) ? "y_in" : b(YOUT, T[4]) || b(T[6], ABOVE) ? "y_out" : b(LONG, GASP) ? "y_heldup" : b(GASP, NEAR) ? "y_gasp" : b(GONE, T[6]) ? "y_in" : b(SMELL, REV) ? "y_up" : b(WHY, HIDE) ? "y_gasp" : b(HIDE, PASS) ? "y_held" : "y_heldup";
  const doorCr = b(BRK, SO), cr = doorCr || b(T[2], RULE) || b(IN1, YIN) || b(T[4] - 0.05, LONG) || b(KNOW, DOOR);
  return {
    sil: { show: (t < HIT && !front(t)) || b(RULE, IN1) || b(OUT1, YOUT) || dark, tex: t < BRK || dark ? "s_listen" : "s_stand", pos: [0.02 * Math.sin(t * 0.8), 0, t < HIT ? -2.1 + 1.45 * ease(t / 1.9) : dark ? -1.0 + 0.36 * ease((t - NEAR) / 0.25) : -0.95 - 0.02 * inh], h: 2.05 * (1 + 0.012 * inh), roll: 0.012 * Math.sin(t * 1.1) },
    cr: { show: cr, tex: doorCr ? "c_grin" : b(IN1, YIN) ? "c_open" : b(KNOW, DOOR) ? "c_grin" : "c_ear", pos: doorCr ? [0.45 + 0.03 * Math.sin(t * 5), 0.02, DZ - 0.25 + 0.75 * ease((t - BRK) / (SO - BRK))] : [(b(IN1, YIN) || b(KNOW, DOOR) ? 0.1 : 0.22) + jit * 0.5, 0.02, (b(IN1, YIN) || b(KNOW, DOOR) ? -0.95 : -1.05) - (b(KNOW, DOOR) ? 0.12 * ease((t - KNOW) / 0.3) : 0)], h: (doorCr ? 1.95 : 2.05) * (1 + 0.01 * inh), roll: doorCr ? 0.05 * Math.sin(t * 6) : b(HEAR, RULE) ? 0.05 * ease((t - HEAR) / 0.5) : 0.015 * Math.sin(t * 1.4) },
    sink: { show: true, tex: "sink", pos: [-1.15, 0, -2.45], h: 1.3 },
    hold: { show: b(RULE, IN1), tex: "y_hold", pos: [0, 0.93 + jit + 0.012 * inh, 0.35], h: 0.52 },
    mine: { show: front(t), tex: mine, pos: [jit * 0.6, 0.02 + (mine === "y_out" ? -0.012 : 0.008) * Math.sin(t * 2.2) + (b(GASP, NEAR) ? 0.03 * ease((t - GASP) / 0.12) : 0), 0.7], h: 1.88 },
    face: { show: over, tex: hit || t >= SCREAM ? "b_open" : "b_grin", pos: [jit, 2.74, 1.0 - 0.12 * (hit ? 1 : come) - 0.3 * lg], h: (hit ? 1.47 : 1.2 + 0.18 * come + (t >= SCREAM ? 0.08 : 0)) * (1 + 0.03 * lg), roll: Math.PI + 0.05 * Math.sin(t * 1.4) },
    peek: { show: peek, tex: b(SMELL, REV) ? "b_shut" : b(PASS, SCREAM) ? "b_open" : "b_grin", pos: [0.03 * Math.sin(t * 1.3), 3.32 - 0.38 * dn, 0.95], h: 1.0, roll: Math.PI + 0.06 * Math.sin(t * 1.7) },
    me: { show: b(SO, HID) || b(HEAR, RULE) || b(ABOVE, SMELL), tex: "you", pos: [(b(HEAR, RULE) ? -0.24 : 0) + 0.01 * Math.sin(t * 2), 0.12, CZ + 0.5], h: 1.62 },
    above: { show: b(ABOVE, SMELL), tex: "above", pos: [0.02 * Math.sin(t * 1.3), 1.14 - 0.12 * ease((t - ABOVE) / 1.2), CZ + 0.62], h: 1.75, roll: 0.04 * Math.sin(t * 1.6) },
    trick: { show: b(TRICK, WHY), tex: "trick", pos: [0.0, 1.58 + 0.01 * Math.sin(t * 3), DZ + 0.2], h: 1.24, roll: 0.02 * Math.sin(t * 2) },
    push: { show: b(DOOR, GONE), tex: "hang", pos: [0.66, 2.62 + 1.1 * ease((t - SHUT - 0.15) / 0.6), DZ + 0.34], h: 1.6, roll: Math.PI + 0.12 },
    h1: { show: (over && !hit) || peek, tex: "hang", pos: [-0.42 + 0.01 * Math.sin(t * 2.2), 2.75 + 0.02 * Math.sin(t * 1.7) + 0.5 * (1 - dn), 0.9], h: 1.85, roll: Math.PI - 0.1 },
    h2: { show: (over && !hit) || peek, tex: "hang", pos: [0.42 + 0.01 * Math.sin(t * 1.9), 2.75 + 0.02 * Math.sin(t * 1.5 + 1) + 0.5 * (1 - dn), 0.9], h: 1.85, roll: Math.PI + 0.1 },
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
  const drop = ball([-1.24, 1.0, -2.41], 0.013, pbr("#d8f2ff", 0.1, 0.1));
  soft([-1.15, 1.6, -3.12], [0.62, 0.72, 0.1], 0.02, frame); sheet([-1.15, 1.6, -3.06], 0.52, 0.62, new THREE.MeshBasicMaterial({ fog: false, map: tex(256, 300, (g) => { const q = g.createLinearGradient(0, 0, 256, 300); q.addColorStop(0, "#9cc6d2"); q.addColorStop(1, "#4f7f92"); g.fillStyle = q; g.fillRect(0, 0, 256, 300); g.fillStyle = "rgba(255,255,255,.3)"; g.beginPath(); g.moveTo(150, 0); g.lineTo(200, 0); g.lineTo(60, 300); g.lineTo(10, 300); g.fill(); }) }));
  soft([1.2, 0.22, -2.7], [0.36, 0.42, 0.5], 0.08, white); const seat = cyl([1.2, 0.45, -2.6], 0.21, 0.05, toon("#e2857a")); seat.scale.z = 1.2; soft([1.2, 0.72, -3.0], [0.42, 0.5, 0.2], 0.04, white);
  soft([-1.62, 1.75, -1.75], [0.06, 0.86, 0.92], 0.02, frame); sheet([-1.585, 1.75, -1.75], 0.76, 0.7, new THREE.MeshBasicMaterial({ fog: false, map: tex(256, 240, (g) => { const q = g.createLinearGradient(0, 0, 0, 240); q.addColorStop(0, "#1a3570"); q.addColorStop(1, "#5f92c8"); g.fillStyle = q; g.fillRect(0, 0, 256, 240); for (let i = 0; i < 90; i++) { g.strokeStyle = "rgba(210,235,255,.35)"; g.beginPath(); const x = rnd(0, 256), y = rnd(0, 240); g.moveTo(x, y); g.lineTo(x - 3, y + rnd(8, 26)); g.stroke(); } }) }), Math.PI / 2); soft([-1.56, 1.75, -1.75], [0.04, 0.72, 0.045], 0.01, frame); soft([-1.52, 1.72, -1.75], [0.05, 0.06, 0.16], 0.012, chrome); cyl([-1.49, 1.72, -1.72], 0.02, 0.1, chrome).rotation.z = Math.PI / 2; ball([-1.46, 1.72, -1.72], 0.028, pbr("#d8a84a", 0.3, 0.6));
  const mat = soft([0, 0.02, -1.15], [1.1, 0.035, 0.6], 0.015, toon("#ffffff", painted("#d8605a", 256, 160, 2))); mat.castShadow = false; for (const [x, z, r] of [[0.75, -1.3, 0.3], [0.95, -1.15, 0.5]] as const) { const o = soft([x, 0.05, z], [0.11, 0.07, 0.26], 0.03, toon("#5a6fb0")); o.rotation.y = r; }
  // --- the bath you stand in, water in the bottom, duck, shower pipe, rail
  const tub = toon("#e58fa8"); soft([0, 0.3, -0.36], [2.5, 0.6, 0.12], 0.05, tub); soft([0, 0.3, 1.2], [2.5, 0.6, 0.12], 0.05, tub); for (const s of [-1, 1]) soft([s * 1.2, 0.3, 0.42], [0.12, 0.6, 1.6], 0.05, tub); box([0, 0.06, 0.42], [2.4, 0.06, 1.5], toon("#f2c3cf")); const wat = sheet([0, 0.17, 0.42], 2.3, 1.45, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.62, fog: false, map: painted("#7fd0d8", 512, 320, 0.3, (g) => { for (let i = 0; i < 26; i++) { g.strokeStyle = "rgba(255,255,255,.4)"; g.lineWidth = 3; g.beginPath(); g.ellipse(rnd(0, 512), rnd(0, 320), rnd(14, 60), rnd(5, 18), 0, 0, 7); g.stroke(); } }) })); wat.rotation.set(-Math.PI / 2, 0, 0);
  const feet = sheet([0.01, 0.2, 0.3], 0.86, 0.86, new THREE.MeshLambertMaterial({ map: maps.feet, alphaTest: 0.4, emissive: "#ffffff", emissiveMap: maps.feet, emissiveIntensity: 0.25 })); feet.rotation.x = -Math.PI / 2; feet.layers.set(NOINK);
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
    const p = puffAt(t), P = cg.attributes.position, dark = t >= SHUT && !outside(t), fl = Math.sin(t * 39) * Math.sin(t * 5.3) > 0.72 ? 0.5 : 1, fr = front(t), deep = !fr && ((t >= REV && t < TRICK) || t >= SCREAM || (t >= HIT && t < BRK));
    for (let i = 0; i < P.count; i++) { const x = rest[i * 3], y = rest[i * 3 + 1], h = (0.975 - y) / 1.95, g = Math.exp(-((x * x) / 0.16 + (y - 0.3) ** 2 / 0.14)), all = 0.45 * h * (0.6 + 0.4 * Math.sin(x * 2 + t)), mouth = t < DOOR ? g : 0.55 * g + 0.6 * all; P.setZ(i, 0.06 * Math.sin(x * 24 + 0.5 * Math.sin(y * 3)) * (1 - 0.6 * g * Math.min(1, Math.abs(p))) + 0.02 * Math.sin(x * 51) + p * (0.24 * mouth + 0.1 * all)); }
    P.needsUpdate = true; cg.computeVertexNormals(); rings.forEach((o, i) => { o.rotation.z = 0.15 * p * Math.sin(i); });
    pit.visible = t >= SMELL || (t >= HIT && t < BRK); cur.visible = !(fr || deep) && !isIn(t, [BRK, SO], [DOOR, GONE], [TRICK, WHY]); feet.visible = !fr;
    const outv = outside(t); back.intensity = outv ? 9 : 0;
    tm.color.set("#fff6dc").multiplyScalar(dark ? 0.35 : 1.3 * fl); room.intensity = dark ? 3.4 : 6.2 * fl; th.visible = !dark; hemi.intensity = deep ? 0.38 : dark ? 0.42 : 0.5; bath.intensity = fr ? 3.4 : deep ? 1.5 : 1.7; low.intensity = fr ? 0.7 : deep ? 0.9 : 0; cm.opacity = 0.97;
    const op = t < BRK ? 0.06 : t < T[2] ? 1.35 * ease((t - BRK + 0.05) / 0.3) : t < SHUT ? 0.8 * (1 - ease((t - SHUT + 0.4) / 0.4)) : t >= TRICK && t < WHY ? 0.55 * (1 - ease((t - TRICK - 0.15) / 0.45)) : 0; door.rotation.y = op;
    const d = (t * (t < T[4] ? 0.9 : 0.55)) % 1; drop.visible = t < SHUT; drop.position.y = 1.025 - (d > 0.6 ? 0.12 * ((d - 0.6) / 0.4) ** 2 * 1 : 0); drop.scale.setScalar(Math.min(1, d * 2)); duck.position.y = 0.2 + 0.008 * Math.sin(t * 2.4); duck.rotation.z = 0.06 * Math.sin(t * 2);
  } };
};
const cfg: Cfg = { dir: "breath1", names: ["b_shut", "b_grin", "b_open", "s_stand", "s_listen", "above", "you", "hang", "y_hold", "sink", "feet", "y_held", "y_heldup", "y_in", "y_out", "y_gasp", "y_up", "c_ear", "c_open", "c_grin", "trick"], frames: BREATH2_FRAMES, shots, cards, build, dim: /none/, hit: HIT, kick: LUNGE, bg: "#0c0a16", rim: ["#6b3510", "#1b3d78"], grade: { ky: [0, 0.09, 0.26, 0.56, 0.83, 0.95, 1], sat: [1.0, 1.1, 1.06] }, sway: (t) => (t >= LONG && t < GASP ? 0.012 : 0.003), dust: "#fff6e0" };
export const Breath2Short: React.FC = () => <CardShort cfg={cfg} />;
