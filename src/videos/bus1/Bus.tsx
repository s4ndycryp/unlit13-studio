// The Night Bus That Knows Your Stop. Timed from the narration (lines.json).
import React from "react";
import * as THREE from "three";
import { CardShort, Card, Cfg, S, V, clamp, ease, glow, rnd, tex, toon, NOINK, Maps } from "../kit/Engine";
import lines from "./lines.json";

const T = lines.map((l) => l.start);
export const BUS_FRAMES = Math.round((lines[lines.length - 1].end + 0.9) * 30);

// bus: x -1.5..1.5, rear z=-5, driver end z=+4. Door on +x near the front, stairs on -x.
const DEE: V = [0.1, 0, -0.6], STAIR: V = [-0.95, 0.7, 1.3];
const shots = [
  S(0, [0.4, 1.35, 0.1], [0.46, 1.33, 0.4], [0.47, 1.28, 1.55], [0.52, 1.28, 1.55], 44, [0.6, 1.35, 1.48], 7),
  S(T[1], [0.35, 1.9, 3.3], [0.2, 1.75, 2.5], [0, 1.15, -1], [0, 1.15, -1], 56, DEE, 2),
  S(T[2], [-0.55, 1.6, 1.3], [-0.4, 1.55, 0.95], [0.3, 1.3, -0.8], [0.3, 1.3, -0.8], 50, DEE, 5),
  S(T[3], [0.6, 1.3, -1.6], [0.5, 1.25, -1.2], [-0.9, 1.9, 1.4], [-0.9, 2.0, 1.4], 52, STAIR, 4),
  S(T[4], [-0.15, 1.6, 0.0], [-0.3, 1.7, 0.25], [-1.0, 2.05, 1.6], [-1.0, 2.1, 1.6], 42, [-1, 2, 1.6], 4),
  S(T[5], [0.45, 1.75, 1.6], [0.35, 1.72, 1.25], [0.1, 1.5, -0.6], [0.1, 1.55, -0.6], 40, DEE, 8),
  S(T[6], [-0.7, 1.6, 0.5], [-0.3, 1.55, 1.1], [1.9, 1.3, 2.4], [2.4, 1.3, 2.5], 52, [3, 1.3, 2.6], 2),
  S(T[7], [0.3, 2.3, -0.2], [0.25, 1.9, -0.5], [0, 0, 1.6], [0, 0, 0.9], 52, [0, 0, 1], 3),
  S(T[8], [0.6, 1.0, -0.9], [0.5, 1.05, -0.5], [-0.8, 1.5, 1.4], [-0.8, 1.45, 1.4], 52, STAIR, 4),
  S(T[9], [0.0, 1.45, -0.5], [-0.15, 1.55, 0.0], [-0.55, 1.6, 1.3], [-0.55, 1.65, 1.3], 40, [-0.55, 1.65, 1.3], 8),
  S(T[10], [-0.3, 1.7, 0.6], [-0.2, 1.68, 1.1], [0.2, 1.45, 3.4], [0.2, 1.45, 3.4], 50, [0.2, 1.5, 3.2], 3),
  S(T[11], [0.0, 1.9, 0.2], [0.0, 2.1, 0.7], [0, 2.15, 3.7], [0, 2.2, 3.7], 46, [0, 2.3, 3.66], 3),
  S(T[12], [0.2, 1.8, 2.1], [0.1, 1.75, 1.6], [-0.15, 1.55, -0.8], [-0.15, 1.6, -0.8], 46, DEE, 3),
  S(T[13], [0.15, 1.8, 1.25], [0.05, 1.8, 0.85], [-0.2, 1.7, -0.8], [-0.22, 1.75, -0.8], 42, DEE, 5),
  S(T[14], [-0.6, 1.5, 0.8], [-0.4, 1.45, 0.5], [0.3, 1.1, -0.8], [0.3, 1.1, -0.8], 50, DEE, 5),
  S(T[15], [0.1, 1.85, 1.7], [0.05, 1.8, 1.2], [0, 1.6, -0.7], [0, 1.65, -0.7], 48, DEE, 5),
  S(T[16], [-0.12, 1.75, 0.9], [-0.18, 1.85, 0.05], [-0.22, 1.95, -0.9], [-0.22, 1.95, -0.9], 42, [-0.2, 1.95, -0.9], 6),
];

