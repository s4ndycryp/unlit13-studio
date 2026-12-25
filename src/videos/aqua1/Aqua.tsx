// The Night Shift at the Aquarium. Timed from the narration (lines.json).
import React from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { CardShort, Card, Cfg, S, V, NOINK, ease, glow, grime, halo, painted, pbr, rnd, tex, toon, Maps } from "../kit/Stage";
import lines from "./lines.json";

const T = lines.map((l) => l.start), E = lines.map((l) => l.end);
export const AQUA_FRAMES = Math.round((lines[lines.length - 1].end + 0.9) * 30);
// hall: x -2.4..2.4, z -2..4, tank nine on the left wall, fish on the right. Shark tunnel: half pipe r=1.5 from z=-2 to -10
const at = (i: number, k: string) => ((lines as any)[i].w?.find((x: any) => x[0] === k)?.[1] ?? T[i]) as number;   // when that word is spoken in that line
const HIT = E[0] + 0.1, DIE = at(12, "dies"), DROP = at(12, "drops") - 0.05, TAP = ((lines as any)[13].gaps?.[0]?.[0] ?? T[13] + 1.2) + 0.25, LUNGE = at(15, "tapping") + 0.15, SEA: V = [0, 1.4, -4.8];
const shots = [
  S(0, [1.9, 1.6, 1.7], [1.735, 1.588, 1.595], [-2.4, 1.42, 0.4], [-2.4, 1.42, 0.37], 44, [-2.3, 1.5, 0.3], 4),
  S(HIT, [-1.25, 1.42, 0.3], [-1.45, 1.42, 0.3], [-2.4, 1.4, 0.18], [-2.4, 1.4, 0.18], 54, [-2.3, 1.4, 0.2], 6),   // hook: a fifth hand slaps the glass
  S(T[1], [0.5, 1.95, 3.8], [0.3, 1.8, 3.0], [0, 1.25, -2], [0, 1.25, -2], 56, [0.2, 1.4, -0.4], 2),
  S(T[2], [-1.7, 1.65, 2.6], [-1.45, 1.6, 1.9], [1.9, 1.35, -0.1], [1.9, 1.35, -0.3], 48, [0.9, 1.4, 0.4], 3),
  S(T[3], [0.9, 1.1, 2.7], [0.55, 0.85, 2.0], [-0.35, 0.3, 0.3], [-0.45, 0.15, 0.2], 46, [-0.3, 0.2, 0.4], 6),
  S(T[4], [0.5, 1.62, 2.1], [0.3, 1.6, 1.8], [-0.5, 1.42, 0.3], [-0.5, 1.45, 0.3], 40, [-0.4, 1.5, 0.4], 7),
  S(T[5], [-0.7, 1.6, 0.5], [-1.15, 1.58, 0.4], [-2.4, 1.52, 0.16], [-2.4, 1.52, 0.16], 40, [-2.36, 1.5, 0.2], 7),
  S(T[6], [0.25, 2.1, 1.6], [0.1, 1.75, -0.4], [0, 0.25, -2.6], [0, 0.6, -5.5], 54, [0, 0.4, -2.5], 2),
  S(T[7], [-0.75, 1.35, -3.4], [-0.55, 1.4, -4.1], [2.9, 1.75, -6.6], [3.0, 1.75, -6.8], 48, [2.6, 1.7, -6.4], 2),
  S(T[8], [0.35, 1.9, -2.9], [0.2, 1.5, -3.7], [0, 0.0, -5.2], [0, 0.0, -5.6], 48, [0, 0, -5], 4),
  S(T[9], [0.2, 1.6, -3.1], [0.1, 1.58, -3.5], [0, 1.42, -5], [0, 1.45, -5], 42, SEA, 6),
  S(T[10], [0.35, 0.95, -3.2], [0.25, 0.75, -3.6], [0.05, 1.35, -4.9], [0.05, 1.75, -4.9], 48, SEA, 5),
  S(T[11], [0.0, 0.12, -4.0], [0.02, 0.4, -4.35], [0, 1.9, -5.2], [0, 1.9, -5.0], 60, [0, 1.95, -5.2], 5),
  S(T[12], [0.1, 1.6, -2.9], [0.05, 1.58, -3.2], [0, 1.4, -5], [0, 1.42, -5], 48, SEA, 4),
  S(T[13], [0.25, 1.62, -3.5], [0.1, 1.6, -3.75], [-0.03, 1.4, -4.8], [-0.05, 1.4, -4.8], 43, SEA, 9),
  S(T[14], [0.2, 1.75, -2.6], [0.1, 1.7, -3.1], [-0.05, 1.5, -5], [-0.05, 1.55, -5], 46, SEA, 3),
  S(T[15], [0.05, 1.68, -3.2], [0.02, 1.72, -4.05], [-0.02, 1.68, -5.1], [0, 1.72, -5.1], 44, [0, 1.7, -4.9], 6),
];
const cards = (t: number): Record<string, Card> => {
  const on = (a: number, b = 99) => t >= T[a] && t < (b > 15 ? 1e9 : T[b]);
  const fr = Math.floor(t * 30), br = 0.006 * Math.sin(t * 4), shiver = t > T[11] ? 0.003 * Math.sin(t * 43) : 0;
  const taps = [0, 0.5, 1.0].reduce((m, d) => { const u = t - TAP - d; return Math.max(m, u > -0.16 && u < 0 ? 1 + u / 0.16 : u >= 0 && u < 0.1 ? 1 : u >= 0.1 && u < 0.26 ? 1 - (u - 0.1) / 0.16 : 0); }, 0);
  const walk = ease((t - T[2]) / 4);
  const pos: V = t < T[1] ? [-1.65, 0, 1.15] : on(1, 2) ? [0.35, 0, -0.4] : on(2, 3) ? [0.75, 0.02 * Math.abs(Math.sin(t * 6)) * (1 - walk), 0.5 - 0.35 * walk] : on(4, 5) ? [-0.4, 0, 0.4] : [0, 0, -4.8];
  const tx = t < T[1] ? "y_shock" : on(9, 10) ? (t < E[9] ? "y_look" : fr % 60 < 5 ? "y_blink" : "y_calm") : on(10, 11) ? "y_up" : on(12, 13) ? (t > DROP ? "y_shock" : "y_up") : on(13, 14) ? `t${Math.round(5 * taps)}` : on(14) ? "y_scream" : fr % 84 < 4 ? "y_blink" : "y_calm";
  const crawl = ease((t - T[3] + 0.4) / (at(3, "down") - T[3])), suck = ease((t - at(3, "down") + 0.1) / 0.8);
  const lunge = ease((t - LUNGE) / 0.28);
  return {
    maya: { show: t < HIT || on(1, 3) || on(4, 5) || on(9, 11) || on(12, 15), tex: tx, pos: [pos[0] + shiver, pos[1] + br, pos[2]], h: 1.72 },
    octo: { show: on(3, 4) && suck < 0.97, tex: "octo", pos: [-1.5 + 1.15 * crawl, 0.01, 0.35 + 0.03 * Math.sin(t * 7)], h: 0.42 * (1 - 0.9 * suck) * (1 + 0.07 * Math.sin(t * 7)), roll: 0.05 * Math.sin(t * 5) },
    mer: { show: t > DROP - 0.12, tex: "m_face", pos: [on(13, 14) ? -0.62 : on(14, 15) ? -0.4 : on(15) ? -0.02 : -0.42, t < DROP ? 1.4 * (1 - ease((t - DROP + 0.12) / 0.12)) : -0.05 + 0.012 * Math.sin(t * 3), on(15) ? -5.5 + 0.55 * ease((t - T[15]) / 1.2) + 0.25 * lunge : -5.75], h: on(15) ? 2.05 : 2.12, roll: 0.03 * Math.sin(t * 1.7) },
  };
};

