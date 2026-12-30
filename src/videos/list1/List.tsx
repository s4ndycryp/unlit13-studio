// "The Shopping List" (31 Dec 14:00): the man at my till has ticked rope, tape and bleach. The last thing on his list is me. Shared engine: ../kit/Stage + ../kit/parts
import React from "react";
import * as THREE from "three";
import { CardShort, Card, Cfg, S, V, NOINK, clamp, ease, glow, halo, painted, pbr, rnd, tex, toon, Maps } from "../kit/Stage";
import { parts, timing, inR, shotAt } from "../kit/parts";
import lines from "./lines.json";

const { T, E, at } = timing(lines as any[]);
export const LIST_FRAMES = Math.round((E[E.length - 1] + 0.9) * 30);
const ROPE = at(0, "rope"), TAPE = at(0, "tape"), BL = at(0, "bleach"), MEW = at(0, "me"), HIT = E[0] + 0.1, ASK = at(1, "now"), TILL = at(1, "till"), SAY = at(2, "i", 1), OUT = at(2, "out"), SHAKE = at(3, "shakes"), PUTS = at(3, "puts"), BADGE = at(3, "badge"), ITS = at(3, "it's"), WET = at(3, "and", 1), G3 = E[3] + 0.12, MID = at(4, "midnight"), ONE = at(4, "one"), SERVE = at(5, "serve"), B_ = at(5, "b"), TICK = at(6, "ticked"), LUNGE = E[6] - 0.02;
// I stand at 0,0 behind the counter (z -1.05..-0.55, top 1.0); he stands at z -1.35; aisles and the glass doors behind him to z -5.2; stock room door behind me on z 1.3
const FY = 1.5, HZ = -1.35, HY = 1.47, LP: V = [0, 1.235, -1.02], CLK: V = [0, 2.5, -5.1], DOOR: V = [0.72, 1.05, 1.28];
const me = (t: number, d = 1.0, dx = 0.12, v = 46) => S(t, [dx, FY, -d], [dx * 0.4, FY, -d + 0.18], [0, FY - 0.07, 0], [0, FY - 0.05, 0], v, [0, FY, 0], 4);
const him = (t: number, d = 1.15, dx = 0.1, v = 46, y = HY) => S(t, [dx, y + 0.05, HZ + d], [dx * 0.4, y + 0.03, HZ + d - 0.2], [0, y - 0.07, HZ], [0, y - 0.05, HZ], v, [0, y, HZ], 5);
const low = (t: number, a: V, b: V, l: V, v = 46, c = 5, m = l) => S(t, a, b, l, m, v, l, c);
const lst = (t: number, d: number, d2: number, y = 1.3, y2 = 1.24, dx = 0.06, v = 46) => S(t, [dx, y + 0.04, LP[2] + d], [dx * 0.3, y2 + 0.02, LP[2] + d2], [0, y - 0.075, LP[2]], [0, y2 - 0.06, LP[2]], v, LP, 5);
const shots = [
  lst(0, 0.98, 0.8, 1.32, 1.3, 0.1, 50), lst(TAPE, 0.82, 0.74, 1.3, 1.27, -0.06, 48), lst(MEW, 0.72, 0.6, 1.18, 1.16, 0.03, 44),
  S(HIT, [0, HY, HZ + 1.3], [0, HY, HZ + 1.12], [0, HY - 0.08, HZ], [0, HY - 0.06, HZ], 48, [0, HY, HZ + 0.2], 6),
  low(T[1], [0.3, 1.62, 0.12], [0.4, 1.55, -0.02], [0.4, 1.04, -0.84], 54), him(ASK, 1.05, -0.16, 46), low(TILL, [-0.4, 1.5, 0.02], [-0.45, 1.44, -0.16], [-0.55, 1.23, -0.8], 46),
  me(T[2], 0.95, 0.14), low(SAY, [0.5, 1.5, -0.1], [0.6, 1.45, 0.05], [0.72, 1.32, 1.28], 54, 4), low(OUT, [0.15, 1.6, -0.6], [0.3, 1.5, -0.4], [0.7, 0.75, 1.2], 58, 3),
  him(T[3], 1.1, 0.14, 46), low(PUTS, [0.18, 1.52, -0.18], [0.08, 1.45, -0.28], [-0.05, 1.06, -0.78], 50), low(ITS, [0.04, 1.45, -0.26], [-0.02, 1.38, -0.34], [-0.05, 1.04, -0.76], 46, 6), low(WET, [0.14, 1.32, -0.28], [0.08, 1.27, -0.34], [-0.04, 1.03, -0.74], 46, 7), me(G3, 0.9, -0.12, 44),
  low(T[4], [0.75, 1.75, -1.9], [0.45, 1.7, -2.5], [0, 1.5, -5.1], 54, 3), low(MID, [0.1, 2.0, -2.7], [0.04, 2.1, -3.1], [0, 2.3, -5.1], 44, 5), S(ONE, [2.25, 1.55, -0.66], [2.0, 1.52, -0.66], [0, 1.34, -0.68], [0, 1.36, -0.68], 74, [0, 1.4, -0.7], 2),
  lst(T[5], 0.95, 0.85, 1.32, 1.3, -0.1, 48), him(SERVE, 0.95, 0.12, 44), low(B_, [0.3, 1.55, -0.5], [0.48, 1.45, -0.15], [0.74, 1.0, 1.28], 58, 4),
  me(T[6], 0.92, -0.1, 44), lst(TICK, 0.8, 0.64, 1.24, 1.17, 0.03, 46),
  S(LUNGE, [0, 1.46, -0.02], [0, 1.46, -0.1], [0, 1.45, -1], [0, 1.47, -1], 64, [0, 1.5, -0.95], 4),
].sort((a, b) => a.t - b.t);
const cards = (t: number): Record<string, Card> => {
  const s = shotAt(shots, t), away = s.l[2] < s.a[2] - 0.05, side = s.t === ONE, br = 0.006 * Math.sin(t * 4), fin = t >= LUNGE, l = ease((t - LUNGE) / 0.12), face = inR(t, [HIT, T[1]]);
  const holds = inR(t, [0, HIT], [T[5], SERVE], [TICK, LUNGE]), no = inR(t, [SHAKE - 0.1, PUTS]) ? Math.sin((t - SHAKE) * 13) : 0, put = t - PUTS, py = 1.02 + 0.32 * (1 - ease(put / 0.55)) + 0.3 * ease((t - BADGE - 0.35) / 0.4);
  return {
    me: { show: (!away && !inR(t, [SAY, T[3]], [B_, T[6]])) || side, tex: t < T[2] ? "g_calm" : t < SAY ? "g_side" : t < T[4] ? "g_stare" : side ? "g_side" : "g_stare", pos: [0.003 * Math.sin(t * 43), -0.12 + br * 0.6, 0], h: 1.74 },
    him: { show: (away || side) && !face && !fin, tex: "k_stand", pos: [0.055 * no + (t < HIT ? 0.012 * Math.sin(t * 9) : 0), -0.05 + br, HZ], h: 2.02, roll: 0.05 * no + (inR(t, [ASK, TILL]) ? 0.09 * ease((t - ASK) / 0.7) : 0.012 * Math.sin(t * 1.9)) },
    face: { show: face, tex: t < HIT + 0.09 ? "face" : "faceo", pos: [0, 1.06, HZ + 0.05 + 0.22 * ease((t - HIT) / 0.1)], h: 0.84, roll: 0.07 * Math.sin(t * 9) * Math.exp(-(t - HIT) * 2) },
    gl: { show: holds, tex: "glove", pos: [-0.155, 1.1, LP[2] + 0.02], h: 0.27, roll: Math.PI - 0.12 }, gr: { show: holds, tex: "glove", pos: [0.155, 1.1, LP[2] + 0.02], h: 0.27, roll: Math.PI + 0.12 },
    drop: { show: inR(t, [PUTS, ITS]), tex: "glove", pos: [0.0, py, -0.79], h: 0.42, roll: 0.12 },
    grab: { show: fin, tex: "k_reach", pos: [0, -0.02 - 0.25 * (1 - l), HZ + 0.55 * l], h: 2.02, roll: 0.03 * Math.sin(t * 7) },
  };
};

