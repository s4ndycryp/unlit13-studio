// What If Your Mirror Showed 3 Seconds Ahead? Timed from the narration (lines.json).
import React from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { CardShort, Card, Cfg, S, V, ease, glow, grime, halo, painted, pbr, rnd, tex, toon, Maps } from "../kit/Stage";
import lines from "./lines.json";

const T = lines.map((l) => l.start);
export const MIR_FRAMES = Math.round((lines[lines.length - 1].end + 0.9) * 30);

// the mirror is a real opening in the wall at z=1; the "reflection" lives in a second room behind it
const GLASS: V = [0, 1.6, 1.8], DOOR: V = [0.2, 1.4, -2.7];
const shots = [
  S(0, [0, 1.7, -1.75], [0, 1.68, -1.55], [0, 1.6, 1.8], [0, 1.62, 1.8], 40, GLASS, 5),
  S(T[1], [-0.15, 1.85, -2.5], [-0.05, 1.8, -1.9], [0.05, 1.45, 1.4], [0.05, 1.45, 1.4], 48, GLASS, 3),
  S(T[2], [0.3, 1.75, -1.95], [0.2, 1.72, -1.65], [0, 1.55, 1.8], [0, 1.55, 1.8], 40, GLASS, 6),
  S(T[3], [-0.15, 1.7, -1.8], [-0.05, 1.68, -1.45], [0, 1.6, 1.8], [0, 1.6, 1.8], 38, GLASS, 8),
  S(T[4], [0.0, 1.8, -2.0], [0.0, 1.78, -1.6], [0.1, 1.55, 1.4], [0.1, 1.55, 1.4], 48, GLASS, 3),
  S(T[5], [-0.25, 1.75, -1.85], [-0.15, 1.72, -1.6], [0, 1.6, 1.8], [0, 1.6, 1.8], 40, GLASS, 6),
  S(T[6], [0.4, 1.6, 0.4], [0.3, 1.55, -0.1], [0.2, 1.35, -2.8], [0.2, 1.35, -2.8], 50, DOOR, 3),
  S(T[7], [0.15, 1.78, -1.95], [0.1, 1.75, -1.65], [0, 1.5, 2.2], [0, 1.5, 2.2], 40, GLASS, 5),
  S(T[8], [0, 1.68, 0.1], [0, 1.68, 0.35], [0, 1.68, 2.4], [0, 1.68, 2.4], 38, [0, 1.68, 2.4], 8),
  S(T[9], [0.0, 1.3, -1.4], [-0.1, 1.25, -1.85], [-0.15, 1.15, -2.8], [-0.15, 1.1, -2.8], 40, [-0.15, 1.15, -2.7], 8),
  S(T[10], [0.5, 1.8, 0.5], [0.35, 1.75, 0.1], [0.1, 1.35, -2.4], [0.1, 1.35, -2.4], 50, DOOR, 4),
  S(T[11], [-0.15, 1.78, -1.95], [-0.08, 1.75, -1.6], [0.1, 1.55, 3.6], [0.1, 1.55, 3.6], 40, [0.3, 1.6, 4], 3),
  S(T[12], [0.2, 1.75, -0.1], [0.3, 1.95, 0.45], [0.35, 1.9, 3.0], [0.4, 2.05, 3.0], 38, [0.4, 2, 3], 6),
  S(T[13], [-0.3, 1.9, 0.7], [-0.25, 1.85, 0.3], [0.1, 1.35, -2.4], [0.1, 1.35, -2.4], 50, DOOR, 4),
  S(T[14], [0, 1.78, -1.95], [0, 1.75, -1.6], [0, 1.45, 3.5], [0, 1.45, 3.5], 40, [0.2, 1.5, 3.5], 3),
  S(T[15], [-0.1, 1.78, -1.9], [-0.05, 1.8, -1.5], [0.05, 1.65, 2], [0.05, 1.75, 2], 42, GLASS, 5),
  S(T[16], [0, 1.8, -1.9], [0, 1.82, -1.4], [0, 1.85, 2], [0, 1.9, 2], 42, GLASS, 4),
  S(T[17], [0, 1.85, -0.3], [0, 2.0, 0.55], [0.0, 1.95, 2.2], [0.0, 2.05, 2.2], 40, [0, 2.05, 2.2], 6),
];