const cards = (t: number): Record<string, Card> => {
  const fr = Math.floor(t * 30), on = (a: number, b = 99) => t >= T[a] && t < (b > 16 ? 1e9 : T[b]);
  const breathe = 0.006 * Math.sin(t * 4), shock = t >= T[8];
  const run = ease((t - T[10]) / 1.4), back = t >= T[12];
  const dee: V = on(10, 12) ? [0.2 * run, breathe, -0.6 + 3.4 * run] : [DEE[0], breathe, DEE[2]];
  const unfold = ease((t - T[8]) / 3.4), two = Math.floor(t * 12) / 12;
  return {
    // frame 0: one long grey finger on the bell
    press: { show: t < T[1], tex: "press", pos: [0.3 + 0.12 * ease((t - 0.3) / 0.5), 1.06, 1.47], h: 0.56 },
    dee: { show: (on(1, 4) && !on(3, 4)) || on(5, 6) || (on(10, 11)) || back, tex: shock ? (on(10, 11) ? "d_shock_bang" : "d_shock") : fr % 83 < 4 ? "d_blink" : "d_calm", pos: dee, h: 1.72 },
    stairs: { show: on(8, 10), tex: on(9) && t > T[9] + 1.6 ? "con_open" : "con_shut", pos: [-0.75, 2.35 - 1.75 * unfold + (on(9) ? 0 : 0.03 * Math.sin(two * 11)), 1.35], h: 1.3, roll: on(9) ? 0.28 * ease((t - T[9]) / 1.2) : -0.35 * (1 - unfold) },
    behind: { show: on(12, 14) || on(15, 16), tex: t > T[15] ? "con_grin" : "con_open", pos: [-0.42, 0.62, -0.95], h: 1.6, roll: on(13) ? -0.3 * ease((t - T[13]) / 1.5) : 0 },
    lurk: { show: on(14, 15), tex: "con_shut", pos: [-0.5, 0.4 + 0.3 * ease((t - T[14]) / 3), -1.15], h: 1.6 },
    hand: { show: on(14, 16), tex: "hand", pos: [-0.2, 0.55 + 0.35 * (1 - ease((t - T[14]) / 2)), -0.45], h: 0.6, roll: -0.5 },
    face: { show: on(16), tex: "con_grin", pos: [-0.22, 0.95, -0.9], h: 1.6 },
  };
};

