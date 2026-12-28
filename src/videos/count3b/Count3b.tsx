// THE COUNTDOWN, episode 3, remade (@hideorscream, 29 Dec): one story with one rule, tested and turned round. Rooms: ../kit/flat10, plus the space under the floor at x=80
import React from "react";
import * as THREE from "three";
import { CardShort, Card, Cfg, S, V, NOINK, ease, rnd, tex, toon, painted, Maps } from "../kit/Stage";
import { mk, planks, words } from "../kit/build";
import { flat } from "../kit/flat10";
import lines from "./lines.json";

const T = lines.map((l) => l.start), E = lines.map((l) => l.end), at = words(lines);
export const COUNT3B_FRAMES = Math.round((lines[lines.length - 1].end + 0.9) * 30);
// beats shared with count3b/make.py
const TALK = at(0, "talking") - 0.05, HIT = E[0] + 0.05, HEAR = at(1, "by") - 0.05, COPY = at(1, "copies") - 0.05, YEARS = at(2, "survived") - 0.05, SILENT = at(2, "by") - 0.05, DUST = at(3, "dust") - 0.05, HOLD = at(4, "but") - 0.05, PHONE = at(5, "phone") - 0.05, PICK = at(5, "so") - 0.05, SAYS = at(6, "it") - 0.05, COME = at(6, "come") - 0.05, GRIN = E[6] + 0.08, FIND = at(7, "it") - 0.05, STAY = at(7, "stay") - 0.05, WALKS = at(7, "she") - 0.05, SCREAM = at(8, "scream") - 0.05, LUNGE = E[8] + 0.05;
const b = (t: number, a: number, z: number) => t >= a && t < z, UX = 80;
const kitchen = (t: number) => t < T[2] || b(t, T[5], T[7]) || b(t, STAY, T[8]);
const up = (t: number) => b(t, T[3], DUST) || b(t, HOLD, T[5]) || b(t, FIND, STAY) || t >= SCREAM;
const wall = (t: number) => b(t, YEARS, SILENT);
const M3 = (x: number, x2: number, fov: number, k = 6) => (t0: number) => S(t0, [UX + x, 0.44, 0.02], [UX + x2, 0.45, 0.02], [UX - 0.6, 0.4, 0], [UX - 0.6, 0.4, 0], fov, [UX - 0.5, 0.4, 0], k);
const shots = [
  S(0, [0.2, 1.62, -1.35], [0.08, 1.64, -1.75], [0, 1.66, -3], [0, 1.68, -3], 44, [0, 1.7, -3], 6),
  S(TALK, [0.04, 1.66, -2.05], [0.02, 1.66, -2.3], [0, 1.66, -3], [0, 1.66, -3], 38, [0, 1.7, -3], 8),
  S(HIT, [0, 1.6, -1.5], [0, 1.6, -1.7], [0, 1.8, -3], [0, 1.8, -3], 48, [0, 1.7, -2.8], 7),
  S(HEAR, [0.12, 1.68, -1.35], [0.08, 1.7, -1.65], [0.12, 1.7, -3], [0.08, 1.72, -3], 42, [0, 1.7, -3], 7),
  S(COPY, [-0.12, 1.64, -1.9], [-0.05, 1.64, -2.2], [0, 1.66, -3], [0, 1.66, -3], 40, [0, 1.7, -3], 8),
  M3(0.46, 0.34, 46)(T[2]),
  S(YEARS, [UX + 0.35, 0.3, 0.1], [UX + 0.6, 0.26, 0.1], [UX + 1.4, 0.24, 0.25], [UX + 1.4, 0.2, 0.05], 46, [UX + 1.4, 0.2, 0.1], 6),
  M3(0.32, 0.26, 44, 7)(SILENT),
  S(T[3], [UX + 0.08, -0.2, 1.0], [UX + 0.04, -0.1, 0.8], [UX, 0.8, -0.25], [UX, 0.8, 0], 56, [UX, 0.8, -0.2], 4),
  M3(0.4, 0.32, 46)(DUST),
  M3(0.28, 0.2, 44, 7)(T[4]),
  S(HOLD, [UX, 0.12, 0.64], [UX, 0.24, 0.58], [UX, 0.8, 0.02], [UX, 0.8, 0.02], 50, [UX, 0.8, 0], 7),
  S(T[5], [0.4, 1.55, -1.6], [0.7, 1.45, -2.0], [1.55, 1.1, -2.7], [1.55, 1.1, -2.7], 48, [1.4, 1.1, -2.6], 4),
  S(PHONE, [0.75, 1.32, -2.35], [0.88, 1.28, -2.4], [1.5, 1.15, -2.62], [1.5, 1.14, -2.62], 40, [1.4, 1.1, -2.6], 7),
  S(PICK, [0.1, 1.5, 0.0], [0.05, 1.55, -0.7], [0, 1.45, -3], [0, 1.6, -3], 46, [0, 1.6, -3], 4),
  S(T[6], [0.06, 1.66, -1.7], [0.04, 1.66, -2.0], [0.02, 1.68, -3], [0.02, 1.68, -3], 40, [0, 1.7, -3], 7),
  S(SAYS, [-0.3, 1.7, -1.3], [-0.22, 1.72, -1.6], [0.06, 1.7, -3], [0.06, 1.72, -3], 42, [0, 1.8, -3], 6),
  S(COME, [0.05, 1.66, -2.1], [0.02, 1.66, -2.25], [0, 1.68, -3], [0, 1.68, -3], 38, [0, 1.7, -3], 8),
  S(GRIN, [0.05, 1.66, -1.6], [0, 1.68, -1.95], [0, 1.7, -3], [0, 1.72, -3], 42, [0, 1.8, -3], 7),
  M3(0.3, 0.24, 44, 7)(T[7]),
  S(FIND, [UX, 0.05, 0.66], [UX, 0.2, 0.56], [UX, 0.85, 0.02], [UX, 0.85, 0.02], 52, [UX, 0.8, 0], 7),
  S(STAY, [0.55, 1.45, -2.1], [0.75, 1.4, -2.34], [1.5, 1.2, -2.62], [1.5, 1.2, -2.62], 46, [1.4, 1.1, -2.6], 6),
  S(WALKS, [0.85, 1.32, -2.4], [0.98, 1.28, -2.44], [1.5, 1.18, -2.62], [1.5, 1.16, -2.62], 42, [1.4, 1.1, -2.6], 8),
  M3(0.3, 0.24, 44, 7)(T[8]),
  S(SCREAM, [UX, 0.1, 0.65], [UX, 0.24, 0.54], [UX, 0.82, 0.02], [UX, 0.82, 0.02], 50, [UX, 0.8, 0], 7),
];
const cards = (t: number): Record<string, Card> => {
  const br = 0.006 * Math.sin(t * 2.2), wob = 0.004 * Math.sin(t * 9), shake = 0.004 * Math.sin(t * 43), hl = ease((t - HIT + 0.03) / 0.15), talk = Math.sin(t * 15) > -0.3;
  let v: Card = { show: false, tex: "v_stand", pos: [0, br, -3.0], h: 2.28 };
  if (t < HIT) v = { ...v, show: true, tex: talk ? "v_coverO" : "v_cover", roll: 0.012 * Math.sin(t * 3) };
  else if (t < HEAR) v = { ...v, show: true, tex: "v_open", pos: [0, -0.02 * hl, -3.0 + 0.35 * hl], roll: 0.012 * Math.sin(t * 34) };
  else if (t < COPY) v = { ...v, show: true, tex: "v_listen", roll: -0.1 * ease((t - HEAR) / 0.6) };
  else if (t < T[2]) v = { ...v, show: true, tex: talk ? "v_coverO" : "v_cover", roll: 0.02 * Math.sin(t * 3) };
  else if (b(t, PICK, T[7])) v = { ...v, show: true, tex: t < T[6] ? "v_phone" : t >= GRIN ? "v_phoneG" : talk ? "v_phoneO" : "v_phone", roll: 0.012 * Math.sin(t * 2) };
  // Mara, lying beside you under the floor
  const un = !kitchen(t) && !up(t) && !wall(t), hush = b(t, SILENT, T[3]) || b(t, T[4], HOLD) || b(t, T[7], FIND) || b(t, T[8], SCREAM), t0 = t >= T[8] ? T[8] : t >= T[7] ? T[7] : t >= T[4] ? T[4] : SILENT;
  const m = b(t, T[2], YEARS) ? "m_side" : b(t, SILENT, T[3]) ? "m_whisper" : b(t, DUST, T[4]) ? "m_side" : "m_fear";
  const ring = b(t, T[5], PICK) ? 0.05 * Math.sin(t * 60) * (Math.sin(t * 5.2) > 0 ? 1 : 0) : 0;
  return {
    v, w: { show: un, tex: m, pos: [UX - 0.6 + (m === "m_fear" ? shake : 0), -0.36 + br, 0], h: 1.1, roll: 0.02 * Math.sin(t * 1.3) + wob + 0.07 },
    clamp: { show: un && hush, tex: "m_hand", pos: [UX + 0.04, 0.365 - 0.14 * (1 - ease((t - t0) / 0.2)) + shake, 0], h: 0.1, roll: 0.02 * Math.sin(t * 2) },
    nails: { show: b(t, HOLD + 0.5, T[5]) || t >= LUNGE - 0.1, tex: "v_reachL", pos: [UX + 0.08 + 0.02 * Math.sin(t * 2.3), 2.39 - (t > SCREAM ? 0.44 * ease((t - LUNGE + 0.1) / 0.2) : 0.34 * ease((t - HOLD - 0.5) / 0.4)) + 0.02 * Math.sin(t * 5), 0.06], h: -1.62, roll: 0.05 * Math.sin(t * 3) },
    ring: { show: b(t, T[5], PICK) || b(t, STAY, T[8]), tex: t < PICK ? "y_ring" : "y_text", pos: [1.45, 0.95 + Math.abs(ring) * 0.1, -2.62], h: 0.42, roll: ring },
  };
};
const build = (maps: Maps) => {
  const F = flat(maps), root = F.root, B = mk(root);
  // --- under the floor
  const earth = toon("#ffffff", painted("#3a2c3a", 512, 512, 2.4, undefined as any, 2, 2)), beam = toon("#ffffff", planks("#6a4a3c", 2)), board = toon("#ffffff", planks("#7a5644", 1));
  B.box([UX, -0.55, 0], [3.4, 0.1, 4.4], earth).castShadow = false;
  for (let i = 0; i < 14; i++) { const x = -1.52 + i * 0.225 + (i > 6 ? 0.15 : 0); B.soft([UX + x, 0.82, 0], [0.165, 0.04, 4.4], 0.006, board); }
  for (const z of [-1.35, 1.45]) B.soft([UX, 0.72, z], [3.2, 0.16, 0.12], 0.012, beam);
  const tally = (w: number, h: number, seed: number) => tex(w, h, (g) => { g.fillStyle = "#4e3850"; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 128) { g.fillStyle = `rgba(20,8,26,${0.1 + ((y / 128 + seed) % 3) * 0.1})`; g.fillRect(0, y, w, 128); g.fillStyle = "#140a18"; g.fillRect(0, y, w, 6); } for (let y = 18; y < h - 40; y += 62) for (let x = 16; x < w - 60; x += 82) { if (rnd(0, 1) < 0.05) continue; for (let k = 0; k < 5; k++) { g.strokeStyle = k % 2 ? "#f0cfa0" : "#e0b888"; g.lineWidth = rnd(3.5, 6); g.beginPath(); if (k < 4) { g.moveTo(x + k * 14 + rnd(-2, 2), y + rnd(-3, 5)); g.lineTo(x + k * 14 + rnd(-3, 3), y + 44 + rnd(-5, 4)); } else { g.moveTo(x - 8, y + 36 + rnd(-4, 4)); g.lineTo(x + 54, y + 8 + rnd(-4, 4)); } g.stroke(); } } });
  const wallM = (w: number, h: number, s: number) => toon("#ffffff", tally(w, h, s)); B.sheet([UX + 1.55, 0.13, 0], 4.4, 1.36, wallM(2200, 680, 0), -Math.PI / 2); B.sheet([UX - 1.55, 0.13, 0], 4.4, 1.36, wallM(2200, 680, 1), Math.PI / 2); B.sheet([UX, 0.13, -2.1], 3.2, 1.36, wallM(1600, 680, 2)); B.sheet([UX, 0.13, 2.1], 3.2, 1.36, wallM(1600, 680, 1), Math.PI);
  for (const [x, z] of [[-1.2, -1.2], [1.2, -1.3]]) B.soft([UX + x, 0.1, z], [0.16, 1.3, 0.16], 0.012, beam);
  const over = B.box([UX, 2.4, 0], [9, 0.05, 11], new THREE.MeshBasicMaterial({ color: "#1d4a50", fog: false })); over.castShadow = false;
  const flatCard = (n: string, w: number, h: number, y: number) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshLambertMaterial({ map: maps[n], alphaTest: 0.5, side: THREE.DoubleSide, emissive: "#ffffff", emissiveMap: maps[n], emissiveIntensity: 0.4 })); o.rotation.x = Math.PI / 2; o.position.set(UX, y, 0); o.layers.set(NOINK); root.add(o); return o; };
  const soles = [flatCard("soleL", 0.42, 1.0, 0.86), flatCard("soleR", 0.42, 1.0, 0.86)], faces = ["f_o", "f_calm", "f_open"].map((n) => flatCard(n, 0.86, 1.03, 0.87)), lying = flatCard("v_stand", 0.86, 2.04, 0.875); faces.forEach((o) => { const k = 0.57, g = new THREE.PlaneGeometry(0.86, 1.03 * k), u = g.attributes.uv; g.translate(0, 1.03 * (1 - k) / 2, 0); for (let i = 0; i < u.count; i++) u.setY(i, 1 - k + k * u.getY(i)); o.geometry = g; });
  const motes = Array.from({ length: 90 }, (_, i) => { const o = new THREE.Mesh(new THREE.SphereGeometry(rnd(0.004, 0.011), 6, 5), new THREE.MeshBasicMaterial({ color: i % 3 ? "#e8d8b0" : "#a89878", fog: false })); o.layers.set(NOINK); o.userData = { x: rnd(-0.6, 0.6), z: rnd(-0.6, 0.8), p: rnd(0, 1), v: rnd(0.5, 1.1) }; root.add(o); return o; });
  const uTop = B.light(new THREE.PointLight("#8effe0", 0, 5, 1.2), [UX, 1.35, 0]), uFill = B.light(new THREE.PointLight("#c8a8ff", 0, 4, 1.2), [UX + 0.6, 0.2, 0.9]), uWarm = B.light(new THREE.PointLight("#ffb070", 0, 3, 1.3), [UX + 0.3, 0.6, -0.2]);
  return { root, update: (t: number) => {
    const A = kitchen(t), U = !A, flick = Math.sin(t * 47) > 0.93 ? 0.55 : 1, phone = b(t, T[5], PICK) || b(t, STAY, T[8]);
    F.fridge.intensity = A ? 6.2 * flick : 0; F.fh.visible = A; F.rim.intensity = A ? 3.4 : 0; F.fill.intensity = A ? 3.6 : 0; F.fill.position.set(phone ? 0.7 : 0.8, 2.0, -1.5); F.hallL.intensity = A ? 4 : 0; F.feet.forEach((g) => { g.visible = false; }); F.tips.forEach((o) => { o.visible = false; });
    F.front.forEach((o) => { o.visible = false; }); F.side.forEach((o) => { o.visible = false; });
    F.bed.intensity = F.doorL.intensity = F.roomF.intensity = F.inL.intensity = 0;
    F.hemi.intensity = A ? 0.5 : 0.42; uTop.intensity = U ? 5 : 0; uFill.intensity = U ? 2.6 : 0; uWarm.intensity = U ? (wall(t) ? 3.4 : 2.4) : 0; if (wall(t)) uWarm.position.set(UX + 0.4, 0.35, 0.4); else uWarm.position.set(UX + 0.1, 0.35, 0.3);
    // its feet cross over you and stop
    soles.forEach((o, i) => { const s = Math.min((t - T[3]) * 1.9 + 1, 3.4), st = Math.floor(s) + ease((s % 1) / 0.45), mine = Math.floor((st + i) / 2) * 2 - i; o.visible = b(t, T[3], DUST); o.position.set(UX + (i ? 0.21 : -0.1), 0.86 + 0.05 * Math.max(0, Math.sin((s + i) * Math.PI)), Math.max(-2.2, Math.min(1.6, -1.05 + 0.42 * mine))); });
    // then its face, at the gap between the boards
    const fc = b(t, HOLD, T[5]) || b(t, FIND, STAY) || t >= SCREAM, say = t < T[5] ? 1 : t >= LUNGE - 0.05 || b(t, FIND, STAY) ? 2 : Math.sin(t * 13) > -0.5 ? 0 : 1; faces.forEach((o, i) => { o.visible = fc && i === say; o.position.set(UX + 0.04 + 0.01 * Math.sin(t * 1.5), 0.87 - 0.03 * ease((t - LUNGE) / 0.2), 0.1); });
    lying.visible = fc; lying.position.set(UX + 0.04, 0.875, 0.1 - 0.4545); const fall = b(t, T[3], T[5]); motes.forEach((o) => { const u = o.userData, k = ((t - T[3]) * u.v * 0.7 + u.p) % 1; o.visible = fall; o.position.set(UX + u.x + 0.02 * Math.sin(t * 3 + u.p * 9), 0.79 - 1.2 * k * k, u.z); });
  } };
};
const cfg: Cfg = { dir: "count3", names: ["v_cover", "v_coverO", "v_listen", "v_stand", "v_open", "v_reach", "v_reachL", "v_phone", "v_phoneO", "v_phoneG", "f_calm", "f_open", "f_o", "tips", "c_0", "c_1", "c_2", "c_3", "m_side", "m_fear", "m_sad", "m_whisper", "m_hand", "soleL", "soleR", "y_ring", "y_text"], frames: COUNT3B_FRAMES, shots, cards, build, dim: /none/, hit: HIT, kick: LUNGE, bg: "#0a1016", rim: ["#6b3510", "#1b3d78"], grade: { ky: [0, 0.09, 0.26, 0.56, 0.83, 0.95, 1], sat: [1.0, 1.14, 1.12] }, sway: () => 0.004, dust: "#d8ffe8" };
export const Count3bShort: React.FC = () => <CardShort cfg={cfg} />;
