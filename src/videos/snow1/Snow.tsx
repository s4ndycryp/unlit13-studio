// The Snowman That Moves When You Blink. Timed from the narration (lines.json).
import React from "react";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { CardShort, Card, Cfg, S, V, clamp, ease, glow, grime, halo, painted, pbr, rnd, tex, toon, NOINK, Maps } from "../kit/Stage";
import lines from "./lines.json";

const T = lines.map((l) => l.start), E = lines.map((l) => l.end);
export const SNOW_FRAMES = Math.round((lines[lines.length - 1].end + 0.9) * 30);
// garden: fence at z=-7, house wall at z=2.6 with the kitchen door at x=0.5; kitchen behind it to z=6
const at = (i: number, k: string) => ((lines as any)[i].w?.find((x: any) => x[0] === k)?.[1] ?? T[i]) as number;   // when that word is spoken in that line
const HOP = E[0] + 0.1, MOVE = at(0, "moves"), BLINK = at(0, "blink") + 0.12, FAR = at(2, "now") - 0.02, LOOK = at(4, "stare");           // the picture jumps on these words
const B1 = E[5] - 0.05, B2 = at(9, "again") + 0.25, LUNGE = at(16, "blink") + 0.05;                              // the two blinks
const DOOR: V = [0.5, 1.3, 2.4];
const shots = [
  S(0, [0.28, 1.45, 0.75], [0.22, 1.45, 0.6], [0.03, 1.22, -2], [0.03, 1.27, -2], 44, [0, 1.3, -1.3], 6),
  S(HOP, [0.04, 1.42, 0.42], [0.02, 1.42, 0.2], [0.02, 1.4, -2], [0.02, 1.42, -2], 46, [0, 1.4, -0.5], 6),
  S(T[1], [-1.7, 1.9, -3.4], [-1.3, 1.75, -2.7], [0.5, 1.25, 2.4], [0.5, 1.25, 2.4], 50, DOOR, 2),
  S(T[2], [0.7, 2.0, 1.7], [0.5, 1.85, 1.1], [-0.1, 0.9, -5], [-0.1, 0.9, -5], 46, [0, 1, -5], 2),
  S(T[3], [0.75, 2.3, -0.9], [0.6, 1.5, -1.5], [-0.1, 0.15, -3.4], [-0.05, 0.75, -4], 50, [0, 0.4, -3.4], 3),
  S(T[4], [0.1, 1.55, 0.0], [0.2, 1.58, 0.35], [0.5, 1.4, 2.2], [0.5, 1.42, 2.2], 42, [0.5, 1.4, 1.9], 6),
  S(LOOK, [0.2, 1.6, 0.8], [0.15, 1.55, 0.2], [0, 1.15, -3.2], [0, 1.15, -3.2], 42, [0, 1.1, -3], 5),
  S(T[5], [0.15, 1.6, 0.7], [0.12, 1.58, 0.5], [0, 1.15, -3.2], [0, 1.15, -3.2], 38, [0, 1.1, -3], 5),
  S(T[6], [0.15, 1.6, 0.8], [0.1, 1.58, 0.35], [0, 1.25, -1.8], [0, 1.3, -1.8], 42, [0, 1.3, -1.4], 6),
  S(T[7], [0.42, 1.6, 0.75], [0.45, 1.58, 1.0], [0.5, 1.52, 1.9], [0.5, 1.52, 1.9], 38, [0.5, 1.5, 1.9], 10),
  S(T[8], [0.95, 1.45, 0.35], [0.8, 1.5, 0.6], [0.45, 1.42, 1.9], [0.45, 1.42, 1.9], 44, [0.5, 1.5, 1.9], 6),
  S(T[9], [0.2, 1.6, 0.9], [0.1, 1.5, 0.35], [0, 1.2, -1.6], [0, 1.05, -1.6], 46, [0, 1.2, -1.2], 5),
  S(T[10], [0.35, 1.45, 0.75], [0.2, 1.42, 0.3], [0.0, 1.3, -1.2], [0.0, 1.34, -1.2], 38, [0, 1.5, -1.1], 9),
  S(T[11], [-0.7, 1.6, -0.5], [-0.45, 1.58, 0.0], [0.45, 1.3, 2.4], [0.45, 1.35, 2.4], 48, DOOR, 4),
  S(T[12], [0.45, 1.95, 1.9], [0.5, 1.8, 2.6], [0.75, 0.25, 4.4], [0.95, 0.4, 5.0], 56, [0.5, 0.2, 4.4], 3),
  S(T[13], [0.35, 1.6, 1.6], [0.25, 1.55, 1.15], [0.03, 1.24, -0.4], [0.0, 1.3, -0.4], 46, [0, 1.5, -0.2], 7),
  S(T[14], [0.4, 1.58, 0.95], [0.48, 1.56, 1.15], [0.5, 1.5, 2], [0.5, 1.5, 2], 36, [0.5, 1.5, 1.95], 10),
  S(T[15], [0.6, 1.75, 2.0], [0.4, 1.7, 1.3], [0, 1.25, -0.6], [0, 1.35, -0.6], 48, [0, 1.4, -0.4], 4),
  S(T[16], [0.2, 1.55, 1.3], [0.04, 1.45, 0.62], [0.0, 1.33, -0.4], [0.0, 1.36, -0.4], 44, [0, 1.55, -0.3], 6),
];
const cards = (t: number): Record<string, Card> => {
  const on = (a: number, b = 99) => t >= T[a] && t < (b > 16 ? 1e9 : T[b]);
  const br = 0.006 * Math.sin(t * 4), shiver = t > T[8] ? 0.003 * Math.sin(t * 43) : 0, fr = Math.floor(t * 30);
  let tx = "still", z = -5.9, h = 1.95, roll = 0;
  if (t < HOP) z = t < MOVE + 0.05 ? -1.9 : -1.45; else if (t < T[1]) z = -0.8;
  else if (t < FAR) z = -5.9; else if (t < T[3]) z = -3.7; else if (t < T[6] && t < B1 + 0.1) z = t < T[4] ? -4.4 : -3.2;
  else if (t < B2 + 0.1) { z = -1.75; tx = "tilt"; }
  else if (t < T[10]) { z = -1.35; tx = "arms"; }
  else if (t < T[13]) { z = -1.2; tx = "crack"; roll = 0.012 * Math.sin(t * 3); }
  else { z = t < T[16] ? -0.45 : -0.45 + 0.35 * ease((t - LUNGE + 0.03) / 0.3); tx = "grin"; roll = 0.02 * Math.sin(t * 2.2); }
  const blinkNow = on(7, 8) && [0.7, 1.5].some((q) => t - T[7] > q && t - T[7] < q + 0.14);
  const o = blinkNow ? "blink" : on(8, 9) ? "stare" : on(11, 12) ? (t > T[11] + 1.7 ? "side" : "shock") : on(7) || on(14) || t >= T[4] ? "stare" : fr % 80 < 4 ? "blink" : "calm";
  return {
    snowman: { show: !on(1, 2) && !on(12, 13) && !on(7, 9) && !(t >= T[4] && t < LOOK) && !on(11, 12) && !on(14, 15), tex: `s_${tx}`, pos: [0, -0.02, z], h, roll },
    owen: { show: on(1, 2) || (t >= T[4] && t < LOOK) || on(7, 9) || on(11, 12) || on(14, 15), tex: `o_${o}`, pos: [0.5 + shiver, 0.06 + br, on(1, 2) ? 2.35 : on(11) ? 1.7 + 0.45 * ease((t - T[11]) / 1.5) : 1.9], h: 1.74 },
  };
};

