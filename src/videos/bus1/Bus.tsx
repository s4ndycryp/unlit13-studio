// The Night Bus That Knows Your Stop. Timed from the narration (lines.json).
import React from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { CardShort, Card, Cfg, S, V, ease, glow, grime, halo, painted, pbr, rnd, tex, toon, NOINK, Maps } from "../kit/Stage";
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
  S(T[9], [0.0, 1.45, -0.5], [-0.15, 1.55, 0.0], [-0.4, 1.55, 1.3], [-0.33, 1.58, 1.3], 46, [-0.4, 1.65, 1.35], 8),
  S(T[10], [-0.3, 1.7, 0.6], [-0.2, 1.68, 1.1], [0.2, 1.45, 3.4], [0.2, 1.45, 3.4], 50, [0.2, 1.5, 3.2], 3),
  S(T[11], [0.0, 1.9, 0.2], [0.0, 2.1, 0.7], [0, 2.15, 3.7], [0, 2.2, 3.7], 46, [0, 2.3, 3.66], 3),
  S(T[12], [0.2, 1.8, 2.1], [0.1, 1.75, 1.6], [-0.15, 1.55, -0.8], [-0.15, 1.6, -0.8], 46, DEE, 3),
  S(T[13], [0.0, 1.62, 1.35], [-0.08, 1.58, 0.95], [-0.13, 1.5, -0.8], [-0.13, 1.47, -0.8], 47, DEE, 5),
  S(T[14], [-0.18, 1.42, 1.15], [-0.08, 1.36, 0.62], [-0.03, 1.26, -0.6], [-0.02, 1.22, -0.6], 45, DEE, 5),
  S(T[15], [0.1, 1.85, 1.7], [0.05, 1.8, 1.2], [0, 1.6, -0.7], [0, 1.65, -0.7], 48, DEE, 5),
  S(T[16], [-0.12, 1.75, 0.9], [-0.18, 1.85, 0.05], [-0.22, 1.95, -0.9], [-0.22, 1.95, -0.9], 42, [-0.2, 1.95, -0.9], 6),
];

const cards = (t: number): Record<string, Card> => {
  const fr = Math.floor(t * 30), on = (a: number, b = 99) => t >= T[a] && t < (b > 16 ? 1e9 : T[b]);
  const breathe = 0.006 * Math.sin(t * 4), shock = t >= T[8];
  const run = ease((t - T[10]) / 1.4), back = t >= T[12];
  const dee: V = on(10, 12) ? [0.2 * run, breathe, -0.6 + 3.4 * run] : [DEE[0], breathe, DEE[2]];
  const unfold = ease((t - T[8]) / 3.4), two = Math.floor(t * 12) / 12;
  // the conductor drawings are full length; bust height h -> whole figure hung from the same head position
  const C = (c: Card): Card => ({ ...c, h: c.h * 1.786, pos: [c.pos[0], c.pos[1] - c.h * 0.786, c.pos[2]], roll: (c.roll ?? 0) * 0.55 });
  // once the fist closes he yanks: a sharp tug, then a slow release; before that she trembles
  const g = t - T[14] - 2.95, pull = g < 0 ? 0 : 0.45 + 0.55 * Math.exp(-2.6 * (g % 1.7)) * Math.min(1, (g % 1.7) * 14), tremble = t > T[12] ? 0.0028 * Math.sin(t * 41) : 0;
  return {
    // frame 0: one long grey finger on the bell
    press: { show: t < T[1], tex: "press", pos: [0.3 + 0.12 * ease((t - 0.3) / 0.5), 1.06, 1.47], h: 0.56 },
    dee: { show: (on(1, 4) && !on(3, 4)) || on(5, 6) || (on(10, 11)) || back, tex: t >= T[14] + 0.6 ? `g${Math.min(19, Math.round(19 * (0.74 * ease((t - T[14] - 0.6) / 2.0) + 0.26 * ease((t - T[14] - 2.75) / 0.4))))}` : shock ? (on(10, 11) ? "d_shock_bang" : "d_shock") : fr % 83 < 4 ? "d_blink" : "d_calm", pos: [dee[0] - pull * 0.03 + tremble, dee[1], dee[2]], h: 1.76, roll: pull * 0.022 },
    stairs: C({ show: on(8, 10), tex: on(9) && t > T[9] + 1.6 ? "con_open" : "con_shut", pos: [-0.62 + 0.22 * unfold, 2.35 - 1.75 * unfold + (on(9) ? 0 : 0.03 * Math.sin(two * 11)), 1.35], h: 1.3, roll: on(9) ? 0.1 * ease((t - T[9]) / 1.2) : -0.35 * (1 - unfold) }),
    behind: C({ show: on(12, 14) || on(15, 16), tex: t > T[15] ? "con_grin" : "con_open", pos: [-0.42, 0.62, -0.95], h: 1.6, roll: on(13) ? -0.09 * ease((t - T[13]) / 1.5) : 0 }),
    lurk: C({ show: on(14, 15), tex: "con_open", pos: [-0.4, 0.5 + 0.12 * ease((t - T[14]) / 3), -1.15], h: 1.6 }),
    face: C({ show: on(16), tex: "con_grin", pos: [-0.22, 0.95, -0.9], h: 1.6 }),
  };
};