const build = (_: Maps) => {
  const k = parts(), { root, box, soft, cyl, sheet, floor, light, live, add } = k;
  const steel = pbr("#b6c0c6", 0.28, 0.6), dark = pbr("#262b33", 0.45, 0.3), cream = toon("#f2ead2"), blood = pbr("#a30f1c", 0.1, 0.05);
  const sign = (p: V, w: number, h: number, bg: string, fg: string, s: string, px: number, ry = 0) => sheet(p, w, h, new THREE.MeshBasicMaterial({ map: tex(Math.round(w * 600), Math.round(h * 600), (g) => { g.fillStyle = bg; g.fillRect(0, 0, 9999, 9999); g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `bold ${px}px Arial`; s.split("\n").forEach((q, i, a) => g.fillText(q, w * 300, h * 300 + (i - (a.length - 1) / 2) * px * 1.1)); }) }), ry);
  // shell
  floor([0, 0, -1.9], 5, 7, pbr("#ffffff", 0.18, 0.1, painted("#b8c4c0", 1024, 1024, 1.3, (g) => { for (let y = 0; y < 14; y++) for (let x = 0; x < 10; x++) if ((x + y) % 2) { g.fillStyle = "#8ea6a4"; g.fillRect(x * 102.4, y * 73, 102.4, 73); } })));
  sheet([0, 2.95, -1.9], 5, 7, toon("#26343c")).rotation.x = Math.PI / 2;
  const wall = toon("#ffffff", painted("#2f7f78", 1024, 512, 1.5, (g) => { g.fillStyle = "#e8b53a"; g.fillRect(0, 90, 1024, 34); g.fillStyle = "#c8342c"; g.fillRect(0, 124, 1024, 14); }));
  for (const s of [-1, 1]) sheet([s * 2.45, 1.48, -1.9], 7, 2.95, wall, -s * Math.PI / 2); sheet([0, 1.48, -5.25], 5, 2.95, wall); sheet([0, 1.48, 1.32], 5, 2.95, wall, Math.PI);
  const strips = [-3.9, -2.2, -0.4].map((z) => { const m = glow("#dcfff4", 1.7); box([0, 2.9, z], [1.5, 0.05, 0.16], m).castShadow = false; const h = halo("#b8fff0", 1, 1.9, 0.22); h.position.set(0, 2.8, z); root.add(h); return { m, h }; });
  // aisles: shelves full of tins, bottles and boxes
  const cols = ["#e0483a", "#f0b830", "#3a8ad0", "#5ab04a", "#e87ab0", "#f2ead2", "#7a4ac0", "#f08a3a"].map((c) => toon(c));
  for (const s of [-1, 1]) { box([s * 1.75, 1.0, -3.4], [0.08, 2.0, 2.7], dark); for (let r = 0; r < 4; r++) { const y = 0.28 + r * 0.5; box([s * 1.52, y, -3.4], [0.46, 0.035, 2.7], steel); for (let i = 0; i < 15; i++) { const z = -4.65 + i * 0.178, m = cols[Math.floor(rnd(0, 8))], h = rnd(0.16, 0.34); if (rnd(0, 1) < 0.5) cyl([s * 1.42, y + h / 2 + 0.02, z], 0.062, h, m); else box([s * 1.42, y + h / 2 + 0.02, z], [0.14, h, 0.13], m); } } }
  sign([-1.52, 2.35, -2.0], 0.9, 0.28, "#c8342c", "#fff", "DIY & CLEANING", 58); sign([1.52, 2.35, -2.0], 0.9, 0.28, "#2a6ab0", "#fff", "FOOD & DRINK", 62);
  // glass doors on the night, lock light, clock
  sheet([0, 1.12, -5.22], 2.0, 2.2, new THREE.MeshBasicMaterial({ map: tex(512, 560, (g) => { const q = g.createLinearGradient(0, 0, 0, 560); q.addColorStop(0, "#0a1238"); q.addColorStop(1, "#1c3a5a"); g.fillStyle = q; g.fillRect(0, 0, 512, 560); g.fillStyle = "#101c30"; g.fillRect(0, 400, 512, 160); for (const [x, y] of [[90, 120], [400, 90]]) { const w = g.createRadialGradient(x, y, 0, x, y, 120); w.addColorStop(0, "#ffe9a0"); w.addColorStop(0.15, "rgba(255,200,90,.6)"); w.addColorStop(1, "rgba(255,200,90,0)"); g.fillStyle = w; g.fillRect(0, 0, 512, 560); g.fillStyle = "#06080f"; g.fillRect(x - 4, y, 8, 300); } g.strokeStyle = "rgba(200,220,255,.4)"; for (let i = 0; i < 90; i++) { const x = rnd(0, 512), y = rnd(0, 560); g.beginPath(); g.moveTo(x, y); g.lineTo(x - 5, y + 24); g.stroke(); } }) }));
  for (const x of [-1.02, -0.02, 0.02, 1.02]) box([x, 1.12, -5.16], [0.05, 2.24, 0.06], steel); box([0, 2.23, -5.14], [2.2, 0.1, 0.1], steel); for (const x of [-0.12, 0.12]) box([x, 1.1, -5.1], [0.03, 0.5, 0.04], dark);
  const lockM = glow("#4aff8a", 1.6); box([0.3, 2.23, -5.07], [0.12, 0.05, 0.03], lockM); const lockH = halo("#ff3a2a", 1.2, 0.9, 0); lockH.position.set(0.3, 2.23, -5.0); root.add(lockH);
  soft([CLK[0], CLK[1], CLK[2] - 0.05], [1.1, 0.4, 0.08], 0.02, dark); const clk = live(660, 240, (g, t) => { const s = Math.min(59, 0 + Math.floor(Math.max(0, t - T[4]) * 1)); g.fillStyle = "#140406"; g.fillRect(0, 0, 660, 240); g.fillStyle = "#ff3a2a"; g.textAlign = "center"; g.font = "bold 170px Courier New"; g.fillText(t < T[4] ? "23:58" : `23:59:${String(s).padStart(2, "0")}`, 330, 175, 630); }, 1.3); sheet([CLK[0], CLK[1], CLK[2]], 1.0, 0.36, clk.m);
  // counter, till, the three things
  soft([0, 0.48, -0.8], [2.6, 0.96, 0.5], 0.02, toon("#c8342c")); soft([0, 0.98, -0.8], [2.7, 0.05, 0.58], 0.02, pbr("#e8dcc0", 0.25, 0.05)); box([0, 0.62, -1.052], [2.6, 0.12, 0.01], cols[1]);
  soft([-0.55, 1.05, -0.8], [0.4, 0.1, 0.34], 0.02, dark); soft([-0.55, 1.24, -0.86], [0.4, 0.3, 0.05], 0.015, dark); const till = live(520, 380, (g, t) => { g.fillStyle = "#0a2a4a"; g.fillRect(0, 0, 520, 380); g.fillStyle = "#e0281e"; g.fillRect(0, 0, 520, 96); g.fillStyle = "#fff"; g.textAlign = "center"; g.font = "bold 62px Arial"; g.fillText("TILL CLOSES", 260, 70); g.font = "bold 130px Arial"; g.fillStyle = Math.sin(t * 8) > -0.3 ? "#ffe14a" : "#a88a20"; g.fillText("00:00", 260, 232); g.fillStyle = "#9ad4ff"; g.font = "bold 46px Arial"; g.fillText("NOW 23:58", 260, 326); }, 1.1); sheet([-0.55, 1.24, -0.832], 0.36, 0.26, till.m);
  const goods = new THREE.Group(); root.add(goods);
  const ropeM = pbr("#d8a85a", 0.8, 0); for (let i = 0; i < 5; i++) { const o = add(new THREE.TorusGeometry(0.105 - 0.004 * (i % 2), 0.02, 10, 36), ropeM, [0.2, 1.025 + i * 0.03, -0.84], goods); o.rotation.x = Math.PI / 2; o.rotation.z = i; } const rt = add(new THREE.CapsuleGeometry(0.017, 0.2, 6, 12), ropeM, [0.23, 1.03, -0.68], goods); rt.rotation.set(Math.PI / 2, 0, 0.5);
  const tp = add(new THREE.TorusGeometry(0.075, 0.033, 14, 36), pbr("#9aa4ae", 0.3, 0.5), [0.41, 1.045, -0.76], goods); tp.rotation.x = Math.PI / 2; 
  { const w = pbr("#f4f6f2", 0.35, 0.02), b = toon("#2a6ad0"); soft([0.56, 1.13, -0.86], [0.15, 0.25, 0.1], 0.035, w, goods); cyl([0.53, 1.275, -0.86], 0.03, 0.05, w, goods); cyl([0.53, 1.315, -0.86], 0.036, 0.045, b, goods); const h = add(new THREE.TorusGeometry(0.04, 0.013, 10, 20), w, [0.61, 1.26, -0.86], goods); void h; const s = sign([0.56, 1.12, -0.806], 0.13, 0.13, "#2a6ad0", "#fff", "BLEACH", 19); goods.add(s); }
  // his list
  const lg = new THREE.Group(); root.add(lg); lg.position.set(...LP); const tickT = [ROPE + 0.12, TAPE + 0.12, BL + 0.12, TICK + 0.28];
  const list = live(720, 960, (g, t) => { g.fillStyle = "#f6ecca"; g.fillRect(0, 0, 720, 960); g.fillStyle = "rgba(90,130,190,.4)"; for (let y = 190; y < 960; y += 74) g.fillRect(0, y, 720, 3); g.fillStyle = "rgba(200,60,60,.6)"; g.fillRect(100, 0, 4, 960); g.fillStyle = "#1c1420"; g.textAlign = "left"; g.font = "bold 74px Arial"; g.fillText("SHOPPING LIST", 60, 110); ["ROPE", "TAPE", "BLEACH", "YOU"].forEach((w, i) => { const y = 262 + i * 170; g.fillStyle = i === 3 ? "#c01420" : "#1c1420"; g.font = `bold ${i === 3 ? 170 : 98}px Arial`; g.fillText(w, 118, y + (i === 3 ? 34 : 0)); g.strokeStyle = "#1c1420"; g.lineWidth = 10; g.strokeRect(566, y - 98, 104, 104); const a = clamp((t - tickT[i]) / 0.22); if (a > 0) { g.strokeStyle = "#d0141e"; g.lineWidth = 26; g.lineCap = "round"; g.beginPath(); g.moveTo(580, y - 50); const m = Math.min(1, a / 0.35); g.lineTo(580 + 36 * m, y - 50 + 40 * m); if (a > 0.35) { const n = (a - 0.35) / 0.65; g.lineTo(616 + 78 * n, y - 10 - 120 * n); } g.stroke(); } }); g.fillStyle = "rgba(163,15,28,.85)"; for (const [x, y, r] of [[40, 900, 60], [92, 860, 26], [690, 30, 40], [640, 20, 18], [30, 300, 16]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } }, 0.86);
  sheet([0, 0, 0], 0.345, 0.46, list.m, 0, lg).layers.set(0); const back = sheet([0, 0, -0.004], 0.345, 0.46, cream, Math.PI, lg); void back;
  // my manager's badge
  const bg = new THREE.Group(); root.add(bg); soft([0, 0, 0], [0.24, 0.13, 0.014], 0.006, cream, bg); { const m = new THREE.MeshBasicMaterial({ map: tex(720, 390, (g) => { g.fillStyle = "#fff6dc"; g.fillRect(0, 0, 720, 390); g.fillStyle = "#0f6a4a"; g.fillRect(0, 0, 720, 130); g.fillStyle = "#fff"; g.textAlign = "center"; g.font = "bold 92px Arial"; g.fillText("MANAGER", 360, 98); g.fillStyle = "#1c1420"; g.font = "bold 180px Arial"; g.fillText("DAVE", 360, 320); g.fillStyle = "rgba(163,15,28,.9)"; for (const [x, y, r] of [[650, 340, 90], [560, 380, 50], [690, 230, 40], [40, 370, 44], [600, 250, 16], [120, 360, 18]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } }) }); m.color.multiplyScalar(0.85); sheet([0, 0, 0.0085], 0.232, 0.122, m, 0, bg); } bg.rotation.x = -0.95; bg.scale.setScalar(1.15);
  const pool = cyl([0.0, 1.0075, -0.73], 0.16, 0.004, blood); pool.scale.set(0.01, 1, 0.01); const dr = [0, 1, 2].map((i) => k.ball([0.05 + i * 0.05, 1.03, -0.7 + i * 0.012], 0.012, blood));
  // behind me: stock room door ajar, handprint, a red pool creeping out; cigarette wall
  soft([DOOR[0], 1.05, 1.31], [0.98, 2.14, 0.05], 0.01, dark); sheet([DOOR[0], 1.04, 1.28], 0.86, 2.06, new THREE.MeshBasicMaterial({ color: "#030206" }), Math.PI); const dg = new THREE.Group(); dg.position.set(DOOR[0] + 0.43, 0, 1.26); root.add(dg); soft([-0.42, 1.04, 0], [0.84, 2.05, 0.05], 0.012, toon("#ffffff", painted("#7a94a0", 512, 1024, 1.8)), dg);
  const dS = sign([0, 0, 0], 0.62, 0.24, "#f0b830", "#1c1420", "STOCK ROOM", 56, Math.PI); dS.removeFromParent(); dg.add(dS); dS.position.set(-0.42, 1.62, -0.03); 
  const hp = sheet([-0.5, 1.2, -0.032], 0.34, 0.42, new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: tex(340, 420, (g) => { g.fillStyle = "#a30f1c"; g.strokeStyle = "#a30f1c"; g.lineCap = "round"; g.beginPath(); g.ellipse(170, 230, 62, 66, 0, 0, 7); g.fill(); g.lineWidth = 34; for (const [x, y] of [[90, 90], [142, 54], [198, 56], [250, 96], [296, 200]]) { g.beginPath(); g.moveTo(170 + (x - 170) * 0.5, 210); g.lineTo(x, y); g.stroke(); } g.lineWidth = 12; for (const [x, h] of [[130, 110], [170, 150], [206, 90]]) { g.beginPath(); g.moveTo(x, 270); g.lineTo(x, 270 + h); g.stroke(); } }) }), Math.PI, dg); hp.layers.set(NOINK);
  const seep = floor([DOOR[0] + 0.02, 0.012, 1.0], 0.9, 0.9, new THREE.MeshStandardMaterial({ color: "#a30f1c", roughness: 0.08, transparent: true, map: tex(256, 256, (g) => { g.fillStyle = "#fff"; g.beginPath(); g.ellipse(128, 120, 100, 86, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(70, 170, 40, 60, 0.4, 0, 7); g.fill(); }) })); seep.layers.set(NOINK);
  for (let r = 0; r < 4; r++) { box([-0.75, 0.9 + r * 0.4, 1.2], [1.7, 0.03, 0.22], steel); for (let i = 0; i < 12; i++) { const h = rnd(0.16, 0.3); const m = cols[Math.floor(rnd(0, 8))], p: V = [-1.5 + i * 0.136, 0.92 + r * 0.4 + h / 2, 1.18]; if (i % 3) { cyl(p, 0.05, h, m); cyl([p[0], p[1] + h / 2 + 0.03, 1.18], 0.02, 0.07, cream); } else box(p, [0.11, h, 0.1], m); } }
  const hemi = light(new THREE.HemisphereLight("#d0fff4", "#3a2a4a", 0.9), [0, 5, 0]), l1 = light(new THREE.PointLight("#d8fff0", 5, 6, 1.1), [0, 2.6, -0.4]), l2 = light(new THREE.PointLight("#c0f4ff", 5, 6, 1.1), [0, 2.6, -3.0]), key = light(new THREE.PointLight("#fff0dc", 1.3, 3, 1.4), [0, 1.4, 0]), red = light(new THREE.PointLight("#ff2a1a", 0, 4, 1.1), [0.6, 1.9, 0.6]);
  return { root, update: (t: number) => {
    const s = shotAt(shots, t), fin = t >= LUNGE; clk.redraw(t); till.redraw(t); list.redraw(t);
    lg.visible = inR(t, [0, HIT], [T[5], SERVE], [TICK, LUNGE]); lg.position.y = LP[1] + (t < 0.4 ? -0.06 * (1 - ease(t / 0.35)) : 0); lg.rotation.set(-0.06, 0.03 * Math.sin(t * 5), 0.012 * Math.sin(t * 11));
    const clear = !lg.visible && !fin; goods.visible = clear; bg.visible = t >= PUTS && clear; const py = 1.045 + 0.32 * (1 - ease((t - PUTS) / 0.55)); bg.position.set(-0.05, py, -0.76); const w = clamp((t - ITS) / 3.2); pool.visible = t >= BADGE && clear; pool.scale.set(0.35 + 0.75 * w, 1, 0.25 + 0.4 * w); dr.forEach((o, i) => { o.visible = t >= WET + i * 0.15 && clear; o.position.z = -0.69 + 0.09 * clamp((t - WET - i * 0.15) / 1.4); });
    dg.rotation.y = -(t < T[5] ? 0.28 : 0.28 + 0.55 * ease((t - B_) / 1.4)); seep.scale.setScalar(0.35 + 0.8 * clamp((t - SAY) / 18));
    const locked = t >= MID; lockM.color.set(locked ? "#ff3a2a" : "#4aff8a").multiplyScalar(1.6); lockH.material.opacity = locked ? 0.4 + 0.2 * Math.sin(t * 9) : 0;
    const fl = Math.sin(t * 23) > 0.92 || inR(t, [HIT, HIT + 0.12], [G3, G3 + 0.15]) ? 0.3 : 1, dk = t >= T[4] ? 0.72 : 1; strips.forEach((q, i) => { const v = i === 1 ? fl : 1; q.m.color.set("#dcfff4").multiplyScalar(1.7 * v * dk); q.h.material.opacity = 0.22 * v * dk; });
    l1.intensity = 4.4 * dk; l2.intensity = 5 * fl * dk; hemi.intensity = 0.85 * dk; key.position.set(s.a[0] + 0.15, s.a[1] + 0.2, s.a[2]); key.intensity = fin || inR(t, [HIT, T[1]]) ? 2.0 : 1.1; red.intensity = inR(t, [OUT, T[3]], [B_, T[6]]) || t >= G3 ? 2.4 : 0.8;
  } };
};
const cfg: Cfg = { dir: "list1", names: ["k_stand", "k_reach", "face", "faceo", "glove", ...["look", "blink", "side", "stare", "sideL", "calm"].map((n) => `g_${n}`)], frames: LIST_FRAMES, shots, cards, build, dim: /^$/, hit: HIT, kick: LUNGE, bg: "#0c1a20", grade: { sat: [1.04, 1.02, 1.05] }, sway: () => 0.004, dust: "#e0fff4" };
export const ListShort: React.FC = () => <CardShort cfg={cfg} />;
