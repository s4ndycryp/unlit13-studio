// "Eleven Coats" (31 Dec 18:30): a guest collects everybody's coats at a New Year's party. One is left on my rail, and its owner is hiding behind it. Shared engine: ../kit/Stage + ../kit/parts
import React from "react";
import * as THREE from "three";
import { CardShort, Card, Cfg, S, V, clamp, ease, glow, halo, painted, pbr, rnd, tex, toon, Maps } from "../kit/Stage";
import { parts, timing, inR, shotAt } from "../kit/parts";
import lines from "./lines.json";

const { T, E, at } = timing(lines as any[]);
export const COAT_FRAMES = Math.round((E[E.length - 1] + 0.9) * 30);
const COATS = at(0, "coats"), HIS = at(0, "none"), HIT = E[0] + 0.1, WET = at(1, "wet"), ONE = at(1, "he"), PARTY = at(2, "at"), MUS = at(2, "but"), WHERE = at(3, "where"), SAYS = at(3, "he"), NEED = at(3, "needing"), LEFT = at(4, "left"), GIRL = at(4, "a"), HID = at(4, "hiding"), SHAK = at(4, "she's"), ATME = at(4, "at"), GIVE = at(5, "give"), B_ = at(5, "b"), LOST = at(5, "lost"), TKT = at(6, "her"), HAND = at(6, "in"), LUNGE = E[6] - 0.02;
// I stand at 0,0 behind the counter (z -1.05..-0.55, top 1.0); he stands at z -1.35; party doors behind him on z -4.6; the coat rail is behind me at z 1.15
const FY = 1.5, HZ = -1.35, HY = 1.5, BRD: V = [0.42, 1.3, -0.98], CO: V = [-0.5, 1.2, 1.0], TK: V = [0.0, 1.27, -0.9];
const me = (t: number, d = 1.0, dx = 0.12, v = 46) => S(t, [dx, FY, -d], [dx * 0.4, FY, -d + 0.18], [0, FY - 0.07, 0], [0, FY - 0.05, 0], v, [0, FY, 0], 4);
const him = (t: number, d = 1.15, dx = 0.1, v = 46, y = HY) => S(t, [dx, y + 0.05, HZ + d], [dx * 0.4, y + 0.03, HZ + d - 0.2], [0, y - 0.07, HZ], [0, y - 0.05, HZ], v, [0, y, HZ], 5);
const low = (t: number, a: V, b: V, l: V, v = 46, c = 5, m = l) => S(t, a, b, l, m, v, l, c);
const shots = [
  low(0, [0.14, 1.62, 0.12], [0.04, 1.58, -0.08], [0, 1.42, -1.3], 52), low(COATS, [-0.32, 1.5, -0.12], [-0.22, 1.42, -0.28], [0, 1.24, -1.0], 48), him(HIS, 0.95, 0.12, 44),
  S(HIT, [0, HY, HZ + 0.95], [0, HY, HZ + 0.78], [0, HY - 0.06, HZ], [0, HY - 0.04, HZ], 46, [0, HY, HZ + 0.2], 6),
  low(T[1], [0.3, 1.4, -0.2], [0.36, 1.36, -0.32], [0.42, 1.27, -0.98], 48), low(WET, [0.36, 1.36, -0.5], [0.4, 1.32, -0.56], [0.36, 1.3, -0.98], 42, 6), low(ONE, [0.46, 1.28, -0.5], [0.5, 1.25, -0.6], [0.55, 1.2, -0.98], 42, 6),
  me(T[2], 0.95, 0.14), low(PARTY, [0.7, 1.75, -1.7], [0.45, 1.7, -2.1], [0, 1.72, -4.6], 58, 3), low(MUS, [0.2, 1.25, -2.9], [0.08, 1.2, -3.3], [0, 1.18, -4.6], 50, 4),
  him(T[3], 1.15, -0.16, 46), me(WHERE, 0.92, -0.12, 44), him(SAYS, 0.95, 0.1, 44), him(NEED, 0.72, -0.04, 40, 1.47),
  low(T[4], [0.45, 1.62, -0.4], [0.1, 1.55, -0.2], [-0.45, 1.35, 1.0], 58, 3), low(GIRL, [-0.15, 1.5, 0.0], [-0.2, 1.48, 0.18], [-0.3, 1.32, 1.0], 50, 5), low(SHAK, [-0.12, 1.45, 0.3], [-0.13, 1.44, 0.4], [-0.14, 1.32, 1.1], 46, 6), me(ATME, 0.92, 0.1, 44),
  low(T[5], [0.1, 1.5, -0.1], [-0.1, 1.45, 0.02], [-0.42, 1.25, 1.0], 52, 4), him(B_, 0.9, 0.12, 44),
  me(T[6], 0.92, -0.1, 44), low(TKT, [0.06, 1.36, -0.32], [0.02, 1.33, -0.44], [0, 1.3, -0.9], 46, 5),
  S(LUNGE, [0, 1.48, -0.02], [0, 1.48, -0.1], [0, 1.47, -1], [0, 1.49, -1], 64, [0, 1.5, -0.95], 4),
].sort((a, b) => a.t - b.t);
const cards = (t: number): Record<string, Card> => {
  const s = shotAt(shots, t), away = s.l[2] < s.a[2] - 0.05, br = 0.006 * Math.sin(t * 4), fin = t >= LUNGE, l = ease((t - LUNGE) / 0.12), face = inR(t, [HIT, T[1]]), party = inR(t, [PARTY, T[3]]);
  const sh = t >= SHAK - 0.1 && t < ATME ? Math.sin((t - SHAK) * 11) : 0, tk = t >= TKT && !fin;
  return {
    me: { show: !away && !inR(t, [T[4], ATME], [T[5], B_]), tex: t < T[3] ? "g_calm" : t < T[4] ? "g_look" : "g_stare", pos: [0.003 * Math.sin(t * 43), -0.12 + br * 0.6, 0], h: 1.74 },
    him: { show: away && !face && !fin && !party, tex: "k_stand", pos: [0.012 * Math.sin(t * 2.3), -0.1 + br + (t < HIT ? 0.014 * Math.abs(Math.sin(t * 7)) : 0), HZ], h: 2.24, roll: inR(t, [SAYS, T[4]]) ? 0.1 * ease((t - SAYS) / 1.2) : t < HIT ? 0.03 * Math.sin(t * 6) : 0.015 * Math.sin(t * 1.9) },
    face: { show: face, tex: t < HIT + 0.09 ? "face" : "faceo", pos: [0, 1.04, HZ + 0.05 + 0.22 * ease((t - HIT) / 0.1)], h: 1.22, roll: 0.07 * Math.sin(t * 9) * Math.exp(-(t - HIT) * 2) },
    coat: { show: !away, tex: "coat", pos: [CO[0], 0.52, CO[2]], h: 1.42, roll: 0.012 * Math.sin(t * 5) }, girl: { show: !away && t >= T[4], tex: sh > 0.25 ? "girlR" : sh < -0.25 ? "girlL" : "girl", pos: [-0.13 + 0.025 * sh - 0.16 * (1 - ease((t - GIRL) / 0.4)), -0.1, 1.12], h: 1.62 },
    hold: { show: tk, tex: "hand", pos: [0.0, TK[1] - 0.02, TK[2] - 0.03], h: 0.34, roll: Math.PI },
    grab: { show: fin, tex: "k_reach", pos: [0, -0.08 - 0.25 * (1 - l), HZ + 0.55 * l], h: 2.24, roll: 0.03 * Math.sin(t * 7) },
    take: { show: inR(t, [GIVE, B_]), tex: "hand", pos: [0.12 - 0.3 * ease((t - GIVE) / 1.2), 1.12, 0.62], h: 0.36, roll: -1.25 },
  };
};

