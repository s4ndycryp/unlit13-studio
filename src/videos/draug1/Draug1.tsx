// HE ROWS HALF A BOAT, the Draugen (@hideorscream, 31 Dec, folklore of Norway): one fjord at night, two boats, you and your brother
import React from "react";
import * as THREE from "three";
import { CardShort, Card, Cfg, S, NOINK, ease, rnd, tex, toon, painted, glow, halo, Maps } from "../kit/Stage";
import { mk, words } from "../kit/build";
import { ThreatCard } from "../kit/ThreatCard";
import lines from "./lines.json";

const T = lines.map((l) => l.start), E = lines.map((l) => l.end), at = words(lines);
export const DRAUG1_FRAMES = Math.round((lines[lines.length - 1].end + 0.9) * 30);
// beats shared with draug1/make.py
const NEAR = at(0, "threat") - 0.05, HIT = at(0, "eight") + 0.04, WEED = at(1, "with") - 0.05, PAIR = at(2, "rowing") - 0.05, CALLS = at(3, "and") - 0.05, OVER = at(4, "him") - 0.3, KEEP = at(5, "keep") - 0.2, GONE = at(5, "and") - 0.05, CREW = at(6, "and") - 0.05, THIRD = at(6, "three") - 0.05, SCREAM = at(7, "or") - 0.05, LUNGE = E[7] + 0.05;
const b = (t: number, a: number, z: number) => t >= a && t < z, bob = (t: number, k = 0) => 0.025 * Math.sin(t * 1.9 + k), YX = 0.12, BXX = -0.55, SEAT = 0.72;
const shots = [
  S(0, [0.9, 0.75, 3.6], [0.5, 0.7, 2.7], [0.35, 0.72, -0.9], [0.1, 0.72, -0.9], 50, [0.1, 0.7, -0.9], 4),
  S(HIT, [0, 0.72, 1.5], [0, 0.72, 1.25], [0, 0.72, -0.9], [0, 0.74, -0.9], 46, [0, 0.95, -0.7], 7),
  S(T[1], [-0.5, 0.75, 2.6], [-0.15, 0.8, 1.9], [0.1, 0.72, -0.9], [0.1, 0.78, -0.9], 52, [0.1, 0.75, -0.9], 3),
  S(WEED, [0.1, 0.78, 1.1], [0.05, 0.78, 0.8], [0, 0.74, -0.9], [0, 0.74, -0.9], 42, [0, 0.95, -0.7], 8),
  S(T[2], [0.35, 1.0, 5.6], [0.2, 0.95, 4.7], [0.05, 0.72, 0], [0.05, 0.7, 0], 46, [0, 0.6, 0], 2),
  S(PAIR, [-0.2, 0.92, 2.5], [-0.2, 0.95, 2.1], [-0.2, 0.85, 0], [-0.2, 0.88, 0], 46, [-0.2, 0.9, 0], 5),
  S(T[3], [0.7, 0.95, 3.9], [0.8, 0.92, 3.4], [0.75, 0.75, -0.3], [0.86, 0.78, -0.3], 48, [0.9, 0.8, -0.5], 3),
  S(CALLS, [0.5, 1.0, 1.7], [0.52, 1.0, 1.45], [0.5, 0.98, -0.4], [0.54, 0.98, -0.4], 46, [0.7, 1.0, -0.5], 6),
  S(T[4], [-0.15, 0.98, 1.85], [-0.18, 1.0, 1.55], [-0.2, 0.93, -0.1], [-0.2, 0.95, -0.1], 46, [-0.2, 1.0, -0.1], 6),
  S(OVER, [0.5, 0.9, 4.2], [0.2, 0.7, 3.2], [0, 0.35, 0], [0, 0.32, 0], 46, [0, 0.3, 0], 3),
  S(T[5], [0.12, 1.02, 1.5], [0.12, 1.04, 1.3], [0.14, 0.98, -0.1], [0.14, 0.99, -0.1], 44, [0.12, 1.0, -0.1], 7),
  S(KEEP, [0.8, 0.95, 3.7], [0.85, 0.92, 3.1], [0.8, 0.75, -0.3], [0.82, 0.72, -0.3], 48, [0.8, 0.8, -0.3], 3),
  S(T[6], [-0.22, 1.0, 1.85], [-0.22, 1.0, 1.65], [-0.22, 0.93, -0.1], [-0.22, 0.94, -0.1], 46, [-0.2, 1.0, -0.1], 5),
  S(CREW, [0.12, 0.95, 4.1], [0.12, 0.95, 3.7], [0.08, 0.74, 0], [0.1, 0.76, 0], 47, [0.1, 0.8, 0], 2),
  S(THIRD, [0.45, 0.95, 2.7], [0.62, 1.0, 1.7], [0.45, 0.85, -0.1], [SEAT, 0.98, -0.1], 46, [SEAT, 0.9, -0.1], 5),
  S(T[7], [0.32, 1.02, 1.6], [0.36, 1.02, 1.4], [0.4, 0.98, -0.1], [0.42, 0.99, -0.1], 46, [0.2, 1.0, -0.1], 6),
  S(SCREAM, [SEAT - 0.1, 0.78, 1.5], [SEAT - 0.08, 0.78, 1.3], [SEAT, 0.72, -0.36], [SEAT, 0.74, -0.36], 48, [SEAT, 0.95, 0], 7),
];
const cards = (t: number): Record<string, Card> => {
  const hl = ease((t - HIT + 0.03) / 0.16), lg = ease((t - LUNGE + 0.03) / 0.2), st = 0.5 + 0.5 * Math.sin(t * 2.6), sd = 0.5 + 0.5 * Math.sin(t * 2.6 + 0.4), sh = 0.005 * Math.sin(t * 43);
  const you2 = b(t, T[2], OVER) || b(t, T[5], SCREAM), close = b(t, HIT, T[1]) || b(t, WEED, T[2]) || t >= SCREAM, called = b(t, CALLS, T[4]);
  // him and his half boat
  const third = t >= CREW, near = b(t, T[3], OVER) || b(t, T[5], GONE + 0.8), alone = t < HIT || b(t, T[1], WEED), dz = third ? -0.4 : alone ? -0.9 : -0.55;
  const slide = ease((t - T[3]) / Math.max(0.6, CALLS - T[3] + 0.2)), dx = alone ? (t < HIT ? 0.75 - 0.7 * ease(t / HIT) : 0.1) : third ? SEAT : 1.5 + 1.3 * (1 - slide) * (t < T[4] ? 1 : 0), dy = bob(t, third ? 0 : 1.7) - (near ? 1.9 * ease((t - GONE - 0.1) / 0.7) : 0);
  const dOn = (alone || near || third) && !close && !called;
  const f: Card = { show: close || called, tex: close && !b(t, WEED, T[2]) ? "f_open" : b(t, WEED, T[2]) ? "f_still" : Math.sin(t * 14) > -0.2 ? "f_call" : "f_open", pos: called ? [0.86, 0.16 + dy, -0.5] : t >= SCREAM ? [SEAT, 0.1 + dy, -0.42] : [0, 0.12 + dy, -0.9 + (b(t, HIT, T[1]) ? 0.35 * hl : 0)], h: called ? 1.35 : t >= SCREAM ? 1.0 * (1 + 0.16 * lg) : 1.0, roll: 0.03 * Math.sin(t * 1.7) + (b(t, HIT, HIT + 0.6) ? 0.012 * Math.sin(t * 40) : 0) + 0.02 * lg * Math.sin(t * 38) + (called ? 0.06 : 0) };
  const face = b(t, T[3], CALLS) ? "look" : called ? "shock" : b(t, T[4], OVER) ? "look" : b(t, T[5], GONE) ? "calm" : b(t, GONE, CREW) ? "look" : t >= CREW ? (t >= T[7] ? "shock" : "calm") : "calm";
  const two = b(t, T[2], PAIR), yb = bob(t);
  return {
    hb: { show: (alone || near || (close && t < T[2])) && !called, tex: "h_half", pos: [(close ? 0 : dx) + 0.05, -0.26 + dy, close ? -0.44 : dz + 0.1], h: 0.76, roll: 0.02 * Math.sin(t * 1.5) },
    d: { show: dOn, tex: third && t > E[6] ? "d_open" : "d_still", pos: [dx, 0.1 + dy, dz], h: 1.36, roll: 0.05 * (sd - 0.5) },
    od: { show: dOn, tex: "oarD", pos: [dx + 0.72 - 0.1 * sd, -0.2 + 0.12 * sd - 0.1, third ? 0.33 : dz + 0.14], h: 1.08, roll: 0.78 + 0.16 * sd },
    f,
    hu: { show: you2 || t >= SCREAM, tex: "h_full", pos: [0.08, -0.27 + yb, t >= THIRD ? 0.28 : 0.12], h: 0.8, roll: 0.012 * Math.sin(t * 1.5) },
    y: { show: you2, tex: "y_" + face, pos: [YX + (face === "shock" ? sh : 0), -0.12 + yb, -0.1], h: 1.5, roll: 0.045 * (st - 0.5) },
    br: { show: (you2 && !called), tex: b(t, T[4], OVER) ? "b_shock" : b(t, GONE, CREW) || t >= T[7] ? "b_side" : b(t, T[5], GONE) ? "b_calm" : "b_look", pos: [BXX, -0.12 + yb, -0.12], h: 1.55, roll: 0.045 * (st - 0.5) },
    oy: { show: you2, tex: "oar", pos: [YX + 0.72 - 0.1 * st, -0.31 + 0.12 * st, 0.2], h: 1.08, roll: 0.78 + 0.16 * st },
    ob: { show: you2 && !called, tex: "oar", pos: [BXX - 0.72 + 0.1 * st, -0.31 + 0.12 * st, 0.2], h: 1.08, roll: -0.78 - 0.16 * st },
    kl: { show: b(t, OVER, T[5]), tex: "h_keel", pos: [0.05, -0.12 + 1.6 * bob(t), 0], h: 0.72, roll: 0.05 * Math.sin(t * 1.6) },
    of: { show: b(t, OVER, T[5]), tex: "oar", pos: [-0.62 + 0.03 * Math.sin(t), -0.02 + bob(t, 2), 0.75], h: 0.95, roll: 1.42 + 0.04 * Math.sin(t * 2) },
  };
};
const build = (_: Maps) => {
  const root = new THREE.Group(), K = mk(root);
  const sky = tex(1024, 1024, (g) => { const q = g.createLinearGradient(0, 0, 0, 1024); q.addColorStop(0, "#060c2c"); q.addColorStop(0.5, "#123a6a"); q.addColorStop(0.8, "#2a6a86"); q.addColorStop(1, "#4a90a0"); g.fillStyle = q; g.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 220; i++) { g.fillStyle = `rgba(255,250,225,${rnd(0.3, 1)})`; const s = rnd(1, 4); g.fillRect(rnd(0, 1024), rnd(0, 760), s, s); }
    for (let k = 0; k < 3; k++) for (let i = 0; i < 170; i++) { const x = i * 6, y = 420 + k * 95 + 60 * Math.sin(i * 0.045 + k * 1.9) + 24 * Math.sin(i * 0.13 + k), h = 170 + 60 * Math.sin(i * 0.21 + k * 2), c = k === 1 ? "160,120,255" : "90,255,170", a = g.createLinearGradient(0, y - h, 0, y); a.addColorStop(0, `rgba(${c},0)`); a.addColorStop(0.8, `rgba(${c},.34)`); a.addColorStop(1, `rgba(${c},0)`); g.fillStyle = a; g.fillRect(x, y - h, 8, h); } });
  { const s = new THREE.Mesh(new THREE.PlaneGeometry(46, 34), new THREE.MeshBasicMaterial({ map: sky, fog: false })); s.position.set(0, 11, -26); s.layers.set(NOINK); root.add(s); }
  { const m = new THREE.Mesh(new THREE.CircleGeometry(1.0, 48), glow("#fff4d0", 1.2)); m.position.set(-2.6, 7.4, -22); m.layers.set(NOINK); root.add(m); const h = halo("#fff0c8", 0.6, 5, 0.45); h.position.set(-2.6, 7.4, -22.4); root.add(h); }
  // steep fjord walls with snow on top, a few lit windows by the water
  const hill = (pts: [number, number][], z: number, c: string, snow: string) => { const sp = new THREE.Shape(); sp.moveTo(pts[0][0], -1); pts.forEach(([x, y]) => sp.lineTo(x, y)); sp.lineTo(pts[pts.length - 1][0], -1); const o = new THREE.Mesh(new THREE.ShapeGeometry(sp), new THREE.MeshBasicMaterial({ color: c, fog: false })); o.position.z = z; root.add(o);
    pts.slice(1, -1).forEach(([x, y], i) => { const [xa, ya] = pts[i], [xb, yb] = pts[i + 2]; if (y < ya || y < yb) return; const k = 0.34, w = new THREE.Shape(); w.moveTo(x, y); w.lineTo(x + (xb - x) * k, y + (yb - y) * k); w.lineTo(x + (xb - x) * k * 0.4, y - (y - yb) * k * 0.7); w.lineTo(x, y - 0.8); w.lineTo(x + (xa - x) * k * 0.5, y - (y - ya) * k * 0.65); w.lineTo(x + (xa - x) * k, y + (ya - y) * k); const n = new THREE.Mesh(new THREE.ShapeGeometry(w), new THREE.MeshBasicMaterial({ color: snow, fog: false })); n.position.z = z + 0.05; root.add(n); }); };
  hill([[-16, 1], [-11, 6.4], [-8.4, 3.6], [-5.6, 5.6], [-2.6, 1.5], [0, 2.4], [2.8, 1.4], [5.6, 6.2], [8.4, 3.8], [12, 7.4], [17, 1]], -20, "#1c3a5c", "#a8c8dc"); hill([[-14, 0.5], [-9, 3.6], [-5.5, 1.9], [-3.4, 2.4], [-1.4, 0.3]], -15, "#122844", "#7aa0bc"); hill([[1.6, 0.3], [4.2, 2.9], [6.2, 1.6], [9.5, 3.9], [14, 0.4]], -15, "#122844", "#7aa0bc");
  for (const [x, c] of [[-3.2, "#b8443a"], [-2.5, "#d8c8a8"], [2.6, "#b8443a"], [3.4, "#d09a3c"]] as [number, string][]) { K.box([x, 0.42, -14.4], [0.5, 0.42, 0.3], toon(c)); K.box([x, 0.7, -14.4], [0.58, 0.16, 0.34], toon("#26222e")); K.sheet([x, 0.42, -14.2], 0.16, 0.18, glow("#ffd27a", 2)); }
  // the sea: rows of waves, each sliding its own way
  const wt = (c: string) => painted(c, 512, 256, 0.8, (g) => { for (let i = 0; i < 26; i++) { g.strokeStyle = i % 3 ? "rgba(4,20,40,.35)" : "rgba(180,240,230,.34)"; g.lineWidth = rnd(2, 6); const y = rnd(10, 250), x = rnd(0, 480), w = rnd(30, 130); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + w / 2, y - 12, x + w, y); g.stroke(); } }, 0.5, 1);
  const rows: THREE.Mesh[] = []; for (const [i, z] of [-13, -10, -7.5, -5.4, -3.8, -2.6, -1.7, -1.15, -0.72, -0.3, 0.34, 0.78, 1.25, 1.8, 2.6].entries()) { const sp = new THREE.Shape(); sp.moveTo(-16, -2.4); const L = 0.55 + 0.05 * (i % 3), am = 0.035 + 0.008 * (i % 2); for (let x = -16; x <= 16; x += 0.06) sp.lineTo(x, am * Math.sin((x / L) * Math.PI * 2 + i) + 0.4 * am * Math.sin((x / L) * 4.1 + i * 2)); sp.lineTo(16, -2.4); const k = i / 14, c = new THREE.Color("#3f8a98").lerp(new THREE.Color("#0e3a5a"), Math.min(1, k * 1.3)); const o = new THREE.Mesh(new THREE.ShapeGeometry(sp), new THREE.MeshLambertMaterial({ map: wt("#" + c.getHexString()), emissive: c, emissiveIntensity: 0.22 })); o.position.set(0, 0, z); o.userData = { i, y: z > 0.3 ? -0.03 - 0.06 * z : 0.015 - 0.01 * i }; root.add(o); rows.push(o); }
  // the light of the moon on the water, and your lantern
  for (let i = 0; i < 9; i++) { const o = K.sheet([-1.5 + 0.12 * i, 0.06, -12 + i * 1.1], 0.9 - 0.06 * i, 0.03, glow("#fff0c0", 1.0, 0.7)); o.layers.set(NOINK); }
  const lan = K.group([-0.98, 0.5, 0.0]); K.box([0, 0.02, 0], [0.13, 0.03, 0.13], toon("#2a2430"), lan); K.box([0, 0.12, 0], [0.09, 0.17, 0.09], glow("#ffd070", 2.0), lan); K.box([0, 0.22, 0], [0.14, 0.04, 0.14], toon("#2a2430"), lan); for (const x of [-0.055, 0.055]) K.box([x, 0.12, 0.055], [0.014, 0.18, 0.014], toon("#2a2430"), lan); const lh = halo("#ffc060", 0.8, 1.1, 0.5); lh.position.set(0, 0.12, 0.1); lan.add(lh);
  const hemi = K.light(new THREE.HemisphereLight("#a8d0ff", "#2a5a6a", 1.0), [0, 5, 0]), moon = K.light(new THREE.DirectionalLight("#bfe0ff", 1.0), [-3, 5, 4]), warm = K.light(new THREE.PointLight("#ffb860", 0, 6, 1.3), [-0.9, 0.9, 0.7]), eerie = K.light(new THREE.PointLight("#8affc0", 0, 5, 1.3), [0, 0.5, 0.2]);
  return { root, update: (t: number) => {
    rows.forEach((o) => { const u = o.userData; o.position.x = 0.35 * Math.sin(t * 0.7 + u.i * 1.3) + (u.i % 2 ? 0.12 : -0.12) * t; o.position.y = u.y + 0.018 * Math.sin(t * 1.9 + u.i * 0.8); });
    const y = b(t, T[2], OVER) || b(t, T[5], SCREAM), d = t < T[2] || b(t, CALLS, T[4]) || t >= CREW; lan.visible = y; lan.position.y = 0.36 + bob(t); lan.rotation.z = 0.05 * Math.sin(t * 2);
    warm.intensity = y ? 4.6 * (1 + 0.06 * Math.sin(t * 13)) : 0; eerie.intensity = d ? (t >= CREW ? 0.8 : 2.6) : 0; eerie.position.set(t >= CREW ? SEAT + 0.5 : b(t, CALLS, T[4]) ? 1.1 : 0.4, 0.45, 0.5); hemi.intensity = t >= T[2] ? 0.75 : 0.85; moon.intensity = 0.9;
  } };
};
const cfg: Cfg = { dir: "draug1", names: ["f_still", "f_open", "f_call", "d_still", "d_open", "h_full", "h_half", "h_keel", "oar", "oarD", "y_look", "y_shock", "y_calm", "b_look", "b_shock", "b_calm", "b_side"], frames: DRAUG1_FRAMES, shots, cards, build, dim: /^none$/, kick: LUNGE, hit: HIT, bg: "#0c2444", dust: "#d8f4ff", rim: ["#6b3510", "#1b5a78"], sway: () => 0.008, grade: { ky: [0, 0.09, 0.26, 0.56, 0.83, 0.95, 1], sat: [1.0, 1.14, 1.12] } };
export const Draug1Short: React.FC = () => <><CardShort cfg={cfg} /><ThreatCard name="DRAUGEN" aka="HE ROWS HALF A BOAT" place="NORWAY" level={8} word="VERY DANGEROUS" from={NEAR} hit={HIT} until={T[1]} /></>;