const cards = (t: number): Record<string, Card> => {
  const on = (a: number, b = 99) => t >= T[a] && t < (b > 17 ? 1e9 : T[b]);
  const br = 0.006 * Math.sin(t * 4), shake = on(7, 8) ? 0.05 * Math.sin(t * 18) : 0;
  const refTex = t < T[1] ? "scream" : t >= T[4] + 0.25 && t < T[5] ? "up" : on(5, 6) ? "look" : on(7, 10) || on(14) ? "shock" : "calm";
  const back = ease((t - T[7]) / 2.5);
  const ref: V = on(7, 10) ? [shake, 0.15 + br, 1.8 + 0.9 * back] : on(14, 15) ? [-0.35, 0.15, 3.9] : on(15) ? [-0.2, 0.15 + br, 1.5] : [0, 0.15 + br, 1.8];
  const duck = ease((t - T[11] - 1.4) / 2);
  return {
    ref: { show: (t < T[17]) && !on(6, 7) && !on(9, 11) && !on(11, 14), tex: refTex, pos: ref, h: 1.72 },
    meBack: { show: on(1, 6) || on(15), tex: t >= T[4] + 2.8 && t < T[5] ? "back_up" : "back", pos: [0.4, 0.05, 0.35], h: 1.62 },
    meDoor: { show: on(10, 11) || on(13, 14), tex: "shock", pos: [on(13) ? 0.15 : -0.35, br, on(13) ? -2.35 - 0.3 * ease((t - T[13] - 0.3) / 0.25) : -2.5], h: 1.72 },
    tall: { show: on(11, 13) && t > T[11] + 1.15, tex: t > T[12] + 1.4 ? "tall_grin" : "tall_shut", pos: [on(12) ? 0.4 : 0.02 + 0.38 * duck, 0.0, on(12) ? 3.0 : 4.98 - 1.98 * duck], h: on(12) ? 2.45 : 1.9 + 0.55 * duck, roll: on(12) ? 0.12 * ease((t - T[12]) / 2) : 0.16 * (1 - duck) },
    behind: { show: on(15), tex: t > T[17] ? "tall_grin" : "tall_shut", pos: [0.22, -0.1 + 0.15 * ease((t - T[15]) / 3), t > T[16] ? 2.2 : 2.7], h: 2.55 },
  };
};