const build = (maps: Maps) => {
  const root = new THREE.Group();
  const add = (geo: THREE.BufferGeometry, m: THREE.Material, p: V, par: THREE.Object3D = root) => { const o = new THREE.Mesh(geo, m); o.position.set(...p); o.castShadow = true; o.receiveShadow = true; par.add(o); return o; };
  const box = (p: V, d: V, m: THREE.Material, par?: THREE.Object3D) => add(new THREE.BoxGeometry(...d), m, p, par);
  const soft = (p: V, d: V, r: number, m: THREE.Material, par?: THREE.Object3D) => add(new RoundedBoxGeometry(...d, 4, r), m, p, par);
  const cyl = (p: V, r: number, h: number, m: THREE.Material, par?: THREE.Object3D, r2 = r) => add(new THREE.CylinderGeometry(r2, r, h, 20), m, p, par);
  const sheet = (p: V, w: number, h: number, m: THREE.Material, ry = 0, par?: THREE.Object3D) => { const o = add(new THREE.PlaneGeometry(w, h), m, p, par); o.rotation.y = ry; o.castShadow = false; return o; };
  const flat = (map: THREE.Texture, color = "#ffffff", opacity = 1) => new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, color, opacity, side: THREE.DoubleSide, fog: false });
  // surfaces
  const floorM = pbr("#ffffff", 0.42, 0.04, tex(1024, 1024, (g) => { for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) { const s = 1024 / 6; g.fillStyle = ["#2b3a48", "#314252", "#273542"][Math.floor(rnd(0, 3))]; g.fillRect(x * s, y * s, s, s); g.strokeStyle = "rgba(6,10,16,.85)"; g.lineWidth = 5; g.strokeRect(x * s, y * s, s, s); g.fillStyle = "rgba(200,230,255,.1)"; g.fillRect(x * s + 5, y * s + 5, s - 10, 4); } for (let i = 0; i < 900; i++) { g.fillStyle = "rgba(170,200,220,.18)"; g.fillRect(rnd(0, 1024), rnd(0, 1024), 2, 2); } grime(g, 1024, 1024, 1.5); }, 1.5, 3));
  const wallM = toon("#ffffff", painted("#2c4a5c", 512, 512, 1.6, (g) => { for (let y = 0; y < 512; y += 128) { g.fillStyle = "rgba(4,12,20,.6)"; g.fillRect(0, y, 512, 5); g.fillStyle = "rgba(190,230,255,.12)"; g.fillRect(0, y + 6, 512, 3); } for (let x = 0; x < 512; x += 256) { g.fillStyle = "rgba(4,12,20,.6)"; g.fillRect(x, 0, 5, 512); } }, 2, 1)), trim = pbr("#16212b", 0.4, 0.2), steel = pbr("#7f929e", 0.3, 0.6), brass = pbr("#c99a45", 0.3, 0.6);
  box([0, -0.05, -3], [5, 0.1, 14.4], floorM); box([0, 3.15, 1], [5, 0.1, 6.2], toon("#ffffff", painted("#1b2833", 512, 512, 1.4, (g) => { g.strokeStyle = "rgba(0,0,0,.6)"; g.lineWidth = 7; for (let i = 0; i <= 512; i += 128) { g.strokeRect(i, 0, 128, 512); g.strokeRect(0, i, 512, 128); } }, 2, 3)));
  for (const [x, z] of [[-1.2, 2.6], [1.2, 2.6], [-1.2, 0], [1.2, 0]]) { soft([x, 3.08, z], [0.3, 0.06, 0.3], 0.02, trim); soft([x, 3.05, z], [0.18, 0.03, 0.18], 0.01, glow("#2c4660", 1)); } for (const x of [-0.7, 0.7]) { const c = cyl([x, 2.98, 1], 0.06, 6, steel); c.rotation.x = Math.PI / 2; }
  // painted water with light shafts and bubbles
  const water = (a: string, b: string, shafts: number) => tex(1024, 512, (g) => { const q = g.createLinearGradient(0, 0, 0, 512); q.addColorStop(0, a); q.addColorStop(1, b); g.fillStyle = q; g.fillRect(0, 0, 1024, 512); for (let i = 0; i < shafts; i++) { const x = rnd(0, 1024), w = rnd(20, 70), s = g.createLinearGradient(0, 0, 0, 480); s.addColorStop(0, "rgba(190,250,255,.28)"); s.addColorStop(1, "rgba(190,250,255,0)"); g.fillStyle = s; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + w, 0); g.lineTo(x + w * 2.2 - 60, 512); g.lineTo(x - 60, 512); g.fill(); } for (let i = 0; i < 90; i++) { g.strokeStyle = `rgba(210,250,255,${rnd(0.1, 0.4)})`; g.lineWidth = 1.5; g.beginPath(); g.arc(rnd(0, 1024), rnd(0, 512), rnd(1.5, 6), 0, 7); g.stroke(); } });
  const bump = (g: CanvasRenderingContext2D) => { for (let i = 0; i < 80; i++) { g.fillStyle = ["rgba(255,255,255,.1)", "rgba(0,0,0,.16)"][i % 2]; g.beginPath(); g.ellipse(rnd(0, 256), rnd(0, 256), rnd(4, 18), rnd(3, 9), 0, 0, 7); g.fill(); } };
  const sand = toon("#ffffff", painted("#8d9a83", 256, 256, 1, bump, 3, 2)), rock = toon("#ffffff", painted("#4b5a68", 256, 256, 1.6, bump)), corals = ["#c2536b", "#d18a3e", "#8a5fb8", "#4fa08c"].map((c) => toon("#ffffff", painted(c, 128, 128, 1, bump)));
  const kelp: THREE.Mesh[] = [];
  const weed = (x: number, z: number, h: number, par: THREE.Object3D = root, y = 0.6) => { for (let k = 0; k < 3; k++) { const m = add(new THREE.PlaneGeometry(0.13, h * rnd(0.7, 1), 1, 14), new THREE.MeshToonMaterial({ color: ["#2f7a54", "#27684e", "#3d8a4e"][k], side: THREE.DoubleSide }), [x + rnd(-0.12, 0.12), y, z + rnd(-0.12, 0.12)], par); m.geometry.translate(0, h / 2, 0); m.rotation.y = rnd(0, 3); m.userData = { b: (m.geometry.attributes.position.array as Float32Array).slice(), a: rnd(0, 6) }; kelp.push(m); } };
  const reef = (x: number, y: number, z: number, n: number) => { for (let i = 0; i < n; i++) { const r = rnd(0.12, 0.34), o = add(new THREE.IcosahedronGeometry(r, 1), rock, [x + rnd(-0.35, 0.35), y + r * 0.3, z + rnd(-1.3, 1.3)]); o.rotation.set(rnd(0, 3), rnd(0, 3), 0); o.scale.y = rnd(0.7, 1.4); } for (let i = 0; i < n; i++) { const c = corals[i % 4], X = x + rnd(-0.3, 0.3), Z = z + rnd(-1.4, 1.4); if (i % 2) for (let k = 0; k < 6; k++) { const b = add(new THREE.CapsuleGeometry(rnd(0.022, 0.04), rnd(0.16, 0.42), 4, 8), c, [X + rnd(-0.1, 0.1), y + 0.2, Z + rnd(-0.1, 0.1)]); b.rotation.set(rnd(-0.5, 0.5), 0, rnd(-0.5, 0.5)); } else { const s = add(new THREE.SphereGeometry(rnd(0.1, 0.19), 16, 12), c, [X, y + 0.12, Z]); s.scale.y = 0.75; } } };
  // windows set into the side walls: wall = strips round the opening
  const windowWall = (s: number, wins: [number, number][]) => { let z = 4; const y0 = 0.62, y1 = 2.55; box([s * 2.45, y0 / 2, 1], [0.12, y0, 6.1], wallM); box([s * 2.45, (y1 + 3.1) / 2, 1], [0.12, 3.1 - y1, 6.1], wallM); for (const [a, b] of [...wins].sort((p, q) => q[1] - p[1])) { box([s * 2.45, (y0 + y1) / 2, (z + b) / 2], [0.12, y1 - y0, z - b], wallM); z = a; const c = (a + b) / 2, L = b - a; for (const y of [y0, y1]) soft([s * 2.38, y, c], [0.16, 0.13, L + 0.24], 0.04, trim); for (const q of [a, b]) soft([s * 2.38, (y0 + y1) / 2, q], [0.16, y1 - y0 + 0.13, 0.13], 0.04, trim); for (let k = 0; k < 9; k++) for (const y of [y0, y1]) { const r = cyl([s * 2.295, y, a + (L * k) / 8], 0.02, 0.02, steel); r.rotation.z = Math.PI / 2; } } box([s * 2.45, (y0 + y1) / 2, (z - 2) / 2], [0.12, y1 - y0, z + 2], wallM); };
  windowWall(-1, [[-1.3, 1.9]]); windowWall(1, [[-1.5, 0.7], [1.2, 3.5]]); box([0, 1.55, 4.05], [5, 3.2, 0.1], wallM);
  const w9 = water("#3fb0c0", "#0c3a58", 9), wr = water("#4ab6e0", "#123c78", 12);
  sheet([-4.4, 1.6, 0.3], 5.5, 3, new THREE.MeshBasicMaterial({ map: w9, fog: false }), Math.PI / 2); box([-3.45, 0.55, 0.3], [2.0, 0.14, 4.4], sand); reef(-3.9, 0.62, 0.3, 7); weed(-3.7, 1.5, 1.6); weed(-3.8, -0.8, 1.3); weed(-4.0, 0.4, 1.0);
  const hole = soft([-3.35, 0.72, -0.2], [0.5, 0.12, 0.6], 0.05, rock); hole.rotation.y = 0.4;
  sheet([4.4, 1.6, 1], 6.6, 3, new THREE.MeshBasicMaterial({ map: wr, fog: false }), -Math.PI / 2); box([3.45, 0.55, 1], [2.0, 0.14, 6], sand); reef(3.7, 0.62, -0.4, 9); reef(3.7, 0.62, 2.4, 8); for (const z of [-1.1, 0.6, 1.6, 3.2]) weed(3.9, z, rnd(0.9, 1.6));
  const glassT = tex(512, 512, (g) => { g.clearRect(0, 0, 512, 512); g.fillStyle = "rgba(170,230,245,.05)"; g.fillRect(0, 0, 512, 512); g.fillStyle = "rgba(255,255,255,.09)"; for (const [x, w] of [[60, 70], [160, 24], [350, 50]]) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + w, 0); g.lineTo(x + w - 130, 512); g.lineTo(x - 130, 512); g.fill(); } });
  sheet([-2.43, 1.58, 0.3], 3.2, 1.9, flat(glassT), Math.PI / 2); sheet([2.43, 1.58, -0.4], 2.2, 1.9, flat(glassT), -Math.PI / 2); sheet([2.43, 1.58, 2.35], 2.3, 1.9, flat(glassT), -Math.PI / 2);
  // signs
  const sign = (a: string, b: string, bg: string, fg: string) => new THREE.MeshBasicMaterial({ fog: false, color: "#b9c4c8", map: painted(bg, 512, 256, 0.7, (g) => { g.strokeStyle = fg; g.lineWidth = 10; g.strokeRect(14, 14, 484, 228); g.fillStyle = fg; g.textAlign = "center"; g.font = "900 100px sans-serif"; g.fillText(a, 256, 122); g.font = "bold 54px sans-serif"; g.fillText(b, 256, 204, 460); }) });
  sheet([-2.36, 2.84, 0.3], 1.0, 0.44, sign("TANK 9", "DO NOT TAP", "#7d1f28", "#ffe9cf"), Math.PI / 2); sheet([2.36, 2.84, -0.4], 0.9, 0.4, sign("TANK 7", "REEF FISH", "#174a63", "#d9f4ff"), -Math.PI / 2); sheet([2.36, 2.84, 2.35], 0.9, 0.4, sign("TANK 6", "REEF FISH", "#174a63", "#d9f4ff"), -Math.PI / 2);
  // the clue: long webbed handprints in water, with drips running down, on the outside of the glass
  const print = tex(256, 512, (g) => { const col = (c: string, o: number) => { g.save(); g.translate(o, o); g.fillStyle = c; g.strokeStyle = c; g.lineCap = "round"; g.beginPath(); g.ellipse(128, 262, 44, 50, 0, 0, 7); g.fill(); const F: [number, number, number][] = [[-46, -62, 118], [-17, -22, 176], [15, 20, 172], [46, 60, 120]]; for (const [x, dx, L] of F) { g.lineWidth = 22; g.beginPath(); g.moveTo(128 + x * 0.7, 240); g.quadraticCurveTo(128 + x, 240 - L * 0.5, 128 + x + dx * 0.6, 240 - L); g.stroke(); g.lineWidth = 6; g.beginPath(); g.moveTo(128 + x + dx * 0.6, 236 - L); g.lineTo(128 + x + dx * 0.72, 206 - L); g.stroke(); } g.lineWidth = 20; g.beginPath(); g.moveTo(90, 280); g.quadraticCurveTo(50, 270, 32, 226); g.stroke(); for (const [x, L] of [[96, 90], [118, 190], [146, 130], [166, 70]]) { g.lineWidth = 6; g.beginPath(); g.moveTo(x, 300); g.lineTo(x + 2, 300 + L); g.stroke(); g.beginPath(); g.arc(x + 2, 302 + L, 6, 0, 7); g.fill(); } g.restore(); }; g.globalAlpha = 0.9; col("rgba(4,20,34,.9)", 4); col("rgba(196,240,248,.95)", -2); col("rgba(120,186,204,.9)", 1); g.globalAlpha = 1; g.fillStyle = "rgba(255,255,255,.8)"; for (let i = 0; i < 40; i++) { g.beginPath(); g.arc(rnd(50, 210), rnd(80, 320), rnd(1, 3.5), 0, 7); g.fill(); } });
  const prints: THREE.Object3D[] = [];
  for (const [y, z, r, s] of [[1.5, 0.42, 0.12, 1], [1.62, -0.08, -0.14, -1], [1.12, 0.12, 0.3, 1], [0.98, -0.5, -0.2, -1]] as const) { const o = sheet([-2.4, y, z], 0.4, 0.8, flat(print), Math.PI / 2); o.rotation.order = "YXZ"; o.rotation.z = r; o.scale.x = s; o.layers.set(NOINK); prints.push(o); }
  const slap = sheet([-2.385, 1.4, 0.18], 0.56, 1.0, flat(print), Math.PI / 2); slap.layers.set(NOINK);
  // wet trail: puddles, dragged smears and webbed prints from tank nine into the tunnel, then nothing
  const pud = tex(256, 256, (g) => { g.filter = "blur(3px)"; g.fillStyle = "rgba(6,18,32,.8)"; g.beginPath(); for (let i = 0; i <= 14; i++) { const a = (i / 14) * 6.283, r = 92 + 24 * Math.sin(i * 2.4); g.lineTo(128 + r * Math.cos(a), 128 + r * Math.sin(a)); } g.fill(); g.filter = "none"; g.fillStyle = "rgba(150,226,244,.5)"; g.beginPath(); g.ellipse(100, 92, 52, 11, 0.4, 0, 7); g.ellipse(160, 168, 30, 6, 0.4, 0, 7); g.fill(); });
  const path = (u: number): V => u < 0.25 ? [-2.0 + 8 * u, 0, 0.2 - 2.4 * u] : [0.05 * Math.sin(u * 22), 0, -0.4 - 6.1 * (u - 0.25)];
  for (let i = 0; i < 40; i++) { const u = i / 39, p = path(u), o = add(new THREE.PlaneGeometry(rnd(0.3, 0.62), rnd(0.4, 0.7)), flat(pud), [p[0] + rnd(-0.08, 0.08), 0.006 + i * 0.0003, p[2]]); o.rotation.set(-Math.PI / 2, 0, rnd(0, 6)); o.castShadow = false; o.layers.set(NOINK); if (i % 3 === 1) { const h = add(new THREE.PlaneGeometry(0.34, 0.68), flat(print, "#9fd4e2", 0.8), [p[0] + (i % 2 ? 0.34 : -0.34), 0.022, p[2]]); h.rotation.set(-Math.PI / 2, 0, u < 0.25 ? -1.3 : 0); h.scale.x = i % 2 ? 1 : -1; h.castShadow = false; h.layers.set(NOINK); } }
  // drain
  const dr = cyl([-0.32, 0.008, 0.35], 0.2, 0.02, steel); dr.castShadow = false; cyl([-0.32, 0.02, 0.35], 0.16, 0.01, glow("#020408", 1)); for (let k = -1; k < 2; k++) if (k) soft([-0.32 + k * 0.1, 0.025, 0.35], [0.02, 0.02, 0.26], 0.008, steel);
  // bench, bin, mop bucket and barrier ropes
  soft([1.75, 0.42, 1.0], [0.5, 0.08, 1.3], 0.03, pbr("#6b4a34", 0.45)); for (const z of [0.5, 1.5]) soft([1.75, 0.2, z], [0.4, 0.4, 0.07], 0.02, steel); const bk = cyl([1.7, 0.2, -1.5], 0.17, 0.36, pbr("#d8a52c", 0.4), root, 0.21); bk.castShadow = true; const mop = cyl([1.78, 0.85, -1.55], 0.016, 1.5, pbr("#a88a5c", 0.6)); mop.rotation.z = -0.16;
  for (const z of [-1.15, 0.3, 1.75]) { cyl([-1.95, 0.45, z], 0.025, 0.9, brass); cyl([-1.95, 0.02, z], 0.13, 0.04, brass); add(new THREE.SphereGeometry(0.045, 14, 10), brass, [-1.95, 0.93, z]); }
  for (const z of [-0.42, 1.02]) { const c = new THREE.CatmullRomCurve3([new THREE.Vector3(-1.95, 0.84, z - 0.72), new THREE.Vector3(-1.95, 0.6, z), new THREE.Vector3(-1.95, 0.84, z + 0.72)]); add(new THREE.TubeGeometry(c, 20, 0.022, 8), toon("#8d2433"), [0, 0, 0]); }
  // front wall with the round mouth of the tunnel
  const sh = new THREE.Shape(); sh.moveTo(-2.5, 0); sh.lineTo(-2.5, 3.2); sh.lineTo(2.5, 3.2); sh.lineTo(2.5, 0); sh.lineTo(1.5, 0); sh.lineTo(1.5, 0.6); sh.absarc(0, 0.6, 1.5, 0, Math.PI, false); sh.lineTo(-1.5, 0); const fw = add(new THREE.ExtrudeGeometry(sh, { depth: 0.16, bevelEnabled: false, curveSegments: 40 }), toon("#2c4a5c"), [0, 0, -2.1]); fw.castShadow = false;
  const rib = (z: number, r: number, w: number, m: THREE.Material) => { const o = add(new THREE.TorusGeometry(r, w, 10, 44, Math.PI), m, [0, 0.6, z]); for (const x of [-r, r]) cyl([x, 0.3, z], w, 0.6, m); return o; };
  rib(-1.93, 1.55, 0.07, brass); sheet([0, 2.62, -1.92], 1.9, 0.4, new THREE.MeshBasicMaterial({ fog: false, map: tex(768, 160, (g) => { g.fillStyle = "#0d2230"; g.fillRect(0, 0, 768, 160); g.strokeStyle = "#5fd6ea"; g.lineWidth = 8; g.strokeRect(8, 8, 752, 144); g.fillStyle = "#9df0ff"; g.textAlign = "center"; g.font = "900 88px sans-serif"; g.fillText("SHARK TUNNEL", 384, 112, 700); }) }));
  for (let k = 0; k < 6; k++) rib(-3.3 - k * 1.35, 1.5, 0.05, steel); for (const s of [-1, 1]) { const r = soft([s * 1.46, 0.3, -6], [0.12, 0.62, 8], 0.03, trim); r.castShadow = false; const l = soft([s * 1.385, 0.12, -6], [0.02, 0.035, 7.8], 0.008, glow("#38c8e8", 1.5)); l.castShadow = false; }
  const pipe = new THREE.CylinderGeometry(1.49, 1.49, 8, 40, 1, true, -Math.PI / 2, Math.PI); pipe.rotateX(-Math.PI / 2); glassT.repeat.set(1, 1); const pm = add(pipe, flat(tex(1024, 512, (g) => { g.clearRect(0, 0, 1024, 512); g.fillStyle = "rgba(150,220,240,.06)"; g.fillRect(0, 0, 1024, 512); for (const x of [240, 700]) { const q = g.createLinearGradient(x, 0, x + 60, 0); q.addColorStop(0, "rgba(220,250,255,0)"); q.addColorStop(0.5, "rgba(220,250,255,.22)"); q.addColorStop(1, "rgba(220,250,255,0)"); g.fillStyle = q; g.fillRect(x, 0, 60, 512); } })), [0, 0.6, -6]); pm.castShadow = false;
  // the sea around it
  const seaT = water("#2f96bd", "#0a2c52", 14); for (const s of [-1, 1]) sheet([s * 6.2, 2.6, -7], 13, 7.4, new THREE.MeshBasicMaterial({ map: seaT, color: "#9ab4c8", fog: false }), -s * Math.PI / 2); sheet([0, 2.6, -12.5], 13, 7.4, new THREE.MeshBasicMaterial({ map: seaT, color: "#8fa9bf", fog: false })); const lid = sheet([0, 5.4, -7.2], 13, 11, new THREE.MeshBasicMaterial({ color: "#2b86ab", map: water("#8fe6f5", "#5fc0dc", 0), fog: false })); lid.rotation.x = Math.PI / 2;
  for (const s of [-1, 1]) { box([s * 4, -0.1, -7], [4.9, 0.2, 10], sand); reef(s * 3.0, 0, -4.0, 9); reef(s * 3.6, 0, -8.2, 10); for (const z of [-3.2, -4.8, -7.5, -9]) weed(s * rnd(2.3, 3.4), z, rnd(1.4, 2.6), root, 0); }
  // swimmers
  const swim = (m: string, w: number, p: V, ry: number) => { const o = sheet(p, w, (w * (maps[m].image as HTMLImageElement).height) / (maps[m].image as HTMLImageElement).width, new THREE.MeshBasicMaterial({ map: maps[m], alphaTest: 0.5, side: THREE.DoubleSide, color: m === "shark" ? "#a9c6d6" : "#d6e6ea", fog: false }), ry); o.layers.set(NOINK); return o; };
  const fishes = Array.from({ length: 16 }, (_, i) => { const o = swim(`fish${1 + (i % 3)}`, rnd(0.2, 0.36), [rnd(2.75, 3.5), rnd(0.95, 2.3), 0], -Math.PI / 2); o.userData = { c: i % 2 ? 2.4 : -0.4, r: rnd(0.4, 0.95), v: rnd(0.3, 0.7), a: rnd(0, 6), y: o.position.y }; return o; });
  const sharks = [[2.7, 1.35, -6.5, 1.7], [3.15, 1.95, -6.9, 1.9], [2.65, 2.35, -7.2, 1.5], [3.45, 1.15, -7.2, 1.7], [2.55, 0.85, -7.0, 1.4], [3.3, 2.7, -6.6, 1.5]].map(([x, y, z, w], i) => { const o = swim("shark", w, [x, y, z], -0.95 + (i % 3) * 0.16); if (i % 2) o.scale.x = -1; o.userData = { x, y, z, a: i * 1.7 }; return o; });
  // the thing flat against the tunnel roof
  const onRoof = add(new THREE.PlaneGeometry(0.98, 2.32), new THREE.MeshLambertMaterial({ map: maps.m_ceil, emissiveMap: maps.m_ceil, emissive: new THREE.Color(0.2, 0.23, 0.24), alphaTest: 0.5, side: THREE.DoubleSide }), [0, 1.9, -5.75]); onRoof.rotation.x = Math.PI / 2; onRoof.layers.set(NOINK); onRoof.castShadow = false;
  const drips = Array.from({ length: 7 }, (_, i) => { const o = add(new THREE.SphereGeometry(0.006, 8, 8), glow("#d9f8ff", 1.2), [rnd(-0.25, 0.25), 1.8, -5.0 + rnd(-0.3, 0.3)]); o.scale.y = 1.9; o.userData = { a: i * 0.37 }; return o; });
  // moving light ripples on floor and walls
  const ca = tex(512, 512, (g) => { g.clearRect(0, 0, 512, 512); g.strokeStyle = "rgba(170,240,255,.5)"; g.lineWidth = 4; g.filter = "blur(2px)"; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.beginPath(); for (let k = 0; k <= 7; k++) { const a = (k / 7) * 6.283, r = 27 + 11 * Math.sin(k * 3 + x * 5 + y * 7); g.lineTo(x * 64 + 32 + r * Math.cos(a), y * 64 + 32 + r * Math.sin(a)); } g.stroke(); } }, 2, 5);
  const rip = add(new THREE.PlaneGeometry(4.7, 14), new THREE.MeshBasicMaterial({ map: ca, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }), [0, 0.03, -3]); rip.rotation.x = -Math.PI / 2; rip.castShadow = false; rip.layers.set(NOINK);
  for (const [x, y, z, s] of [[-2.2, 1.6, 0.3, 3.4], [2.2, 1.6, -0.4, 2.8], [2.2, 1.6, 2.4, 2.8], [0, 1.4, -9.5, 4]]) { const h = halo("#4fc4e6", 0.5, s, 0.26); h.position.set(x, y, z); root.add(h); }

  const light = <L extends THREE.Light>(l: L, p: V) => { l.position.set(...p); root.add(l); return l; };
  const hemi = light(new THREE.HemisphereLight("#7fc4e6", "#22364c", 1.25), [0, 5, 0]);
  const tanks = [light(new THREE.PointLight("#5fe0ee", 13, 6.5, 1.4), [-1.75, 1.8, 0.3]), light(new THREE.PointLight("#58bdf2", 9, 6, 1.4), [1.8, 1.8, 0.6]), light(new THREE.PointLight("#58c8f0", 8, 6, 1.4), [0, 1.75, -3.4]), light(new THREE.PointLight("#58c8f0", 7, 6, 1.4), [0, 1.0, -7.6])];
  const inT = [light(new THREE.PointLight("#a8f4ff", 12, 5, 1.3), [-3.3, 2.5, 0.3]), light(new THREE.PointLight("#b8ecff", 14, 6, 1.3), [3.3, 2.5, 0.8]), light(new THREE.PointLight("#9fe0ff", 18, 9, 1.3), [3, 3.6, -5.4]), light(new THREE.PointLight("#9fe0ff", 12, 9, 1.3), [-3, 3.6, -6.5])]; inT.forEach(() => 0);
  const torch = light(new THREE.SpotLight("#ffe9bd", 40, 12, 0.42, 0.55, 1.2), [0.4, 1.5, 3.2]); root.add(torch.target); torch.castShadow = true; torch.shadow.mapSize.set(1024, 1024); torch.shadow.bias = -0.002; torch.shadow.normalBias = 0.03; torch.shadow.radius = 5;
  const beam = add(new THREE.ConeGeometry(0.5, 1.5, 28, 1, true), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.13, color: "#ffe9b8", side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }), [0.36, 2.15, -4.82]); beam.geometry.rotateX(Math.PI); beam.castShadow = false; beam.layers.set(NOINK);
  const face = light(new THREE.PointLight("#bfe9f2", 0, 3, 1.4), [0, 1.7, -4.0]);
  const aim: [number, V, V][] = [[0, [1.6, 1.8, 1.9], [-2.4, 1.4, 0.35]], [1, [0.6, 1.9, 3.4], [0.2, 0.7, -1.5]], [2, [-1.2, 1.7, 2.4], [1.3, 1.1, 0.2]], [3, [0.8, 1.7, 2.3], [-0.5, 0, 0.3]], [4, [0.6, 1.9, 2.2], [-0.4, 1.3, 0.3]], [5, [-0.6, 1.8, 1.0], [-2.4, 1.45, 0.15]], [6, [0.3, 1.7, 1.2], [0, 0, -2.6]], [7, [-0.4, 1.4, -3.4], [3, 1.6, -6.8]], [8, [0.3, 1.7, -3.0], [0, 0, -5.3]], [9, [0.3, 1.8, -2.9], [0, 1.2, -5]], [10, [0.4, 1.0, -3.4], [0.05, 2.0, -5.2]], [11, [0.3, 0.5, -4.2], [0, 1.95, -5.45]], [12, [0.3, 1.7, -2.8], [0, 1.4, -5]]];
  return { root, update: (t: number) => {
    let i = 0; while (i + 1 < T.length && t >= T[i + 1]) i++;
    const a = aim[Math.min(i, 12)], die = t - DIE + 0.4, s = t - T[i]; torch.position.set(...a[1]); torch.target.position.set(a[2][0] + 0.1 * Math.sin(t * 1.3), a[2][1] + 0.05 * Math.sin(t * 1.9), a[2][2] + (i === 6 ? -2 * ease(s / 4) : 0));
    const dead = die > 0.95, stut = die > 0 && !dead ? (Math.sin(t * 60) > 0 ? 0.15 : 1) : 1, spot = t > T[15] && Math.sin(t * 38) > 0.3 ? 1.5 : 1;
    torch.intensity = dead ? 0 : ([14, 40, 13, 34, 12, 20, 34, 26, 30, 12, 9, 12, 12][Math.min(i, 12)]) * stut; beam.visible = i === 10 || (i === 12 && !dead && stut === 1);
    hemi.intensity = dead ? 0.8 : i >= 6 ? 1.0 : 1.2; tanks[2].intensity = dead ? 5.5 * spot : 8; tanks[3].intensity = dead ? 9 : 7; face.intensity = dead ? 2.6 * spot : 0;
    tanks[0].intensity = 13 + 1.5 * Math.sin(t * 2.3) + Math.sin(t * 5.1);
    onRoof.visible = i === 11; onRoof.position.x = 0.012 * Math.sin(t * 2.1); onRoof.rotation.z = 0.04 * Math.sin(t * 0.9); onRoof.position.z = i === 11 ? -5.75 + 0.18 * ease(s / 4) : -5.75;
    slap.visible = t >= HIT && t < T[1]; prints.forEach((p, i) => { const age = t - [-1, 0.5, 1.1, 1.67][i], k = t < HIT ? 1 + 0.45 * (1 - ease(age / 0.1)) : 1; p.visible = !slap.visible && (t >= HIT || age >= 0); p.scale.set((i % 2 ? -1 : 1) * k, k, 1); });
    drips.forEach((d) => { const u = (t * 1.1 + d.userData.a) % 1; d.visible = t > T[8] && t < T[12]; d.position.y = 1.8 - 1.8 * u * u; });
    ca.offset.set(0.04 * t + 0.03 * Math.sin(t), 0.05 * t);
    fishes.forEach((o) => { const m = o.userData, q = t * m.v + m.a; o.position.z = m.c + m.r * Math.sin(q); o.position.y = m.y + 0.05 * Math.sin(t * 2 + m.a); o.scale.x = Math.cos(q) > 0 ? -1 : 1; o.rotation.z = 0.08 * Math.sin(t * 5 + m.a); });
    sharks.forEach((o) => { const m = o.userData; o.position.set(m.x + 0.04 * Math.sin(t * 7 + m.a), m.y + 0.05 * Math.sin(t * 1.6 + m.a), m.z + 0.03 * Math.cos(t * 5 + m.a)); o.rotation.z = 0.05 * Math.sin(t * 6 + m.a); });
    kelp.forEach((m) => { const p = m.geometry.attributes.position, b = m.userData.b as Float32Array; for (let k = 0; k < p.count; k++) { const y = b[k * 3 + 1]; p.setX(k, b[k * 3] + 0.11 * y * Math.sin(t * 1.4 + y * 2.6 + m.userData.a)); } p.needsUpdate = true; });
  } };
};
const cfg: Cfg = { dir: "aqua1", names: ["m_ceil", "m_face", "octo", "shark", "fish1", "fish2", "fish3", ...Array.from({ length: 6 }, (_, i) => `t${i}`), ...["calm", "blink", "look", "up", "shock", "scream"].map((n) => `y_${n}`)], frames: AQUA_FRAMES, shots, cards, build, dim: /mer/, hit: HIT, kick: LUNGE, bg: "#04101c", grade: { sat: [0.95, 1.02, 1.0] }, sway: () => 0.004, dust: "#c9f2ff" };
export const AquaShort: React.FC = () => <CardShort cfg={cfg} />;
