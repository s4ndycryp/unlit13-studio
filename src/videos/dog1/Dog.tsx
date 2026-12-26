// "The Dog at the Door": your sofa, a fire, and a front door with frosted glass (@hideorscream, 28 Dec). Shared engine: ../kit/Stage
import React from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { CardShort, Card, Cfg, S, V, NOINK, ease, glow, halo, painted, pbr, rnd, tex, toon, Maps } from "../kit/Stage";
import lines from "./lines.json";

const T = lines.map((l) => l.start), E = lines.map((l) => l.end);
export const DOG_FRAMES = Math.round((lines[lines.length - 1].end + 0.9) * 30);
const at = (i: number, k: string) => ((lines as any)[i].w?.find((x: any) => x[0] === k)?.[1] ?? T[i]) as number;
// beats shared with dog1/make.py
const HIT = E[0] + 0.1, FEET = at(0, "asleep") - 0.55, LOW = E[3] + 0.1, MID = E[4] + 0.1, TOP = E[5] + 0.1, STOP = at(7, "stops") + 0.2, JING = E[10] + 0.12, WAKE = E[11] + 0.25, SCREAM = at(12, "scream") - 0.05, LUNGE = at(13, "said") + 0.05;
// you lie on the sofa (z 1.9..-0.7, top y 0.52) looking along your legs at the dog (z -0.45) and the front door (z -4.6)
const DZ = -4.6;
const shots = [
  S(0, [0.3, 0.9, -2.0], [0.12, 0.85, -2.6], [0, 0.62, DZ], [0, 0.6, DZ], 46, [0, 0.6, DZ], 4),
  S(FEET, [0.3, 1.28, 0.75], [0.14, 1.16, 0.42], [0, 0.72, -0.6], [-0.04, 0.72, -0.6], 48, [0, 0.75, -0.45], 5),
  S(HIT, [0.1, 1.5, -3.0], [0.04, 1.52, -3.35], [0, 1.5, DZ], [0, 1.52, DZ], 44, [0, 1.5, DZ], 5),
  S(T[1], [0.5, 1.75, 2.5], [0.3, 1.6, 1.9], [-0.05, 0.95, -2], [0, 0.95, -2], 56, [0, 0.8, -1], 1),
  S(at(1, "every") - 0.05, [0.95, 1.35, -3.5], [0.8, 1.32, -3.75], [0.36, 1.2, DZ], [0.36, 1.18, DZ], 40, [0.4, 1.2, DZ], 6),
  S(T[2], [-0.35, 1.45, 1.3], [-0.2, 1.4, 0.9], [0.02, 1.0, -2.5], [0.02, 1.05, -2.5], 50, [0, 1.0, DZ], 3),
  S(at(2, "don't") - 0.1, [-0.25, 0.98, 0.32], [-0.2, 0.94, 0.12], [-0.16, 0.8, -0.45], [-0.18, 0.8, -0.45], 42, [-0.2, 0.8, -0.45], 7),
  S(T[3], [0.45, 0.4, -2.9], [0.3, 0.42, -3.3], [0, 0.6, DZ], [0, 0.62, DZ], 46, [0, 0.5, DZ], 5),
  S(LOW + 0.05, [-0.3, 0.62, -3.75], [-0.2, 0.6, -3.95], [-0.02, 0.52, DZ], [0.0, 0.52, DZ], 40, [0, 0.5, DZ], 6),   // swipe check: claws up close, then he sleeps through it
  S(LOW + 0.95, [-0.3, 0.95, 0.22], [-0.24, 0.92, 0.1], [-0.08, 0.76, -0.45], [-0.08, 0.76, -0.45], 40, [-0.1, 0.8, -0.45], 7),
  S(T[4], [-0.4, 1.1, -3.2], [-0.2, 1.08, -3.5], [0.2, 1.08, DZ], [0.22, 1.1, DZ], 42, [0.3, 1.05, DZ], 6),
  S(MID + 0.65, [0.62, 1.2, -3.95], [0.58, 1.16, -4.08], [0.42, 1.04, DZ], [0.42, 1.04, DZ], 34, [0.44, 1.04, DZ], 7),
  S(T[5], [0.12, 0.95, -2.9], [0.08, 1.05, -3.2], [0, 1.35, DZ], [0, 1.8, DZ], 48, [0, 1.8, DZ], 4),
  S(T[6], [0.25, 0.9, 0.85], [0.18, 0.88, 0.7], [0, 1.12, -2.5], [0, 1.18, -2.5], 48, [0, 1.2, DZ], 3),
  S(T[7], [0, 1.0, 1.35], [0, 0.96, 1.2], [0, 0.9, -1.5], [0, 0.92, -1.5], 56, [0, 0.9, -1.2], 3),
  S(STOP - 0.15, [0.0, 1.3, -1.6], [0.0, 1.32, -2.3], [0, 1.4, DZ], [0, 1.45, DZ], 38, [0, 1.4, DZ], 4),
  S(T[8], [0.24, 1.36, 0.72], [0.14, 1.28, 0.5], [0, 0.72, -0.5], [-0.03, 0.72, -0.5], 48, [0, 0.8, -0.4], 5),
  S(at(8, "just") - 0.04, [0.26, 1.14, 0.3], [0.24, 1.1, 0.2], [0.2, 0.84, -0.3], [0.18, 0.84, -0.3], 38, [0.2, 0.85, -0.3], 7),
  S(T[9], [0.14, 1.3, 0.2], [0.12, 1.2, 0.02], [0.08, 0.86, -0.5], [0.1, 0.87, -0.5], 38, [-0.2, 0.7, -0.45], 7),
  S(T[10], [0.3, 1.45, 0.2], [0.18, 1.4, -0.9], [0, 1.25, DZ], [0.05, 1.4, DZ], 44, [0, 1.3, DZ], 4),
  S(JING, [0.35, 1.72, -3.2], [0.32, 1.74, -3.5], [0.26, 1.66, DZ], [0.28, 1.68, DZ], 40, [0.2, 1.7, DZ], 6),
  S(T[11], [-0.02, 1.2, 0.75], [-0.04, 1.04, 0.3], [-0.08, 0.78, -0.45], [-0.03, 0.85, -0.45], 46, [-0.15, 0.8, -0.45], 6),
  S(at(11, "what") - 0.04, [-0.1, 0.92, 0.12], [-0.06, 0.92, 0.0], [-0.08, 0.75, -0.5], [-0.05, 0.79, -0.5], 40, [-0.06, 0.8, -0.45], 7),
  S(T[12], [0.08, 1.02, 1.05], [0.04, 1.02, 0.8], [0, 1.02, -0.6], [0, 1.06, -0.6], 54, [0, 1.1, -0.45], 5),
  S(SCREAM, [0.1, 1.5, -2.7], [0.05, 1.5, -3.2], [0, 1.4, DZ], [0, 1.45, DZ], 46, [0, 1.4, DZ], 4),
  S(T[13], [0.04, 1.2, 0.95], [0.0, 1.3, 0.85], [0, 1.24, -0.6], [0, 1.4, -0.6], 54, [0, 1.2, -0.4], 6),
];
const on = (t: number, a: number, b = 99) => t >= T[a] && t < (b > 13 ? 1e9 : T[b]);
const cards = (t: number): Record<string, Card> => {
  const br = t > WAKE ? 0 : 0.008 * Math.sin(t * 1.9), up = t >= T[12], l = ease((t - LUNGE) / 0.22), nod = t >= JING && t < WAKE ? 0 : 0.004 * Math.sin(t * 1.9);
  const stroke = 0.1 * Math.sin((t - T[8]) * 2.6);
  return {
    dog: { show: !up && !(t >= HIT && t < T[1]), tex: t >= WAKE ? "d_wide" : "d_sleep", pos: [0.1, 0.52, -0.5], h: 0.56 + br, roll: nod },
    rise: { show: up && !(t >= SCREAM && t < T[13]), tex: t >= T[13] - 0.02 || t > T[12] + 1.6 ? "r_grin" : "r_wide", pos: [0, 0.42 - 0.35 * (1 - ease((t - T[12]) / 0.7)) + 0.08 * l, -0.5 + 0.5 * l], h: 1.02, roll: 0.03 * Math.sin(t * 1.4) + (t >= T[13] ? 0.08 * ease((t - T[13]) / 0.5) : 0) },
    reach: { show: on(t, 8, 10), tex: "y_reach", pos: t < T[9] ? [0.34 + stroke * 0.8, 0.5 - 0.4 * (1 - ease((t - T[8] - 0.2) / 0.6)) + 0.01 * Math.sin(t * 5), -0.28] : [0.36 - 0.05 * ease((t - T[9]) / 1.0), 0.42 + 0.01 * Math.sin(t * 7), -0.3], h: 0.6, roll: 0.3 + (t < T[9] ? stroke : 0) },
    hold: { show: on(t, 7, 8), tex: "y_hold", pos: [0, 0.52 + 0.004 * Math.sin(t * 27), 0.55], h: 0.5 },
  };
};