const build = (_maps: Maps) => {
  const root = new THREE.Group();
  const add = (geo: THREE.BufferGeometry, m: THREE.Material, p: V, par: THREE.Object3D = root) => { const o = new THREE.Mesh(geo, m); o.position.set(...p); o.castShadow = true; o.receiveShadow = true; par.add(o); return o; };
  const box = (p: V, d: V, m: THREE.Material, par?: THREE.Object3D) => add(new THREE.BoxGeometry(...d), m, p, par);
  const soft = (p: V, d: V, r: number, m: THREE.Material, par?: THREE.Object3D) => add(new RoundedBoxGeometry(...d, 4, r), m, p, par);
  const cyl = (p: V, r: number, h: number, m: THREE.Material, par?: THREE.Object3D, r2 = r) => add(new THREE.CylinderGeometry(r2, r, h, 28), m, p, par);
  const sheet = (p: V, w: number, h: number, m: THREE.Material, ry = 0, par?: THREE.Object3D) => { const o = add(new THREE.PlaneGeometry(w, h), m, p, par); o.rotation.y = ry; o.castShadow = false; return o; };
  // glazed tiles: each one bevelled and a slightly different shade, grout dark with damp
  const tileTex = (cols: string[], n: number, rows: number, grout: string, damp: number, rx: number, ry: number) => tex(1024, 1024, (g) => {
    const w = 1024 / n, h = 1024 / rows; g.fillStyle = grout; g.fillRect(0, 0, 1024, 1024);
    for (let y = 0; y < rows; y++) for (let x = 0; x < n; x++) { const X = x * w + 4, Y = y * h + 4, W = w - 8, H = h - 8; g.fillStyle = cols[Math.floor(rnd(0, cols.length))]; g.fillRect(X, Y, W, H); const q = g.createLinearGradient(X, Y, X + W, Y + H); q.addColorStop(0, "rgba(255,255,255,.26)"); q.addColorStop(0.4, "rgba(255,255,255,0)"); q.addColorStop(1, "rgba(0,10,20,.3)"); g.fillStyle = q; g.fillRect(X, Y, W, H); g.fillStyle = "rgba(255,255,255,.3)"; g.fillRect(X, Y, W, 3); g.fillRect(X, Y, 3, H); g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(X, Y + H - 4, W, 4); if (rnd(0, 1) < 0.06) { g.strokeStyle = "rgba(10,14,20,.7)"; g.lineWidth = 2; g.beginPath(); g.moveTo(X, Y + rnd(0, H)); g.lineTo(X + W * 0.4, Y + H * 0.5); g.lineTo(X + W, Y + rnd(0, H)); g.stroke(); } }
    grime(g, 1024, 1024, damp, "14,26,20");
  }, rx, ry);
  const T1 = ["#7fb0a4", "#77a89b", "#88b9ab", "#6d9d92"];
  const wallM = pbr("#ffffff", 0.32, 0.02, tileTex(T1, 6, 6, "#26332f", 1.3, 1.6, 2)), wallS = pbr("#ffffff", 0.32, 0.02, tileTex(T1, 6, 6, "#26332f", 1.5, 2.4, 2));
  const floorM = pbr("#ffffff", 0.24, 0.05, tex(1024, 1024, (g) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = (x + y) % 2 ? ["#26303a", "#2b3641"][x % 2] : ["#c9c3b2", "#beb8a6"][y % 2]; g.fillRect(x * 128, y * 128, 128, 128); g.strokeStyle = "rgba(10,12,16,.8)"; g.lineWidth = 4; g.strokeRect(x * 128, y * 128, 128, 128); g.fillStyle = "rgba(255,255,255,.12)"; g.fillRect(x * 128 + 4, y * 128 + 4, 120, 4); } grime(g, 1024, 1024, 1.6); }, 1.6, 1.5));
  const paint = toon("#ffffff", painted("#4f6f78", 512, 512, 1.8, (g) => { g.fillStyle = "rgba(20,30,28,.35)"; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(rnd(0, 512), rnd(0, 60), rnd(20, 70), rnd(14, 46), 0, 0, 7); g.fill(); } }, 1, 1)), ceil = toon("#ffffff", painted("#7d8c8c", 512, 512, 1.9));
  const wood = toon("#ffffff", painted("#cfc4aa", 512, 1024, 1.3, (g) => { for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(90,70,40,${rnd(0.04, 0.13)})`; g.fillRect(rnd(0, 512), 0, rnd(1, 5), 1024); } })), panelM = toon("#ffffff", painted("#b8ab8f", 512, 512, 0.45));
  const brass = pbr("#d6a043", 0.26, 0.55), chrome = pbr("#cfd8de", 0.16, 0.75), porc = pbr("#c3cac8", 0.2, 0.02), dark = toon("#1a2126"), towelR = toon("#ffffff", painted("#a8434f", 256, 256, 1, (g) => { for (let y = 0; y < 256; y += 5) { g.fillStyle = "rgba(255,220,210,.13)"; g.fillRect(0, y, 256, 2); } g.fillStyle = "#e6d3b0"; g.fillRect(0, 200, 256, 10); g.fillRect(0, 218, 256, 5); }));

  // the wall that holds the mirror, and an ornate frame
  for (const s of [-1, 1]) box([s * 1.33, 1.7, 1], [1.54, 3.4, 0.1], wallM);
  box([0, 0.475, 1], [1.12, 0.95, 0.1], wallM); box([0, 2.975, 1], [1.12, 0.85, 0.1], wallM);
  for (const z of [0.92, 1.08]) { for (const y of [0.92, 2.58]) { soft([0, y, z], [1.36, 0.12, 0.08], 0.035, brass); soft([0, y, z - 0.03], [1.26, 0.045, 0.06], 0.02, pbr("#8a5f22", 0.4, 0.4)); } for (const x of [-0.62, 0.62]) { soft([x, 1.75, z], [0.12, 1.76, 0.08], 0.035, brass); soft([x, 1.75, z - 0.03], [0.045, 1.66, 0.06], 0.02, pbr("#8a5f22", 0.4, 0.4)); } for (const x of [-0.62, 0.62]) for (const y of [0.92, 2.58]) { const o = add(new THREE.SphereGeometry(0.085, 18, 14), brass, [x, y, z]); o.scale.z = 0.6; } }
  add(new THREE.TorusGeometry(0.15, 0.035, 12, 26, Math.PI), brass, [0, 2.63, 0.92]); add(new THREE.SphereGeometry(0.06, 16, 12), brass, [0, 2.7, 0.92]);
  const glass = tex(768, 1024, (g) => { g.clearRect(0, 0, 768, 1024); g.fillStyle = "rgba(180,220,240,.06)"; g.fillRect(0, 0, 768, 1024); for (const [x, w] of [[90, 90], [210, 26], [520, 130]]) { g.fillStyle = "rgba(230,245,255,.075)"; g.beginPath(); g.moveTo(x + 180, 0); g.lineTo(x + 180 + w, 0); g.lineTo(x + w - 120, 1024); g.lineTo(x - 120, 1024); g.fill(); } const e = g.createRadialGradient(384, 512, 330, 384, 512, 680); e.addColorStop(0, "rgba(200,222,230,0)"); e.addColorStop(1, "rgba(200,222,230,.5)"); g.fillStyle = e; g.fillRect(0, 0, 768, 1024); for (let i = 0; i < 120; i++) { const a = rnd(0, 6.28), r = rnd(0.86, 1.2), x = 384 + Math.cos(a) * 384 * r, y = 512 + Math.sin(a) * 512 * r; g.fillStyle = "rgba(225,240,250,.5)"; g.beginPath(); g.arc(x, y, rnd(1.5, 4), 0, 7); g.fill(); if (i % 5 === 0) g.fillRect(x - 1, y, 2, rnd(20, 90)); } g.fillStyle = "rgba(30,24,20,.6)"; for (let i = 0; i < 46; i++) { const l = i % 2; g.beginPath(); g.ellipse(l ? rnd(0, 26) : rnd(742, 768), rnd(0, 1024), rnd(3, 13), rnd(4, 18), 0, 0, 7); g.fill(); } });
  sheet([0, 1.75, 0.97], 1.12, 1.6, new THREE.MeshBasicMaterial({ map: glass, transparent: true, depthWrite: false, color: "#a9bcc6" }), Math.PI);

  const doors: THREE.Group[] = [], knobs: THREE.Object3D[] = [], bulbs: THREE.Object3D[] = [];
  // the bathroom, built twice: mine (z<1) and its reflection (z>1), mirrored about the glass
  for (const f of [1, -1]) {
    const Z = (z: number) => (f > 0 ? z : 1.9 - z), zd = Z(-2.85), zc = Z(-0.95), R = f > 0 ? 0 : Math.PI;
    box([0, -0.05, zc], [4.2, 0.1, 3.8], floorM); box([0, 3.45, zc], [4.2, 0.1, 3.8], ceil);
    for (const s of [-1, 1]) { box([s * 2.1, 1.15, zc], [0.1, 2.3, 3.8], wallS); box([s * 2.1, 2.88, zc], [0.1, 1.16, 3.8], paint); soft([s * 2.04, 2.3, zc], [0.08, 0.1, 3.8], 0.03, porc); soft([s * 2.04, 0.08, zc], [0.06, 0.16, 3.8], 0.02, dark); }
    // basin, tap, bottles, toothbrushes
    soft([0, 0.86, Z(0.7)], [1.12, 0.14, 0.5], 0.06, porc); soft([0, 0.76, Z(0.72)], [0.86, 0.14, 0.4], 0.06, porc); cyl([0, 0.36, Z(0.76)], 0.16, 0.74, porc, root, 0.1); cyl([0, 0.98, Z(0.85)], 0.028, 0.18, chrome); soft([0, 1.07, Z(0.76)], [0.05, 0.045, 0.24], 0.02, chrome); cyl([0, 1.03, Z(0.66)], 0.018, 0.05, chrome);
    for (const x of [-0.17, 0.17]) { cyl([x, 0.95, Z(0.84)], 0.024, 0.07, chrome); soft([x, 1.0, Z(0.84)], [0.11, 0.025, 0.03], 0.012, chrome); }
    cyl([0.42, 1.0, Z(0.82)], 0.05, 0.13, pbr("#3f8fa6", 0.2)); for (const [q, c] of [[-0.02, "#e8e2d2"], [0.025, "#c9443f"]] as const) { const b = soft([0.42 + q, 1.12, Z(0.82)], [0.014, 0.19, 0.014], 0.005, toon(c)); b.rotation.z = -q * 9; soft([0.42 + q * 2.8, 1.215, Z(0.8)], [0.022, 0.05, 0.03], 0.008, porc); }
    soft([-0.42, 0.955, Z(0.74)], [0.15, 0.05, 0.1], 0.022, toon("#d9b25a"));
    // bath along the left wall with a curtain, moonlit frosted window above it
    soft([-1.62, 0.32, Z(-1.35)], [0.84, 0.64, 2.2], 0.1, porc); soft([-1.62, 0.63, Z(-1.35)], [0.92, 0.07, 2.28], 0.035, porc); box([-1.62, 0.668, Z(-1.35)], [0.66, 0.01, 1.96], toon("#6f8f92"));
    const rail = cyl([-1.18, 2.25, Z(-1.3)], 0.016, 3.0, chrome); rail.rotation.x = Math.PI / 2;
    const cloth = new THREE.PlaneGeometry(1.0, 1.75, 60, 1), cp = cloth.attributes.position; for (let i = 0; i < cp.count; i++) cp.setZ(i, 0.05 * Math.sin(cp.getX(i) * 42)); cloth.computeVertexNormals();
    const cm = toon("#ffffff", painted("#c3cdb8", 512, 512, 1.4, (g) => { g.fillStyle = "rgba(60,110,110,.55)"; for (let y = 0; y < 5; y++) for (let x = 0; x < 6; x++) { g.beginPath(); g.arc(x * 92 + (y % 2) * 46, y * 110 + 40, 15, 0, 7); g.fill(); } })); cm.side = THREE.DoubleSide; const cu = add(cloth, cm, [-1.18, 1.33, Z(-2.1)]); cu.rotation.y = Math.PI / 2;
    sheet([-2.03, 2.0, Z(-1.3)], 0.9, 1.0, new THREE.MeshBasicMaterial({ map: tex(256, 256, (g) => { const q = g.createRadialGradient(170, 70, 10, 128, 128, 200); q.addColorStop(0, "#b9d4ff"); q.addColorStop(0.35, "#5878b8"); q.addColorStop(1, "#1a2850"); g.fillStyle = q; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 900; i++) { g.fillStyle = i % 2 ? "rgba(255,255,255,.09)" : "rgba(0,0,20,.1)"; g.beginPath(); g.arc(rnd(0, 256), rnd(0, 256), rnd(2, 7), 0, 7); g.fill(); } }) }), Math.PI / 2);
    for (const y of [1.48, 2.0, 2.52]) soft([-2.0, y, Z(-1.3)], [0.07, 0.06, 1.0], 0.02, porc); for (const q of [-0.48, 0, 0.48]) soft([-2.0, 2.0, Z(-1.3 + q)], [0.07, 1.08, 0.06], 0.02, porc);
    // right wall: toilet, heated rail with a towel, pipework
    soft([1.62, 0.24, Z(-0.7)], [0.42, 0.48, 0.34], 0.1, porc); const bowl = cyl([1.52, 0.44, Z(-0.7)], 0.17, 0.2, porc, root, 0.25); bowl.scale.x = 1.25; const lid = cyl([1.52, 0.56, Z(-0.7)], 0.26, 0.045, toon("#cfc4aa")); lid.scale.x = 1.25; soft([1.94, 0.82, Z(-0.7)], [0.2, 0.46, 0.5], 0.05, porc); cyl([1.94, 1.07, Z(-0.7)], 0.03, 0.03, chrome);
    for (const q of [-0.3, 0.3]) cyl([1.99, 1.3, Z(-1.75 + q)], 0.018, 1.2, chrome); for (let k = 0; k < 7; k++) { const b = cyl([1.99, 0.78 + k * 0.17, Z(-1.75)], 0.012, 0.6, chrome); b.rotation.x = Math.PI / 2; } soft([1.96, 1.35, Z(-1.75)], [0.09, 0.72, 0.42], 0.03, towelR);
    const p1 = cyl([1.98, 0.24, Z(-1.0)], 0.022, 3.4, pbr("#a5693c", 0.35, 0.5)); p1.rotation.x = Math.PI / 2; cyl([1.98, 1.7, Z(0.65)], 0.022, 3.2, pbr("#a5693c", 0.35, 0.5));
    // mat on the floor
    soft([0, 0.015, Z(0.1)], [1.1, 0.03, 0.62], 0.014, towelR);
    // end wall with the door
    box([-1.3, 1.7, zd], [1.7, 3.4, 0.1], paint); box([1.55, 1.7, zd], [1.2, 3.4, 0.1], paint); box([0.25, 2.9, zd], [1.4, 1.0, 0.1], paint);
    box([-1.3, 0.55, zd + f * 0.03], [1.62, 1.1, 0.06], wallM); box([1.55, 0.55, zd + f * 0.03], [1.1, 1.1, 0.06], wallM);
    sheet([0.25, 1.2, zd - f * 0.4], 1.6, 2.6, glow("#04060b", 1), R);
    for (const x of [-0.52, 1.02]) { soft([x, 1.25, zd + f * 0.07], [0.15, 2.5, 0.08], 0.025, wood); soft([x, 1.25, zd + f * 0.115], [0.05, 2.46, 0.03], 0.012, panelM); } soft([0.25, 2.52, zd + f * 0.07], [1.72, 0.16, 0.09], 0.03, wood);
    const g = new THREE.Group(); g.position.set(0.95, 0, zd + f * 0.02); root.add(g);
    box([-0.7, 1.21, 0], [1.4, 2.4, 0.07], wood, g);
    for (const [y, h] of [[1.75, 0.86], [0.62, 0.78]] as const) for (const x of [-1.02, -0.38]) { box([x, y, f * 0.037], [0.52, h, 0.012], toon("#6a5c44"), g); soft([x, y, f * 0.046], [0.44, h - 0.08, 0.03], 0.012, panelM, g); }
    soft([-1.25, 1.15, f * 0.045], [0.09, 0.3, 0.02], 0.008, brass, g); cyl([-1.25, 1.07, f * 0.058], 0.012, 0.01, dark, g).rotation.x = Math.PI / 2;
    const k = new THREE.Group(); k.position.set(-1.25, 1.2, f * 0.1); g.add(k); soft([0.09, 0, 0], [0.24, 0.045, 0.045], 0.02, brass, k); const nb = cyl([0, 0, -f * 0.02], 0.026, 0.08, brass, k); nb.rotation.x = Math.PI / 2;
    for (const y of [0.4, 2.0]) cyl([0.0, y, f * 0.045], 0.018, 0.14, brass, g);
    doors.push(g); knobs.push(k);
    { const r = cyl([-1.3, 1.62, zd + f * 0.14], 0.016, 0.7, brass); r.rotation.z = Math.PI / 2; soft([-1.3, 1.3, zd + f * 0.14], [0.5, 0.7, 0.07], 0.025, towelR); }
    // lamp: enamel shade on a flex
    cyl([0, 3.2, Z(-0.9)], 0.009, 0.5, dark); add(new THREE.ConeGeometry(0.26, 0.17, 30, 1, true), Object.assign(pbr("#2c5a50", 0.3), { side: THREE.DoubleSide }), [0, 2.98, Z(-0.9)]); bulbs.push(add(new THREE.SphereGeometry(0.075, 18, 14), glow(f > 0 ? "#ffd99a" : "#d5e8ff", 2.8), [0, 2.88, Z(-0.9)])); const h = halo(f > 0 ? "#ffc67a" : "#a9ccff", 1.0, 1.5, 0.5); h.position.set(0, 2.84, Z(-0.9)); root.add(h); bulbs.push(h);
  }
  // light: warm on my side, cold in the glass
  const light = <L extends THREE.Light>(l: L, p: V) => { l.position.set(...p); root.add(l); return l; };
  light(new THREE.HemisphereLight("#93a9d2", "#27303a", 0.95), [0, 5, 0]);
  const spot = (c: string, z: number, tz: number) => { const l = light(new THREE.SpotLight(c, 26, 9, 1.25, 0.8, 1.45), [0, 2.82, z]); l.target.position.set(0, 0, tz); root.add(l.target); l.castShadow = true; l.shadow.mapSize.set(1024, 1024); l.shadow.bias = -0.002; l.shadow.normalBias = 0.02; l.shadow.radius = 5; l.shadow.camera.near = 0.15; return l; };
  const real = spot("#ffcf8f", -0.9, -0.8), other = spot("#bcd8ff", 2.8, 2.7);
  const realF = light(new THREE.PointLight("#ffd29a", 2.6, 5, 1.4), [0, 2.0, -0.6]), otherF = light(new THREE.PointLight("#b9d6ff", 3.2, 5, 1.4), [0, 1.9, 2.0]);
  for (const z of [-1.3, 3.2]) light(new THREE.PointLight("#6f9bff", 3.6, 4, 1.4), [-1.6, 2.0, z]);
  return {
    root,
    update: (t: number) => {
      // the far door (in the glass) swings in first; mine only moves its handle
      doors[1].rotation.y = t >= T[11] + 0.5 && t < T[14] ? 1.25 * ease((t - T[11] - 0.5) / 1.1) : 0;
      doors[0].rotation.y = 0;
      knobs[0].rotation.z = t >= T[9] + 0.3 && t < T[10] ? -0.7 * ease((t - T[9] - 0.3) / 1.2) : 0;
      knobs[1].rotation.z = 0;
      const flick = (t > T[8] && t < T[9]) || (t > T[11] && t < T[11] + 1) || (t > T[15] && t < T[15] + 0.8) ? (Math.sin(t * 43) > 0.1 ? 0.25 : 1) : 1;
      const o = (t >= T[11] ? 0.72 : 1) * flick, r = (t >= T[9] ? 0.7 : 1) * flick;
      other.intensity = 26 * o; otherF.intensity = 3.2 * o; real.intensity = 26 * r; realF.intensity = 2.6 * r;
      bulbs.forEach((b) => (b.visible = flick === 1));
    },
  };
};

const cfg: Cfg = { dir: "mir3", names: ["calm", "look", "shock", "scream", "up", "back", "back_up", "tall_shut", "tall_grin"], frames: MIR_FRAMES, shots, cards, build, dim: /tall|behind/, kick: T[17], bg: "#060a10", dust: "#dfeaff" };
export const MirShort: React.FC = () => <CardShort cfg={cfg} />;
