// THE COUNTDOWN, episode 2, remade (@hideorscream, 28 Dec 20:30): one story with one rule, used and broken. Set: ../kit/flat10
import React from "react";
import { CardShort, Card, Cfg, S, V, ease, Maps } from "../kit/Stage";
import { words } from "../kit/build";
import { flat, BX } from "../kit/flat10";
import lines from "./lines.json";

const T = lines.map((l) => l.start), E = lines.map((l) => l.end), at = words(lines);
export const COUNT2B_FRAMES = Math.round((lines[lines.length - 1].end + 0.9) * 30);
// beats shared with count2b/make.py
const CLOSE = at(0, "over") - 0.05, MA = at(0, "isn't") - 0.05, HIT = E[0] + 0.05, HUNT = at(1, "from") - 0.05, EAR = at(1, "hunts") - 0.05, NAME = at(2, "her") - 0.05, NEVER = at(3, "never") - 0.05, STEAL = at(3, "it") - 0.05, SNIFF = at(4, "it") - 0.05, DOOR = at(5, "it's") - 0.05, HOW = at(6, "how") - 0.05, HERE = at(6, "in") - 0.05, OUT = at(7, "outside") - 0.05, VOICE = at(7, "in") - 0.05, SCREAM = at(8, "or") - 0.05, LUNGE = E[8] + 0.05;
const b = (t: number, a: number, z: number) => t >= a && t < z;
const pov = (t: number) => t < MA;
const beside = (t: number) => b(t, MA, T[1]) || b(t, T[2], STEAL) || b(t, T[4], SNIFF) || b(t, T[5], HOW) || b(t, T[7], OUT) || b(t, T[8], SCREAM);
const outside = (t: number) => b(t, T[1], EAR);
const face = (t: number) => t >= VOICE && !b(t, T[8], SCREAM);
const MX = BX - 0.62, SL = (x: number, y: number, x2: number, y2: number, fov: number, k = 6) => (t0: number, lx = -0.7, ly = 1.38) => S(t0, [BX + x, y, -2.4], [BX + x2, y2, -2.4], [BX + lx, ly, -2.42], [BX + lx, ly, -2.42], fov, [BX - 0.4, 1.4, -2.4], k);
const shots = [
  S(0, [BX, 1.46, -2.72], [BX, 1.46, -2.69], [BX, 1.44, -1], [BX, 1.45, -1], 58, [BX, 1.45, -2.1], 9),
  S(CLOSE, [BX, 1.52, -2.42], [BX, 1.56, -2.2], [BX + 0.02, 1.64, -0.9], [BX + 0.02, 1.68, -0.9], 40, [BX, 1.6, -1.1], 9),
  SL(0.44, 1.45, 0.3, 1.45, 46, 8)(MA),
  SL(0.36, 1.43, 0.3, 1.43, 52, 8)(HIT, -0.7, 1.36),
  S(T[1], [BX + 1.0, 1.55, 1.7], [BX + 0.75, 1.5, 1.2], [BX, 1.15, -2], [BX, 1.2, -2], 56, [BX, 1.2, -2], 2),
  S(HUNT, [BX + 0.7, 1.5, 1.0], [BX + 0.4, 1.5, 0.5], [BX - 0.2, 1.3, -1.5], [BX - 0.3, 1.45, -1.5], 52, [BX, 1.4, -1], 3),
  S(EAR, [BX + 0.03, 1.66, -2.3], [BX, 1.68, -2.14], [BX + 0.08, 1.74, -0.9], [BX + 0.08, 1.75, -0.9], 27, [BX, 1.7, -1.1], 7),
  SL(0.44, 1.4, 0.38, 1.42, 46, 5)(T[2], -0.7, 1.32),
  SL(0.28, 1.45, 0.2, 1.46, 44, 7)(NAME, -0.7, 1.4),
  SL(0.38, 1.43, 0.3, 1.44, 46)(T[3], -0.7, 1.38),
  SL(0.42, 1.44, 0.36, 1.44, 46, 7)(NEVER),
  S(STEAL, [BX, 1.45, -2.66], [BX, 1.45, -2.6], [BX, 1.42, -1], [BX, 1.42, -1], 52, [BX, 1.42, -2.1], 7),
  SL(0.42, 1.44, 0.37, 1.44, 46)(T[4]),
  S(SNIFF, [BX, 1.5, -2.6], [BX, 1.3, -2.6], [BX, 1.56, -1.7], [BX, 1.2, -1.7], 44, [BX, 1.4, -1.8], 6),
  S(T[5], [BX + 0.42, 1.2, -2.36], [BX + 0.34, 1.18, -2.36], [BX - 0.4, 1.07, -2.37], [BX - 0.4, 1.07, -2.37], 48, [BX - 0.4, 1.1, -2.42], 5),
  S(DOOR, [BX + 0.14, 1.1, -2.3], [BX + 0.08, 1.08, -2.29], [BX - 0.4, 1.02, -2.31], [BX - 0.4, 1.01, -2.31], 46, [BX - 0.4, 1.1, -2.42], 7),
  SL(0.32, 1.45, 0.24, 1.46, 46, 6)(T[6], -0.7, 1.4),
  S(HOW, [BX, 1.45, -2.58], [BX, 1.45, -2.5], [BX + 0.06, 1.42, 0], [BX + 0.06, 1.42, 0], 44, [BX, 1.4, 0.4], 5),
  S(HERE, [BX, 1.5, -2.45], [BX, 1.55, -2.3], [BX + 0.06, 1.62, 0], [BX + 0.06, 1.66, 0], 28, [BX, 1.6, -0.2], 7),
  SL(0.3, 1.45, 0.16, 1.47, 44, 7)(T[7], -0.7, 1.41),
  S(OUT, [BX, 1.45, -2.56], [BX, 1.47, -2.42], [BX, 1.6, -0.9], [BX, 1.64, -0.9], 44, [BX, 1.6, -1.1], 7),
  S(VOICE, [BX, 1.5, -2.6], [BX, 1.5, -2.5], [BX, 1.56, -1.7], [BX, 1.56, -1.7], 50, [BX, 1.45, -1.75], 6),
  SL(0.42, 1.44, 0.36, 1.44, 46)(T[8]),
  S(SCREAM, [BX, 1.5, -2.6], [BX, 1.5, -2.52], [BX, 1.6, -1.7], [BX, 1.6, -1.7], 50, [BX, 1.45, -1.75], 6),
];
const cards = (t: number): Record<string, Card> => {
  const br = 0.006 * Math.sin(t * 2.2), wob = 0.004 * Math.sin(t * 9), clamp = pov(t) ? ease((t + 0.12) / 0.2) : 1, lg = ease((t - LUNGE) / 0.2), hit = ease((t - HIT + 0.05) / 0.16);
  let v: Card = { show: false, tex: "v_listen", pos: [BX, br, -1.0], h: 2.2 };
  if (pov(t)) v = { ...v, show: true, tex: "v_open", pos: [BX + 0.02 + 0.004 * Math.sin(t * 40), br, -1.12 - 0.3 * ease((t - 0.2) / 0.5)], roll: 0.02 * Math.sin(t * 7) };
  else if (outside(t)) { const s = (t - T[1]) * 1.7, st = Math.floor(s) + ease((s % 1) / 0.5); v = { ...v, show: true, tex: t >= HUNT + 0.25 ? "v_listen" : Math.floor(s) % 2 ? "v_walk2" : "v_walk", pos: [BX - 0.62 + 0.05 * Math.min(st, 5), 0.02 * Math.abs(Math.sin(s * Math.PI)), -1.05], roll: t >= HUNT + 0.25 ? -0.08 * ease((t - HUNT) / 0.6) : 0.03 * Math.sin(st * Math.PI) }; }
  else if (b(t, EAR, T[2])) v = { ...v, show: true, tex: "v_listen", pos: [BX + 0.02, br - 0.02, -1.0], roll: -0.1 };
  else if (b(t, STEAL, T[4])) v = { ...v, show: true, tex: "v_open", pos: [BX + 0.02, br, -1.0], roll: 0.02 * Math.sin(t * 6) };
  else if (b(t, HOW, T[7])) { const s = Math.min(t - HOW, HERE - HOW - 0.1) * 1.6, st = Math.floor(s) + ease((s % 1) / 0.45); v = { ...v, show: true, tex: t < HERE - 0.1 ? "v_stand" : "v_listen", pos: [BX + 0.05 + 0.03 * st, 0.02 * Math.abs(Math.sin(s * Math.PI)), -0.6 + 0.3 * st], roll: t < HERE - 0.1 ? 0.04 * Math.sin(st * Math.PI) : -0.13 * ease((t - HERE + 0.1) / 0.15) }; }
  else if (b(t, OUT, VOICE)) v = { ...v, show: true, tex: Math.sin(t * 14) > -0.2 ? "v_open" : "v_listen", pos: [BX + 0.02, br, -1.0 - 0.12 * ease((t - OUT) / 0.8)] };
  // Mara, in the coats
  let m = "m_calm", mp: V = [MX, 0.64 + br * 0.6, -2.42], mh = 1.1;
  if (b(t, HIT, T[1])) { m = "m_scare"; mp = [MX + 0.3 * hit, 0.62, -2.42]; }
  else if (b(t, T[2], NAME)) m = "m_side"; else if (b(t, T[3], NEVER)) m = "m_whisper"; else if (b(t, NEVER, STEAL)) m = "m_fear"; else if (b(t, T[4], SNIFF)) m = "m_side";
  else if (b(t, T[6], HOW)) m = "m_sad"; else if (t >= T[7]) m = t < T[7] + 0.35 ? "m_calm" : "m_fear";
  if (b(t, T[7], OUT) || b(t, T[8], SCREAM)) mp = [mp[0] + 0.004 * Math.sin(t * 43), mp[1], mp[2]];
  const sn = Math.max(0, Math.min(1, (t - SNIFF - 0.1) / (E[4] - SNIFF)));
  // her hand on your mouth: in front of the lens, low in the frame
  const hs = beside(t), quiet = b(t, NEVER, STEAL) || b(t, T[4], SNIFF) || b(t, T[8], SCREAM), up = b(t, NEVER, STEAL) ? 0.3 * (1 - ease((t - NEVER) / 0.2)) : 0;
  const handOn = pov(t) || quiet, hy = 1.475;
  return {
    v, w: { show: beside(t) && !b(t, T[5], T[6]), tex: m, pos: mp, h: mh, roll: 0.02 * Math.sin(t * 1.3) + wob },
    key: { show: b(t, T[5], T[6]), tex: "m_key", pos: [BX - 0.4, 0.8 - 0.2 * (1 - ease((t - T[5]) / 0.3)), -2.42], h: 0.56, roll: 0.06 * Math.sin((t - T[5]) * 2.6) * Math.exp(-(t - T[5]) * 0.3) },
    f: { show: b(t, SNIFF, T[5]) || face(t), tex: t >= LUNGE ? "f_open" : face(t) ? (Math.sin(t * 13) > -0.75 ? "f_o" : "f_calm") : "f_sniff", pos: face(t) ? [BX + 0.05 * Math.sin(t * 0.9), 1.08 + br, -1.72 - 0.3 * lg] : [BX - 0.12 + 0.3 * sn * sn, 1.12 - 0.4 * ease(sn) + 0.012 * Math.sin(t * 17), -1.72], h: 0.74, roll: 0.05 * Math.sin(t * 1.4) + (t < T[5] ? 0.12 : 0) },
    grab: { show: b(t, STEAL + 0.1, T[4]), tex: "v_reach", pos: [BX + 0.03, 0.72 + 0.26 * ease((t - STEAL - 0.1) / 0.4), -2.2 - 0.05 * ease((t - STEAL - 0.1) / 0.8)], h: 0.46, roll: 0.05 * Math.sin(t * 6) },
    hand: { show: handOn, tex: "m_hand", pos: hs ? [BX + 0.15, 1.318 - up, -2.42] : [BX + 0.25 * (1 - clamp) + 0.01, hy - 0.25 - 0.1 * (1 - clamp) + 0.002 * Math.sin(t * 21), -2.3], h: hs ? 0.1 : 0.2, roll: 0.02 * Math.sin(t * 1.9) },
  };
};
const build = (maps: Maps) => {
  const F = flat(maps);
  return { root: F.root, update: (t: number) => {
    const S_ = beside(t), O = outside(t), near = face(t) || b(t, SNIFF, T[5]);
    F.fridge.intensity = F.rim.intensity = F.fill.intensity = F.hallL.intensity = 0; F.fh.visible = false; F.feet.forEach((g) => { g.visible = false; }); F.tips.forEach((o) => { o.visible = O; });
    const gap = pov(t) ? 0.12 + 0.07 * ease(t / 0.5) : b(t, STEAL, T[4]) ? 0.075 + 0.1 * ease((t - STEAL) / 0.35) : t >= LUNGE ? 0.12 + 0.9 * ease((t - LUNGE) / 0.18) : 0.12; F.doors[0].rotation.y = O ? -0.3 : -gap; F.doors[1].rotation.y = O ? 0.06 : gap;
    F.front.forEach((o) => { o.visible = O; }); const part = t < T[1] ? 0.62 + 0.14 * ease((t - MA) / 0.4) + 0.24 * ease((t - HIT + 0.15) / 0.25) : 1;
    F.side.forEach((o) => { const u = o.userData; o.visible = S_; o.position.z = u.z + u.s * (0.19 * part - 0.13 * (1 - part)); o.rotation.z = 0.03 * Math.sin(t * 1.7 + u.i) * (1 + 2 * (1 - Math.abs(2 * part - 1))); });
    F.bed.intensity = 8; F.bed.position.z = b(t, HOW, T[7]) ? -1.5 : -0.7; F.doorL.intensity = b(t, HOW, T[7]) ? 9 : 5; F.roomF.intensity = near ? 9 : b(t, HOW, T[7]) || O ? 7 : 5;
    if (near) F.roomF.position.set(BX + 0.4, face(t) ? 1.8 : 1.5, -1.5); else if (!O) F.roomF.position.set(BX + 0.5, 1.9, -1.7); else F.roomF.position.set(BX + 0.8, 2.2, 0.6);
    F.inL.intensity = S_ ? 3.0 : 1.0; F.inL.position.set(BX + (S_ ? 0.22 : 0.3), S_ ? 1.72 : 1.3, S_ ? -2.2 : -2.45);
    F.hemi.intensity = S_ ? 0.55 : O ? 1.1 : 0.75;
  } };
};
const cfg: Cfg = { dir: "count2", names: ["v_cover", "v_coverO", "v_stand", "v_listen", "v_open", "v_walk", "v_walk2", "f_calm", "f_open", "f_o", "f_sniff", "tips", "c_0", "c_1", "c_2", "c_3", "m_scare", "m_calm", "m_side", "m_fear", "m_sad", "m_whisper", "m_hand", "m_key", "v_reach"], frames: COUNT2B_FRAMES, shots, cards, build, dim: /none/, hit: HIT, kick: LUNGE, bg: "#0a1412", rim: ["#6b3510", "#1b3d78"], grade: { ky: [0, 0.09, 0.26, 0.56, 0.83, 0.95, 1], sat: [1.0, 1.14, 1.12] }, sway: () => 0.004, dust: "#d8ffe8" };
export const Count2bShort: React.FC = () => <CardShort cfg={cfg} />;