const build = (_maps: Maps) => {
  const root = new THREE.Group();
  const add = (geo: THREE.BufferGeometry, m: THREE.Material, p: V, par: THREE.Object3D = root) => { const o = new THREE.Mesh(geo, m); o.position.set(...p); o.castShadow = true; o.receiveShadow = true; par.add(o); return o; };
  const box = (p: V, d: V, m: THREE.Material, par?: THREE.Object3D) => add(new THREE.BoxGeometry(...d), m, p, par);
  const cyl = (p: V, r: number, h: number, m: THREE.Material) => add(new THREE.CylinderGeometry(r, r, h, 14), m, p);
  const moq = toon("#ffffff", tex(128, 128, (g) => { g.fillStyle = "#24306a"; g.fillRect(0, 0, 128, 128); for (let i = 0; i < 70; i++) { g.fillStyle = ["#c9363f", "#e0b23c", "#4a6ad0"][i % 3]; g.fillRect(rnd(0, 120), rnd(0, 120), 8, 8); } }, 2, 2));
  const panel = toon("#c9c4b0"), red = toon("#b8252f"), floor = toon("#ffffff", tex(256, 256, (g) => { g.fillStyle = "#4a4f57"; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 700; i++) { g.fillStyle = rnd(0, 1) < 0.5 ? "#5b616b" : "#3a3e45"; g.fillRect(rnd(0, 252), rnd(0, 252), 4, 4); } }, 2, 5)), pole = toon("#f2c230"), dark = toon("#1c2027"), black = toon("#111318");
  box([0, -0.05, -0.5], [3.0, 0.1, 9.4], floor); box([0, 2.62, -0.5], [3.1, 0.1, 9.4], panel);
  // side walls: lower panel, top band, window posts. The +x side has a door gap z 2.0..3.0
  for (const s of [-1, 1]) for (const [z0, z1] of (s > 0 ? [[-5.2, 2.0], [3.0, 4.2]] : [[-5.2, 4.2]])) {
    const zc = (z0 + z1) / 2, len = z1 - z0;
    box([s * 1.53, 0.48, zc], [0.08, 0.96, len], red); box([s * 1.5, 0.99, zc], [0.1, 0.07, len], dark); box([s * 1.53, 2.38, zc], [0.08, 0.46, len], panel);
    for (let z = z0; z <= z1 + 0.01; z += len / Math.max(1, Math.round(len / 1.15))) box([s * 1.52, 1.57, z], [0.07, 1.2, 0.09], dark);
  }
  box([0, 1.3, -5.25], [3.1, 2.7, 0.1], panel); add(new THREE.PlaneGeometry(2.2, 0.8), glow("#141c3c", 1), [0, 1.7, -5.18]);
  // seats
  for (const x of [-1.05, 1.05]) for (let z = -4.6; z < 0.4; z += 1.05) { box([x, 0.45, z], [0.8, 0.12, 0.45], moq); box([x, 0.85, z - 0.22], [0.8, 0.7, 0.1], moq); box([x, 0.22, z], [0.1, 0.4, 0.3], dark); box([x, 1.23, z - 0.22], [0.84, 0.06, 0.13], pole); }
  // poles with bell buttons
  for (const [x, z] of [[0.72, 1.6], [-0.55, -2.0], [0.55, -3.1], [-0.4, 2.5]] as const) { cyl([x, 1.3, z], 0.025, 2.6, pole); box([x, 1.35, z - 0.04], [0.11, 0.16, 0.06], red); add(new THREE.SphereGeometry(0.035, 10, 8), glow("#ff5a4a", 1.4), [x, 1.35, z - 0.08]); }
  // stairs to the upper deck, with a black stairwell above
  for (let k = 0; k < 8; k++) box([-1.15, 0.13 + k * 0.27, 0.45 + k * 0.17], [0.65, 0.06, 0.24], dark);
  box([-0.82, 1.0, 1.05], [0.04, 0.05, 1.7], pole).rotation.x = -1.0;
  box([-1.1, 2.55, 1.6], [0.78, 0.04, 1.1], black);
  // driver end: cab glass, driver's back, destination sign
  box([0, 0.55, 3.75], [3.0, 1.1, 0.08], red);
  add(new THREE.PlaneGeometry(3.0, 1.3), new THREE.MeshBasicMaterial({ color: "#9fd4e8", transparent: true, opacity: 0.14, depthWrite: false }), [0, 1.75, 3.74]).rotation.y = Math.PI;
  for (const x of [-1.45, -0.45, 0.9, 1.45]) box([x, 1.75, 3.73], [0.06, 1.3, 0.05], dark);
  add(new THREE.CapsuleGeometry(0.27, 0.5, 4, 12), dark, [0.3, 1.15, 4.25]); add(new THREE.SphereGeometry(0.19, 18, 14), black, [0.3, 1.82, 4.25]);
  add(new THREE.PlaneGeometry(3.0, 1.5), glow("#0c1230", 1), [0, 1.75, 4.7]).rotation.y = Math.PI;
  const sign = (a: string, b: string, col: string) => tex(1024, 256, (g) => { g.fillStyle = "#08090c"; g.fillRect(0, 0, 1024, 256); g.fillStyle = col; g.textAlign = "center"; g.font = "bold 90px monospace"; g.fillText(a, 512, 105); g.fillText(b, 512, 215); });
  const signs = [sign("N12", "NOT IN SERVICE", "#ffb22e"), sign("NEXT STOP:", "DEE", "#ff3b30")];
  const signM = new THREE.MeshBasicMaterial({ map: signs[0] });
  add(new THREE.PlaneGeometry(1.25, 0.32), signM, [0, 2.3, 3.66]).rotation.y = Math.PI;
  // strip lights
  const strips: THREE.Mesh[] = []; for (let z = -4; z <= 3; z += 1.4) for (const x of [-0.7, 0.7]) strips.push(add(new THREE.BoxGeometry(0.14, 0.03, 0.8), glow("#fff1cc", 1.7), [x, 2.55, z]));
  // outside: scrolling night street on both sides, and the old road beyond the door
  const street = new THREE.Group(); root.add(street);
  for (const s of [-1, 1]) for (let z = -14; z < 14; z += 3.2) {
    box([s * 5.2, 1.6, z], [0.4, 3.2 + rnd(0, 1.4), 2.7], toon(["#2a2f52", "#342a4a", "#22394a"][Math.floor(rnd(0, 3))]), street);
    for (let k = 0; k < 4; k++) if (rnd(0, 1) < 0.5) box([s * 4.97, 1.0 + (k % 2) * 0.9, z - 0.55 + Math.floor(k / 2) * 1.1], [0.04, 0.45, 0.4], glow("#ffcf7a", 1.1), street);
    cyl([s * 3.4, 1.4, z + 1.6], 0.04, 2.8, dark).removeFromParent();
    add(new THREE.SphereGeometry(0.12, 10, 8), glow("#ffb04a", 2.6), [s * 3.4, 2.1, z + 1.6], street);
  }
  const old = new THREE.Group(); root.add(old);
  box([4.2, -0.1, 2.5], [5, 0.1, 9], toon("#2b2f38"), old);
  for (const z of [0.2, 2.5, 4.8]) { box([4.9, 1.0, z], [0.5, 2.0, 2.1], toon("#6a3b34"), old); const roof = add(new THREE.ConeGeometry(1.5, 0.8, 4), toon("#2a2430"), [4.9, 2.4, z], old); roof.rotation.y = Math.PI / 4; box([4.63, 0.55, z - 0.5], [0.04, 1.1, 0.5], toon("#1b4a3a"), old); box([4.63, 1.25, z + 0.45], [0.04, 0.55, 0.55], glow("#ffd27a", z === 2.5 ? 1.8 : 0.35), old); }
  cyl([3.0, 1.3, 1.5], 0.05, 2.6, dark); add(new THREE.SphereGeometry(0.15, 12, 10), glow("#ffc46a", 2.8), [3.0, 2.65, 1.5], old);
  // wet footprints walking up the aisle
  const foot = tex(64, 128, (g) => { g.fillStyle = "#000"; const el = (x: number, y: number, a: number, b: number) => { g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); }; el(32, 78, 17, 28); el(32, 112, 12, 13); for (let k = 0; k < 5; k++) el(12 + k * 10, 36 - (k === 2 || k === 3 ? 6 : 0), 4, 13); });
  const prints = Array.from({ length: 9 }, (_, i) => { const o = add(new THREE.PlaneGeometry(0.19, 0.38), new THREE.MeshBasicMaterial({ map: foot, color: "#05080c", transparent: true, opacity: 0.8, depthWrite: false }), [i % 2 ? 0.17 : -0.13, 0.006, 2.5 - i * 0.29]); o.rotation.x = -Math.PI / 2; o.rotation.z = Math.PI; o.layers.set(NOINK); return o; });
  const light = <L extends THREE.Light>(l: L, p: V) => { l.position.set(...p); root.add(l); return l; };
  light(new THREE.HemisphereLight("#b9c8e8", "#20222c", 0.9), [0, 5, 0]);
  const key = light(new THREE.DirectionalLight("#cdd8ff", 0.5), [1, 4, -3]); key.castShadow = false;
  const lamps = [-3, 0, 2.8].map((z) => light(new THREE.PointLight("#ffe2b0", 3.2, 5, 1.5), [0, 2.35, z]));
  light(new THREE.PointLight("#ffb865", 7, 6, 1.4), [3.0, 2.3, 2.0]);
  const up = light(new THREE.PointLight("#6fd8c0", 1.4, 3.5, 1.5), [-1.0, 2.3, 1.2]);
  return {
    root,
    update: (t: number) => {
      const stopped = t >= T[6] && t < T[8] || t >= T[14] && t < T[15] + 2;
      // lights stutter when the bell goes and die further as it gets closer
      const flick = (t > T[3] + 1.5 && t < T[5]) || (t > T[8] && t < T[8] + 1.2) ? (Math.sin(t * 47) > 0.2 ? 0.25 : 1) : 1;
      const dim = t < T[8] ? 1 : t < T[12] ? 0.7 : 0.5;
      lamps.forEach((l) => (l.intensity = 3.2 * dim * flick));
      strips.forEach((s) => (s.visible = flick === 1 && !(t >= T[12] && s.position.z < -1)));
      up.intensity = t >= T[3] ? 2.2 : 0.4;
      street.visible = !(t >= T[6] && t < T[10]);
      street.position.z = stopped ? 0 : -(((Math.min(t, T[6]) + Math.max(0, t - T[8])) * 2.4) % 3.2);
      old.visible = t >= T[6] && t < T[10];
      signM.map = signs[t >= T[11] + 1.6 ? 1 : 0];
      prints.forEach((p, i) => (p.visible = t >= T[7] + 0.5 + i * 0.3 && t < T[10]));
      void clamp;
    },
  };
};

const cfg: Cfg = { dir: "bus1", names: ["press", "d_calm", "d_blink", "d_shock", "d_shock_bang", "con_shut", "con_open", "con_grin", "hand"], frames: BUS_FRAMES, shots, cards, build, dim: /con|hand|stairs|behind|lurk|face|press/, kick: T[16], bg: "#0a0d1c" };
export const BusShort: React.FC = () => <CardShort cfg={cfg} />;
