// SHE WHO STEPS, the Pisadeira (@hideorscream, 30 Dec, folklore of Brazil): a tiled roof under the moon (x=120), the table (x=0), two beds seen from above (x=40), the tiles over your bed (x=80)
import React from "react";
import * as THREE from "three";
import { CardShort, Card, Cfg, S, V, NOINK, ease, rnd, tex, toon, painted, glow, halo, Maps } from "../kit/Stage";
import { mk, planks, words } from "../kit/build";
import { ThreatCard } from "../kit/ThreatCard";
import lines from "./lines.json";

const T = lines.map((l) => l.start), E = lines.map((l) => l.end), at = words(lines);
export const PISA1_FRAMES = Math.round((lines[lines.length - 1].end + 0.9) * 30);
// beats shared with pisa1/make.py
const NEAR = at(0, "threat") - 0.05, HIT = at(0, "seven") + 0.04, EAT = at(1, "and") - 0.05, BACKS = at(2, "and") - 0.05, ONB = at(3, "and") - 0.05, STEPS = at(4, "and") - 0.05, LAND = at(4, "steps") + 0.05, MOVE = at(5, "but") - 0.05, HEAVY = at(5, "and") - 0.05, SIS = at(6, "if") - 0.05, NAILS = at(7, "those") - 0.05, SCREAM = at(8, "or") - 0.05, LUNGE = E[8] + 0.05;
const b = (t: number, a: number, z: number) => t >= a && t < z, D = 0, B = 40, C = 80, R = 120, YX = B - 0.85, SX = B + 0.85;
const bedS = (t0: number, x: number, y: number, d0: number, d1: number, fov: number, k = 5, x2 = x, y2 = y) => S(t0, [x, y, -3 + d0], [x2, y2, -3 + d1], [x, y, -3], [x2, y2, -3], fov, [x2, y2, -2.9], k);
const shots = [
  S(0, [R + 0.5, 1.5, 1.6], [R + 0.3, 1.6, 0.9], [R, 2.3, -3], [R, 2.35, -3], 46, [R, 2.2, -3], 3),
  S(NEAR, [R - 0.12, 2.2, -0.2], [R - 0.06, 2.3, -0.6], [R, 2.4, -3], [R, 2.45, -3], 42, [R, 2.4, -3], 4),
  S(HIT, [R, 2.2, -1.25], [R, 2.22, -1.5], [R, 2.32, -3], [R, 2.34, -3], 50, [R, 2.3, -2.9], 6),
  S(T[1], [R - 1.0, 1.1, 3.4], [R - 0.7, 1.2, 2.7], [R - 0.05, 2.05, -3], [R, 2.1, -3], 46, [R, 2.1, -3], 2),
  S(EAT, [D + 0.15, 1.45, 0.75], [D + 0.05, 1.55, 0.3], [D, 1.45, -2.5], [D, 1.6, -2.5], 56, [D, 1.6, -2.4], 3),
  S(T[2], [D + 0.08, 2.35, -0.75], [D + 0.04, 2.2, -0.95], [D, 0.78, -1.8], [D, 0.78, -1.8], 46, [D, 0.8, -1.9], 4),
  bedS(BACKS, YX, 1.55, 3.0, 2.6, 46),
  S(T[3], [D - 0.25, 1.35, -0.95], [D - 0.15, 1.38, -1.2], [D, 1.32, -2.5], [D, 1.34, -2.5], 46, [D, 1.35, -2.4], 5),
  bedS(ONB, YX, 1.95, 1.7, 1.4, 46, 5),
  S(T[4], [C - 0.1, 1.3, -0.7], [C, 1.32, -1.2], [C, 1.42, -3], [C, 1.42, -3], 48, [C, 1.4, -3], 4),
  bedS(STEPS, YX, 1.5, 3.4, 2.9, 48),
  bedS(T[5], YX, 2.05, 1.35, 1.15, 44, 6),
  bedS(MOVE, YX, 1.5, 2.7, 2.5, 46),
  S(HEAVY, [C, 1.0, 0.3], [C, 0.95, -0.15], [C, 1.32, -2.4], [C, 1.42, -2.4], 50, [C, 1.4, -2.3], 4),
  bedS(T[6], YX, 2.0, 1.6, 1.3, 44, 6),
  bedS(SIS, B - 0.06, 1.45, 5.5, 5.1, 52, 3, B + 0.08),
  bedS(T[7], SX, 2.0, 1.7, 1.35, 44, 6),
  bedS(NAILS, YX, 1.92, 1.6, 1.25, 44, 6),
  bedS(T[8], YX, 1.98, 1.35, 1.2, 42, 6),
  S(SCREAM, [R, 2.1, -1.0], [R, 2.12, -1.35], [R, 2.2, -2.8], [R, 2.22, -2.8], 48, [R, 2.2, -2.7], 6),
];
const cards = (t: number): Record<string, Card> => {
  const br = 0.006 * Math.sin(t * 2.2), shake = 0.004 * Math.sin(t * 43), hl = ease((t - HIT + 0.03) / 0.16), lg = ease((t - LUNGE + 0.03) / 0.2), dr = ease((t - LAND + 0.22) / 0.22);
  const jolt = t > LAND ? 0.05 * Math.exp(-(t - LAND) * 8) * Math.sin((t - LAND) * 55) : 0, heavy = 0.02 * Math.max(0, Math.sin(t * 5));
  // her, whole
  let w: Card = { show: false, tex: "p_crouch", pos: [R, 1.42 + br, -3], h: 1.5, roll: 0.02 * Math.sin(t * 1.4) };
  if (t < HIT) w = { ...w, show: true, tex: t < NEAR ? "p_crouch" : "p_crouchL" };
  else if (b(t, T[1], EAT)) w = { ...w, show: true, roll: 0.05 * Math.sin(t * 2.6) };
  else if (b(t, STEPS, T[5])) w = { ...w, show: t > LAND - 0.22, tex: "p_crouchL", pos: [YX, 0.3 + 1.1 * (1 - dr) + jolt, -2.75 + 0.6 * (1 - dr)], h: 1.4 + 0.7 * (1 - dr) };
  else if (b(t, MOVE, HEAVY)) w = { ...w, show: true, tex: "p_crouch", pos: [YX, 0.3 - heavy, -2.75], h: 1.4 };
  else if (b(t, HEAVY, T[6])) w = { ...w, show: true, tex: "p_stand", pos: [C, 0.5 - heavy, -2.2], h: 2.0 };
  else if (b(t, SIS, T[7])) w = { ...w, show: true, tex: "p_crouch", pos: [YX, 0.3 - heavy, -2.75], h: 1.4 };
  // her face
  let f: Card = { show: false, tex: "f_laugh", pos: [R, 1.9, -3], h: 1.0, roll: 0 };
  if (b(t, HIT, T[1])) f = { ...f, show: true, h: 0.98, pos: [R, 1.99, -3.2 + 0.4 * hl], roll: 0.014 * Math.sin(t * 34) };
  else if (b(t, EAT, T[2])) f = { ...f, show: true, tex: "f_still", pos: [D + 0.04, 2.98 - 0.32 * ease((t - EAT - 0.1) / 0.5), -2.95], h: -1.05, roll: 0.05 * Math.sin(t * 2) };
  else if (b(t, T[4], STEPS)) f = { ...f, show: t > T[4] + 0.25, tex: "f_still", pos: [C, 0.78 + 0.1 * ease((t - T[4] - 0.3) / 0.5), -3.35], h: 1.15 };
  else if (t >= SCREAM) f = { ...f, show: true, pos: [R, 1.46 + br, -2.8 + 0.45 * lg], h: 1.3 * (1 + 0.15 * lg), roll: 0.03 * Math.sin(t * 2) + 0.02 * lg * Math.sin(t * 40) };
  const bedOn = b(t, BACKS, T[3]) || b(t, ONB, T[4]) || b(t, STEPS, HEAVY) || b(t, T[6], SCREAM), awake = t >= T[5], push = b(t, LAND, SCREAM) ? 0.012 * Math.sin(t * 5) : 0;
  const reach = ease((t - NAILS + 0.02) / 0.45);
  return {
    w, f,
    you: { show: bedOn, tex: !awake ? "b_sleep" : b(t, T[5], MOVE) || b(t, NAILS, T[8]) ? "b_shock" : "b_side", pos: [YX + (awake ? shake : 0) + jolt * 0.6, push, -2.95], h: 2.6 + (awake ? 0 : 0.008 * Math.sin(t * 2.4)) },
    sis: { show: bedOn, tex: "s_sleep", pos: [SX, 0, -2.95], h: 2.6 + 0.01 * Math.sin(t * 2.1) },
    claw: { show: b(t, NAILS, SCREAM), tex: "claw", pos: [YX + 0.03 + 0.012 * Math.sin(t * 3), 0.95 + 0.98 * reach + 0.012 * Math.sin(t * 7), -2.7], h: -1.35, roll: 0.03 * Math.sin(t * 2) },
    eat: { show: b(t, EAT, T[2]) || b(t, T[3], ONB), tex: t < T[2] ? "y_look" : "y_up", pos: [D, 0.05 + br, -2.4], h: 1.55, roll: 0.01 * Math.sin(t * 2) },
  };
};
const build = (maps: Maps) => {
  const root = new THREE.Group(), K = mk(root);
  const sky = tex(1024, 1024, (g) => { const q = g.createLinearGradient(0, 0, 0, 1024); q.addColorStop(0, "#0a1440"); q.addColorStop(0.5, "#23407e"); q.addColorStop(0.8, "#5a6aa0"); q.addColorStop(1, "#c88a78"); g.fillStyle = q; g.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 200; i++) { g.fillStyle = `rgba(255,250,225,${rnd(0.3, 1)})`; const s = rnd(1, 4); g.fillRect(rnd(0, 1024), rnd(0, 700), s, s); } });
  const tileT = (c: string, rx: number, ry: number) => painted(c, 512, 512, 1.4, (g) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const X = x * 64 + (y % 2 ? 32 : 0), Y = y * 64; g.fillStyle = ["#b8542e", "#a24426", "#cc6a3a", "#8e3a24"][(x * 3 + y * 5) % 4]; for (const o of [0, -512]) { g.beginPath(); g.moveTo(X + o, Y); g.lineTo(X + o + 64, Y); g.lineTo(X + o + 64, Y + 44); g.quadraticCurveTo(X + o + 32, Y + 78, X + o, Y + 44); g.fill(); g.strokeStyle = "#2a1014"; g.lineWidth = 5; g.stroke(); g.fillStyle = "rgba(255,220,170,.2)"; g.fillRect(X + o + 12, Y + 4, 10, 40); g.fillStyle = ["#b8542e", "#a24426", "#cc6a3a", "#8e3a24"][(x * 3 + y * 5) % 4]; } } }, rx, ry);
  // --- the roof
  { const s = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshBasicMaterial({ map: sky, fog: false })); s.position.set(R, 8, -24); s.layers.set(NOINK); root.add(s);
    const m = new THREE.Mesh(new THREE.CircleGeometry(2.7, 56), glow("#fff0c4", 1.15)); m.position.set(R + 0.3, 5.0, -18); m.layers.set(NOINK); root.add(m); const mh = halo("#ffe9b0", 0.6, 11, 0.4); mh.position.set(R + 0.3, 5.0, -18.5); root.add(mh);
    const r = K.box([R, 0.72, -1.95], [9, 0.12, 2.6], toon("#ffffff", tileT("#b8542e", 5, 1.6))); r.rotation.x = 0.58; const rb = K.box([R, 0.72, -4.1], [9, 0.12, 2.6], toon("#ffffff", tileT("#8e3a24", 5, 1.6))); rb.rotation.x = -0.58;
    for (let i = 0; i < 26; i++) { const o = K.cyl([R - 4.4 + i * 0.35, 1.45, -3.02], 0.12, 0.38, toon(i % 2 ? "#cc6a3a" : "#a24426")); o.rotation.z = Math.PI / 2; }
    K.box([R, -0.4, -1.4], [8.4, 1.5, 2.4], toon("#ffffff", painted("#e6d6b8", 512, 512, 1.6))); for (const x of [-1.5, 1.6]) { K.box([R + x, -0.15, -0.18], [0.8, 0.8, 0.06], toon("#2f6a9a")); K.sheet([R + x, -0.15, -0.14], 0.62, 0.62, glow("#ffcf7a", 1.3)); K.box([R + x, -0.15, -0.12], [0.05, 0.62, 0.03], toon("#2f6a9a")); }
    K.box([R + 1.75, 1.6, -3.6], [0.5, 1.2, 0.5], toon("#ffffff", painted("#d8c4a0", 256, 256, 1.8))); K.box([R + 1.75, 2.22, -3.6], [0.62, 0.1, 0.62], toon("#a24426"));
    for (const [x, z, h] of [[-3.4, -9, 4.2], [3.9, -11, 5.2], [-5.5, -13, 5.6]]) { K.cyl([R + x, h / 2 - 1, z], 0.13, h, toon("#3a2a30")); for (let k = 0; k < 5; k++) { const o = K.ball([R + x + rnd(-0.8, 0.8), h - 0.8 + rnd(-0.4, 0.5), z + rnd(-0.3, 0.3)], rnd(0.6, 1), toon(k % 2 ? "#1f5a4c" : "#2c7a5a")); o.scale.y = 0.7; } } }
  // --- the table: blue band, saints' picture, lamp, and a gap in the ceiling
  { const w = painted("#e0c89a", 512, 512, 1.6), W = toon("#ffffff", w), blue = toon("#ffffff", painted("#2f7a9a", 256, 256, 1.6)), dark = toon("#ffffff", planks("#5a3420", 3));
    K.box([D, 1.4, -3.3], [5, 2.9, 0.1], W); K.box([D, 0.45, -3.23], [5, 0.9, 0.05], blue); for (const s of [-1, 1]) { K.box([D + s * 1.75, 1.4, -1.5], [0.1, 2.9, 4], W); K.box([D + s * 1.69, 0.45, -1.5], [0.05, 0.9, 4], blue); } K.box([D, -0.05, -1.4], [5, 0.1, 4.2], toon("#ffffff", planks("#8a5030", 7)));
    for (const [x, wd] of [[-1.15, 1.5], [1.2, 1.4]]) K.box([D + x, 2.68, -1.5], [wd, 0.08, 4], toon("#ffffff", planks("#8a5a34", 6))); K.box([D, 2.68, -1.05], [1, 0.08, 2.9], toon("#ffffff", planks("#8a5a34", 4))); K.box([D, 3.6, -3.2], [2.2, 1.7, 0.05], new THREE.MeshBasicMaterial({ color: "#0a1230" }));
    for (const x of [-0.46, 0.5]) K.box([D + x, 2.62, -1.5], [0.09, 0.12, 4], dark);
    K.box([D, 0.72, -1.75], [1.9, 0.07, 1.1], dark); const cl = new THREE.Mesh(new THREE.PlaneGeometry(1.45, 1.1), new THREE.MeshLambertMaterial({ map: maps.table, alphaTest: 0.5, emissive: "#ffffff", emissiveMap: maps.table, emissiveIntensity: 0.12 })); cl.rotation.x = -Math.PI / 2; cl.position.set(D, 0.765, -1.75); cl.receiveShadow = true; cl.layers.set(NOINK); root.add(cl);
    for (const x of [-0.85, 0.85]) K.box([D + x, 0.36, -1.35], [0.08, 0.72, 0.08], dark);
    for (const [x, c] of [[-1.05, "#c0443a"], [1.1, "#3c9a70"]] as [number, string][]) { K.box([D + x, 1.75, -3.22], [0.5, 0.62, 0.05], dark); K.sheet([D + x, 1.75, -3.18], 0.4, 0.52, toon("#ffffff", painted(c, 128, 160, 1.6, (g) => { g.fillStyle = "#f0d8a0"; g.beginPath(); g.arc(64, 64, 24, 0, 7); g.fill(); g.fillRect(40, 88, 48, 50); }))); } }
  // --- the bedroom floor, seen from above (it stands upright, facing us)
  { K.box([B, 1.3, -3.06], [7, 5, 0.06], toon("#ffffff", planks("#9a5a34", 12))).castShadow = false; const rg = K.cyl([B, 0.55, -3.0], 0.62, 0.02, toon("#ffffff", painted("#c04a5a", 256, 256, 1.6)), undefined, 0.62, 40); rg.rotation.x = Math.PI / 2; const r2 = K.cyl([B, 0.55, -2.985], 0.44, 0.02, toon("#f0c878"), undefined, 0.44, 40); r2.rotation.x = Math.PI / 2; const r3 = K.cyl([B, 0.55, -2.97], 0.26, 0.02, toon("#2f7a9a"), undefined, 0.26, 40); r3.rotation.x = Math.PI / 2;
    K.box([B, 2.25, -2.93], [0.24, 0.42, 0.2], toon("#ffffff", planks("#6a3c22", 2))); const lm = K.cyl([B, 2.25, -2.8], 0.085, 0.05, glow("#ffd890", 1.6)); lm.rotation.x = Math.PI / 2; K.box([B, 2.95, -2.98], [7, 0.4, 0.2], toon("#ffffff", painted("#e0c89a", 256, 256, 1.6))); }
  // --- the tiles over your bed, from below, one of them loose
  const loose = K.group([C, 1.42, -2.98]);
  { const t = toon("#ffffff", tileT("#a24426", 1, 1)), hw = 0.42, hh = 0.4; const seg = (x0: number, x1: number, y0: number, y1: number) => { const m = toon("#ffffff", tileT("#a24426", (x1 - x0) / 1.4, (y1 - y0) / 1.4)); K.box([C + (x0 + x1) / 2, 1.42 + (y0 + y1) / 2, -3.06], [x1 - x0, y1 - y0, 0.08], m); };
    seg(-2.6, -hw, -2.2, 2.4); seg(hw, 2.6, -2.2, 2.4); seg(-hw, hw, hh, 2.4); seg(-hw, hw, -2.2, -hh); const wd = toon("#ffffff", planks("#6a4028", 1)); for (const y of [-1.5, -0.52, 0.52, 1.5]) K.box([C, 1.42 + y, -2.98], [5.2, 0.12, 0.1], wd); for (const x of [-1.4, -0.54, 0.54, 1.4]) K.box([C + x, 1.42, -2.94], [0.1, 4.6, 0.1], wd);
    K.box([0, 0, 0], [0.92, 0.88, 0.05], t, loose); const s = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.MeshBasicMaterial({ map: sky, fog: false, color: "#8a9ac8" })); s.position.set(C, 1.2, -4.6); s.layers.set(NOINK); root.add(s); }
  // your quilt, when you look up at her from the pillow
  const quilt = K.box([C, 0.32, -1.6], [2.6, 0.4, 2.0], toon("#ffffff", painted("#d8483a", 512, 512, 1.4, (g) => { const c = ["#d8483a", "#f0c04a", "#2f6a9a"]; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = c[(x * 2 + y) % 3]; g.fillRect(x * 64, y * 64, 62, 62); g.fillStyle = c[(x * 2 + y + 1) % 3]; g.beginPath(); g.moveTo(x * 64 + 32, y * 64 + 10); g.lineTo(x * 64 + 54, y * 64 + 32); g.lineTo(x * 64 + 32, y * 64 + 54); g.lineTo(x * 64 + 10, y * 64 + 32); g.fill(); } })));
  const hemi = K.light(new THREE.HemisphereLight("#a8b8f0", "#6a4a4a", 0.8), [0, 5, 0]), key = K.light(new THREE.PointLight("#ffc070", 6, 9, 1.4), [0, 2, 0]), cool = K.light(new THREE.PointLight("#8ab0ff", 5, 9, 1.4), [0, 2, 0]);
  return { root, update: (t: number) => {
    const roof = t < EAT || t >= SCREAM, din = b(t, EAT, BACKS) || b(t, T[3], ONB), sky_ = b(t, T[4], STEPS) || b(t, HEAVY, T[6]), fk = 1 + 0.05 * Math.sin(t * 11) + 0.03 * Math.sin(t * 27);
    if (roof) { key.position.set(R - 0.9, 2.7, -1.2); key.intensity = 5; key.color.set("#ffd8a0"); cool.position.set(R + 1.4, 3.2, -1.8); cool.intensity = 6; hemi.intensity = 0.85; }
    else if (din) { key.position.set(D - 0.2, 1.75, -0.9); key.intensity = 6 * fk; key.color.set("#ffc070"); cool.position.set(D + 0.1, 2.35, -2.3); cool.intensity = b(t, EAT, T[2]) ? 1.6 : 1; hemi.intensity = 0.55; }
    else if (sky_) { key.position.set(C - 0.5, 0.9, -1.0); key.intensity = 4.4 * fk; key.color.set("#ffb070"); cool.position.set(C + 0.5, 2.3, -1.4); cool.intensity = 2.6; hemi.intensity = 0.55; }
    else { key.position.set(B, 2.3, -1.9); key.intensity = 5 * fk; key.color.set("#ffc888"); cool.position.set(YX - 0.6, 1.2, -1.2); cool.intensity = 4.5; hemi.intensity = 0.7; }
    const sl = ease((t - T[4] - 0.1) / 0.7); loose.position.set(C + 0.98 * sl, 1.42 + 0.03 * Math.sin(t * 40) * (sl > 0 && sl < 1 ? 1 : 0), -2.98); loose.visible = b(t, T[4], STEPS); quilt.visible = b(t, HEAVY, T[6]);
  } };
};
const cfg: Cfg = { dir: "pisa1", names: ["f_still", "f_laugh", "p_stand", "p_crouch", "p_crouchL", "claw", "b_sleep", "b_shock", "b_side", "s_sleep", "table", "y_look", "y_up"], frames: PISA1_FRAMES, shots, cards, build, dim: /^none$/, kick: LUNGE, hit: HIT, bg: "#101a40", dust: "#ffdca0", rim: ["#6b3510", "#1b3d78"], grade: { ky: [0, 0.09, 0.26, 0.56, 0.83, 0.95, 1], sat: [1.0, 1.14, 1.12] } };
export const Pisa1Short: React.FC = () => <><CardShort cfg={cfg} /><ThreatCard name="PISADEIRA" aka="SHE WHO STEPS" place="BRAZIL" level={7} word="DANGEROUS" from={NEAR} hit={HIT} until={T[1]} /></>;
