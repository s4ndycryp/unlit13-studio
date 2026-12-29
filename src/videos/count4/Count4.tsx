// THE COUNTDOWN, episode 4 (@hideorscream, 30 Dec): Mum at the front door, it behind the door, you under the floor. Front hall at x=120, under the floor at x=80, the two pairs of eyes at x=160
import React from "react";
import * as THREE from "three";
import { CardShort, Card, Cfg, S, V, NOINK, ease, rnd, tex, toon, painted, glow, halo, Maps } from "../kit/Stage";
import { mk, planks, words } from "../kit/build";
import lines from "./lines.json";

const T = lines.map((l) => l.start), E = lines.map((l) => l.end), at = words(lines);
export const COUNT4_FRAMES = Math.round((lines[lines.length - 1].end + 0.9) * 30);
// beats shared with count4/make.py
const IT = at(0, "door") - 0.02, HIT = at(0, "her") - 0.02, HUNT = at(1, "hunts") - 0.12, VOICE = at(1, "and") - 0.05, CALL = at(2, "when") - 0.05, HERE = at(3, "in") - 0.05, SO = at(4, "so") - 0.05, RUN = at(4, "run") - 0.03, BUT = at(5, "but") - 0.05, KNOWS = at(5, "where") - 0.05, FIRST = at(6, "and") - 0.05, OPEN = at(6, "opens") - 0.05, ITS = at(7, "eyes") - 0.05, SEE = at(7, "so") - 0.05, SCREAM = at(8, "or") - 0.05, LUNGE = E[8] + 0.05;
const b = (t: number, a: number, z: number) => t >= a && t < z, UX = 80, H = 120, EX = 160, MX = H - 0.4, VX = H + 0.6;
const M3 = (x: number, x2: number, fov: number, k = 6) => (t0: number) => S(t0, [UX + x, 0.44, 0.02], [UX + x2, 0.45, 0.02], [UX - 0.6, 0.4, 0], [UX - 0.6, 0.4, 0], fov, [UX - 0.5, 0.4, 0], k);
const two = (x: number, d0: number, d1: number, fov: number) => (t0: number) => S(t0, [UX + x, 0.3, d0], [UX + x, 0.32, d1], [UX + x, 0.36, -0.6], [UX + x, 0.36, -0.6], fov, [UX + x, 0.4, -0.5], 5);
const upS = (t0: number, y0: number, y1: number, fov: number) => S(t0, [UX, y0, 0.64], [UX, y1, 0.58], [UX, 0.8, 0.02], [UX, 0.8, 0.02], fov, [UX, 0.8, 0], 7);
const isUp = (t: number) => b(t, KNOWS, T[7]) || b(t, SEE, T[8]) || t >= SCREAM, isM = (t: number) => b(t, T[2], CALL) || b(t, T[4], T[5]) || b(t, T[8], SCREAM), isE = (t: number) => b(t, T[7], SEE), hall = (t: number) => !isUp(t) && !isM(t) && !isE(t);
const shots = [
  S(0, [MX + 0.1, 1.45, -1.2], [MX + 0.05, 1.48, -1.55], [MX, 1.35, -3.5], [MX, 1.38, -3.5], 46, [MX, 1.4, -3.4], 5),
  S(IT, [H + 0.1, 1.4, 0.35], [H + 0.14, 1.45, 0.0], [H + 0.1, 1.3, -3], [H + 0.12, 1.35, -3], 52, [H + 0.3, 1.4, -2.7], 3),
  S(HIT, [VX - 0.05, 1.7, -1.05], [VX - 0.03, 1.72, -1.3], [VX, 1.7, -2.6], [VX, 1.72, -2.6], 48, [VX, 1.7, -2.5], 7),
  S(T[1], [VX - 0.2, 1.72, -1.2], [VX - 0.1, 1.72, -1.5], [VX, 1.72, -2.6], [VX, 1.74, -2.6], 42, [VX, 1.7, -2.5], 7),
  S(HUNT, [VX - 0.1, 1.55, -0.5], [VX - 0.05, 1.6, -0.9], [VX, 1.55, -2.6], [VX, 1.6, -2.6], 46, [VX, 1.6, -2.5], 5),
  S(VOICE, [VX - 0.05, 1.72, -1.35], [VX, 1.72, -1.6], [VX, 1.7, -2.6], [VX, 1.7, -2.6], 42, [VX, 1.7, -2.5], 8),
  two(0.02, 1.85, 1.55, 52)(T[2]),
  S(CALL, [MX + 0.05, 1.42, -1.7], [MX + 0.02, 1.45, -2.0], [MX, 1.42, -3.5], [MX, 1.44, -3.5], 44, [MX, 1.4, -3.4], 6),
  S(T[3], [VX + 0.02, 1.72, -1.2], [VX - 0.02, 1.72, -1.5], [VX, 1.7, -2.6], [VX, 1.7, -2.6], 44, [VX, 1.7, -2.5], 7),
  S(HERE, [H + 0.1, 1.45, 0.3], [H + 0.12, 1.5, -0.25], [H + 0.1, 1.35, -3], [H + 0.1, 1.4, -3], 50, [H + 0.1, 1.4, -2.7], 3),
  two(0.36, 0.85, 0.6, 50)(T[4]),
  two(0.36, 0.65, 0.45, 50)(SO),
  two(0.36, 0.45, 0.25, 54)(RUN),
  S(T[5], [MX + 0.1, 1.5, -1.6], [MX + 0.05, 1.5, -2.0], [MX, 1.25, -6], [MX, 1.2, -6], 44, [MX, 1.2, -6], 3),
  S(BUT, [VX - 0.25, 1.4, -0.7], [VX - 0.12, 1.35, -1.1], [VX, 1.55, -2.6], [VX, 1.6, -2.6], 44, [VX, 1.6, -2.5], 6),
  upS(KNOWS, 0.12, 0.2, 50),
  S(T[6], [UX, -0.1, 0.62], [UX, 0.05, 0.58], [UX, 0.8, 0.02], [UX, 0.8, 0.02], 60, [UX, 0.8, 0], 5),
  upS(FIRST, 0.2, 0.34, 46),
  upS(OPEN, 0.3, 0.42, 46),
  S(T[7], [EX, 1.33, 0.55], [EX, 1.33, 0.5], [EX, 1.33, -1], [EX, 1.33, -1], 47, [EX, 1.4, -1], 2),
  upS(SEE, 0.16, 0.32, 48),
  M3(0.3, 0.24, 44, 7)(T[8]),
  upS(SCREAM, 0.1, 0.24, 50),
];
const cards = (t: number): Record<string, Card> => {
  const br = 0.006 * Math.sin(t * 2.2), shake = 0.004 * Math.sin(t * 43), hl = ease((t - HIT + 0.03) / 0.15), talk = Math.sin(t * 15) > -0.3, hm = hall(t), m = isM(t);
  // it, behind the open door
  let v: Card = { show: hm && t < T[5], tex: "v_cover", pos: [VX, br, -2.6], h: 2.2, roll: 0.012 * Math.sin(t * 2) };
  if (b(t, HIT, T[1])) v = { ...v, tex: "v_open", pos: [VX, -0.02 * hl, -2.6 + 0.35 * hl], roll: 0.012 * Math.sin(t * 34) };
  else if (b(t, T[1], HUNT)) v = { ...v, tex: "v_stand" };
  else if (b(t, HUNT, VOICE)) v = { ...v, tex: "v_listen", roll: -0.1 * ease((t - HUNT) / 0.5) };
  else if (b(t, VOICE, T[2])) v = { ...v, tex: talk ? "v_coverO" : "v_cover" };
  else if (b(t, CALL, T[3])) v = { ...v, tex: "v_listen" };
  else if (b(t, T[3], HERE)) v = { ...v, tex: talk ? "v_coverO" : "v_cover" };
  else if (b(t, HERE, T[4])) v = { ...v, tex: talk ? "v_walk" : "v_walk2" };
  else if (b(t, BUT, KNOWS)) v = { ...v, show: true, tex: "v_listen", roll: -0.16 * ease((t - BUT) / 0.4) };
  // Mum
  const run = t - T[5]; let u: Card = { show: hm, tex: "u_look", pos: [MX, br, -3.55], h: 1.62, roll: 0.01 * Math.sin(t * 1.7) };
  if (b(t, CALL, T[3])) u = { ...u, tex: Math.sin(t * 9) > -0.2 ? "u_call" : "u_look" };
  else if (b(t, HERE, T[4])) u = { ...u, tex: "u_look", pos: [MX, 0.02 * Math.abs(Math.sin(t * 6)), -3.55 + 0.45 * ease((t - HERE) / 0.9)] };
  else if (b(t, T[5], BUT)) u = { ...u, tex: "u_run", pos: [MX + 0.1 * run, 0.09 * Math.abs(Math.sin(run * 9)), -3.7 - 3.2 * run], roll: 0.07 * Math.sin(run * 9) };
  else if (t >= BUT) u = { ...u, show: false };
  const three = b(t, T[8], SCREAM), wt = three ? "m_fear" : b(t, T[2], CALL) ? "m_side" : t < RUN ? "m_fear" : "m_scare";
  return {
    v, u,
    w: { show: m, tex: wt, pos: three ? [UX - 0.6 + shake, -0.36 + br, 0] : [UX - 0.36, -0.5 + br, -0.7], h: 1.1, roll: 0.02 * Math.sin(t * 1.3) + (three ? 0.07 : 0.05) },
    clamp: { show: three, tex: "m_hand", pos: [UX + 0.04, 0.365 - 0.14 * (1 - ease((t - T[8]) / 0.2)) + shake, 0], h: 0.1, roll: 0.02 * Math.sin(t * 2) },
    me: { show: m && !three, tex: t < T[4] ? "y_me" : t < SO ? "y_me" : t < RUN ? "y_shock" : "y_scream", pos: [UX + 0.38 + (t > RUN ? shake * 1.5 : 0), -0.93 + br, -0.6], h: 1.62, roll: -0.04 + 0.01 * Math.sin(t * 1.6) },
    nails: { show: b(t, T[6], FIRST) || t >= LUNGE - 0.1, tex: "v_reachL", pos: [UX + 0.3 + 0.02 * Math.sin(t * 2.3), 2.39 - (t > SCREAM ? 0.44 * ease((t - LUNGE + 0.1) / 0.2) : 0.3 * ease((t - T[6]) / 0.25)) + 0.02 * Math.sin(t * 25), 0.06], h: -1.62, roll: 0.05 * Math.sin(t * 9) },
    ey: { show: isE(t), tex: "e_you", pos: [EX, 1.42, -1], h: 0.58 },
    ei: { show: b(t, ITS, SEE), tex: "e_it", pos: [EX + 0.012 * Math.sin(t * 40) * Math.exp(-(t - ITS) * 6), 0.82, -0.99], h: 0.58 * (1 + 0.25 * Math.exp(-(t - ITS) * 14)) },
  };
};
const build = (maps: Maps) => {
  const root = new THREE.Group(), B = mk(root);
  // --- the front hall: wallpaper, a door standing open, the street outside
  const paper = toon("#ffffff", painted("#5a4660", 512, 512, 1.6, (g) => { for (let y = 0; y < 512; y += 64) for (let x = (y / 64) % 2 ? 0 : 32; x < 512; x += 64) { g.fillStyle = "rgba(230,180,150,.24)"; g.beginPath(); g.ellipse(x, y + 32, 9, 20, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(x, y + 32, 20, 6, 0, 0, 7); g.fill(); } }, 2, 1)), trim = toon("#ffffff", planks("#8a5a3a", 2)), red = toon("#ffffff", planks("#a83a34", 4)), brass = toon("#d0a34a");
  const seg = (x0: number, x1: number, y0: number, y1: number) => B.box([H + (x0 + x1) / 2, (y0 + y1) / 2, -3], [x1 - x0, y1 - y0, 0.14], paper); seg(-2.2, -0.95, 0, 2.7); seg(0.15, 2.2, 0, 2.7); seg(-0.95, 0.15, 2.2, 2.7);
  for (const x of [-0.98, 0.18]) B.box([H + x, 1.12, -2.93], [0.1, 2.26, 0.12], trim); B.box([H - 0.4, 2.24, -2.93], [1.26, 0.1, 0.12], trim); B.box([H + 1.2, 0.1, -2.9], [2.0, 0.2, 0.05], trim); B.box([H - 1.6, 0.1, -2.9], [1.2, 0.2, 0.05], trim);
  for (const s of [-1, 1]) B.box([H + s * 1.5, 1.35, -1], [0.1, 2.7, 4.2], paper); B.box([H, -0.05, -1], [3.2, 0.1, 4.2], toon("#ffffff", planks("#8a5638", 7))); B.box([H, 2.72, -1], [3.2, 0.06, 4.2], toon("#6a5a6a")); B.box([H - 0.4, 0.015, -2.35], [0.95, 0.03, 0.55], toon("#ffffff", painted("#8a6a34", 128, 128, 2)));
  const door = B.group([H + 0.14, 0, -2.9]); door.rotation.y = -1.36; B.box([0.52, 1.1, 0], [1.04, 2.16, 0.06], red, door); for (const y of [0.55, 1.5]) for (const z of [-0.04, 0.04]) B.box([0.52, y, z], [0.7, 0.62, 0.02], toon("#c8564a"), door); for (const z of [-0.07, 0.07]) B.ball([0.94, 1.05, z], 0.045, brass, door);
  for (let i = 0; i < 3; i++) { B.ball([H + 1.42, 1.75, -2.2 + i * 0.45], 0.04, brass); } B.box([H + 1.18, 1.7, -2.9], [0.36, 0.46, 0.04], trim); B.sheet([H + 1.18, 1.7, -2.87], 0.27, 0.37, toon("#7fa08c"));
  const night = tex(1024, 1024, (g) => { const q = g.createLinearGradient(0, 0, 0, 1024); q.addColorStop(0, "#0c1440"); q.addColorStop(0.7, "#3a5a90"); q.addColorStop(1, "#7a90a8"); g.fillStyle = q; g.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 120; i++) { g.fillStyle = `rgba(255,250,225,${rnd(0.3, 0.9)})`; g.fillRect(rnd(0, 1024), rnd(0, 620), 3, 3); } });
  { const s = new THREE.Mesh(new THREE.PlaneGeometry(40, 26), new THREE.MeshBasicMaterial({ map: night, fog: false })); s.position.set(H, 8, -30); s.layers.set(NOINK); root.add(s); } B.box([H, -0.08, -13], [30, 0.1, 20], toon("#ffffff", painted("#4a5468", 512, 512, 1.8, undefined as any, 6, 5))); B.box([H - 0.4, -0.02, -6], [1.5, 0.05, 6], toon("#ffffff", painted("#8a8490", 256, 256, 2)));
  for (let i = 0; i < 6; i++) { const x = H - 8.6 + i * 3.3; B.box([x, 1.9, -19], [3.0, 4.2, 1], toon(["#8a4a44", "#6a5a7a", "#9a6a44", "#5a6a7a", "#8a4a5a", "#6a4a3a"][i])); const r = B.box([x, 4.2, -19], [3.1, 1.2, 1.1], toon("#2a2438")); r.scale.x = 0.9; for (const k of [-0.8, 0.8]) B.sheet([x + k, 2.6, -18.45], 0.8, 0.9, glow(i % 2 === (k > 0 ? 1 : 0) ? "#ffd27a" : "#2a3a5a", 1.1)); B.box([x, 0.8, -18.45], [0.7, 1.7, 0.05], toon("#2f4a5a")); }
  B.cyl([H - 1.6, 1.9, -9], 0.05, 3.9, toon("#1c2230")); B.ball([H - 1.6, 3.9, -9], 0.17, glow("#ffe2a0", 2.2)); { const h = halo("#ffd890", 0.8, 3.6, 0.45); h.position.set(H - 1.6, 3.9, -9); root.add(h); }
  B.box([EX, 1.3, -1.1], [6, 6, 0.05], new THREE.MeshBasicMaterial({ color: "#07060c", fog: false }));
  const hemi = B.light(new THREE.HemisphereLight("#a8b8d8", "#4a3a50", 0.6), [0, 5, 0]), out = B.light(new THREE.PointLight("#ffe0a8", 0, 9, 1.3), [MX - 0.2, 1.9, -2.6]), itL = B.light(new THREE.PointLight("#8effd0", 0, 6, 1.3), [VX + 0.2, 1.5, -1.3]), warm = B.light(new THREE.PointLight("#ffb880", 0, 7, 1.3), [H, 2.3, -0.6]), far = B.light(new THREE.PointLight("#ffd890", 0, 16, 1.2), [H - 0.8, 3, -7.5]);
  // --- under the floor
  const earth = toon("#ffffff", painted("#3a2c3a", 512, 512, 2.4, undefined as any, 2, 2)), beam = toon("#ffffff", planks("#6a4a3c", 2)), board = toon("#ffffff", planks("#7a5644", 1));
  B.box([UX, -0.55, 0], [3.4, 0.1, 4.4], earth).castShadow = false;
  const torn: THREE.Object3D[] = []; for (let i = 0; i < 14; i++) { const x = -1.52 + i * 0.225 + (i > 6 ? 0.15 : 0), o = B.soft([UX + x, 0.82, 0], [0.165, 0.04, 4.4], 0.006, board); if (i > 4 && i < 9) { o.userData = { x: UX + x, i }; torn.push(o); } }
  for (const z of [-1.35, 1.45]) B.soft([UX, 0.72, z], [3.2, 0.16, 0.12], 0.012, beam);
  const tally = (w: number, h: number, seed: number) => tex(w, h, (g) => { g.fillStyle = "#4e3850"; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 128) { g.fillStyle = `rgba(20,8,26,${0.1 + ((y / 128 + seed) % 3) * 0.1})`; g.fillRect(0, y, w, 128); g.fillStyle = "#140a18"; g.fillRect(0, y, w, 6); } for (let y = 18; y < h - 40; y += 62) for (let x = 16; x < w - 60; x += 82) { if (rnd(0, 1) < 0.05) continue; for (let k = 0; k < 5; k++) { g.strokeStyle = k % 2 ? "#f0cfa0" : "#e0b888"; g.lineWidth = rnd(3.5, 6); g.beginPath(); if (k < 4) { g.moveTo(x + k * 14 + rnd(-2, 2), y + rnd(-3, 5)); g.lineTo(x + k * 14 + rnd(-3, 3), y + 44 + rnd(-5, 4)); } else { g.moveTo(x - 8, y + 36 + rnd(-4, 4)); g.lineTo(x + 54, y + 8 + rnd(-4, 4)); } g.stroke(); } } });
  const wallM = (w: number, h: number, s: number) => toon("#ffffff", tally(w, h, s)); B.sheet([UX + 1.55, 0.13, 0], 4.4, 1.36, wallM(2200, 680, 0), -Math.PI / 2); B.sheet([UX - 1.55, 0.13, 0], 4.4, 1.36, wallM(2200, 680, 1), Math.PI / 2); B.sheet([UX, 0.13, -2.1], 3.2, 1.36, wallM(1600, 680, 2)); B.sheet([UX, 0.13, 2.1], 3.2, 1.36, wallM(1600, 680, 1), Math.PI);
  for (const [x, z] of [[-1.2, -1.2], [1.2, -1.3]]) B.soft([UX + x, 0.1, z], [0.16, 1.3, 0.16], 0.012, beam);
  const over = B.box([UX, 2.4, 0], [9, 0.05, 11], new THREE.MeshBasicMaterial({ color: "#1d4a50", fog: false })); over.castShadow = false;
  const flatCard = (n: string, w: number, h: number, y: number) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshLambertMaterial({ map: maps[n], alphaTest: 0.5, side: THREE.DoubleSide, emissive: "#ffffff", emissiveMap: maps[n], emissiveIntensity: 0.4 })); o.rotation.x = Math.PI / 2; o.position.set(UX, y, 0); o.layers.set(NOINK); root.add(o); return o; };
  const faces = ["f_calm", "f_eyeH", "f_eye", "f_eyeO"].map((n) => flatCard(n, 0.86, 1.03, 0.87)), lying = flatCard("v_stand", 0.86, 2.04, 0.875); faces.forEach((o) => { const k = 0.57, g = new THREE.PlaneGeometry(0.86, 1.03 * k), u = g.attributes.uv; g.translate(0, 1.03 * (1 - k) / 2, 0); for (let i = 0; i < u.count; i++) u.setY(i, 1 - k + k * u.getY(i)); o.geometry = g; });
  const uTop = B.light(new THREE.PointLight("#8effe0", 0, 5, 1.2), [UX, 1.35, 0]), uFill = B.light(new THREE.PointLight("#c8a8ff", 0, 4, 1.2), [UX + 0.6, 0.2, 0.9]), uWarm = B.light(new THREE.PointLight("#ffb070", 0, 3, 1.3), [UX + 0.3, 0.6, -0.2]);
  return { root, update: (t: number) => {
    const A = hall(t), U = isUp(t) || isM(t), rip = t >= T[6], up = isUp(t);
    hemi.intensity = A ? 0.55 : 0.42; out.intensity = A ? 5 : 0; itL.intensity = A ? 4.4 : 0; warm.intensity = A ? 2.6 : 0; far.intensity = A ? 22 : 0;
    uTop.intensity = U ? (rip ? 5.5 : 4.5) : 0; uFill.intensity = U ? 2.6 : 0; uWarm.intensity = isM(t) ? 2.8 : up ? 0.9 : 0; uFill.color.set(up ? "#a8ffd0" : "#c8a8ff"); uWarm.position.set(UX + 0.1, 0.35, 0.3); uFill.position.set(UX + 0.5, 0.25, isM(t) ? 0.7 : 0.9);
    // the boards are torn away
    torn.forEach((o) => { const u = o.userData, k = Math.max(0, t - T[6] - 0.12 - (u.i % 2) * 0.16); o.visible = !(rip && k > 0.7); o.position.set(u.x + (u.i < 7 ? -1 : 1) * 1.2 * k, 0.82 + 2.6 * k * k + (rip && k === 0 ? 0.012 * Math.sin(t * 60) : 0), 0); o.rotation.z = (u.i < 7 ? 1 : -1) * 2.2 * k; });
    const say = t < OPEN ? 0 : t < OPEN + 0.18 ? 1 : t < E[6] + 0.2 && t < T[7] ? 2 : b(t, SEE, SEE + 0.35) ? 2 : 3, low = rip ? 0.05 : 0; faces.forEach((o, i) => { o.visible = up && i === say; o.position.set(UX - 0.012 + 0.008 * Math.sin(t * 1.5), 0.87 - low - 0.03 * ease((t - LUNGE) / 0.2) - (t >= SEE ? 0.03 * ease((t - SEE - 0.3) / 0.2) : 0), 0.1); });
    lying.visible = up; lying.position.set(UX - 0.012, 0.875 - low, 0.1 - 0.4545);
  } };
};
const cfg: Cfg = { dir: "count4", names: ["v_cover", "v_coverO", "v_listen", "v_stand", "v_open", "v_walk", "v_walk2", "v_reachL", "f_calm", "f_eyeH", "f_eye", "f_eyeO", "m_side", "m_fear", "m_scare", "m_hand", "u_look", "u_call", "u_run", "y_me", "y_shock", "y_scream", "e_you", "e_it"], frames: COUNT4_FRAMES, shots, cards, build, dim: /none/, hit: HIT, kick: LUNGE, bg: "#0a1016", rim: ["#6b3510", "#1b3d78"], grade: { ky: [0, 0.09, 0.26, 0.56, 0.83, 0.95, 1], sat: [1.0, 1.14, 1.12] }, sway: () => 0.004, dust: "#d8ffe8" };
export const Count4Short: React.FC = () => <CardShort cfg={cfg} />;