const build = (maps: Maps) => {
  const root = new THREE.Group();
  const add = (geo: THREE.BufferGeometry, m: THREE.Material, p: V, par: THREE.Object3D = root) => { const o = new THREE.Mesh(geo, m); o.position.set(...p); o.castShadow = true; o.receiveShadow = true; par.add(o); return o; };
  const box = (p: V, d: V, m: THREE.Material, par?: THREE.Object3D) => add(new THREE.BoxGeometry(...d), m, p, par);
  const soft = (p: V, d: V, r: number, m: THREE.Material, par?: THREE.Object3D) => add(new RoundedBoxGeometry(...d, 4, r), m, p, par);
  const cyl = (p: V, r: number, h: number, m: THREE.Material, par?: THREE.Object3D, r2 = r, n = 24) => add(new THREE.CylinderGeometry(r2, r, h, n), m, p, par);
  const sheet = (p: V, w: number, h: number, m: THREE.Material, ry = 0, par?: THREE.Object3D) => { const o = add(new THREE.PlaneGeometry(w, h), m, p, par); o.rotation.y = ry; o.castShadow = false; return o; };
  const light = <L extends THREE.Light>(l: L, p: V) => { l.position.set(...p); root.add(l); return l; };
  const wood = (c: string, rx = 1, ry = 1) => painted(c, 512, 512, 1.6, (g) => { for (let i = 0; i < 70; i++) { g.strokeStyle = i % 2 ? "rgba(20,8,6,.32)" : "rgba(255,220,170,.12)"; g.lineWidth = rnd(1, 4); const x = rnd(0, 512); g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + rnd(-14, 14), 170, x + rnd(-14, 14), 340, x + rnd(-8, 8), 512); g.stroke(); } }, rx, ry);
  // --- shell: ochre wallpaper, dark panelling, long boards, rug
  const paper = toon("#ffffff", painted("#8f5a34", 512, 512, 1.7, (g) => { for (let y = 0; y < 512; y += 86) for (let x = (y / 86) % 2 ? 0 : 43; x < 512; x += 86) { g.strokeStyle = "rgba(255,205,130,.28)"; g.lineWidth = 5; g.beginPath(); g.moveTo(x, y + 8); g.quadraticCurveTo(x + 26, y + 40, x, y + 74); g.quadraticCurveTo(x - 26, y + 40, x, y + 8); g.stroke(); } }, 3, 2)), trim = toon("#ffffff", wood("#5a3220")), boards = toon("#ffffff", painted("#6a3f28", 512, 512, 1.8, (g) => { for (let x = 0; x < 512; x += 85) { g.fillStyle = `rgba(20,8,6,${rnd(0.05, 0.3)})`; g.fillRect(x, 0, 85, 512); g.fillStyle = "rgba(10,4,4,.8)"; g.fillRect(x, 0, 5, 512); g.fillRect(x, rnd(40, 470), 85, 4); } }, 2, 3));
  box([0, -0.05, -1], [5.4, 0.1, 8], boards).castShadow = false; for (const s of [-1, 1]) { sheet([s * 2.5, 1.35, -1], 8, 2.8, paper, -s * Math.PI / 2); soft([s * 2.47, 0.45, -1], [0.05, 0.9, 8], 0.01, trim); box([s * 1.68, 1.35, DZ - 0.06], [2.0, 2.8, 0.12], paper); soft([s * 1.66, 0.45, DZ + 0.02], [1.96, 0.9, 0.05], 0.01, trim); soft([s * 0.62, 1.1, DZ + 0.03], [0.14, 2.3, 0.14], 0.02, trim); } box([0, 2.55, DZ - 0.06], [1.5, 0.5, 0.12], paper); soft([0, 2.28, DZ + 0.03], [1.42, 0.16, 0.16], 0.02, trim); box([0, 2.75, -1], [5.4, 0.1, 8], toon("#3a2620")); for (const z of [-3.4, -1.6, 0.2]) box([0, 2.64, z], [5.2, 0.16, 0.18], trim);
  const rug = soft([0, 0.012, -2.3], [2.6, 0.02, 1.9], 0.008, toon("#ffffff", painted("#8e2f2c", 512, 384, 1.6, (g) => { g.strokeStyle = "rgba(255,206,120,.6)"; g.lineWidth = 10; g.strokeRect(26, 26, 460, 332); g.strokeRect(60, 60, 392, 264); for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(106 + i * 75, 192, 26, 0, 7); g.stroke(); } }))); rug.castShadow = false;
  // --- the door: porch light, the shape, frosted glass, then the frame and locks
  sheet([0, 1.2, DZ - 0.75], 3, 3, new THREE.MeshBasicMaterial({ fog: false, map: tex(256, 256, (g) => { const q = g.createRadialGradient(128, 84, 4, 128, 110, 170); q.addColorStop(0, "#d8ecff"); q.addColorStop(0.3, "#6f9fd0"); q.addColorStop(0.7, "#33568c"); q.addColorStop(1, "#162850"); g.fillStyle = q; g.fillRect(0, 0, 256, 256); }) }));
  const blur = (n: string, b: number) => { const im = maps[n].image as HTMLImageElement; const x = tex(Math.round(im.width / 2), Math.round(im.height / 2), (g) => { g.filter = `blur(${b}px)`; g.drawImage(im, 0, 0, im.width / 2, im.height / 2); }); x.wrapS = x.wrapT = THREE.ClampToEdgeWrapping; return x; };
  const shapes = Object.fromEntries(["low", "mid", "high", "collar"].map((k) => { const o = sheet([0, 1.1, DZ - 0.2], 1.05, 2.25, new THREE.MeshBasicMaterial({ map: blur(`s_${k}`, k === "low" ? 5 : 5), transparent: true, opacity: 0.94, depthWrite: false, fog: false })); o.layers.set(NOINK); o.renderOrder = 1; return [k, o]; }));
  const frost = sheet([0, 1.13, DZ - 0.02], 0.8, 1.72, new THREE.MeshBasicMaterial({ transparent: true, fog: false, depthWrite: false, map: tex(400, 860, (g) => { g.fillStyle = "rgba(150,190,225,.2)"; g.fillRect(0, 0, 400, 860); for (let i = 0; i < 2600; i++) { g.fillStyle = i % 2 ? "rgba(235,248,255,.055)" : "rgba(20,40,80,.06)"; g.beginPath(); g.arc(rnd(0, 400), rnd(0, 860), rnd(1, 5), 0, 7); g.fill(); } }) })); frost.layers.set(NOINK); frost.renderOrder = 2;
  const dw = toon("#ffffff", wood("#7c2f28")), brass = pbr("#d0a34a", 0.28, 0.6), iron = pbr("#50565e", 0.35, 0.6); for (const s of [-1, 1]) soft([s * 0.475, 1.1, DZ], [0.17, 2.18, 0.08], 0.015, dw); soft([0, 2.09, DZ], [1.1, 0.2, 0.08], 0.015, dw); soft([0, 0.14, DZ], [1.1, 0.27, 0.08], 0.015, dw); soft([0, 1.36, DZ + 0.005], [0.82, 0.04, 0.05], 0.01, dw); soft([0, 0.7, DZ + 0.005], [0.82, 0.04, 0.05], 0.01, dw);
  const handle = new THREE.Group(); handle.position.set(0.47, 1.04, DZ + 0.09); root.add(handle); soft([-0.06, 0, 0.02], [0.17, 0.03, 0.03], 0.012, brass, handle); cyl([0, 0, 0], 0.02, 0.06, brass, handle).rotation.x = Math.PI / 2; soft([0.47, 1.02, DZ + 0.045], [0.07, 0.24, 0.015], 0.006, brass); for (const y of [1.34, 1.72]) { soft([0.46, y, DZ + 0.06], [0.2, 0.07, 0.04], 0.012, iron); soft([0.6, y, DZ + 0.1], [0.1, 0.09, 0.06], 0.012, iron); const k = cyl([0.4, y, DZ + 0.1], 0.016, 0.07, brass); k.rotation.x = Math.PI / 2; } for (let i = 0; i < 9; i++) { const o = add(new THREE.TorusGeometry(0.018, 0.005, 6, 12), brass, [0.4 + i * 0.026, 1.53 - 0.05 * Math.sin((i / 8) * Math.PI), DZ + 0.1]); o.rotation.y = i % 2 ? 1.3 : 0.2; }
  const mat = soft([0, 0.02, DZ + 0.5], [0.95, 0.03, 0.55], 0.01, toon("#ffffff", painted("#8a6a3c", 256, 128, 2.2))); mat.castShadow = false;
  // claw marks appear on the glass, higher every time
  const claw = tex(256, 128, (g) => { g.lineCap = "round"; for (let i = 0; i < 4; i++) for (const [c, w, o] of [["rgba(20,30,60,.7)", 9, 2], ["rgba(240,250,255,.95)", 5, 0]] as const) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(40 + i * 48 + o, 10 + (i % 2) * 8); g.quadraticCurveTo(34 + i * 50 + o, 64, 22 + i * 52 + o, 118 - (i % 3) * 10); g.stroke(); } });
  const marks = [[0, -0.18, 0.5], [0.62, 0.02, 0.56], [1.24, 0.2, 0.47], [LOW, 0.12, 0.46], [LOW + 0.5, -0.12, 0.58], [MID, 0.16, 1.0], [MID + 0.5, -0.05, 1.1], [TOP, 0.02, 1.8], [TOP + 0.45, -0.2, 1.72], [TOP + 0.9, -0.1, 1.86]].map(([w, x, y], i) => { const o = sheet([x, y, DZ + 0.012], 0.3, 0.24, new THREE.MeshBasicMaterial({ map: claw, transparent: true, depthWrite: false, fog: false })); o.layers.set(NOINK); o.renderOrder = 3; o.userData.w = w; o.userData.h = i < 3; o.scale.x = i % 2 ? -1 : 1; return o; });
  const paws = [-1, 1].map((s) => { const o = sheet([s * 0.2, 1.7, DZ - 0.06], 0.34, 1.36, new THREE.MeshBasicMaterial({ map: maps.paw, alphaTest: 0.4, fog: false })); o.renderOrder = 1; o.visible = false; o.userData.s = s; return o; });
  // --- sofa, your legs under the blanket
  const sofa = toon("#ffffff", painted("#2f6a62", 512, 512, 1.6, (g) => { for (let i = 0; i < 900; i++) { g.fillStyle = "rgba(180,240,220,.08)"; g.fillRect(rnd(0, 512), rnd(0, 512), 2, 8); } })); soft([0, 0.26, 0.6], [1.6, 0.44, 2.9], 0.1, sofa); soft([-0.86, 0.5, 0.6], [0.26, 0.7, 2.9], 0.11, sofa); soft([0.86, 0.4, 0.95], [0.24, 0.5, 2.2], 0.11, sofa); for (const x of [-0.7, 0.7]) cyl([x, 0.05, -0.75], 0.04, 0.12, trim);
  const plaid = toon("#ffffff", painted("#c8862e", 512, 512, 1.4, (g) => { for (let i = 0; i < 512; i += 128) { g.fillStyle = "rgba(120,30,24,.55)"; g.fillRect(i, 0, 46, 512); g.fillRect(0, i, 512, 46); g.fillStyle = "rgba(255,240,200,.5)"; g.fillRect(i + 74, 0, 8, 512); g.fillRect(0, i + 74, 512, 8); } for (let i = 0; i < 512; i += 6) { g.fillStyle = "rgba(40,14,8,.12)"; g.fillRect(0, i, 512, 2); } }, 2, 2));
  const bgeo = new THREE.PlaneGeometry(1.5, 2.5, 60, 90); bgeo.rotateX(-Math.PI / 2); { const p = bgeo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); const leg = (c: number) => 0.17 * Math.exp(-(((x - c) / 0.12) ** 2)); const far = ease((z + 1.25) / 0.35); p.setY(i, 0.03 + (leg(-0.17) + leg(0.19)) * (0.55 + 0.45 * far) + 0.014 * Math.sin(x * 17 + z * 8) + 0.012 * Math.sin(z * 21 - x * 7) - 0.3 * Math.max(0, Math.abs(x) - 0.66)); } bgeo.computeVertexNormals(); } const blanket = add(bgeo, plaid, [0, 0.49, 0.62]); (plaid as THREE.Material).side = THREE.DoubleSide;
  // blanket pulled over your head: a dark woven arch around the view
  const veil = new THREE.Group(); root.add(veil); const vs = new THREE.Shape(); vs.moveTo(-1.4, -1.2); vs.lineTo(1.4, -1.2); vs.lineTo(1.4, 1.4); vs.lineTo(-1.4, 1.4); vs.lineTo(-1.4, -1.2); const hole = new THREE.Path(); hole.moveTo(-0.2, -0.34); hole.quadraticCurveTo(-0.25, 0.02, -0.12, 0.13); hole.quadraticCurveTo(0.02, 0.2, 0.15, 0.11); hole.quadraticCurveTo(0.25, 0.0, 0.2, -0.34); hole.quadraticCurveTo(0, -0.38, -0.2, -0.34); vs.holes.push(hole); const vgeo = new THREE.ExtrudeGeometry(vs, { depth: 0.03, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 4, curveSegments: 30 }); add(vgeo, plaid, [0, 0.98, 0.72], veil);
  // --- fireplace on the left, lamp and shelves on the right, window with rain
  const brick = toon("#ffffff", painted("#8a4a3a", 512, 512, 1.8, (g) => { g.fillStyle = "rgba(30,14,14,.7)"; for (let y = 0; y < 512; y += 52) { g.fillRect(0, y, 512, 7); for (let x = (y / 52) % 2 ? 0 : 56; x < 512; x += 112) g.fillRect(x, y, 7, 52); } })); soft([-2.25, 0.72, -2.2], [0.5, 1.44, 1.7], 0.02, brick); soft([-2.16, 1.48, -2.2], [0.72, 0.1, 1.95], 0.02, trim); box([-2.0, 0.5, -2.2], [0.06, 0.78, 0.9], toon("#120806")); const flames = Array.from({ length: 7 }, (_, i) => { const h = halo(i % 2 ? "#ffb040" : "#ff6a20", 1.5, 0.42, 0.75); h.position.set(-1.93, 0.34, -2.5 + i * 0.1); root.add(h); return h; }); for (let i = 0; i < 3; i++) { const l = cyl([-1.92, 0.2 + (i === 1 ? 0.08 : 0), -2.32 + i * 0.12], 0.05, 0.6, toon("#3a2018")); l.rotation.x = 1.45 + i * 0.1; } for (const [z, h, c] of [[-2.9, 0.22, "#d8c9a0"], [-2.6, 0.14, "#4f8a7a"], [-1.6, 0.26, "#c9a24a"]] as const) cyl([-2.1, 1.53 + h / 2, z], 0.05, h, toon(c), root, 0.035);
  soft([2.2, 1.0, -2.6], [0.5, 2.0, 1.3], 0.02, trim); for (let r = 0; r < 4; r++) for (let i = 0; i < 12; i++) soft([1.98, 0.38 + r * 0.46, -3.12 + i * 0.095], [0.16, rnd(0.24, 0.36), 0.075], 0.008, toon(["#7a2f2c", "#c9a24a", "#2f5a62", "#5a7a3a", "#8a5a86"][(i * 3 + r) % 5])); cyl([1.75, 0.75, -3.9], 0.025, 1.5, brass); cyl([1.75, 1.62, -3.9], 0.26, 0.34, glow("#ffcf80", 0.95), root, 0.17); cyl([1.75, 0.03, -3.9], 0.16, 0.05, brass); const lh = halo("#ffb860", 1, 2.2, 0.5); lh.position.set(1.7, 1.6, -3.7); root.add(lh);
  for (const [x, y, w, h, c] of [[-1.35, 1.65, 0.5, 0.62, "#c98a4a"], [-1.95, 1.75, 0.36, 0.46, "#6a8a7a"], [1.15, 1.85, 0.42, 0.34, "#b0604a"]] as const) { soft([x, y, DZ + 0.03], [w, h, 0.04], 0.01, trim); sheet([x, y, DZ + 0.056], w - 0.1, h - 0.1, toon("#ffffff", painted(c, 128, 150, 1.8, (g) => { g.fillStyle = "rgba(60,26,14,.8)"; g.beginPath(); g.ellipse(64, 86, 34, 30, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(64, 54, 22, 22, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(42, 58, 8, 18, 0.3, 0, 7); g.fill(); g.beginPath(); g.ellipse(86, 58, 8, 18, -0.3, 0, 7); g.fill(); }))); }
  soft([-1.15, 0.36, DZ + 0.35], [0.42, 0.7, 0.36], 0.02, trim); cyl([-1.15, 0.8, DZ + 0.35], 0.07, 0.18, toon("#2f5a62"), root, 0.05); for (let i = 0; i < 6; i++) { const o = cyl([-1.15 + 0.05 * Math.cos(i), 1.0, DZ + 0.35 + 0.05 * Math.sin(i)], 0.008, 0.34, toon("#4a6a3a")); o.rotation.z = 0.25 * Math.cos(i); add(new THREE.SphereGeometry(0.04, 10, 8), toon("#c8503a"), [-1.15 + 0.13 * Math.cos(i), 1.17, DZ + 0.35 + 0.1 * Math.sin(i)]); }
  // --- light
  const hemi = light(new THREE.HemisphereLight("#ffc890", "#3a2038", 0.7), [0, 5, 0]); const fire = light(new THREE.PointLight("#ff8a3a", 9, 8, 1.25), [-1.6, 0.7, -2.0]), lamp = light(new THREE.PointLight("#ffc070", 5, 6, 1.3), [1.5, 1.8, -3.5]), fill = light(new THREE.PointLight("#ffb880", 3.6, 4.5, 1.3), [0.6, 1.8, 0.7]), porch = light(new THREE.PointLight("#9fd0ff", 3.5, 4.5, 1.3), [0, 1.3, DZ + 0.6]);
  return { root, update: (t: number) => {
    const f = 0.82 + 0.1 * Math.sin(t * 9.1) + 0.08 * Math.sin(t * 14.7 + 1), dead = t >= JING ? 1 : 0; fire.intensity = (dead ? 4.5 : 9) * f; lamp.intensity = dead ? 0 : 5; lh.visible = !dead; hemi.intensity = dead ? 0.42 : 0.7; flames.forEach((h, i) => { const s = (dead ? 0.26 : 0.42) * (0.8 + 0.35 * Math.sin(t * 11 + i * 2.1)); h.scale.set(s * 0.8, s * 1.4, 1); h.position.y = 0.3 + s * 0.3; });
    fill.intensity = on(t, 7, 8) ? 1.6 : t >= T[12] ? 4.6 : dead ? 2.8 : 3.6; fill.position.set(t >= T[12] ? -0.6 : 0.6, 1.8, 0.7); porch.intensity = dead ? 5 : 3.5; veil.visible = on(t, 7, 8); blanket.visible = true; veil.position.y = 0.006 * Math.sin(t * 3.1) + 0.4 * (1 - ease((t - T[7]) / 0.4));
    // who is at the glass
    const scr = (a: number, b: number) => t >= a && t < b, claws = scr(0, HIT) || scr(T[3], T[4]) || scr(T[4], T[5]) || scr(T[5], T[6] + 9);
    const k = t < HIT ? "low" : t < T[1] ? "high" : t < T[3] ? "low" : t < T[4] ? "low" : t < TOP - 0.7 ? "mid" : t < STOP ? "high" : t < T[10] ? "mid" : "collar";
    const dig = claws && t < STOP ? Math.sin(t * 19) * 0.012 : 0;
    for (const [n, o] of Object.entries(shapes)) { o.visible = n === k; const near = t >= HIT && t < T[1] ? 1.22 : t >= JING && t < T[11] ? 1.12 : t >= SCREAM && t < T[13] ? 1.1 + 0.12 * ease((t - SCREAM) / 1.5) : 1; o.scale.set(near, near, 1); o.position.set(0.02 * Math.sin(t * 0.9) + (n === "low" ? 0.05 : 0), 1.1 + dig + (n === "high" ? 0.05 : 0), DZ - 0.2 + (near > 1 ? 0.08 : 0)); }
    marks.forEach((o) => { const w = o.userData.w; o.visible = o.userData.h ? t >= w && (t < HIT || w < 1) : t >= w; });
    paws.forEach((o) => { const a = scr(HIT, T[1]) || scr(SCREAM, T[13]) ? 1 : 0, b0 = a ? (t >= SCREAM ? SCREAM + 0.4 : HIT) : 0; o.visible = !!a && t >= b0; o.position.y = 1.236 - 0.16 * ease((t - b0 - (o.userData.s > 0 ? 0.12 : 0)) / 0.5); });
    handle.rotation.z = on(t, 4, 5) && t > MID ? 0.35 * Math.max(0, Math.sin((t - MID) * 9)) : 0;
  } };
};
const cfg: Cfg = { dir: "dog1", names: ["d_sleep", "d_wide", "r_wide", "r_grin", "s_low", "s_mid", "s_high", "s_collar", "paw", "y_reach", "y_hold"], frames: DOG_FRAMES, shots, cards, build, dim: /none/, hit: HIT, kick: WAKE, bg: "#140a08", grade: { sat: [1.0, 1.08, 1.05] }, sway: () => 0.003, dust: "#ffd9a0" };
export const DogShort: React.FC = () => <CardShort cfg={cfg} />;