const build = (_maps: Maps) => {
  const root = new THREE.Group();
  const add = (geo: THREE.BufferGeometry, m: THREE.Material, p: V, par: THREE.Object3D = root) => { const o = new THREE.Mesh(geo, m); o.position.set(...p); o.castShadow = true; o.receiveShadow = true; par.add(o); return o; };
  const box = (p: V, d: V, m: THREE.Material, par?: THREE.Object3D) => add(new THREE.BoxGeometry(...d), m, p, par);
  const soft = (p: V, d: V, r: number, m: THREE.Material, par?: THREE.Object3D) => add(new RoundedBoxGeometry(...d, 3, r), m, p, par);
  const cyl = (p: V, r: number, h: number, m: THREE.Material, par?: THREE.Object3D) => add(new THREE.CylinderGeometry(r, r, h, 16), m, p, par);
  const sheet = (p: V, w: number, h: number, m: THREE.Material, ry = 0, par?: THREE.Object3D) => { const o = add(new THREE.PlaneGeometry(w, h), m, p, par); o.rotation.y = ry; o.castShadow = false; return o; };

  // seat cloth: woven diagonals with a worn sheen, not confetti
  const cloth = tex(512, 512, (g) => {
    g.fillStyle = "#1b2a4e"; g.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
      const X = x * 128 + (y % 2) * 64, Y = y * 128;
      for (const ox of [0, -512]) { g.save(); g.translate(X + ox + 64, Y + 64); g.rotate(Math.PI / 4); g.fillStyle = "#24407a"; g.fillRect(-40, -40, 80, 80); g.fillStyle = "#a4313a"; g.fillRect(-26, -26, 52, 13); g.fillRect(-26, 12, 52, 13); g.fillStyle = "#d8a53e"; g.fillRect(-26, -7, 52, 13); g.fillStyle = "#3c8d93"; g.fillRect(32, -40, 7, 80); g.fillRect(-39, -40, 7, 80); g.restore(); }
    }
    for (let i = 0; i < 512; i += 3) { g.fillStyle = i % 2 ? "rgba(0,0,0,.13)" : "rgba(255,255,255,.05)"; g.fillRect(0, i, 512, 1); g.fillRect(i, 0, 1, 512); }
    grime(g, 512, 512, 1.1);
  });
  const moq = pbr("#ffffff", 0.95, 0, cloth), shell = pbr("#20242e", 0.45), rubber = toon("#15171d"), dark = toon("#1f242e"), black = toon("#0d0f15");
  const pole = pbr("#f0b62a", 0.28, 0.25), steel = pbr("#b9c0c8", 0.3, 0.7), redP = pbr("#c42631", 0.4);
  const cream = toon("#ffffff", painted("#aeb3ad", 512, 512, 0.9, (g) => { g.fillStyle = "rgba(20,22,30,.55)"; for (const y of [0, 256]) g.fillRect(0, y, 512, 4); for (const x of [0, 256]) g.fillRect(x, 0, 4, 512); g.fillStyle = "rgba(255,255,255,.35)"; g.fillRect(0, 5, 512, 2); g.fillRect(0, 261, 512, 2); g.fillStyle = "#6d726f"; for (const x of [20, 236, 276, 492]) for (const y of [22, 234, 278, 490]) { g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); } }, 2, 6));
  const side = toon("#ffffff", painted("#7c1f2b", 512, 512, 1.2, (g) => { const q = g.createLinearGradient(0, 0, 0, 512); q.addColorStop(0, "rgba(255,150,120,.18)"); q.addColorStop(1, "rgba(0,0,0,.5)"); g.fillStyle = q; g.fillRect(0, 0, 512, 512); g.fillStyle = "rgba(0,0,0,.6)"; g.fillRect(0, 60, 512, 4); g.fillRect(0, 0, 5, 512); for (let i = 0; i < 9; i++) g.fillRect(90, 340 + i * 13, 330, 6); }, 5, 1));
  const front = toon("#ffffff", painted("#8f2330", 1024, 512, 1.1, (g) => { g.strokeStyle = "rgba(0,0,0,.6)"; g.lineWidth = 6; g.strokeRect(300, 40, 420, 440); g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(300, 330, 420, 150); g.fillStyle = "#d9d2bd"; g.fillRect(60, 90, 170, 120); g.fillStyle = "#1d2433"; g.font = "bold 30px sans-serif"; g.fillText("DO NOT", 82, 140); g.fillText("DISTRACT", 72, 182); g.fillStyle = "#e6b93a"; g.fillRect(800, 90, 130, 130); g.fillStyle = "#161616"; g.font = "bold 90px sans-serif"; g.fillText("!", 848, 188); }));
  // floor: ribbed vinyl, worn down the middle, with a wet shine
  const vinyl = tex(512, 1024, (g) => { g.fillStyle = "#3a414e"; g.fillRect(0, 0, 512, 1024); for (let x = 0; x < 512; x += 16) { g.fillStyle = "rgba(0,0,0,.32)"; g.fillRect(x, 0, 5, 1024); g.fillStyle = "rgba(255,255,255,.07)"; g.fillRect(x + 6, 0, 3, 1024); } for (let i = 0; i < 1500; i++) { g.fillStyle = ["#59626f", "#2c323d", "#76808c"][i % 3]; g.fillRect(rnd(0, 512), rnd(0, 1024), 2, 2); } const q = g.createLinearGradient(130, 0, 380, 0); q.addColorStop(0, "rgba(150,160,175,0)"); q.addColorStop(0.5, "rgba(150,160,175,.2)"); q.addColorStop(1, "rgba(150,160,175,0)"); g.fillStyle = q; g.fillRect(0, 0, 512, 1024); g.fillStyle = "#d9a52c"; g.fillRect(118, 0, 9, 1024); g.fillRect(385, 0, 9, 1024); grime(g, 512, 1024, 1.6); }, 1, 2);
  box([0, -0.05, -0.5], [3.0, 0.1, 9.4], pbr("#ffffff", 0.34, 0.05, vinyl));

  // ceiling: panels, a dropped centre spine, angled coves that carry the adverts
  box([0, 2.64, -0.5], [3.1, 0.1, 9.4], cream);
  soft([0, 2.57, -0.5], [0.42, 0.07, 9.2], 0.03, pbr("#8c918f", 0.6));
  const ads: [string, string, string, string][] = [["LOST", "SOMETHING?", "#d8a640", "#1c2233"], ["LAST BUS", "LAST CHANCE", "#25566a", "#f0e2bd"], ["SEE IT.", "DON'T SAY IT.", "#a52f36", "#f3e6cf"], ["KEEP YOUR", "SEAT", "#ded6c0", "#7d2028"], ["DO NOT WAKE", "THE CONDUCTOR", "#20263a", "#e3b03e"]];
  const adM = ads.map(([a1, b1, bg, fg], i) => new THREE.MeshBasicMaterial({ color: "#8d8478", map: painted(bg, 512, 200, 1, (g) => { g.fillStyle = fg; g.font = "900 58px sans-serif"; g.fillText(a1, 26, 84); g.fillText(b1, 26, 150, 330); g.beginPath(); g.arc(438, 100, 52, 0, 7); g.fill(); g.fillStyle = bg; if (i % 2) { g.beginPath(); g.arc(420, 90, 13, 0, 7); g.arc(458, 90, 13, 0, 7); g.fill(); } else g.fillRect(400, 92, 76, 16); g.strokeStyle = "rgba(0,0,0,.6)"; g.lineWidth = 10; g.strokeRect(0, 0, 512, 200); }) }));
  for (const s of [-1, 1]) {
    const cove = box([s * 1.36, 2.44, -0.5], [0.05, 0.46, 9.3], cream); cove.rotation.z = -s * 0.62;
    for (let i = 0, z = -4.4; z < (s > 0 ? 1.8 : 0.6); z += 1.18, i++) { const o = sheet([s * 1.315, 2.42, z], 0.86, 0.32, adM[(i + (s > 0 ? 2 : 0)) % ads.length], -s * Math.PI / 2); o.rotation.order = "YXZ"; o.rotation.x = 0.62; }
  }
  // walls, window frames and rainy glass. The +x side has a door gap z 2.0..3.0
  const rain = tex(512, 512, (g) => { g.clearRect(0, 0, 512, 512); g.fillStyle = "rgba(150,180,215,.10)"; g.fillRect(0, 0, 512, 512); const q = g.createLinearGradient(0, 512, 0, 250); q.addColorStop(0, "rgba(190,210,230,.34)"); q.addColorStop(1, "rgba(190,210,230,0)"); g.fillStyle = q; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 230; i++) { const x = rnd(0, 512), y = rnd(0, 512), r = rnd(1.2, 4.4); g.fillStyle = "rgba(215,232,255,.55)"; g.beginPath(); g.ellipse(x, y, r, r * 1.3, 0, 0, 7); g.fill(); g.fillStyle = "rgba(10,14,30,.4)"; g.beginPath(); g.ellipse(x, y - r * 0.4, r * 0.7, r * 0.6, 0, 0, 7); g.fill(); if (i % 6 === 0) { g.fillStyle = "rgba(200,220,250,.2)"; g.fillRect(x - 1, y - rnd(30, 110), 2.4, 100); } } g.fillStyle = "rgba(255,255,255,.07)"; g.beginPath(); g.moveTo(60, 0); g.lineTo(190, 0); g.lineTo(40, 512); g.lineTo(-90, 512); g.fill(); });
  const glassM = new THREE.MeshBasicMaterial({ map: rain, transparent: true, depthWrite: false, side: THREE.DoubleSide, color: "#8fa6c8" });
  for (const s of [-1, 1]) for (const [z0, z1] of (s > 0 ? [[-5.2, 2.0], [3.0, 4.2]] : [[-5.2, 4.2]])) {
    const zc = (z0 + z1) / 2, len = z1 - z0, n = Math.max(1, Math.round(len / 1.15)), st = len / n;
    box([s * 1.53, 0.48, zc], [0.08, 0.96, len], side); soft([s * 1.48, 0.99, zc], [0.13, 0.08, len], 0.03, shell); box([s * 1.53, 2.32, zc], [0.08, 0.5, len], cream); soft([s * 1.49, 2.1, zc], [0.08, 0.07, len], 0.025, rubber);
    for (let k = 0; k <= n; k++) soft([s * 1.5, 1.57, z0 + k * st], [0.09, 1.16, 0.13], 0.04, rubber);
    for (let k = 0; k < n; k++) sheet([s * 1.53, 1.55, z0 + (k + 0.5) * st], st, 1.1, glassM, -s * Math.PI / 2);
  }
  // back wall: rear window, sign, bench
  box([0, 0.55, -5.25], [3.1, 1.1, 0.1], side); box([0, 2.4, -5.25], [3.1, 0.6, 0.1], cream); for (const x of [-1.35, 1.35]) box([x, 1.6, -5.25], [0.4, 1.1, 0.1], cream);
  sheet([0, 1.6, -5.45], 2.6, 1.3, glow("#101a36", 1)); sheet([0, 1.6, -5.2], 2.3, 1.05, glassM);
  for (const y of [1.08, 2.12]) soft([0, y, -5.18], [2.44, 0.09, 0.08], 0.03, rubber); for (const x of [-1.17, 1.17]) soft([x, 1.6, -5.18], [0.09, 1.1, 0.08], 0.03, rubber);
  sheet([0, 2.33, -5.18], 0.8, 0.2, new THREE.MeshBasicMaterial({ map: tex(512, 128, (g) => { g.fillStyle = "#0f5a3c"; g.fillRect(0, 0, 512, 128); g.fillStyle = "#c9ffe0"; g.font = "bold 62px sans-serif"; g.textAlign = "center"; g.fillText("EMERGENCY EXIT", 256, 86, 470); }) }));
  // seats: padded, with shells, headrests and grab loops
  const loop = new THREE.TorusGeometry(0.1, 0.018, 10, 22, Math.PI);
  for (const s of [-1, 1]) for (let z = -4.6; z < 0.4; z += 1.05) for (const dx of [-0.21, 0.21]) {
    const x = s * 1.04 + dx;
    soft([x, 0.46, z + 0.02], [0.39, 0.15, 0.48], 0.06, moq); soft([x, 0.9, z - 0.22], [0.39, 0.78, 0.13], 0.06, moq); soft([x, 0.88, z - 0.31], [0.4, 0.8, 0.05], 0.02, shell); soft([x, 1.3, z - 0.23], [0.3, 0.13, 0.12], 0.05, pbr("#2a2f3c", 0.6));
    if (dx * s < 0) { cyl([x, 0.2, z - 0.05], 0.03, 0.4, steel); add(loop, pole, [x - s * 0.02, 1.36, z - 0.25]); }
  }
  // poles, bell buttons, ceiling rails with hanging straps
  for (const [x, z] of [[0.72, 1.6], [-0.55, -2.0], [0.55, -3.1], [-0.4, 2.5]] as const) {
    cyl([x, 1.3, z], 0.024, 2.6, pole); cyl([x, 2.56, z], 0.05, 0.05, steel); cyl([x, 0.02, z], 0.055, 0.04, steel);
    soft([x, 1.35, z - 0.045], [0.12, 0.18, 0.07], 0.025, redP); const bt = cyl([x, 1.35, z - 0.09], 0.036, 0.03, glow("#ff4a38", 1.5)); bt.rotation.x = Math.PI / 2; sheet([x, 1.415, z - 0.083], 0.08, 0.024, glow("#ffe9d0", 0.9), Math.PI);
  }
  const straps: THREE.Group[] = [];
  for (const x of [-0.52, 0.52]) { const r = cyl([x, 2.42, -2.1], 0.017, 5.4, steel); r.rotation.x = Math.PI / 2; for (let z = -4.2; z < 0.5; z += 0.9) { const g = new THREE.Group(); g.position.set(x, 2.42, z); root.add(g); box([0, -0.09, 0], [0.028, 0.18, 0.008], rubber, g); add(new THREE.TorusGeometry(0.055, 0.012, 8, 20), pole, [0, -0.23, 0], g); straps.push(g); } }
  // stairs to the upper deck, with a black stairwell above
  const tread = pbr("#39404c", 0.5);
  for (let k = 0; k < 8; k++) { soft([-1.15, 0.13 + k * 0.27, 0.45 + k * 0.17], [0.65, 0.07, 0.26], 0.02, tread); box([-1.15, 0.165 + k * 0.27, 0.335 + k * 0.17], [0.65, 0.022, 0.035], pole); box([-1.15, 0.02 + k * 0.27, 0.55 + k * 0.17], [0.63, 0.2, 0.02], dark); }
  { const r = cyl([-1.43, 1.75, 0.95], 0.024, 2.0, pole); r.rotation.x = 0.56; }
  box([-0.82, 2.585, 1.6], [1.36, 0.03, 1.15], glow("#020307", 1)); for (const z of [1.02, 2.18]) soft([-0.82, 2.56, z], [1.48, 0.07, 0.07], 0.02, pole); soft([-0.12, 2.56, 1.6], [0.07, 0.07, 1.2], 0.02, pole);
  // driver end: cab, driver's back, ticket reader, destination sign
  box([0, 0.55, 3.75], [3.0, 1.1, 0.08], front); soft([0, 1.11, 3.72], [3.0, 0.07, 0.14], 0.03, shell);
  sheet([0, 1.75, 3.74], 3.0, 1.3, glassM, Math.PI);
  for (const x of [-1.45, -0.45, 0.9, 1.45]) soft([x, 1.75, 3.73], [0.08, 1.3, 0.07], 0.03, rubber);
  const coat = toon("#28324e"), skin = toon("#5b5a5e"); add(new THREE.CapsuleGeometry(0.29, 0.5, 6, 20), coat, [0.3, 1.12, 4.25]); add(new THREE.SphereGeometry(0.18, 24, 18), skin, [0.3, 1.8, 4.25]); cyl([0.3, 1.95, 4.25], 0.2, 0.1, coat); cyl([0.3, 1.52, 4.25], 0.09, 0.2, skin); soft([0.3, 1.2, 4.0], [0.62, 1.0, 0.1], 0.05, shell);
  soft([-1.0, 1.22, 3.6], [0.2, 0.26, 0.09], 0.03, pole); const rd = cyl([-1.0, 1.25, 3.55], 0.06, 0.02, glow("#5fe0ff", 1.2)); rd.rotation.x = Math.PI / 2;
  sheet([0, 1.75, 4.7], 3.0, 1.5, glow("#0b1330", 1), Math.PI); for (const [x, c] of [[-0.9, "#ff5a3c"], [0.95, "#ffb14a"], [-0.2, "#8fb7ff"]] as const) { const h = halo(c, 1.6, 0.5, 0.7); h.position.set(x, 1.7, 4.65); root.add(h); }
  const sign = (a: string, b: string, col: string) => tex(1024, 256, (g) => { g.fillStyle = "#07080b"; g.fillRect(0, 0, 1024, 256); g.fillStyle = col; g.textAlign = "center"; g.font = "bold 96px monospace"; g.fillText(a, 512, 108); g.fillText(b, 512, 220); g.fillStyle = "rgba(5,6,9,.62)"; for (let i = 0; i < 1024; i += 8) g.fillRect(i, 0, 2.5, 256); for (let i = 0; i < 256; i += 8) g.fillRect(0, i, 1024, 2.5); });
  const signs = [sign("N12", "NOT IN SERVICE", "#ffb22e"), sign("NEXT STOP:", "DEE", "#ff3b30")];
  const signM = new THREE.MeshBasicMaterial({ map: signs[0], color: new THREE.Color(1.5, 1.5, 1.5) });
  soft([0, 2.3, 3.72], [1.36, 0.42, 0.1], 0.04, black); sheet([0, 2.3, 3.66], 1.25, 0.32, signM, Math.PI); const signH = halo("#ff9a3a", 0.8, 1.3, 0.28); signH.position.set(0, 2.3, 3.55); root.add(signH);
  // strip lights in housings, each with a soft bloom
  const strips: THREE.Object3D[] = []; for (let z = -4; z <= 3; z += 1.4) for (const x of [-0.7, 0.7]) { if (x < 0 && z > 0.8 && z < 2.4) continue; soft([x, 2.575, z], [0.24, 0.05, 0.92], 0.02, pbr("#5d6266", 0.5)); strips.push(soft([x, 2.545, z], [0.15, 0.03, 0.82], 0.012, glow("#ffe7bd", 1.9))); const h = halo("#ffd9a0", 0.55, 0.95, 0.3); h.position.set(x, 2.44, z); root.add(h); strips.push(h); }

  // outside: a wet high street sliding past, and the old road beyond the door
  const street = new THREE.Group(); root.add(street);
  const facade = (base: string, shop: string) => tex(512, 768, (g) => { g.fillStyle = base; g.fillRect(0, 0, 512, 768); for (let y = 0; y < 768; y += 14) { g.fillStyle = "rgba(0,0,0,.22)"; g.fillRect(0, y, 512, 2); for (let x = (y / 14) % 2 ? 0 : 18; x < 512; x += 36) g.fillRect(x, y, 2, 14); } for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const lit = rnd(0, 1) < 0.36, X = 50 + c * 160, Y = 40 + r * 165; g.fillStyle = "#0c0f1d"; g.fillRect(X - 8, Y - 8, 106, 126); g.fillStyle = lit ? "#ffcf80" : "#1c2746"; g.fillRect(X, Y, 90, 110); if (lit) { g.fillStyle = "rgba(120,50,20,.5)"; g.fillRect(X, Y, 22, 110); g.fillRect(X + 68, Y, 22, 110); } g.fillStyle = "#0c0f1d"; g.fillRect(X + 42, Y, 6, 110); g.fillRect(X, Y + 52, 90, 6); } g.fillStyle = "#0b0d16"; g.fillRect(0, 540, 512, 228); g.fillStyle = shop; g.fillRect(24, 548, 464, 44); g.fillStyle = "rgba(255,214,140,.55)"; g.fillRect(30, 606, 300, 140); g.fillStyle = "rgba(0,0,0,.45)"; for (let i = 0; i < 7; i++) g.fillRect(40 + i * 42, 660 + rnd(0, 30), 26, 90); grime(g, 512, 768, 1); });
  const facs = [facade("#4a3340", "#c24a3e"), facade("#2f3a58", "#3f9a8c"), facade("#50443c", "#d39a36"), facade("#38304e", "#7d5bc0")].map((m) => new THREE.MeshBasicMaterial({ map: m, color: "#7f86ad", fog: false }));
  for (const s of [-1, 1]) for (let k = -4; k < 5; k++) {
    const z = k * 3.2; sheet([s * 5.2, 2.1, z], 3.2, 4.8, facs[(k + 40) % 4 === 0 ? 0 : 1 + (((k % 1) + 0) || (s > 0 ? 1 : 0))], -s * Math.PI / 2, street);
    cyl([s * 3.4, 1.4, z + 1.6], 0.045, 3.2, dark, street); add(new THREE.SphereGeometry(0.11, 12, 10), glow("#ffb765", 3), [s * 3.4, 2.05, z + 1.6], street);
    const h = halo("#ff9d45", 1.3, 1.7, 0.55); h.position.set(s * 3.38, 2.05, z + 1.6); street.add(h); const r = halo("#ff9d45", 0.6, 1.3, 0.3); r.position.set(s * 3.4, 0.1, z + 1.6); r.scale.set(0.7, 2.2, 1); street.add(r);
  }
  const old = new THREE.Group(); root.add(old);
  box([5.2, -0.1, 2.5], [7, 0.1, 14], pbr("#ffffff", 0.3, 0.05, painted("#343947", 512, 512, 1.6, (g) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { g.fillStyle = ["#3d4352", "#2e333f", "#474e5e"][Math.floor(rnd(0, 3))]; g.beginPath(); g.ellipse(x * 32 + (y % 2) * 16 + 8, y * 32 + 16, 14, 13, 0, 0, 7); g.fill(); } }, 3, 6)), old);
  const brick = toon("#ffffff", painted("#6b3a35", 512, 512, 1.3, (g) => { for (let y = 0; y < 512; y += 18) { for (let x = (y / 18) % 2 ? -22 : 0; x < 512; x += 44) { g.fillStyle = ["#7a443c", "#5d322f", "#834d40", "#6b3a35"][Math.floor(rnd(0, 4))]; g.fillRect(x + 2, y + 2, 40, 14); } } }, 1, 1.2)), slate = toon("#ffffff", painted("#2c2b3a", 256, 256, 1, (g) => { for (let y = 0; y < 256; y += 20) for (let x = (y / 20) % 2 ? -12 : 0; x < 256; x += 24) { g.fillStyle = ["#343347", "#262534", "#3d3b50"][Math.floor(rnd(0, 3))]; g.fillRect(x + 1, y + 1, 22, 18); } }, 3, 2)), stone = toon("#a99f8c"), ivy = toon("#23402f");
  for (const [i, z] of [-1.9, 0.3, 2.5, 4.7].entries()) {
    box([4.95, 1.35, z], [0.6, 2.7, 2.18], brick, old); const rf = box([5.1, 2.95, z], [1.4, 0.08, 2.25], slate, old); rf.rotation.z = 0.55; box([5.0, 3.35, z + 0.8], [0.35, 0.8, 0.4], brick, old); for (const q of [-0.09, 0.09]) cyl([5.0, 3.85, z + 0.8 + q], 0.06, 0.2, stone, old);
    soft([4.62, 0.62, z - 0.55], [0.06, 1.24, 0.52], 0.015, toon(["#1e5a48", "#6d2430", "#24426b", "#5a4a1e"][i]), old); box([4.62, 1.3, z - 0.55], [0.1, 0.08, 0.66], stone, old); box([4.58, 0.04, z - 0.55], [0.24, 0.1, 0.7], stone, old); add(new THREE.SphereGeometry(0.022, 8, 8), pole, [4.57, 0.62, z - 0.4], old);
    for (const [y, h] of [[1.05, 0.78], [2.1, 0.62]] as const) { const lit = i === 2 && y < 2; box([4.63, y, z + 0.42], [0.05, h + 0.1, 0.72], stone, old); sheet([4.595, y, z + 0.42], 0.62, h, lit ? glow("#ffc56b", 1.5) : pbr("#16203a", 0.15), -Math.PI / 2, old); for (const q of [-0.22, 0.22]) sheet([4.59, y, z + 0.42 + q], 0.16, h, lit ? toon("#b4603a") : toon("#2b2e44"), -Math.PI / 2, old); box([4.58, y, z + 0.42], [0.02, h, 0.03], stone, old); box([4.58, y, z + 0.42], [0.02, 0.03, 0.62], stone, old); box([4.58, y - h / 2 - 0.05, z + 0.42], [0.14, 0.06, 0.78], stone, old); }
    box([4.05, 0.22, z + 0.35], [0.12, 0.44, 1.3], brick, old); box([4.05, 0.47, z + 0.35], [0.18, 0.06, 1.36], stone, old); for (let k = 0; k < 7; k++) add(new THREE.IcosahedronGeometry(rnd(0.12, 0.2), 1), ivy, [4.28, 0.4 + rnd(0, 0.18), z - 0.2 + k * 0.17], old);
  }
  cyl([3.35, 1.3, 1.62], 0.045, 2.6, black, old); cyl([3.35, 0.15, 1.62], 0.09, 0.3, black, old); soft([3.35, 2.62, 1.62], [0.2, 0.28, 0.2], 0.03, glow("#ffc877", 2.6), old); add(new THREE.ConeGeometry(0.19, 0.16, 4), black, [3.35, 2.84, 1.62], old); const lh = halo("#ffb356", 1.2, 2.2, 0.6); lh.position.set(3.3, 2.6, 1.62); old.add(lh);
  for (let i = 0; i < 9; i++) { const m = halo("#7f93c4", 0.5, rnd(1.6, 3), 0.2); m.position.set(rnd(2.6, 4.4), rnd(0.1, 0.6), rnd(-1, 5)); m.scale.y *= 0.45; old.add(m); }

  // wet footprints walking up the aisle, each with a shine
  const foot = tex(128, 256, (g) => { const all = (c: string, o: number) => { g.fillStyle = c; const el = (x: number, y: number, a: number, b: number) => { g.beginPath(); g.ellipse(x + o, y + o, Math.max(1, a), Math.max(1, b), 0, 0, 7); g.fill(); }; el(60, 118, 33, 36); el(70, 160, 20, 40); el(66, 214, 25, 27); [[26, 70, 12, 18], [48, 54, 10, 19], [68, 50, 9, 18], [86, 58, 8, 16], [101, 72, 7, 13]].forEach(([x, y, a, b]) => el(x, y, a, b)); }; g.filter = "blur(2px)"; all("rgba(170,205,235,.5)", -3); all("rgba(6,9,18,.96)", 1); g.filter = "none"; for (let i = 0; i < 26; i++) { g.fillStyle = "rgba(6,9,18,.8)"; g.beginPath(); g.arc(rnd(4, 124), rnd(10, 250), rnd(1, 4), 0, 7); g.fill(); } g.fillStyle = "rgba(210,232,255,.4)"; g.beginPath(); g.ellipse(52, 108, 9, 14, 0.4, 0, 7); g.ellipse(60, 206, 7, 10, 0.4, 0, 7); g.fill(); });
  const prints = Array.from({ length: 9 }, (_, i) => { const o = add(new THREE.PlaneGeometry(0.21, 0.42), new THREE.MeshBasicMaterial({ map: foot, transparent: true, depthWrite: false }), [i % 2 ? 0.17 : -0.13, 0.006, 2.5 - i * 0.29]); o.rotation.x = -Math.PI / 2; o.rotation.z = Math.PI + (i % 2 ? -0.12 : 0.12); o.scale.x = i % 2 ? -1 : 1; o.castShadow = false; o.layers.set(NOINK); return o; });

  // light: dim blue night, warm pools from the strips (casting shadows), orange street light sweeping through
  const light = <L extends THREE.Light>(l: L, p: V, par: THREE.Object3D = root) => { l.position.set(...p); par.add(l); return l; };
  light(new THREE.HemisphereLight("#8fa2dc", "#2f2640", 1.15), [0, 5, 0]);
  const lamps = [-3, 0, 2.8].map((z) => { const l = light(new THREE.SpotLight("#ffd79a", 21, 7, 1.12, 0.85, 1.5), [0.15, 2.5, z]); l.target.position.set(0, 0, z - 0.2); root.add(l.target); if (z === 0 || z > 2) { l.castShadow = true; l.shadow.mapSize.set(1024, 1024); l.shadow.bias = -0.002; l.shadow.normalBias = 0.02; l.shadow.radius = 5; l.shadow.camera.near = 0.15; } return l; });
  const fill = light(new THREE.PointLight("#ffcf95", 2.6, 6, 1.4), [0, 1.9, 0.6]);
  const gas = light(new THREE.PointLight("#ffae58", 19, 9, 1.4), [3.1, 2.3, 2.9]);
  const up = light(new THREE.PointLight("#4fe0c0", 1.4, 3.8, 1.5), [-0.95, 2.35, 1.35]);
  const pass = [-1, 1].map((s) => light(new THREE.PointLight("#ff9a48", 5, 4.2, 1.5), [s * 2.1, 2.0, 0]));
  return {
    root,
    update: (t: number) => {
      const stopped = t >= T[6] && t < T[8] || t >= T[14] && t < T[15] + 2;
      // lights stutter when the bell goes and die further as it gets closer
      const flick = (t > T[3] + 1.5 && t < T[5]) || (t > T[8] && t < T[8] + 1.2) ? (Math.sin(t * 47) > 0.2 ? 0.2 : 1) : 1;
      const dim = t < T[8] ? 1 : t < T[12] ? 0.72 : 0.55;
      lamps.forEach((l) => (l.intensity = 21 * dim * flick)); fill.intensity = 2.6 * dim * flick;
      strips.forEach((s) => (s.visible = flick === 1 && !(t >= T[12] && s.position.z < -1)));
      up.intensity = t >= T[3] ? 3.2 + 0.7 * Math.sin(t * 7) : 0.5;
      const run = (Math.min(t, T[6]) + Math.max(0, t - T[8])) * 2.4;
      street.visible = !(t >= T[6] && t < T[10]);
      street.position.z = stopped ? 0 : -(run % 3.2);
      pass.forEach((l, i) => { l.visible = street.visible; l.position.z = 1.6 - ((run + i * 1.6) % 3.2) + (stopped ? 0 : 0.6); });
      straps.forEach((g, i) => { g.rotation.z = stopped ? 0.03 * Math.sin(t * 2 + i) : 0.16 * Math.sin(t * 2.6 + i * 0.4); g.rotation.x = stopped ? 0 : 0.1 * Math.sin(t * 3.7 + i); });
      old.visible = gas.visible = t >= T[6] && t < T[10];
      signM.map = signs[t >= T[11] + 1.6 ? 1 : 0]; (signH.material as THREE.SpriteMaterial).color.set(t >= T[11] + 1.6 ? "#ff2a20" : "#ff9a3a");
      prints.forEach((p, i) => (p.visible = t >= T[7] + 0.5 + i * 0.3 && t < T[10]));
    },
  };
};

const cfg: Cfg = { dir: "bus1", names: ["press", "d_calm", "d_blink", "d_shock", "d_shock_bang", "con_shut", "con_open", "con_grin", ...Array.from({ length: 20 }, (_, i) => `g${i}`)], frames: BUS_FRAMES, shots, cards, build, dim: /con|hand|stairs|behind|lurk|face/, kick: T[16], bg: "#060814", grade: { sat: [0.86, 0.94, 0.92] }, sway: (t) => (t < T[6] || (t > T[8] && t < T[14]) ? 0.007 : 0.002) };
export const BusShort: React.FC = () => <CardShort cfg={cfg} />;
