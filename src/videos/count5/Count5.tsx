// THE COUNTDOWN, episode 5, the end (@hideorscream, 31 Dec): you count, it hides. Flat = kit/flat10 (hall z 0..5, bedroom x=40), front hall by morning = kit/fronthall at x=120
import React from "react";
import * as THREE from "three";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import { CardShort, Card, Cfg, S, ease, glow, halo, Maps } from "../kit/Stage";
import { mk, words } from "../kit/build";
import { flat, BX } from "../kit/flat10";
import { frontHall } from "../kit/fronthall";
import lines from "./lines.json";

const T = lines.map((l) => l.start), E = lines.map((l) => l.end), at = words(lines);
export const COUNT5_FRAMES = Math.round((lines[lines.length - 1].end + 0.9) * 30);
// beats shared with count5/make.py
const HIT = at(0, "you") - 0.02, NOHIDE = at(1, "so") - 0.05, WHO = at(2, "whoever") - 0.05, ELSE = at(2, "everyone") - 0.05, LOUD = at(3, "and") - 0.05, RUN = at(4, "then") - 0.05, AWAY = at(4, "away") - 0.05, C3 = at(5, "three") - 0.03, C2 = at(5, "two") - 0.03, C1 = at(5, "one") - 0.03, MARA = at(6, "walks") - 0.05, FREE = at(6, "free") - 0.2, ROOM = at(7, "room") - 0.05, BUT = at(7, "but") - 0.05, EYES = at(9, "inside") - 0.05, LUNGE = E[9] + 0.12;
const b = (t: number, a: number, z: number) => t >= a && t < z, H = 120, YZ = 3.9;
const meS = (t0: number, d0: number, d1: number, fov: number, k = 6) => S(t0, [0.02, 1.36, YZ + d0], [0, 1.38, YZ + d1], [0, 1.3, YZ], [0, 1.32, YZ], fov, [0, 1.3, YZ], k);
const shots = [
  S(0, [0.2, 1.4, 4.9], [0.1, 1.45, 4.3], [0, 1.25, 0], [0, 1.4, 0], 50, [0, 1.4, 1.6], 4),
  meS(HIT, 1.0, 0.8, 50, 7),
  S(T[1], [0.12, 1.5, 4.0], [0.05, 1.6, 3.4], [0, 1.5, 0], [0, 1.65, 0], 48, [0, 1.6, 1.9], 5),
  S(NOHIDE, [0.03, 1.72, 3.1], [0, 1.74, 2.85], [0, 1.72, 0], [0, 1.74, 0], 42, [0, 1.7, 2.1], 7),
  meS(T[2], 1.25, 1.0, 46),
  meS(WHO, 0.85, 0.65, 46, 7),
  S(ELSE, [0.02, 1.76, 3.15], [0, 1.76, 3.0], [0, 1.74, 0], [0, 1.74, 0], 40, [0, 1.7, 2.1], 7),
  meS(T[3], 1.1, 0.9, 46),
  meS(LOUD, 0.85, 0.7, 48, 7),
  S(T[4], [0.05, 1.5, 5.25], [0.03, 1.5, 5.1], [0, 1.42, 2], [0, 1.45, 2], 50, [0, 1.4, YZ], 3),
  S(RUN, [0.12, 1.45, 4.6], [0.06, 1.4, 4.2], [0, 1.2, 0], [0, 1.15, 0], 46, [0, 1.2, 1], 3),
  S(AWAY, [0.1, 1.3, 2.6], [0.05, 1.3, 1.6], [0, 1.15, -4], [0, 1.15, -4], 50, [0, 1.1, -2], 3),
  meS(C3, 0.95, 0.92, 48, 7), meS(C2, 0.75, 0.72, 48, 7), meS(C1, 0.58, 0.52, 48, 8),
  S(T[6], [H + 0.15, 1.45, 0.45], [H + 0.0, 1.42, -0.1], [H - 0.25, 1.25, -4], [H - 0.35, 1.25, -4], 50, [H - 0.3, 1.2, -3], 3),
  S(MARA, [H - 0.2, 1.4, -1.2], [H - 0.35, 1.38, -1.9], [H - 0.4, 1.15, -6], [H - 0.4, 1.15, -6], 46, [H - 0.4, 1.1, -5], 3),
  S(FREE, [H - 0.3, 1.45, -2.6], [H - 0.35, 1.8, -2.9], [H - 0.4, 1.3, -9], [H - 0.4, 2.2, -10], 46, [H - 0.4, 1.4, -8], 2),
  S(T[7], [0.3, 1.45, 0.6], [0.1, 1.42, -0.2], [0, 1.2, -3], [0, 1.22, -3], 50, [0, 1.2, -2.6], 4),
  S(ROOM, [BX + 0.8, 1.5, 2.2], [BX + 0.3, 1.45, 1.9], [BX - 0.9, 1.0, -0.6], [BX - 0.7, 1.05, -0.8], 52, [BX - 0.5, 1.1, 0], 3),
  S(BUT, [BX + 0.02, 1.35, 1.75], [BX + 0.02, 1.38, 1.5], [BX, 1.3, -1.5], [BX, 1.32, -1.5], 50, [BX - 0.2, 1.3, 0.2], 4),
  S(T[8], [BX + 0.55, 1.3, 1.6], [BX + 0.3, 1.3, 0.7], [BX - 0.1, 1.15, -2], [BX - 0.12, 1.2, -2], 50, [BX, 1.2, -2], 3),
  S(T[9], [BX + 0.12, 1.4, 0.4], [BX, 1.55, -0.3], [BX, 1.4, -2.1], [BX, 1.55, -2.1], 46, [BX - 0.1, 1.5, -2.1], 5),
  S(EYES, [BX, 1.64, -0.42], [BX, 1.63, -0.66], [BX, 1.64, -2.1], [BX, 1.63, -2.1], 32, [BX - 0.16, 1.55, -2.2], 7),
  S(LUNGE - 0.03, [BX, 1.5, -0.75], [BX, 1.5, -0.82], [BX, 1.5, -2.1], [BX, 1.5, -2.1], 46, [BX, 1.5, -1.8], 7),
];
const isYou = (t: number) => b(t, HIT, T[1]) || b(t, T[2], ELSE) || b(t, T[3], RUN) || b(t, C3, T[6]) || b(t, T[7], T[8]), morn = (t: number) => t >= T[6], front = (t: number) => b(t, T[6], T[7]), bed = (t: number) => t >= ROOM;
const cards = (t: number): Record<string, Card> => {
  const br = 0.006 * Math.sin(t * 2.2), wob = 0.004 * Math.sin(t * 9), lg = ease((t - LUNGE + 0.03) / 0.16), talk = Math.sin(t * 13) > -0.2;
  // it, with your eyes
  let v: Card = { show: false, tex: "v_eye", pos: [0, br, 1.6], h: 2.28, roll: 0.012 * Math.sin(t * 2) };
  if (t < HIT) { const s = t * 2.2; v = { ...v, show: true, pos: [0.05 * Math.sin(s * Math.PI), 0.03 * Math.abs(Math.sin(s * Math.PI)), 0.3 + 2.0 * (t / HIT)], roll: 0.045 * Math.sin(s * Math.PI) }; }
  else if (b(t, T[1], NOHIDE)) { const s = (t - T[1]) * 1.8; v = { ...v, show: true, pos: [0, 0.03 * Math.abs(Math.sin(s * Math.PI)), 1.4 + 0.5 * ease((t - T[1]) / 1.2)], roll: 0.04 * Math.sin(s * Math.PI) }; }
  else if (b(t, T[3], T[4])) { const u = (t - T[3]) / (T[4] - T[3]), q = t * 1.6; v = { ...v, show: true, pos: [0.42 + 0.03 * Math.sin(q * Math.PI), 0.03 * Math.abs(Math.sin(q * Math.PI)), -1.2 + 4.0 * u], roll: 0.03 * Math.sin(q * Math.PI) }; }
  else if (b(t, T[4], RUN)) v = { ...v, show: true, tex: "v_eye", pos: [0.3, br, 3.0], h: 2.36, roll: -0.04 };
  else if (b(t, RUN, C3)) { const u = t - RUN; v = { ...v, show: true, tex: "v_run", pos: [0.06 * Math.sin(u * 9), 0.1 * Math.abs(Math.sin(u * 10)), t < AWAY ? 2.4 - 2.6 * u : 0.4 - 2.6 * (t - AWAY)], h: 2.25, roll: 0.08 * Math.sin(u * 10) }; }
  const near = b(t, NOHIDE, T[2]) || b(t, ELSE, T[3]), gap = t >= EYES;
  const f: Card = { show: near || gap, tex: near ? (t < T[2] ? "f_eyeO" : "f_eye") : t < LUNGE ? "f_eye" : "f_eyeO", pos: near ? [0.02 * Math.sin(t * 1.4) + (b(t, ELSE, T[3]) ? 0.12 * ease((t - ELSE) / 0.5) : 0), 1.12 + br, 2.1] : t < LUNGE ? [BX, 0.98, -2.24] : [BX, 0.98, -2.2 + 0.5 * lg], h: near ? 1.0 : 0.95, roll: b(t, ELSE, T[3]) ? 0.16 * ease((t - ELSE) / 0.5) : 0.02 * Math.sin(t * 2) + 0.02 * lg * Math.sin(t * 38) };
  // you
  const cov = b(t, HIT, T[1]) || b(t, WHO, ELSE) || b(t, T[3] + 0.55, T[6]), say = b(t, HIT, T[1]) || b(t, LOUD, T[4]) || (b(t, C3, T[6]) && [C3, C2, C1].some((c) => t >= c && t < c + 0.32));
  let y: Card = { show: isYou(t), tex: cov ? (say && (talk || t >= C3) ? "y_count" : "y_cover") : t < T[3] ? "y_me" : "y_calm", pos: [-0.0 + wob, -0.12 + br, YZ], h: 1.62, roll: 0.015 * Math.sin(t * 1.5) };
  if (b(t, T[4], RUN)) y = { ...y, pos: [-0.14, -0.12 + br, YZ] };
  if (b(t, T[7], ROOM)) y = { ...y, tex: "y_side", pos: [-0.25 + 0.3 * ease((t - T[7]) / 1), br, -2.4], h: 1.62 };
  if (b(t, ROOM, BUT)) y = { ...y, tex: "y_me", pos: [BX - 0.35, br, -0.1] };
  if (b(t, BUT, T[8])) y = { ...y, tex: "y_calm", pos: [BX - 0.3, br, 0.0] };
  const w = t - T[6], wk = Math.max(0, t - MARA);
  return { v, f, y, m: { show: front(t), tex: "m_back", pos: [H - 0.4 + 0.02 * Math.sin(w * 5), 0.03 * Math.abs(Math.sin(w * 5)), t < MARA ? -2.7 - 0.5 * w : -4.0 - 1.5 * wk], h: 1.66, roll: 0.025 * Math.sin(w * 5) } };
};
const build = (maps: Maps) => {
  const F = flat(maps), K = mk(F.root); frontHall(F.root, H, true);
  const sun = K.light(new THREE.PointLight("#ffd8a0", 0, 14, 1.1), [H - 0.8, 2.6, -4.6]), hallW = K.light(new THREE.PointLight("#ffc890", 0, 8, 1.2), [H + 0.2, 2.2, -0.4]), day = K.light(new THREE.PointLight("#ffe2b0", 0, 9, 1.1), [BX + 0.8, 2.0, 1.4]), kd = K.light(new THREE.PointLight("#ffe2b0", 0, 8, 1.1), [0.1, 1.9, -2.6]), me = K.light(new THREE.PointLight("#ffc890", 0, 4, 1.2), [-0.5, 1.7, YZ + 0.8]), amb = K.light(new THREE.DirectionalLight("#ffe6c4", 0), [H + 3, 6, 6]), grn = K.light(new THREE.PointLight("#8effd0", 0, 5, 1.2), [0.4, 1.9, 3.2]);
  const sh = halo("#ffd090", 0.9, 7, 0.55); sh.position.set(H - 1.4, 2.6, -16); F.root.add(sh);
  const dawn = K.sheet([0.08, 1.85, -4.372], 1.2, 0.95, glow("#ffd9a0", 0.95));
  return { root: F.root, update: (t: number) => {
    const D = morn(t), A = front(t), B = bed(t), hallN = !D;
    dawn.visible = D; F.feet.forEach((g) => { g.visible = false; }); F.tips.forEach((o) => { o.visible = false; }); F.side.forEach((o) => { o.visible = false; }); F.front.forEach((o, i) => { o.visible = B && !(t >= T[9] && i > 0 && i < 4); });
    F.hemi.intensity = A ? 2.3 : D ? 1.2 : 0.5; F.fridge.intensity = hallN ? 6 : 0; F.fh.visible = hallN; F.rim.intensity = hallN ? 3.4 : 0; F.fill.intensity = hallN ? 1.8 : 0; F.hallL.intensity = hallN ? 3.4 : 0; F.hallL.position.set(0, 2.4, t < HIT || b(t, T[1], T[2]) ? 3.0 : 2.4);
    me.intensity = hallN && isYou(t) ? 2.6 : 0; grn.intensity = b(t, NOHIDE, T[2]) || b(t, ELSE, T[3]) || t < HIT || b(t, T[1], NOHIDE) || b(t, T[3], C3) ? 3.4 : 0; grn.position.set(0.45, 1.9, t < HIT ? 2.9 : b(t, T[4], C3) ? 3.7 : 3.0);
    sun.intensity = A ? 4 : 0; amb.intensity = A ? 1.5 : 0; amb.target.position.set(H, 0, -10); amb.target.updateMatrixWorld(); hallW.intensity = A ? 3.2 : 0; kd.intensity = b(t, T[7], ROOM) ? 9 : 0; kd.position.set(0.7, 1.9, -0.9);
    const dusk = B ? ease((t - T[8]) / (EYES - T[8])) : 0; day.intensity = B ? 9 - 5.5 * dusk : 0; F.hemi.intensity -= B ? 0.45 * dusk : 0; F.bed.intensity = B ? 2 : 0; F.doorL.intensity = 0; F.roomF.intensity = B ? 3 - 1.2 * dusk : 0; F.roomF.position.set(BX - 0.5, 1.9, -0.9); F.inL.intensity = t >= LUNGE ? 1.6 : t >= EYES ? 0.35 + 0.3 * ease((t - EYES) / 0.6) : 0; F.inL.color.set("#8effd0"); F.inL.position.set(BX - 0.1, 1.75, -2.05);
    const a = t < T[8] ? 0.02 : 0.02 + 0.34 * ease((t - T[8] - 0.2) / 0.9) + 0.24 * ease((t - T[9]) / (EYES - T[9])) + 1.1 * lgate(t); F.doors[0].rotation.y = -a; F.doors[1].rotation.y = a * 0.96;
  } };
};
const lgate = (t: number) => ease((t - LUNGE) / 0.16);
/** the count, on screen from the slam to zero */
const Count: React.FC = () => {
  const t = useCurrentFrame() / 30; if (t < HIT || t >= T[6]) return null;
  const st = (C3 - HIT) / 17, n = t >= C1 + 0.42 ? 0 : t >= C1 ? 1 : t >= C2 ? 2 : t >= C3 ? 3 : 20 - Math.floor((t - HIT) / st), t0 = n > 3 ? HIT + (20 - n) * st : [C1 + 0.42, C1, C2, C3][n], a = t - t0, big = n < 4 ? 0.7 : 0.18, k = 1 + big * Math.exp(-a * 13), red = n < 6, out = ease((T[6] - t) / 0.12);
  return <AbsoluteFill style={{ opacity: out }}><style>{`@font-face{font-family:"MB";src:url(${staticFile("fonts/Montserrat-900.ttf")});font-weight:900}`}</style>
    <div style={{ position: "absolute", left: 0, right: 0, top: 120, textAlign: "center", fontFamily: "MB", fontWeight: 900, color: "#fff", fontSize: 50, lineHeight: 1, letterSpacing: 2, WebkitTextStroke: "12px #120a14", paintOrder: "stroke fill" }}>THE COUNTDOWN</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 178, textAlign: "center", fontFamily: "MB", fontWeight: 900, fontSize: 270, lineHeight: 1, color: red ? "#ff2430" : "#ffd23c", WebkitTextStroke: "26px #120a14", paintOrder: "stroke fill", transform: `scale(${k})` }}>{n}</div></AbsoluteFill>;
};
const cfg: Cfg = { dir: "count5", names: ["v_eye", "v_run", "f_eye", "f_eyeO", "y_me", "y_cover", "y_count", "y_calm", "y_side", "m_back", "tips", "c_0", "c_1", "c_2", "c_3"], frames: COUNT5_FRAMES, shots, cards, build, dim: /none/, hit: HIT, kick: LUNGE, bg: "#1a1a24", rim: ["#6b3510", "#1b3d78"], grade: { ky: [0, 0.09, 0.26, 0.56, 0.83, 0.95, 1], sat: [1.0, 1.14, 1.12] }, sway: () => 0.004, dust: "#ffe8c8" };
export const Count5Short: React.FC = () => <><CardShort cfg={cfg} /><Count /></>;