const build = (_maps: Maps) => {
  const root = new THREE.Group();
  const add = (geo: THREE.BufferGeometry, m: THREE.Material, p: V, par: THREE.Object3D = root) => { const o = new THREE.Mesh(geo, m); o.position.set(...p); o.castShadow = true; o.receiveShadow = true; par.add(o); return o; };
  const box = (p: V, d: V, m: THREE.Material, par?: THREE.Object3D) => add(new THREE.BoxGeometry(...d), m, p, par);
  const soft = (p: V, d: V, r: number, m: THREE.Material, par?: THREE.Object3D) => add(new RoundedBoxGeometry(...d, 4, r), m, p, par);
  const cyl = (p: V, r: number, h: number, m: THREE.Material, par?: THREE.Object3D, r2 = r) => add(new THREE.CylinderGeometry(r2, r, h, 18), m, p, par);
  const sheet = (p: V, w: number, h: number, m: THREE.Material, ry = 0, par?: THREE.Object3D) => { const o = add(new THREE.PlaneGeometry(w, h), m, p, par); o.rotation.y = ry; o.castShadow = false; return o; };
  // snow: bumpy lawn with a trench dragged down the middle, sparkles and blue hollows
  const snowT = tex(1024, 1024, (g) => { g.fillStyle = "#aebdd6"; g.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 150; i++) { const x = rnd(0, 1024), y = rnd(0, 1024), r = rnd(20, 130), q = g.createRadialGradient(x, y, 0, x, y, r); const c = i % 2 ? "236,243,255" : "104,122,164"; q.addColorStop(0, `rgba(${c},.3)`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); } for (let i = 0; i < 1500; i++) { g.fillStyle = i % 3 ? "rgba(255,255,255,.75)" : "rgba(70,86,130,.5)"; g.fillRect(rnd(0, 1024), rnd(0, 1024), 2, 2); } for (let i = 0; i < 70; i++) { g.strokeStyle = "rgba(90,108,150,.35)"; g.lineWidth = rnd(2, 5); g.beginPath(); const x = rnd(0, 1024), y = rnd(0, 1024); g.moveTo(x, y); g.quadraticCurveTo(x + 40, y - 14, x + rnd(60, 130), y + 4); g.stroke(); } }, 3, 4);
  const snowM = pbr("#ffffff", 0.72, 0, snowT), cap = pbr("#d3def0", 0.75);
  const geo = new THREE.PlaneGeometry(14, 13, 170, 170); geo.rotateX(-Math.PI / 2);
  const P = geo.attributes.position; const cz = -3.9;
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i) + cz, w = 0.05 * Math.sin(z * 1.3), d = Math.abs(x - w); const trench = z < 0.4 ? 0.13 * Math.exp(-((d / 0.36) ** 4)) : 0, rim = z < 0.4 ? 0.075 * Math.exp(-(((d - 0.52) / 0.13) ** 2)) : 0; P.setY(i, 0.03 * Math.sin(x * 2.1 + z) + 0.028 * Math.sin(z * 2.7 - x * 1.6) + 0.012 * Math.sin(x * 9 + z * 7) - trench + rim * (1 + 0.5 * Math.sin(z * 11 + x * 3)) + (Math.abs(x) > 2.4 ? 0.3 * ease((Math.abs(x) - 2.4) / 1) : 0)); }
  geo.computeVertexNormals(); add(geo, snowM, [0, 0, cz]).castShadow = false;
  const trT = tex(128, 1024, (g) => { const q = g.createLinearGradient(0, 0, 128, 0); q.addColorStop(0, "rgba(38,48,86,0)"); q.addColorStop(0.3, "rgba(38,48,86,.62)"); q.addColorStop(0.7, "rgba(38,48,86,.5)"); q.addColorStop(1, "rgba(38,48,86,0)"); g.fillStyle = q; g.fillRect(0, 0, 128, 1024); for (let i = 0; i < 30; i++) { g.fillStyle = "rgba(24,30,58,.35)"; g.fillRect(rnd(26, 100), rnd(0, 900), 2, rnd(60, 300)); } });
  const tr = add(new THREE.PlaneGeometry(1.0, 6.3), new THREE.MeshBasicMaterial({ map: trT, transparent: true, depthWrite: false }), [0, -0.045, -3.0]); tr.rotation.x = -Math.PI / 2; tr.castShadow = false;
  // fence: separate old planks, posts and snow on top
  const plank = [0, 1, 2].map((k) => toon("#ffffff", painted(["#5b4636", "#4f3d31", "#66503c"][k], 128, 512, 1.6, (g) => { for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(20,12,10,${rnd(0.08, 0.3)})`; g.fillRect(rnd(0, 128), 0, rnd(1, 4), 512); } g.fillStyle = "rgba(15,8,6,.8)"; for (let i = 0; i < 2; i++) { g.beginPath(); g.ellipse(rnd(30, 100), rnd(90, 420), 8, 14, 0, 0, 7); g.fill(); } })));
  const run = (n: number, at: (i: number) => V, ry: number) => { for (let i = 0; i < n; i++) { const h = 1.62 + rnd(-0.06, 0.07), p = at(i), o = box([p[0], h / 2, p[2]], [0.21, h, 0.035], plank[i % 3]); o.rotation.y = ry; o.rotation.z = rnd(-0.015, 0.015); const c = soft([p[0], h + 0.03, p[2]], [0.23, 0.08 + rnd(0, 0.04), 0.1], 0.035, cap); c.rotation.y = ry; if (i % 9 === 0) { const q = box([p[0], 0.95, p[2]], [0.12, 1.9, 0.13], plank[1]); q.rotation.y = ry; soft([p[0], 1.93, p[2]], [0.2, 0.1, 0.2], 0.045, cap); } } };
  run(32, (i) => [-3.5 + i * 0.225, 0, -7], 0); for (const s of [-1, 1]) run(43, (i) => [s * 3.55, 0, -7 + i * 0.225], Math.PI / 2);
  // bare tree reaching over the lawn
  const bark = toon("#ffffff", painted("#3b3036", 128, 512, 2, (g) => { for (let i = 0; i < 40; i++) { g.fillStyle = "rgba(10,6,10,.35)"; g.fillRect(rnd(0, 128), rnd(0, 512), 3, rnd(40, 160)); } }));
  const limb = (a: THREE.Vector3, dir: THREE.Vector3, len: number, r: number, d: number) => { const b = a.clone().addScaledVector(dir, len), m = add(new THREE.CylinderGeometry(r * 0.62, r, len, 9), bark, [0, 0, 0]); m.position.copy(a).lerp(b, 0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir); if (d < 4 && r > 0.012) { if (Math.abs(dir.y) < 0.85) { const s = soft([0, 0, 0], [r * 1.5, len * 0.85, r * 0.9], r * 0.4, cap); s.position.copy(m.position).add(new THREE.Vector3(0, r * 0.75, 0)); s.quaternion.copy(m.quaternion); } for (let k = 0; k < (d === 0 ? 4 : 2 + (d % 2)); k++) limb(b.clone().addScaledVector(dir, -len * rnd(0, 0.3)), dir.clone().add(new THREE.Vector3(rnd(-0.85, 0.85), rnd(-0.15, 0.5), rnd(-0.7, 0.7))).normalize(), len * rnd(0.55, 0.78), r * 0.58, d + 1); } };
  limb(new THREE.Vector3(-2.55, -0.1, -5.2), new THREE.Vector3(0.12, 1, 0.05).normalize(), 1.7, 0.17, 0);
  // shed, wheelie bin, washing line, forgotten sledge and flower pots
  const shedW = toon("#ffffff", painted("#46584f", 512, 512, 1.7, (g) => { for (let x = 0; x < 512; x += 40) { g.fillStyle = "rgba(0,0,0,.45)"; g.fillRect(x, 0, 4, 512); g.fillStyle = "rgba(255,255,255,.08)"; g.fillRect(x + 5, 0, 3, 512); } }));
  box([2.45, 0.95, -5.6], [1.5, 1.9, 1.5], shedW); for (const s of [-1, 1]) { const r = soft([2.45 + s * 0.42, 2.17, -5.6], [1.02, 0.16, 1.75], 0.06, cap); r.rotation.z = -s * 0.5; } soft([2.2, 0.85, -4.83], [0.66, 1.5, 0.05], 0.02, plank[2]); soft([2.45, 0.9, -4.79], [0.05, 0.1, 0.05], 0.02, pbr("#c9a24a", 0.3, 0.6)); sheet([2.86, 1.25, -4.84], 0.4, 0.42, glow("#0c1428", 1)); 
  const binM = pbr("#2f6b4a", 0.45); soft([-2.75, 0.52, 1.6], [0.52, 0.95, 0.55], 0.06, binM); soft([-2.75, 1.03, 1.6], [0.58, 0.09, 0.62], 0.04, pbr("#275a3e", 0.45)); soft([-2.75, 1.12, 1.6], [0.56, 0.12, 0.6], 0.055, cap);
  for (const z of [-0.6, -5.4]) { cyl([1.95, 1.05, z], 0.035, 2.1, pbr("#8d959c", 0.4, 0.5)); soft([1.95, 2.1, z], [0.5, 0.05, 0.06], 0.02, pbr("#8d959c", 0.4, 0.5)); } const lineM = toon("#c7ccd6"); for (const x of [1.76, 2.14]) { const c = cyl([x, 2.05, -3], 0.008, 4.8, lineM); c.rotation.x = Math.PI / 2; }
  const shirt = toon("#ffffff", painted("#a7b4c8", 256, 256, 0.8, (g) => { g.fillStyle = "rgba(40,54,96,.6)"; for (let y = 0; y < 256; y += 34) g.fillRect(0, y, 256, 12); })); const wash = [-1.6, -2.4, -3.4].map((z, i) => { const o = sheet([1.76, 1.68, z], 0.55, 0.72, i === 1 ? toon("#8d3b45") : shirt, Math.PI / 2); (o.material as THREE.Material).side = THREE.DoubleSide; return o; });
  for (const [x, z] of [[-1.35, 2.1], [-1.75, 2.2], [1.55, 2.15]] as const) { cyl([x, 0.16, z], 0.12, 0.34, toon("#a4573a"), root, 0.17); add(new THREE.SphereGeometry(0.17, 16, 10), cap, [x, 0.36, z]).scale.y = 0.5; }
  // neighbours over the fence
  const nb = tex(1024, 512, (g) => { g.clearRect(0, 0, 1024, 512); for (let i = 0; i < 4; i++) { const X = i * 256; g.fillStyle = ["#262a45", "#2c2b48", "#232844", "#2a2e4b"][i]; g.fillRect(X, 190, 254, 322); g.beginPath(); g.moveTo(X - 8, 196); g.lineTo(X + 127, 70); g.lineTo(X + 262, 196); g.fill(); g.fillStyle = "#b9c7e2"; g.beginPath(); g.moveTo(X - 8, 196); g.lineTo(X + 127, 70); g.lineTo(X + 262, 196); g.lineTo(X + 246, 196); g.lineTo(X + 127, 92); g.lineTo(X + 8, 196); g.fill(); g.fillStyle = "#262a45"; g.fillRect(X + 180, 60, 34, 80); g.fillStyle = "#b9c7e2"; g.fillRect(X + 176, 52, 42, 12); for (let k = 0; k < 4; k++) { const lit = (i * 4 + k) === 6; const wx = X + 34 + (k % 2) * 110, wy = 226 + (k >> 1) * 120; g.fillStyle = "#12152a"; g.fillRect(wx - 6, wy - 6, 82, 82); g.fillStyle = lit ? "#ffc56e" : "#3a4570"; g.fillRect(wx, wy, 70, 70); g.fillStyle = "#12152a"; g.fillRect(wx + 32, wy, 6, 70); g.fillRect(wx, wy + 32, 70, 5); } } });
  const nm = new THREE.MeshBasicMaterial({ map: nb, transparent: true, color: "#a9b4dc", fog: false }); sheet([0.4, 2.15, -10.5], 12, 5, nm); 
  sheet([0, 5, -15], 44, 22, new THREE.MeshBasicMaterial({ fog: false, map: tex(64, 512, (g) => { const q = g.createLinearGradient(0, 0, 0, 512); q.addColorStop(0, "#0a1030"); q.addColorStop(0.45, "#1f2a5a"); q.addColorStop(0.72, "#5a5684"); q.addColorStop(1, "#83708c"); g.fillStyle = q; g.fillRect(0, 0, 64, 512); }) }));
  const moon = halo("#cfe0ff", 1.5, 1.3, 0.95); moon.position.set(1.9, 5.3, -13); root.add(moon); const moonH = halo("#8fa8e8", 0.8, 7, 0.4); moonH.position.set(1.9, 5.3, -13.2); root.add(moonH);

  // the house: brick wall with snow on every ledge, door ajar, lit kitchen
  const brick = toon("#ffffff", painted("#6d3f37", 512, 512, 1.2, (g) => { for (let y = 0; y < 512; y += 32) for (let x = (y / 32) % 2 ? -36 : 0; x < 512; x += 73) { g.fillStyle = ["#8a5142", "#74443a", "#94604c", "#653a35"][Math.floor(rnd(0, 4))]; g.fillRect(x + 3, y + 3, 67, 26); g.fillStyle = "rgba(255,220,190,.12)"; g.fillRect(x + 3, y + 3, 67, 3); } }, 1.4, 1.4));
  const W = 2.6, white = toon("#ffffff", painted("#c9c6bb", 256, 256, 1));
  box([-2.3, 2, W + 0.1], [4.6, 4, 0.2], brick); box([2.95, 2, W + 0.1], [3.9, 4, 0.2], brick); { const b2 = brick.clone(); b2.map = brick.map!.clone(); b2.map.repeat.set(0.31, 0.67); b2.map.offset.set(0.1, 0.72); b2.map.needsUpdate = true; box([0.5, 3.05, W + 0.1], [1.0, 1.9, 0.2], b2); }
  soft([0.5, 2.12, W], [1.16, 0.12, 0.3], 0.03, white); for (const x of [-0.04, 1.04]) soft([x, 1.05, W], [0.1, 2.1, 0.26], 0.03, white); soft([0.5, 0.02, W - 0.25], [1.3, 0.12, 0.6], 0.03, toon("#7d8088")); soft([0.5, 2.23, W - 0.1], [1.2, 0.12, 0.34], 0.05, cap);
  const winX = -1.35; sheet([winX, 1.5, W - 0.012], 1.1, 0.95, glow("#e9a052", 0.95), Math.PI); for (const [x, y, w, h] of [[0, 0.5, 1.26, 0.09], [0, -0.5, 1.26, 0.09], [-0.58, 0, 0.09, 1], [0.58, 0, 0.09, 1], [0, 0, 0.05, 1], [0, 0.18, 1.1, 0.04]]) soft([winX + x, 1.5 + y, W - 0.05], [w, h, 0.1], 0.02, white); soft([winX, 0.95, W - 0.14], [1.4, 0.07, 0.24], 0.02, white); soft([winX, 1.03, W - 0.14], [1.34, 0.1, 0.2], 0.045, cap);
  for (const x of [-0.42, 0.42]) sheet([winX + x, 1.5, W - 0.02], 0.26, 0.95, toon("#8d3a34"), Math.PI); const hw = halo("#ffb35e", 0.9, 2.4, 0.4); hw.position.set(winX, 1.5, W - 0.3); root.add(hw);
  soft([1.55, 1.95, W - 0.1], [0.16, 0.24, 0.16], 0.03, toon("#23262e")); const lampB = soft([1.55, 1.9, W - 0.2], [0.11, 0.15, 0.1], 0.03, glow("#ffd79a", 2.6)); const lh = halo("#ffbf72", 1.1, 1.6, 0.6); lh.position.set(1.55, 1.9, W - 0.3); root.add(lh);
  for (const x of [-3.2, 2.35]) cyl([x, 2, W - 0.06], 0.05, 4, toon("#30343d")); for (let i = 0; i < 16; i++) { const c = add(new THREE.ConeGeometry(0.022, rnd(0.12, 0.34), 7), pbr("#bcd6f2", 0.12, 0.1), [-0.05 + i * 0.075, 2.05, W - 0.2]); c.rotation.x = Math.PI; }
  // door swung inwards
  const door = new THREE.Group(); door.position.set(1.0, 0.05, W + 0.12); door.rotation.y = -1.25; root.add(door); soft([-0.47, 1.0, 0], [0.92, 2.0, 0.06], 0.02, toon("#ffffff", painted("#2d5a63", 256, 512, 1.2, (g) => { g.strokeStyle = "rgba(0,0,0,.5)"; g.lineWidth = 7; g.strokeRect(34, 290, 188, 180); })), door); sheet([-0.47, 1.38, -0.035], 0.62, 0.75, glow("#a86f3e", 0.9), Math.PI, door); sheet([-0.47, 1.38, 0.035], 0.62, 0.75, glow("#1b2446", 1), 0, door); soft([-0.84, 0.98, 0], [0.05, 0.05, 0.2], 0.02, pbr("#d6a043", 0.25, 0.6), door);
  // kitchen
  const tile = pbr("#ffffff", 0.22, 0.03, tex(512, 512, (g) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? "#6a4a3c" : "#c8b698"; g.fillRect(x * 128, y * 128, 128, 128); g.strokeStyle = "rgba(20,14,10,.75)"; g.lineWidth = 5; g.strokeRect(x * 128, y * 128, 128, 128); g.fillStyle = "rgba(255,255,255,.12)"; g.fillRect(x * 128 + 5, y * 128 + 5, 118, 4); } grime(g, 512, 512, 1.2); }, 1.8, 1.8));
  box([0.3, 0.0, 4.5], [4.4, 0.08, 3.7], tile); const kw = toon("#ffffff", painted("#8b8a63", 512, 512, 1.3, (g) => { for (let y = 20; y < 512; y += 64) for (let x = 20; x < 512; x += 64) { g.fillStyle = "rgba(230,214,150,.35)"; g.beginPath(); g.arc(x + (y % 128 ? 32 : 0), y, 7, 0, 7); g.fill(); } }, 2, 1.4));
  box([0.3, 1.5, 6.3], [4.4, 3, 0.1], kw); for (const x of [-1.9, 2.5]) box([x, 1.5, 4.5], [0.1, 3, 3.6], kw); box([0.3, 2.9, 4.5], [4.4, 0.1, 3.6], toon("#a59d8a"));
  const cup = toon("#ffffff", painted("#42707a", 256, 256, 1, (g) => { g.strokeStyle = "rgba(0,0,0,.5)"; g.lineWidth = 8; g.strokeRect(24, 24, 208, 208); })), top = pbr("#5c4334", 0.35);
  for (let k = 0; k < 3; k++) { const x = -0.95 + k * 0.72; soft([x, 0.46, 6.0], [0.7, 0.88, 0.5], 0.02, cup); soft([x + 0.24, 0.72, 5.73], [0.03, 0.14, 0.04], 0.012, pbr("#d0b070", 0.3, 0.6)); soft([x, 2.02, 6.1], [0.7, 0.7, 0.34], 0.02, cup); } soft([-0.23, 0.94, 5.97], [2.22, 0.07, 0.6], 0.02, top);
  soft([1.75, 0.95, 5.95], [0.72, 1.85, 0.6], 0.06, pbr("#cfcabb", 0.35)); soft([1.48, 1.1, 5.62], [0.04, 0.5, 0.05], 0.02, pbr("#b8bec4", 0.3, 0.7)); cyl([-0.6, 1.08, 5.9], 0.1, 0.2, pbr("#b8bec4", 0.25, 0.7)); cyl([0.1, 1.05, 5.9], 0.07, 0.14, toon("#a8434f"));
  soft([-0.95, 0.76, 4.5], [0.9, 0.06, 0.9], 0.02, top); for (const [x, z] of [[-1.3, 4.15], [-0.6, 4.15], [-1.3, 4.85], [-0.6, 4.85]]) cyl([x, 0.38, z], 0.035, 0.74, top);
  // what shouldn't be in there: a trail of snow lumps and melt water leading round the corner
  const wetM = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: tex(256, 256, (g) => { const q = g.createRadialGradient(128, 128, 20, 128, 128, 126); q.addColorStop(0, "rgba(24,30,52,.75)"); q.addColorStop(0.8, "rgba(40,50,84,.5)"); q.addColorStop(1, "rgba(40,50,84,0)"); g.fillStyle = q; g.fillRect(0, 0, 256, 256); g.fillStyle = "rgba(220,235,255,.4)"; g.beginPath(); g.ellipse(96, 90, 40, 12, 0.5, 0, 7); g.fill(); }) });
  const inside = new THREE.Group(); root.add(inside);
  for (let k = 0; k < 10; k++) { const z = 3.0 + k * 0.29, x = 0.5 + 0.04 * k + 0.09 * k * k * 0.12; const w = add(new THREE.PlaneGeometry(0.75, 0.55), wetM, [x, 0.05 + k * 0.0008, z], inside); w.rotation.x = -Math.PI / 2; w.castShadow = false; for (let j = 0; j < 6; j++) { const r = rnd(0.03, 0.13), o = add(new THREE.IcosahedronGeometry(r, 2), cap, [x + rnd(-0.32, 0.32), 0.04 + r * 0.3, z + rnd(-0.14, 0.14)], inside); o.layers.set(NOINK); o.scale.y = 0.6; o.rotation.set(rnd(0, 3), rnd(0, 3), 0); } }

  // light
  const light = <L extends THREE.Light>(l: L, p: V) => { l.position.set(...p); root.add(l); return l; };
  const hemi = light(new THREE.HemisphereLight("#8da4ea", "#46507c", 1.25), [0, 5, 0]);
  const md = light(new THREE.DirectionalLight("#a9c1ff", 1.5), [3.5, 7, -5.5]); md.target.position.set(0, 0, -1.5); root.add(md.target); md.castShadow = true; md.shadow.mapSize.set(2048, 2048); Object.assign(md.shadow.camera, { left: -5, right: 5, top: 6, bottom: -6, near: 0.5, far: 22 }); md.shadow.bias = -0.0015; md.shadow.normalBias = 0.03; md.shadow.radius = 4;
  const spill = light(new THREE.SpotLight("#ffb866", 60, 11, 0.62, 0.7, 1.35), [0.5, 2.2, 3.4]); spill.target.position.set(0.25, 0.5, -2.2); root.add(spill.target); spill.castShadow = true; spill.shadow.mapSize.set(1024, 1024); spill.shadow.bias = -0.002; spill.shadow.normalBias = 0.03; spill.shadow.radius = 5;
  const wall = light(new THREE.PointLight("#ffbd73", 9, 6, 1.5), [1.5, 1.95, 1.7]); const front = light(new THREE.PointLight("#ffcf9a", 3.2, 4.5, 1.4), [0.1, 1.9, 0.7]);
  const kit = light(new THREE.PointLight("#ffc987", 11, 7, 1.4), [0.3, 2.5, 4.6]);
  // falling snow: wraps round the garden, blown sideways when the wind gets up
  const fl = Array.from({ length: 430 }, () => { const s = halo("#e6efff", 1, rnd(0.02, 0.06), rnd(0.45, 0.95)); s.userData = { x: rnd(-4, 4), y: rnd(0, 4.6), z: rnd(-8, 2.2), v: rnd(0.4, 0.85), a: rnd(0, 6) }; root.add(s); return s; });
  return { root, update: (t: number) => {
    const wind = 0.35 + 2.6 * ease((t - T[8] + 0.2) / 0.6) * (1 - 0.75 * ease((t - T[10]) / 2)), gone = t < T[8] ? 0.35 * t : 0.35 * T[8] + 2.4 * Math.min(t - T[8], T[10] - T[8]) + 1.0 * Math.max(0, t - T[10]);
    fl.forEach((s) => { const m = s.userData; s.position.set((((m.x + gone * (0.7 + m.v) + 0.15 * Math.sin(t * 1.3 + m.a) + 4) % 8) + 8) % 8 - 4, 4.6 - ((m.y + t * m.v) % 4.6), m.z + 0.12 * Math.cos(t + m.a)); });
    inside.visible = t >= T[12] - 0.05;
    wash.forEach((o, i) => { o.rotation.z = 0.05 * wind * Math.sin(t * 3 + i); o.rotation.x = 0.12 * wind * Math.sin(t * 2.3 + i); });
    const fk = t > T[10] && t < T[10] + 0.9 || (t > E[10] + 0.35 && t < E[10] + 0.75) || (t > T[13] - 0.05 && t < T[13] + 0.7) ? (Math.sin(t * 51) > 0 ? 0.25 : 1) : 1, dim = t < T[9] ? 1 : t < T[13] ? 0.8 : 0.62;
    spill.intensity = 60 * dim * fk; wall.intensity = 9 * dim * fk; front.intensity = 3.2 * dim * fk; kit.intensity = 11 * (t > T[12] ? 0.75 : 1); lampB.visible = lh.visible = fk === 1; hemi.intensity = t < T[13] ? 1.25 : 1.05;
  } };
};
const cfg: Cfg = { dir: "snow1", names: ["s_still", "s_tilt", "s_arms", "s_crack", "s_grin", ...["calm", "blink", "look", "stare", "shock", "shut", "side"].map((n) => `o_${n}`)], frames: SNOW_FRAMES, shots, cards, build, dim: /snowman/, hit: HOP, kick: LUNGE + 0.03, bg: "#0c1230", grade: { sat: [0.92, 1.0, 1.0] }, sway: () => 0.003, dust: "#dfe9ff" };
/** eyelids: what the viewer sees when he blinks */
const Lids: React.FC = () => {
  const t = useCurrentFrame() / 30, W = 1080, H = 1920;
  const shut = (at: number, c = 0.1, o = 0.16, hold = 0.07) => (t < at - c ? 0 : t < at ? ease((t - at + c) / c) : t < at + hold ? 1 : 1 - ease((t - at - hold) / o));
  const droop = t > E[4] && t < B1 ? 0.13 * ease((t - E[4]) / 1.4) * (1 + 0.5 * Math.sin(t * 13)) : t >= T[16] ? 0.34 + 0.16 * Math.sin((t - T[16]) * 9) : t >= T[15] ? 0.1 * (1 + Math.sin(t * 5)) : 0;
  const k = clamp(Math.max(shut(MOVE + 0.03, 0.05, 0.08, 0.03), shut(BLINK, 0.1, 0.05, HOP - BLINK), shut(B1 + 0.1, 0.12, 0.14, T[6] - B1 - 0.16), shut(B2 + 0.1, 0.1, 0.16, Math.max(0.1, at(9, "now") - B2 - 0.2)), t < LUNGE ? droop : 0, shut(LUNGE, 0.08, 0.06, 0.08)));
  if (k < 0.01) return null;
  const y = (H / 2 + 30) * k, c = 150 * (1 - k);
  return <AbsoluteFill><svg width={W} height={H}><defs><filter id="lb"><feGaussianBlur stdDeviation={16 * (1 - k) + 2} /></filter></defs><g fill="#0a0406" filter="url(#lb)"><path d={`M -80 -80 H ${W + 80} V ${y - c} Q ${W / 2} ${y + c * 0.35} -80 ${y - c} Z`} /><path d={`M -80 ${H + 80} H ${W + 80} V ${H - y + c} Q ${W / 2} ${H - y - c * 0.35} -80 ${H - y + c} Z`} /></g></svg></AbsoluteFill>;
};
export const SnowShort: React.FC = () => <><CardShort cfg={cfg} /><Lids /></>;
