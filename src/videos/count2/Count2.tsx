// THE COUNTDOWN, episode 2: the one in your wardrobe is Mara (@hideorscream, 28 Dec 18:30). Set: ../kit/flat10
import React from "react";
import { CardShort, Card, Cfg, S, V, ease, Maps } from "../kit/Stage";
import { words } from "../kit/build";
import { flat, BX } from "../kit/flat10";
import lines from "./lines.json";

const T = lines.map((l) => l.start), E = lines.map((l) => l.end), at = words(lines);
export const COUNT2_FRAMES = Math.round((lines[lines.length - 1].end + 0.9) * 30);
// beats shared with count2/make.py
const HIT = E[0] + 0.1, THING = at(1, "hide") - 0.05, CLOSE = at(0, "over") - 0.05, MA = at(0, "isn't") - 0.05, WH = HIT + 0.32, PULL = E[2] + 0.12, QUIET = at(3, "keeping") - 0.1, EAR = at(4, "listening") - 0.05, TAKE = at(6, "take") - 0.35, LETGO = at(9, "lets"), NAME = at(9, "her") - 0.05, HID = at(9, "she's") - 0.05, DOOR = at(10, "it") - 0.05, HOW = at(11, "how") - 0.05, NEVER = at(12, "you") - 0.05, OFF = E[14] + 0.75, SCREAM = at(15, "scream") - 0.05, LUNGE = E[17] + 0.05;
const b = (t: number, a: number, z: number) => t >= a && t < z;
const kitchen = (t: number) => b(t, THING, T[2]) || b(t, T[13], T[15]) || b(t, SCREAM, T[16]);
const pov = (t: number) => t < MA;   // hook: her hand slams over your mouth while the Counter grins through the gap
const beside = (t: number) => b(t, MA, T[1]) || b(t, PULL, T[3]) || b(t, T[3], T[4]) || b(t, T[7], T[7] + 1.3) || b(t, T[9], HOW) || b(t, T[12], T[13]) || b(t, T[15], SCREAM);
const outside = (t: number) => b(t, T[1], THING) || b(t, HOW, T[12]);
const MX = BX - 0.62, SL = (x: number, y: number, x2: number, y2: number, fov: number, k = 6) => (t0: number, lx = -0.7, ly = 1.38) => S(t0, [BX + x, y, -2.4], [BX + x2, y2, -2.4], [BX + lx, ly, -2.42], [BX + lx, ly, -2.42], fov, [BX - 0.4, 1.4, -2.4], k);
const shots = [
  S(0, [BX, 1.46, -2.72], [BX, 1.46, -2.69], [BX, 1.44, -1], [BX, 1.45, -1], 58, [BX, 1.45, -2.1], 9),
  S(CLOSE, [BX, 1.52, -2.42], [BX, 1.56, -2.2], [BX + 0.02, 1.64, -0.9], [BX + 0.02, 1.68, -0.9], 40, [BX, 1.6, -1.1], 9),
  SL(0.44, 1.45, 0.3, 1.45, 46, 8)(MA),
  SL(0.36, 1.43, 0.3, 1.43, 52, 8)(HIT, -0.7, 1.36),
  S(T[1], [BX + 1.0, 1.6, 2.2], [BX + 0.6, 1.55, 1.1], [BX, 1.15, -2], [BX, 1.2, -2], 56, [BX, 1.2, -2], 2),
  S(THING, [0.3, 1.55, 1.9], [0.15, 1.6, 0.4], [0, 1.4, -3], [0, 1.55, -3], 50, [0, 1.4, -3], 3),
  S(T[2], [BX, 1.45, -2.66], [BX, 1.45, -2.66], [BX, 1.42, 0], [BX, 1.42, 0], 60, [BX, 1.4, -1.9], 4),
  SL(0.27, 1.47, 0.2, 1.47, 40, 8)(PULL, -0.7, 1.42),
  SL(0.42, 1.44, 0.36, 1.44, 46)(T[3]),
  SL(0.26, 1.47, 0.2, 1.47, 40, 7)(QUIET, -0.7, 1.42),
  S(T[4], [BX, 1.42, -2.6], [BX, 1.45, -2.46], [BX, 1.62, -0.6], [BX, 1.68, -0.6], 46, [BX, 1.7, -1.2], 6),
  S(EAR, [BX + 0.03, 1.66, -2.3], [BX + 0.0, 1.68, -2.14], [BX + 0.08, 1.74, -0.9], [BX + 0.08, 1.75, -0.9], 27, [BX, 1.7, -1.1], 7),
  S(T[5], [BX, 1.5, -2.6], [BX, 0.85, -2.6], [BX, 1.62, -1.7], [BX, 0.66, -1.7], 44, [BX, 1.4, -1.8], 6),
  S(T[6], [BX, 1.56, -2.3], [BX, 1.58, -2.2], [BX, 1.71, -0.9], [BX, 1.72, -0.9], 30, [BX, 1.6, -1.1], 7),
  S(TAKE, [BX, 1.45, -2.66], [BX, 1.45, -2.62], [BX, 1.42, -1], [BX, 1.42, -1], 52, [BX, 1.42, -2.1], 7),
  SL(0.3, 1.46, 0.24, 1.46, 42, 7)(T[7], -0.7, 1.42),
  S(T[7] + 1.3, [BX, 1.45, -2.5], [BX, 1.47, -2.4], [BX, 1.66, -0.6], [BX, 1.7, -0.6], 40, [BX, 1.7, -1.2], 6),
  S(T[8], [BX, 1.45, -2.58], [BX, 1.45, -2.5], [BX + 0.06, 1.4, 0], [BX + 0.12, 1.35, 0], 46, [BX, 1.4, 0.4], 5),
  SL(0.4, 1.43, 0.36, 1.43, 48)(T[9]),
  SL(0.28, 1.45, 0.2, 1.46, 44, 7)(NAME, -0.7, 1.4),
  SL(0.44, 1.4, 0.38, 1.42, 46, 5)(HID, -0.7, 1.32),
  S(T[10], [BX + 0.42, 1.2, -2.36], [BX + 0.34, 1.18, -2.36], [BX - 0.4, 1.07, -2.37], [BX - 0.4, 1.07, -2.37], 48, [BX - 0.4, 1.1, -2.42], 5),
  S(DOOR, [BX + 0.14, 1.1, -2.3], [BX + 0.08, 1.08, -2.29], [BX - 0.4, 1.02, -2.31], [BX - 0.4, 1.01, -2.31], 46, [BX - 0.4, 1.1, -2.42], 7),
  SL(0.46, 1.48, 0.38, 1.46, 46, 5)(T[11], -0.7, 1.36),
  S(HOW, [BX + 0.75, 1.35, 1.0], [BX + 0.5, 1.4, 0.2], [BX - 0.1, 1.2, -2], [BX - 0.1, 1.25, -2], 52, [BX, 1.2, -2], 3),
  SL(0.3, 1.45, 0.16, 1.47, 44, 7)(T[12], -0.7, 1.41),
  SL(0.1, 1.48, 0.06, 1.48, 40, 7)(NEVER, -0.7, 1.47),
  S(T[13], [0.05, 1.5, 4.2], [0.05, 1.48, 2.6], [0, 1.35, -3], [0, 1.35, -3], 48, [0, 1.3, -2], 2),
  S(at(13, "starts") - 0.05, [0.55, 1.35, -1.1], [0.4, 1.4, -1.4], [0, 1.55, -3], [0, 1.6, -3], 44, [0, 1.6, -3], 5),
  S(E[13] + 0.2, [-0.45, 0.7, -1.2], [-0.4, 0.75, -1.45], [0, 1.45, -3], [0, 1.5, -3], 50, [0, 1.6, -3], 5),
  S(T[14], [0.1, 1.6, -0.6], [0.04, 1.66, -1.35], [0, 1.72, -3], [0, 1.78, -3], 40, [0, 1.8, -3], 6),
  S(OFF - 0.05, [0.05, 1.74, -1.7], [0, 1.78, -1.95], [0, 1.82, -3], [0, 1.84, -3], 40, [0, 1.8, -3], 7),
  SL(0.32, 1.46, 0.24, 1.46, 44, 7)(T[15], -0.7, 1.41),
  S(SCREAM, [0.1, 1.45, 4.4], [0.05, 1.4, 4.75], [0, 1.3, 0], [0, 1.35, 0], 52, [0, 1.3, 1.4], 3),
  S(T[16], [BX, 1.5, -2.6], [BX, 1.5, -2.52], [BX, 1.6, -1.7], [BX, 1.6, -1.7], 50, [BX, 1.45, -1.75], 6),
  S(T[17], [BX + 0.03, 1.5, -2.4], [BX + 0.01, 1.5, -2.32], [BX, 1.52, -1.7], [BX, 1.52, -1.7], 50, [BX, 1.45, -1.75], 7),
  S(LUNGE - 0.03, [BX, 1.5, -2.56], [BX, 1.5, -2.52], [BX, 1.6, -1.7], [BX, 1.6, -1.7], 50, [BX, 1.45, -1.75], 6),
];
const cards = (t: number): Record<string, Card> => {
  const br = 0.006 * Math.sin(t * 2.2), wob = 0.004 * Math.sin(t * 9), clamp = pov(t) ? ease((t + 0.12) / 0.2) : 1, lg = ease((t - LUNGE) / 0.2), hit = ease((t - HIT + 0.05) / 0.16);
  let v: Card = { show: false, tex: "v_cover", pos: [0, br, -3.0], h: 2.28 };
  if (pov(t)) v = { ...v, show: true, tex: "v_open", pos: [BX + 0.02 + 0.004 * Math.sin(t * 40), br, -1.12 + 0.0 - 0.3 * ease((t - 0.2) / 0.5)], h: 2.2, roll: 0.02 * Math.sin(t * 7) };
  else if (kitchen(t)) {
    v = { ...v, show: true, tex: Math.sin(t * 5.2) > 0.1 ? "v_coverO" : "v_cover" };
    if (b(t, T[13], T[14])) v.tex = t > E[13] + 0.35 && t < E[13] + 0.8 ? "v_coverO" : "v_cover";
    if (b(t, T[14], T[15])) v = { ...v, tex: t >= OFF ? "v_open" : t > E[14] ? "v_coverO" : "v_cover", roll: t >= OFF ? -0.015 * ease((t - OFF) / 0.15) : 0.012 * Math.sin(t * 3) };
    if (t >= SCREAM) { const s = (t - SCREAM) * 2.6, st = Math.floor(s) + ease((s % 1) / 0.5); v = { ...v, tex: Math.floor(s) % 2 ? "v_walk2" : "v_walk", pos: [0.05 * Math.sin(st * 3), 0.03 * Math.abs(Math.sin(s * Math.PI)), -1.2 + 0.6 * st], roll: 0.05 * Math.sin(st * Math.PI) }; }
  } else if (b(t, T[2], T[3])) v = { ...v, show: true, tex: "v_walk2", pos: [BX + 0.1, 0.02 * Math.abs(Math.sin(t * 4)), 1.4 - 0.55 * (t - T[2])], h: 2.2, roll: 0.03 * Math.sin(t * 4) };
  else if (b(t, T[4], T[5]) || b(t, T[6], TAKE) || b(t, T[7] + 1.3, T[8])) v = { ...v, show: true, tex: "v_listen", pos: [BX + (t >= T[6] ? 0.16 : 0.02), br - 0.02, -0.78 - 0.24 * ease((t - T[4]) / 2)], h: 2.2, roll: -0.12 * ease((t - T[4]) / 1.2) };
  else if (b(t, TAKE, T[7])) v = { ...v, show: true, tex: "v_open", pos: [BX + 0.02, br, -1.0], h: 2.2 };
  else if (b(t, T[8], T[9])) { const s = (t - T[8]) * 1.5, st = Math.floor(s) + ease((s % 1) / 0.45); v = { ...v, show: true, tex: Math.floor(s) % 2 ? "v_listen" : "v_stand", pos: [BX + 0.02 + 0.09 * st, 0.02 * Math.abs(Math.sin(s * Math.PI)), -0.9 + 0.6 * st], h: 2.2, roll: 0.04 * Math.sin(st * Math.PI) }; }
  // Mara, in the coats
  let m = "m_calm", mp: V = [MX, 0.64 + br * 0.6, -2.42], mh = 1.1;
  if (t < HIT - 0.03) m = "m_calm"; else if (t < T[1]) { m = t > WH ? "m_whisper" : "m_scare"; mp = [MX + 0.3 * hit, 0.62, -2.42]; }
  else if (b(t, T[3], QUIET)) m = "m_side"; else if (b(t, T[7], T[8])) m = "m_side"; else if (b(t, HID, T[10])) m = "m_sad";
  else if (b(t, T[12], NEVER)) m = t < T[12] + 0.35 ? "m_calm" : "m_fear"; else if (b(t, NEVER, T[13])) m = "m_side"; else if (t >= T[15]) m = "m_fear";
  if (b(t, NEVER, T[13]) || b(t, T[15], SCREAM)) mp = [mp[0] + 0.004 * Math.sin(t * 43), mp[1], mp[2]];
  const sn = Math.max(0, Math.min(1, (t - T[5] - 0.1) / (T[6] - T[5] - 0.3)));
  // the hand on your mouth: in front of the lens, low in the frame
  const hs = beside(t), cam = hs && t >= PULL ? (b(t, T[3], QUIET) ? 0.39 : b(t, T[9], NAME) ? 0.38 : 0.23) : 0, drop = b(t, T[9], NAME) ? 0.35 * ease((t - LETGO) / 0.4) : 0;
  const handOn = pov(t) || b(t, T[2], QUIET) || b(t, T[5], T[6]) || b(t, T[9], NAME), hy = pov(t) ? 1.475 : b(t, T[5], T[6]) ? 1.5 - 0.65 * ((t - T[5]) / (T[6] - T[5])) : 1.44;
  return {
    v, w: { show: beside(t) && !b(t, T[10], T[11]), tex: m, pos: mp, h: mh, roll: 0.02 * Math.sin(t * 1.3) + wob },

    key: { show: b(t, T[10], T[11]), tex: "m_key", pos: [BX - 0.4, 0.8 - 0.2 * (1 - ease((t - T[10]) / 0.3)), -2.42], h: 0.56, roll: 0.06 * Math.sin((t - T[10]) * 2.6) * Math.exp(-(t - T[10]) * 0.3) },
    f: { show: b(t, T[5], T[6]) || t >= T[16], tex: t >= LUNGE ? "f_open" : t >= T[16] ? (t > T[17] - 0.6 ? "f_o" : "f_calm") : "f_sniff", pos: t >= T[16] ? [BX + 0.05 * Math.sin(t * 0.9), 0.92 + br + 0.13 * lg, -1.72 - 0.3 * lg] : [BX + 0.03 * Math.sin(t * 5), 1.12 - 0.94 * ease(sn) + 0.012 * Math.sin(t * 17), -1.72], h: 0.74, roll: 0.05 * Math.sin(t * 1.4) + (t < T[6] ? 0.12 : 0) },
    grab: { show: b(t, TAKE + 0.15, T[7]), tex: "v_reach", pos: [BX + 0.03, 0.72 + 0.26 * ease((t - TAKE - 0.15) / 0.5), -2.2 - 0.05 * ease((t - TAKE - 0.15) / 0.8)], h: 0.46, roll: 0.05 * Math.sin(t * 6) },
    hand: { show: handOn, tex: "m_hand", pos: hs ? [BX + cam - 0.24, 1.318 - drop, -2.4 - 0.02] : [BX + 0.25 * (1 - clamp) + 0.01, hy - 0.25 - (b(t, T[5], T[6]) ? 0.13 * ease((t - T[5]) / 1) : 0) - 0.1 * (1 - clamp) + 0.002 * Math.sin(t * 21), -2.3], h: hs ? 0.1 : 0.2, roll: 0.02 * Math.sin(t * 1.9) },
  };
};
const build = (maps: Maps) => {
  const F = flat(maps);
  return { root: F.root, update: (t: number) => {
    const A = kitchen(t), S_ = beside(t), O = outside(t), flick = Math.sin(t * 47) > 0.93 ? 0.55 : 1, hall = t >= SCREAM && A, close = b(t, T[14], T[15]);
    F.fridge.intensity = A ? 6.2 * flick : 0; F.fh.visible = A; F.rim.intensity = A ? 3.4 : 0; F.fill.intensity = A ? (close ? 3.4 : 1.8) : 0; if (close) F.fill.position.set(0.8, 2.0, -1.5); else F.fill.position.set(0.6, 1.7, 0.6);
    F.hallL.intensity = hall ? 9 : A ? 4 : 0; F.hallL.position.z = 3.8; F.feet.forEach((g) => { g.visible = false; }); F.tips.forEach((o) => { o.visible = O && t < T[2]; });
    const gap = pov(t) ? 0.12 + 0.07 * ease(t / 0.5) : b(t, TAKE, T[7]) ? 0.075 + 0.1 * ease((t - TAKE) / 0.4) : t >= LUNGE ? 0.12 + 0.9 * ease((t - LUNGE) / 0.18) : 0.12; F.doors[0].rotation.y = O ? (t < T[2] ? -0.5 : -0.16) : -gap; F.doors[1].rotation.y = O ? 0.06 : gap;
    F.front.forEach((o) => { o.visible = O; }); const part = t < T[1] ? 0.62 + 0.14 * ease((t - MA) / 0.4) + 0.24 * ease((t - HIT + 0.15) / 0.25) : 1;
    F.side.forEach((o) => { const u = o.userData; o.visible = S_; o.position.z = u.z + u.s * (0.19 * part - 0.13 * (1 - part)); o.rotation.z = 0.03 * Math.sin(t * 1.7 + u.i) * (1 + 2 * (1 - Math.abs(2 * part - 1))); });
    F.bed.intensity = A ? 0 : 8; F.bed.position.z = b(t, T[2], T[3]) || b(t, T[8], T[9]) ? -1.5 : -0.7; F.doorL.intensity = A ? 0 : b(t, T[8], T[9]) || b(t, T[2], T[3]) ? 9 : 5; F.roomF.intensity = A ? 0 : t >= T[16] || b(t, T[5], T[6]) ? 9 : 5;
    if (t >= T[16] || b(t, T[5], T[6])) F.roomF.position.set(BX + 0.4, t >= T[16] ? 1.8 : 1.6 - 0.9 * ((t - T[5]) / (T[6] - T[5])), -2.0 + 0.5); else if (!O) F.roomF.position.set(BX + 0.5, 1.9, -1.7); else F.roomF.position.set(BX + 0.8, 2.2, 0.6);
    F.inL.intensity = S_ ? (t < HIT ? 1.5 + 0.7 * Math.sin(t * 23) * (Math.sin(t * 5) > 0.2 ? 1 : 0) : 3.0) : A ? 0 : 1.0; F.inL.position.set(BX + (S_ ? 0.22 : 0.3), S_ ? 1.72 : 1.3, S_ ? -2.2 : -2.45);
    F.hemi.intensity = A ? 0.5 : S_ ? 0.55 : O ? 1.1 : 0.75;
  } };
};
const cfg: Cfg = { dir: "count2", names: ["v_cover", "v_coverO", "v_stand", "v_listen", "v_open", "v_walk", "v_walk2", "f_calm", "f_open", "f_o", "f_sniff", "tips", "c_0", "c_1", "c_2", "c_3", "m_scare", "m_calm", "m_side", "m_fear", "m_sad", "m_whisper", "m_hand", "m_key", "v_reach"], frames: COUNT2_FRAMES, shots, cards, build, dim: /none/, hit: HIT, kick: LUNGE, bg: "#0a1412", grade: { sat: [1.0, 1.1, 1.08] }, sway: () => 0.004, dust: "#d8ffe8" };
export const Count2Short: React.FC = () => <CardShort cfg={cfg} />;