const build = (_: Maps) => {
  const k = parts(), { root, box, soft, cyl, ball, sheet, floor, light, live, add } = k;
  const brass = pbr("#d6a043", 0.2, 0.65), wood = toon("#ffffff", painted("#7a3a24", 512, 512, 1.6, (g) => { g.strokeStyle = "rgba(30,8,8,.35)"; for (let y = 0; y < 512; y += 22) { g.lineWidth = rnd(1, 4); g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(170, y + 14, 340, y - 14, 512, y); g.stroke(); } })), steel = pbr("#b6c0c6", 0.28, 0.6);
  const pal = ["#e0287a", "#2ac0c8", "#f0b830", "#7a3ac0", "#5ab04a", "#f2ead2", "#3a6ad0"];
  floor([0, 0, -1.6], 5, 6.4, pbr("#ffffff", 0.35, 0.02, painted("#6a1a3a", 1024, 1024, 1.4, (g) => { g.strokeStyle = "#d6a043"; g.lineWidth = 7; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.save(); g.translate(x * 128 + 64, y * 128 + 64); g.rotate(Math.PI / 4); g.strokeRect(-34, -34, 68, 68); g.restore(); } })));
  sheet([0, 2.95, -1.6], 5, 6.4, toon("#2a1838")).rotation.x = Math.PI / 2;
  const wall = toon("#ffffff", painted("#4a2a7a", 1024, 512, 1.4, (g) => { g.fillStyle = "rgba(214,160,67,.55)"; for (let x = 20; x < 1024; x += 64) g.fillRect(x, 0, 7, 330); g.fillStyle = "#5a2418"; g.fillRect(0, 340, 1024, 172); g.fillStyle = "#d6a043"; g.fillRect(0, 332, 1024, 9); }));
  for (const s of [-1, 1]) sheet([s * 2.3, 1.48, -1.6], 6.4, 2.95, wall, -s * Math.PI / 2); sheet([0, 1.48, -4.7], 5, 2.95, wall); sheet([0, 1.48, 1.5], 5, 2.95, wall, Math.PI);
  // the party doors: round windows gone dark, banner, balloons, streamers, red under the doors
  const win = [-1, 1].map((s) => { soft([s * 0.52, 1.08, -4.64], [1.0, 2.14, 0.07], 0.02, toon("#c9304a")); const r = cyl([s * 0.52, 1.45, -4.59], 0.25, 0.04, brass); r.rotation.x = Math.PI / 2; const m = glow("#ffd890", 1); const g = cyl([s * 0.52, 1.45, -4.57], 0.2, 0.03, m); g.rotation.x = Math.PI / 2; box([s * 0.1, 1.05, -4.57], [0.035, 0.4, 0.04], brass); return m; });
  const pr = sheet([0.55, 1.42, -4.548], 0.3, 0.38, new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: tex(340, 420, (g) => { g.fillStyle = g.strokeStyle = "#a30f1c"; g.lineCap = "round"; g.beginPath(); g.ellipse(170, 230, 62, 66, 0, 0, 7); g.fill(); g.lineWidth = 34; for (const [x, y] of [[90, 90], [142, 54], [198, 56], [250, 96], [296, 200]]) { g.beginPath(); g.moveTo(170 + (x - 170) * 0.5, 210); g.lineTo(x, y); g.stroke(); } g.lineWidth = 12; for (const [x, h] of [[130, 110], [170, 150], [206, 90]]) { g.beginPath(); g.moveTo(x, 270); g.lineTo(x, 270 + h); g.stroke(); } }) })); void pr;
  sheet([0, 2.5, -4.6], 2.5, 0.42, new THREE.MeshBasicMaterial({ map: tex(1250, 210, (g) => { g.fillStyle = "#14102a"; g.fillRect(0, 0, 1250, 210); g.strokeStyle = "#f0b830"; g.lineWidth = 12; g.strokeRect(10, 10, 1230, 190); g.fillStyle = "#ffd860"; g.textAlign = "center"; g.font = "bold 122px Georgia"; g.fillText("HAPPY NEW YEAR", 625, 148, 1180); }) }));
  const bal = Array.from({ length: 12 }, (_, i) => { const s = i % 2 ? 1 : -1, p: V = [s * rnd(1.25, 1.95), rnd(1.5, 2.55), rnd(-4.4, -3.6)], g = new THREE.Group(); g.position.set(...p); root.add(g); const o = ball([0, 0, 0], 0.19, pbr(pal[i % 7], 0.12, 0.05), g); o.scale.y = 1.2; cyl([0, -0.55, 0], 0.004, 0.65, toon("#f2ead2"), g); return g; });
  for (let i = 0; i < 90; i++) { const o = box([rnd(-1.9, 1.9), 0.008, rnd(-4.4, -1.8)], [0.05, 0.004, 0.03], toon(pal[i % 7])); o.rotation.y = rnd(0, 3); o.castShadow = false; }
  const seep = floor([0, 0.014, -4.0], 1.7, 1.2, new THREE.MeshStandardMaterial({ color: "#a30f1c", roughness: 0.08, transparent: true, map: tex(256, 256, (g) => { g.fillStyle = "#fff"; g.beginPath(); g.ellipse(128, 60, 120, 66, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(90, 150, 30, 70, 0.2, 0, 7); g.fill(); g.beginPath(); g.ellipse(180, 120, 24, 60, -0.2, 0, 7); g.fill(); }) }));
  const disco = ball([0, 2.62, -2.9], 0.2, pbr("#dfe8f4", 0.08, 0.9)); cyl([0, 2.88, -2.9], 0.008, 0.16, steel); const spots = Array.from({ length: 14 }, (_, i) => { const h = halo(pal[i % 7], 1.6, 0.34, 0.5); root.add(h); return h; });
  // counter
  soft([0, 0.48, -0.8], [2.6, 0.96, 0.5], 0.02, wood); soft([0, 0.98, -0.8], [2.7, 0.05, 0.6], 0.02, pbr("#c98a4a", 0.18, 0.05)); box([0, 0.86, -0.54], [2.6, 0.03, 0.02], brass);
  // eleven coats heaped in front of him, collars and sleeves showing
  const heap = new THREE.Group(); root.add(heap); ["#2a6ab0", "#e0a030", "#3a8a5a", "#e87ab0", "#7a4ac0", "#c8342c", "#2ac0c8", "#f2ead2", "#5a3a24", "#8ab040", "#e0683a"].forEach((c, i) => { const m = toon("#ffffff", painted(c, 256, 128, 1.2)), y = 1.02 + i * 0.027, w = 0.6 - 0.013 * i; const o = soft([0.02 * Math.sin(i * 2.1), y, -0.97 + 0.012 * Math.cos(i * 3)], [w, 0.036, 0.24], 0.017, m, heap); o.rotation.y = 0.1 * Math.sin(i * 1.7); const s = i % 2 ? 1 : -1, a = add(new THREE.CapsuleGeometry(0.032, 0.13, 6, 12), m, [s * (w / 2 - 0.03), y - 0.06, -0.86], heap); a.rotation.set(0.25, 0, s * 0.12); if (i % 3 === 0) { const bt = ball([0.12 * s, y, -0.85], 0.011, brass, heap); void bt; } });
  // the ticket board: eleven wet red tickets, one empty hook
  soft([BRD[0], BRD[1] - 0.02, BRD[2] - 0.02], [0.52, 0.5, 0.03], 0.012, toon("#3a1c14")); const brd = live(980, 900, (g, t) => { g.fillStyle = "#1c3a34"; g.fillRect(0, 0, 980, 900); g.fillStyle = "#ffe9a8"; g.textAlign = "center"; g.font = "bold 88px Arial"; g.fillText("COATS COLLECTED", 490, 100, 900); for (let i = 0; i < 12; i++) { const x = 40 + (i % 4) * 230, y = 150 + Math.floor(i / 4) * 246; if (i < 11) { g.fillStyle = i % 2 ? "#f2e2b8" : "#ead4a0"; g.fillRect(x, y, 206, 216); g.fillStyle = "rgba(172,16,30,.88)"; for (let q = 0; q < 5; q++) { const a = Math.sin(i * 7.3 + q * 3.1), b = Math.cos(i * 3.7 + q * 5.3); g.beginPath(); g.arc(x + 103 + a * 66, y + 126 + b * 62, 16 + 9 * ((i + q) % 3), 0, 7); g.fill(); } g.fillRect(x + 40 + (i * 37) % 110, y + 160, 11, 56 + 14 * clamp((t - 2 - i * 0.2) / 6)); g.fillStyle = "#1c1420"; g.font = "bold 128px Arial"; g.fillText(String(i + 1), x + 103, y + 152); } else { g.setLineDash([18, 12]); g.lineWidth = 10; g.strokeStyle = Math.sin(t * 9) > -0.2 ? "#ffd84a" : "#8a7424"; g.strokeRect(x + 4, y + 4, 198, 208); g.setLineDash([]); g.fillStyle = Math.sin(t * 9) > -0.2 ? "#ffd84a" : "#8a7424"; g.font = "bold 150px Arial"; g.fillText("?", x + 103, y + 160); } } }, 0.92); sheet(BRD, 0.47, 0.43, brd.m);
  // ticket twelve
  const tg = new THREE.Group(); root.add(tg); sheet([0, 0, 0], 0.26, 0.2, new THREE.MeshBasicMaterial({ color: "#e8e8e8", map: tex(780, 600, (g) => { g.fillStyle = "#f2e2b8"; g.fillRect(0, 0, 780, 600); g.strokeStyle = "#a3121c"; g.lineWidth = 16; g.strokeRect(24, 24, 732, 552); g.fillStyle = "#a3121c"; g.textAlign = "center"; g.font = "bold 84px Arial"; g.fillText("CLOAKROOM", 390, 136); g.fillStyle = "#1c1420"; g.font = "bold 390px Arial"; g.fillText("12", 390, 480); g.fillStyle = "rgba(172,16,30,.9)"; for (const [x, y, r] of [[80, 520, 70], [150, 560, 40], [700, 90, 46], [720, 500, 58], [620, 560, 26]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } }) }), 0, tg);
  // the rail behind me: empty hangers, one coat
  cyl([0, 1.93, 1.0], 0.022, 3.6, steel).rotation.z = Math.PI / 2; for (const x of [-1.7, 1.7]) cyl([x, 0.97, 1.0], 0.025, 1.94, steel);
  const hang = [-1.45, -1.2, 0.35, 0.55, 0.78, 0.98, 1.2, 1.42].map((x) => { const g = new THREE.Group(); g.position.set(x, 1.93, 1.0); root.add(g); const h = add(new THREE.TorusGeometry(0.03, 0.006, 8, 20, 4.4), steel, [0, 0.0, 0], g); h.rotation.y = 0.8; for (const s of [-1, 1]) { const o = add(new THREE.CapsuleGeometry(0.011, 0.19, 6, 10), toon("#c98a4a"), [s * 0.09 * 0.8, -0.1, s * 0.06], g); o.rotation.set(s * 0.62, 0, s * 1.02); } return g; });
  sheet([0.9, 2.42, 1.47], 1.3, 0.36, new THREE.MeshBasicMaterial({ map: tex(910, 252, (g) => { g.fillStyle = "#f0b830"; g.fillRect(0, 0, 910, 252); g.fillStyle = "#2a1838"; g.textAlign = "center"; g.font = "bold 128px Georgia"; g.fillText("CLOAKROOM", 455, 170, 850); }) }), Math.PI);
  const hemi = light(new THREE.HemisphereLight("#ffd8f0", "#3a2a5a", 0.9), [0, 5, 0]), l1 = light(new THREE.PointLight("#ffdca0", 4.5, 6, 1.1), [0.4, 2.5, -0.3]), l2 = light(new THREE.PointLight("#ff7ac0", 5, 6, 1.1), [0, 2.4, -3.2]), l3 = light(new THREE.PointLight("#5ad8ff", 2.4, 4, 1.2), [-1.6, 1.9, -1.6]), key = light(new THREE.PointLight("#fff0dc", 1.3, 3, 1.4), [0, 1.4, 0]);
  return { root, update: (t: number) => {
    const s = shotAt(shots, t), fin = t >= LUNGE, away = s.l[2] < s.a[2] - 0.05; brd.redraw(t); heap.visible = !fin; heap.position.set(0.006 * Math.sin(t * 8), t < HIT ? 0.012 * Math.abs(Math.sin(t * 7)) : inR(t, [T[3], T[4]], [B_, T[6]], [TKT, LUNGE]) ? -0.12 : 0, 0); heap.visible = away && !fin && !inR(t, [HIT, T[1]], [TKT, LUNGE]);
    tg.visible = inR(t, [TKT, LUNGE]); tg.position.set(TK[0], TK[1] + 0.02 + 0.004 * Math.sin(t * 9), TK[2]); tg.rotation.z = -0.06 + 0.02 * Math.sin(t * 6);
    disco.rotation.y = t * 0.8; spots.forEach((h, i) => { const a = i * 0.9 + t * 0.5, w = i % 2 ? 1 : -1; h.position.set(w * 2.2 * Math.abs(Math.cos(a)), 1.2 + 1.2 * Math.abs(Math.sin(i * 2.3)), -4.4 + ((i * 0.53 + t * 0.35) % 3)); }); bal.forEach((g, i) => { g.rotation.z = 0.07 * Math.sin(t * 1.2 + i); }); hang.forEach((g, i) => { g.rotation.x = 0.08 * Math.sin(t * 2.2 + i); });
    const off = t >= MUS ? 0.12 : 1; win.forEach((m, i) => { const f = off < 1 ? (Math.sin(t * 27 + i * 2) > 0.86 ? 0.5 : 0.06) : 1; m.color.set(off < 1 ? "#ff3a2a" : "#ffd890").multiplyScalar(f); }); seep.scale.set(0.6 + 0.5 * clamp((t - PARTY) / 4), 0.3 + 0.9 * clamp((t - PARTY) / 4), 1);
    const fl = Math.sin(t * 23) > 0.93 || inR(t, [HIT, HIT + 0.1], [MUS, MUS + 0.12], [NEED, NEED + 0.12]) ? 0.35 : 1, dk = t >= MUS ? 0.78 : 1; l1.intensity = 4.4 * fl; l2.intensity = 5 * fl * dk; hemi.intensity = 0.85 * dk; l3.intensity = 2.4; key.position.set(s.a[0] + 0.15, s.a[1] + 0.2, s.a[2]); key.intensity = fin || inR(t, [HIT, T[1]]) ? 1.8 : 1.1;
  } };
};
const cfg: Cfg = { dir: "coat1", names: ["k_stand", "k_reach", "face", "faceo", "hand", "coat", "girl", "girlL", "girlR", ...["look", "blink", "side", "stare", "sideL", "calm"].map((n) => `g_${n}`)], frames: COAT_FRAMES, shots, cards, build, dim: /^$/, hit: HIT, kick: LUNGE, bg: "#140c24", grade: { sat: [1.04, 1.02, 1.05] }, sway: () => 0.004, dust: "#ffe0a0" };
export const CoatShort: React.FC = () => <CardShort cfg={cfg} />;
