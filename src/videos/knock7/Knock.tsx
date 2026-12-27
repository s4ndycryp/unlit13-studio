// SEVEN KNOCKS, night one (7): he is already in your hall (@hideorscream, 28 Dec 18:30). Set: ../kit/hall14
import React from "react";
import * as THREE from "three";
import { CardShort, Card, Cfg, S, V, NOINK, ease, rnd, tex, Maps } from "../kit/Stage";
import { words } from "../kit/build";
import { hall14, knockAt, DZ, X0 } from "../kit/hall14";
import lines from "./lines.json";

const T = lines.map((l) => l.start), E = lines.map((l) => l.end), at = words(lines);
export const KNOCK7_FRAMES = Math.round((lines[lines.length - 1].end + 0.9) * 30);
// beats shared with knock7/make.py
const HIT = E[0] + 0.1, N1 = at(3, "one"), N2 = at(3, "two"), N3 = at(3, "three"), N4 = at(5, "four"), N5 = at(5, "five"), N6 = at(5, "six"), TURN = at(6, "turn"), SEEN = E[6] + 0.55, FLAP = at(9, "letterbox"), GONE = at(11, "gone"), NEAR = E[12] + 0.35, SCREAM = at(13, "scream") - 0.05, WAIT = E[14] + 0.1, LUNGE = E[15] + 0.05;
const KNOCKS = [0.0, 0.3, 0.6, 0.9, 1.2, 1.5, 1.8, N1, N2, N3, N4, N5, N6];
const LZ = -2.5, HEAD: V = [0, 2.1, LZ], PH: V = [0, 1.25, 0.95];
const shots = [
  S(0, [0.3, 1.5, -0.15], [0.2, 1.5, -0.4], [0.1, 1.5, -1.6], [0.08, 1.5, -1.6], 46, [0.1, 1.5, -1.5], 6),
  S(at(0, "inside") - 0.35, [0.02, 1.35, 0.7], [0.0, 1.4, 0.1], [0, 1.45, LZ], [0, 1.6, LZ], 50, HEAD, 4),
  S(HIT, [0, 1.62, -0.2], [0, 1.62, -0.45], [0, 1.6, -1.6], [0, 1.6, -1.6], 46, [0, 1.6, -1.5], 6),
  S(T[1], [0.35, 1.75, 0.75], [0.2, 1.65, 0.3], [0, 1.2, -4], [0, 1.2, -4], 58, [0, 1.1, -3], 1),
  S(at(1, "live") - 0.3, [0.15, 1.35, -2.2], [0.05, 1.3, -2.75], [0, 1.15, DZ], [0, 1.18, DZ], 46, [0, 1.2, DZ], 5),
  S(at(1, "locked") - 0.05, [0.12, 1.55, -3.1], [0.2, 1.5, -3.25], [0.38, 1.35, DZ], [0.4, 1.32, DZ], 40, [0.4, 1.35, DZ], 7),
  S(T[2], [0.1, 1.5, 1.9], [0.03, 1.48, 1.7], [0, 1.2, -2], [0, 1.2, -2], 54, [0, 1.1, 0.95], 3),
  S(at(2, "never") - 0.05, [-0.2, 1.2, -3.0], [-0.1, 1.12, -3.25], [0, 1.02, DZ], [0, 1.02, DZ], 40, [0, 1.02, DZ], 7),
  S(at(2, "last") - 0.05, [-0.35, 1.52, -0.4], [-0.3, 1.52, -0.55], [0.05, 1.5, -1.6], [0.05, 1.5, -1.6], 42, [0.1, 1.5, -1.5], 7),
  S(T[3], [0, 1.45, 1.8], [0, 1.42, 1.65], [0, 1.5, -2], [0, 1.55, -2], 52, [0, 1.5, -1.7], 2),
  S(N1 - 0.12, [0.35, 1.5, -0.25], [0.32, 1.5, -0.3], [0.08, 1.5, -1.6], [0.08, 1.5, -1.6], 44, [0.1, 1.5, -1.5], 7),
  S(N2 - 0.12, [0.3, 1.7, -1.4], [0.35, 1.7, -1.5], [1.17, 1.72, -2.7], [1.17, 1.72, -2.7], 40, [1.1, 1.72, -2.7], 6),
  S(N3 - 0.12, [0.05, 1.3, -1.9], [0.02, 1.25, -2.05], [0, 2.35, -3.2], [0, 2.35, -3.2], 50, [0, 2.4, -3.2], 6),
  S(T[4], [0.06, 1.5, 1.95], [0.02, 1.45, 1.75], [0, 1.28, 0.9], [0, 1.3, 0.9], 46, PH, 6),
  S(at(4, "street") - 0.05, [0.0, 1.42, 1.6], [0.0, 1.41, 1.5], [0, 1.38, 0.9], [0, 1.38, 0.9], 40, PH, 7),
  S(N4 - 0.15, [0.28, 1.45, -0.35], [0.24, 1.45, -0.42], [0.06, 1.48, -1.6], [0.06, 1.48, -1.6], 42, [0.1, 1.5, -1.5], 7),
  S(N5 - 0.12, [0.1, 1.42, 1.9], [0.08, 1.42, 1.85], [0, 1.15, -1], [0, 1.15, -1], 50, [0, 1.1, 0.95], 4),
  S(N6 - 0.12, [-0.25, 1.5, -0.55], [-0.22, 1.5, -0.62], [0.08, 1.5, -1.6], [0.08, 1.5, -1.6], 40, [0.1, 1.5, -1.5], 7),
  S(T[6], [-0.05, 1.48, 1.85], [0.0, 1.43, 1.65], [0, 1.32, 0.9], [0, 1.34, 0.9], 44, PH, 6),
  S(SEEN - 0.05, [0.0, 1.42, 1.5], [0.0, 1.42, 1.36], [0, 1.4, 0.9], [0, 1.4, 0.9], 40, PH, 7),
  S(T[7], [0, 1.4, 1.75], [0, 1.42, 1.3], [0, 1.45, LZ], [0, 1.5, LZ], 50, HEAD, 3),
  S(T[8], [0.15, 1.0, -0.9], [0.1, 1.35, -0.9], [0, 0.7, LZ], [0, 1.75, LZ], 48, [0, 1.5, LZ], 5),
  S(at(8, "old") - 0.1, [0.12, 1.7, -0.35], [0.05, 1.68, -0.6], [0, 1.62, -1.6], [0, 1.62, -1.6], 44, [0, 1.6, -1.6], 6),
  S(T[9], [0.1, 1.92, -0.85], [0.03, 1.9, -1.02], [0, 1.86, -1.6], [0, 1.86, -1.6], 36, [0, 1.86, -1.6], 7),
  S(FLAP - 0.05, [-0.12, 1.46, -0.8], [-0.05, 1.46, -0.95], [0, 1.45, -1.6], [0, 1.45, -1.6], 38, [0, 1.45, -1.6], 7),
  S(at(9, "number") - 0.15, [0.08, 1.62, -0.75], [0.02, 1.63, -1.0], [0, 1.63, -1.6], [0, 1.63, -1.6], 34, [0, 1.63, -1.6], 7),
  S(T[10], [X0 + 0.1, 1.55, 4.7], [X0, 1.6, 4.3], [X0, 1.65, 0], [X0, 1.65, 0], 52, [X0, 1.6, 0], 2),
  S(T[11], [X0 - 0.3, 1.7, 4.0], [X0 - 0.15, 1.75, 3.0], [X0, 1.9, 0], [X0, 2.1, 0], 48, [X0, 2.2, 0], 3),
  S(at(11, "door") - 0.3, [X0 + 0.5, 1.4, 3.0], [X0 + 0.3, 1.35, 2.3], [X0, 1.3, 0], [X0, 1.25, 0], 50, [X0, 1.2, 0], 4),
  S(at(11, "bricks") - 0.4, [X0 - 0.12, 1.35, 2.2], [X0 - 0.03, 1.3, 1.5], [X0, 1.27, 0], [X0, 1.27, 0], 46, [X0, 1.2, 0], 5),
  S(T[12], [0.05, 1.5, 1.95], [0.0, 1.46, 1.75], [0, 1.4, -2], [0, 1.45, -2], 52, HEAD, 3),
  S(NEAR - 0.05, [0, 1.55, 1.95], [0, 1.55, 1.8], [0, 1.52, 0.7], [0, 1.52, 0.7], 48, [0, 1.5, 0.7], 6),
  S(T[13], [0.04, 1.5, 2.0], [0, 1.46, 1.85], [0, 1.25, 0.7], [0, 1.25, 0.7], 50, [0, 1.1, 0.95], 5),
  S(at(13, "one") - 0.35, [0.3, 1.5, -0.3], [0.25, 1.5, -0.5], [0.08, 1.52, -1.6], [0.08, 1.52, -1.6], 42, [0.1, 1.5, -1.5], 7),
  S(SCREAM, [0, 1.52, 2.0], [0, 1.52, 1.8], [0, 1.45, 0.7], [0, 1.4, 0.7], 48, [0, 1.5, 0.7], 6),
  S(T[14], [0, 1.56, 2.3], [0, 1.56, 2.15], [0, 1.78, 0.7], [0, 1.78, 0.7], 54, [0, 1.5, 0.7], 5),
  S(T[15], [0.12, 1.56, 2.1], [0.04, 1.56, 1.95], [0, 1.8, 0.7], [0, 1.8, 0.7], 56, [0, 1.5, 0.7], 6),
  S(LUNGE - 0.03, [0, 1.56, 2.35], [0, 1.56, 2.25], [0, 1.82, 0.7], [0, 1.82, 0.7], 54, [0, 1.5, 0.7], 5),
];
const cards = (t: number): Record<string, Card> => {
  const b = (a: number, z: number) => t >= a && t < z, tk = 0.005 * Math.sin(t * 23), k = knockAt(t, KNOCKS), lg = ease((t - LUNGE) / 0.2), hit = b(HIT, T[1]);
  const fistOn = b(0, at(0, "inside") - 0.35) || b(at(2, "last") - 0.05, T[3]) || b(N1 - 0.12, N2 - 0.12) || b(N4 - 0.15, N5 - 0.12) || b(N6 - 0.12, T[6]) || b(at(13, "one") - 0.35, SCREAM), raised = b(at(2, "last") - 0.05, T[3]) || b(at(13, "one") - 0.35, SCREAM);
  const far = b(at(0, "inside") - 0.35, HIT) || b(T[7], at(8, "old") - 0.1) || b(T[12], NEAR - 0.05), close = hit || b(at(8, "old") - 0.1, T[10]) || t >= NEAR - 0.05 && !b(at(13, "one") - 0.35, SCREAM);
  const nearPos: V = t >= NEAR - 0.05 ? [0.012 * Math.sin(t * 1.1), 0.9 - 0.06 * lg, 0.7 + 0.32 * lg] : [0, 1.08, -1.6];
  return {
    man: { show: far, tex: t < HIT ? (t > at(0, "inside") ? "l_ajar" : "l_shut") : "l_shut", pos: [t >= T[12] ? 0 : 0.02 * Math.sin(t * 0.9), 0.0, t >= T[12] ? LZ + 1.0 * ease((t - T[12]) / (NEAR - T[12])) : LZ], h: 2.72, roll: 0.012 * Math.sin(t * 1.3) },
    head: { show: close, tex: hit || t >= LUNGE || b(SCREAM, T[14]) ? "h_open" : t < FLAP ? "h_shut" : b(FLAP, at(9, "number") - 0.15) ? (Math.sin(t * 7) > -0.3 ? "h_ajar" : "h_shut") : t >= NEAR ? (Math.sin(t * 5) > 0.2 ? "h_ajar" : "h_shut") : "h_shut", pos: nearPos, h: (t >= NEAR - 0.05 ? 1.1 : 1.05) * (1 + 0.1 * lg), roll: (t >= NEAR ? 0.05 * Math.sin(t * 1.5) : 0.02 * Math.sin(t * 1.2)) + (t >= T[14] ? 0.07 * ease((t - T[14]) / 0.6) : 0) },
    fist: { show: fistOn, tex: "fist", pos: [0.12 + (raised ? 0.02 * Math.sin(t * 9) : -0.05 * k), 1.02 + (raised ? 0.16 + 0.01 * Math.sin(t * 13) : 0.12 * (1 - k)), -1.5 + (raised ? 0.05 : 0.2 * k)], h: 0.9 * (1 + 0.1 * k), roll: 0.12 - 0.22 * k + (raised ? -0.2 : 0) },
    phone: { show: b(T[4], N4 - 0.15) || b(T[6], T[7]), tex: t < TURN + 0.25 ? "p_street" : t < SEEN ? (Math.sin(t * 40) > 0.4 && t < TURN + 0.55 ? "p_street" : "p_hall") : "p_him", pos: [tk * 0.4, 0.86 - 0.4 * (1 - ease((t - (t < T[6] ? T[4] : T[6])) / 0.3)) + tk, 0.95], h: 0.78, roll: 0.02 * Math.sin(t * 1.7) + (b(TURN, TURN + 0.5) ? 0.12 * Math.sin((t - TURN) * 6.28) : 0) },
    hold: { show: b(T[2], at(2, "never") - 0.05) || b(N5 - 0.12, N6 - 0.12) || b(T[13], at(13, "one") - 0.35), tex: "y_hold", pos: [0, 0.8 + 0.005 * Math.sin(t * 29) + 0.02 * k, 1.02], h: 0.54 },
  };
};
const build = (maps: Maps) => {
  const root = new THREE.Group(), H = hall14(root); void maps; const face = new THREE.PointLight("#ffdca8", 0, 2.6, 1.1); face.position.set(0.35, 1.95, -0.5); root.add(face);
  const chalk = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.5), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, fog: false, map: tex(620, 500, (g) => { g.strokeStyle = "rgba(245,242,232,.92)"; g.lineCap = "round"; g.lineJoin = "round"; for (const [w, d] of [[30, 0], [12, 9]] as const) { g.lineWidth = w; g.beginPath(); g.moveTo(120 + d, 150); g.lineTo(190 + d, 90 + d); g.lineTo(186 + d, 410); g.moveTo(420 + d, 90); g.lineTo(300 + d, 290); g.lineTo(520 + d, 284); g.moveTo(440 + d, 180); g.lineTo(436 + d, 416); g.stroke(); } g.globalCompositeOperation = "destination-out"; for (let i = 0; i < 1500; i++) { g.fillStyle = "rgba(0,0,0,.7)"; g.fillRect(rnd(0, 620), rnd(0, 500), rnd(1, 5), rnd(1, 4)); } }) })); chalk.position.set(X0, 1.28, 0.06); chalk.layers.set(NOINK); root.add(chalk);
  return { root, update: (t: number) => {
    const b = (a: number, z: number) => t >= a && t < z, k = knockAt(t, KNOCKS), hid = b(T[2], at(2, "never") - 0.05) || b(T[3], N1 - 0.12) || b(T[4], N4 - 0.15) || b(N5 - 0.12, N6 - 0.12) || b(T[6], T[8]) || b(T[12], at(13, "one") - 0.35) || t >= SCREAM;
    H.coats.visible = hid; H.coats.position.z = t >= NEAR - 0.05 ? 1.12 : 1.0; const open = t >= NEAR - 0.05 ? 0.12 * ease((t - NEAR) / 0.3) : t >= T[13] ? -0.1 : 0; H.cl.forEach((c, i) => { c.position.x = [-0.52, -0.86][i] - open + 0.01 * Math.sin(t * 2 + i); }); H.cr.forEach((c, i) => { c.position.x = [0.52, 0.86][i] + open - 0.01 * Math.sin(t * 2.2 + i); });
    const dim = t < HIT ? (Math.sin(t * 31) > 0.5 ? 0.4 : 0.9) : t >= SEEN ? 0.32 + 0.08 * Math.sin(t * 27) * (Math.sin(t * 3) > 0.6 ? 1 : 0) : t >= N1 ? (k > 0.5 ? 0.5 : 0.85) : 1; H.setLamp(dim); H.hemi.intensity = t >= SEEN ? 0.5 : 0.62; H.near.intensity = t >= NEAR - 0.05 ? 2.2 : 1.3;
    H.lampG.rotation.z = t >= N1 ? 0.12 * Math.sin((t - N1) * 5) * (0.4 + k) : 0.02 * Math.sin(t * 2); H.pics.forEach((g, i) => { g.rotation.x = 0.16 * k * (i % 2 ? 1 : -1) + (t > N2 ? 0.1 : 0); });
    H.door.position.z = DZ; chalk.visible = t >= at(11, "bricks") - 0.4; face.intensity = t >= NEAR - 0.05 ? 0.6 : b(HIT, T[1]) || b(at(8, "old") - 0.1, T[10]) ? 3.4 : 2.2; H.rainM.offset.y = (t * 2.2) % 1;
  } };
};
const cfg: Cfg = { dir: "knock", names: ["l_shut", "l_ajar", "l_open", "h_shut", "h_ajar", "h_open", "fist", "p_street", "p_hall", "p_him", "y_hold"], frames: KNOCK7_FRAMES, shots, cards, build, dim: /none/, hit: HIT, kick: LUNGE, bg: "#0e0808", grade: { sat: [1.02, 1.06, 1.05] }, sway: () => 0.003, dust: "#ffe0b8" };
export const Knock7Short: React.FC = () => <CardShort cfg={cfg} />;
