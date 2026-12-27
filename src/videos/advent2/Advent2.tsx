// Remake (27 Dec, told properly: the rule is broken and lets it out). "Door Twenty-Six": your advent calendar keeps opening doors after Christmas (@hideorscream, 28 Dec). Shared engine: ../kit/Stage
import React from "react";
import * as THREE from "three";
import { CardShort, Card, Cfg, S, V, ease, glow, halo, painted, pbr, rnd, tex, toon } from "../kit/Stage";
import { mk, planks, words } from "../kit/build";
import lines from "./lines.json";

const T = lines.map((l) => l.start), E = lines.map((l) => l.end), at = words(lines);
export const ADVENT2_FRAMES = Math.round((lines[lines.length - 1].end + 0.9) * 30);
// beats shared with advent2/make.py
const HIT = E[0] + 0.03, CUT1 = T[0] + 0.5, CUT2 = T[0] + 1.2, RULE = T[1] + 0.3, CLAW = at(1, "door") - 0.05, SEE = at(2, "that's") - 0.05, REAL = at(2, "right") - 0.05, BY = at(3, "something's") - 0.05, D28 = at(4, "but") - 0.05, YOU2 = at(4, "you", 1) - 0.05, SLAM = at(5, "slam") - 0.05, SHOCK = at(5, "shut") + 0.2, LOOK = at(6, "you") - 0.05, BLINK = at(6, "with") - 0.05, D29 = at(7, "last") - 0.05, FACE = at(7, "face") - 0.2, INS = at(7, "from") - 0.05, REV = E[7] + 0.05, GRIN = REV + 0.35, SCREAM = at(8, "or") - 0.05, CLIMB = SCREAM + 0.55, LUNGE = E[8] + 0.05;
// you kneel behind the sofa (z 1, eyes 1.2); your hands and the sofa's back at z 0.35; the tree at z -2; the calendar is held at z 0.3
const TZ = -2.0, TX = 0.12, EYE: V = [TX, 1.32, TZ], D: V = [0, 1.27, 0.3], ME: V = [0, 0.95, 0.55];
const shots = [
  S(0, [0.06, 1.24, 1.02], [0.0, 1.22, 0.84], [0.01, 1.24, 0.3], [0.01, 1.23, 0.3], 48, D, 5),
  S(CUT1, [0.1, 1.3, 1.62], [0.03, 1.26, 1.42], [0, 1.18, 0.3], [0, 1.16, 0.3], 50, D, 4),
  S(CUT2, [0.02, 1.28, 0.86], [0.01, 1.28, 0.62], [0.01, 1.28, 0.3], [0.01, 1.28, 0.3], 46, D, 5),
  S(HIT, [TX, 1.25, 0.25], [TX, 1.22, 0.02], [TX, 1.14, TZ], [TX, 1.12, TZ], 52, [TX, 1.3, -1.5], 5),
  S(RULE, [0, 1.3, 1.6], [0, 1.36, 1.2], [0, 1.29, 0.3], [0, 1.31, 0.3], 50, D, 5),
  S(CLAW, [-0.16, 1.2, 0.98], [-0.08, 1.2, 0.76], [0.01, 1.2, 0.3], [0.01, 1.2, 0.3], 50, D, 7),
  S(T[2], [0.05, 1.26, 1.1], [0.03, 1.25, 0.9], [0.01, 1.2, 0.3], [0.01, 1.22, 0.3], 48, D, 5),
  S(SEE, [0.04, 1.27, 0.88], [0.03, 1.29, 0.7], [0.04, 1.26, 0.3], [0.06, 1.28, 0.3], 46, D, 5),
  S(REAL, [-0.25, 1.4, 0.7], [-0.1, 1.38, 0.3], [TX - 0.1, 1.1, TZ], [TX, 1.1, TZ], 56, EYE, 2),
  S(T[3], [-0.03, 1.27, 1.08], [0.02, 1.26, 0.9], [0.01, 1.2, 0.3], [0.01, 1.22, 0.3], 48, D, 5),
  S(BY, [0.08, 1.28, 0.84], [0.08, 1.31, 0.6], [0.05, 1.25, 0.3], [0.075, 1.31, 0.3], 44, D, 5),
  S(T[4], [0.2, 1.3, -1.75], [0.12, 1.25, -1.35], [0, 0.9, 0.5], [0, 0.92, 0.5], 46, ME, 4),
  S(D28, [0.05, 1.27, 1.1], [0.03, 1.26, 0.92], [0.01, 1.2, 0.3], [0.01, 1.22, 0.3], 48, D, 5),
  S(YOU2, [0.0, 1.28, 0.86], [-0.02, 1.27, 0.66], [-0.02, 1.25, 0.3], [-0.05, 1.25, 0.3], 44, D, 5),
  S(T[5], [0.08, 1.33, 0.66], [0.08, 1.35, 0.5], [0.07, 1.33, 0.3], [0.075, 1.35, 0.3], 44, D, 6),
  S(at(5, "so") - 0.05, [0.05, 1.27, 1.4], [0.02, 1.26, 1.2], [0.01, 1.2, 0.3], [0.01, 1.2, 0.3], 48, D, 5),
  S(SHOCK, [TX, 1.12, -0.95], [TX * 0.5, 1.1, -0.62], [0, 0.98, 0.55], [0, 0.98, 0.55], 44, ME, 4),
  S(T[6], [0.05, 1.27, 1.08], [0.05, 1.28, 0.82], [0.03, 1.2, 0.3], [0.05, 1.26, 0.3], 48, D, 5),
  S(LOOK, [0, 1.3, 1.0], [0, 1.34, 0.8], [0.02, 1.0, -1], [TX * 0.8, 1.14, -2], 54, EYE, 2),
  S(BLINK, [TX, 1.36, -0.5], [TX, 1.34, -1.05], EYE, EYE, 44, EYE, 7),
  S(T[7], [-0.01, 1.27, 1.1], [0.01, 1.26, 0.92], [0.01, 1.2, 0.3], [0.01, 1.22, 0.3], 48, D, 5),
  S(FACE, [0.02, 1.29, 0.82], [0.02, 1.3, 0.62], [0.02, 1.25, 0.3], [0.02, 1.27, 0.3], 46, D, 5),
  S(INS, [TX, 1.14, -1.15], [TX * 0.5, 1.1, -0.75], [0, 0.98, 0.55], [0, 0.98, 0.55], 44, ME, 4),
  S(REV, [TX, 1.3, 0.0], [TX, 1.28, -0.3], [TX, 1.15, TZ], [TX, 1.15, TZ], 54, [TX, 1.2, -1.6], 4),
  S(T[8], [TX - 0.1, 1.3, -0.6], [TX - 0.05, 1.3, -0.85], [TX, 1.24, -1.6], [TX, 1.24, -1.6], 48, [TX, 1.25, -1.5], 6),
  S(SCREAM, [0.1, 1.1, -1.0], [0.05, 1.08, -0.7], [0, 0.95, 0.55], [0, 0.95, 0.55], 44, ME, 4),
  S(CLIMB, [TX, 1.25, 0.95], [TX, 1.22, 0.75], [TX, 1.26, -1.4], [TX, 1.36, -1.4], 56, [TX, 1.2, -0.8], 3),
];
const cards = (t: number): Record<string, Card> => {
  const b = (a: number, z: number) => t >= a && t < z, sh = Math.sin(t * 31), open = (n: number, a: number) => `d${n}_${t < a + 0.12 ? 0 : t < a + 0.24 ? 1 : 2}`;
  const hook = b(HIT, RULE), back = b(T[4], D28) || b(SHOCK, T[6]) || b(INS, REV) || b(SCREAM, CLIMB), out = hook || (t >= REV && !back), cl = ease((t - CLIMB) / 0.9), lg = ease((t - LUNGE) / 0.22), up = hook ? 1 : ease((t - REV) / 0.5);
  const dc = t < CUT1 || b(CUT2, HIT) || b(CLAW, REAL) || b(T[3], T[4]) || b(D28, SHOCK) || b(T[6], LOOK) || b(T[7], INS), cal = b(CUT1, CUT2) || b(RULE, CLAW), g = (a: number) => t < a + 0.12 ? 0 : t < a + 0.24 ? 1 : 2;
  const bl = t >= BLINK + 0.3 && t < T[7] ? (t < BLINK + 0.42 ? "t_half" : "t_eyes") : "t_tree";
  const fz = hook ? -1.45 + 0.35 * ease((t - HIT) / 0.3) : TZ + 0.35 * up + 0.75 * cl + 0.45 * lg, fh = hook ? 1.25 : 1.05 + 0.15 * up + 0.12 * cl;
  return {
    tree: { show: !back && !dc, tex: bl, pos: [TX, 0, TZ], h: 2.25, roll: 0.006 * Math.sin(t * 1.7) + (t > REV - 0.1 ? 0.02 * Math.sin(t * 24) * (1 - cl) : 0) },
    door: { show: dc, tex: t < CUT1 || b(CLAW, T[2]) ? "reach" : t < HIT ? "eye" : t < T[3] ? open(26, T[2] - 0.05) : t < T[4] ? `b27_${g(T[3] - 0.02)}` : t < SLAM + 0.2 ? `b28_${g(D28 - 0.02)}` : t < SHOCK ? `b28_${t < SLAM + 0.3 ? 1 : 0}` : t < T[7] ? (g(T[6] + 0.05) < 2 ? `b28_${g(T[6] + 0.05)}` : "g28_2") : open(29, D29), pos: [0.004 * sh, 0.63 + 0.003 * Math.sin(t * 19), 0.3], h: 1.056, roll: 0.012 * Math.sin(t * 2.3) },
    cal: { show: cal, tex: t < HIT ? "cal1" : "back", pos: [0.003 * sh + (t < CUT2 ? 0.012 * Math.sin(t * 47) : 0), 0.85, 0.3], h: 0.8, roll: 0.01 * Math.sin(t * 2.1) + (t < CUT2 ? 0.03 * Math.sin(t * 38) : 0) },
    hold: { show: b(LOOK, BLINK) || t >= CLIMB, tex: "y_hold", pos: [t >= CLIMB ? TX : 0, 0.68 + 0.003 * Math.sin(t * 27), 0.35], h: 0.5 },
    me: { show: back, tex: t < D28 ? "you_look" : "you", pos: [0.004 * sh, -0.3 + (t < D28 ? -0.05 * Math.sin(t * 2) : 0) + (t >= SCREAM ? 0.1 * ease((t - SCREAM) / 0.3) : 0), 0.6], h: 1.62 },
    slam: { show: b(at(5, "so") - 0.05, SHOCK), tex: "slam", pos: [0.3 - 0.34 * ease((t - SLAM) / 0.28) , 0.5 + 0.12 * ease((t - at(5, "so")) / 0.4), 0.42], h: 0.75, roll: 0.02 * Math.sin(t * 11) },
    sofa: { show: back, tex: "sofa", pos: [0, 0, 0.35], h: 0.82 },
fr: { show: back, tex: "fr", pos: t < D28 ? [0.07, 0.52, -0.3] : [0.06, 0.71, 0], h: t < D28 ? 1.06 : 0.66, roll: 0.012 * Math.sin(t * 1.5) },
    face: { show: out, tex: hook || t >= LUNGE - 0.05 ? "e_open" : t < GRIN ? "e_shut" : "e_grin", pos: [TX + 0.006 * Math.sin(t * 21), 1.32 - 0.618 * fh - 0.12 * cl, fz], h: fh * (1 + 0.12 * lg), roll: 0.045 * Math.sin(t * 1.6) },
    p1: { show: out, tex: "pawr", pos: [TX - 0.24 - 0.07 * up + 0.05 * cl + 0.01 * Math.sin(t * 2.2), hook ? 0.1 : -0.35 + 0.5 * up - 0.1 * cl, fz + 0.12 + 0.35 * cl], h: 1.35, roll: 0.16 - 0.12 * up + 0.03 * Math.sin(t * 2.7) },
    p2: { show: out, tex: "paw", pos: [TX + 0.24 + 0.07 * up - 0.05 * cl + 0.01 * Math.sin(t * 1.9), hook ? 0.16 : -0.35 + 0.46 * up - 0.06 * cl, fz + 0.12 + 0.35 * cl], h: 1.35, roll: -0.16 + 0.12 * up + 0.03 * Math.sin(t * 2.4 + 1) },
  };
};

const build = () => {
  const root = new THREE.Group(), { add, box, soft, cyl, ball, sheet, light, group } = mk(root);
  // --- room: red striped paper, white dado, boards, rug
  const paper = toon("#ffffff", painted("#b0483c", 512, 512, 1, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = "rgba(255,190,140,.22)"; g.fillRect(i * 64, 0, 28, 512); g.fillStyle = "rgba(255,215,140,.35)"; for (let y = 20; y < 512; y += 64) { g.beginPath(); g.arc(i * 64 + 46, y + (i % 2) * 32, 5, 0, 7); g.fill(); } } }, 2, 1)), trim = toon("#efe2cc"), wood = planks("#8a5638", 7, 2, 2), gold = pbr("#e2ab3e", 0.3, 0.6);
  box([0, -0.05, -0.5], [4.4, 0.1, 5.2], toon("#ffffff", wood)).castShadow = false; box([0, 2.65, -0.5], [4.4, 0.1, 5.2], toon("#d9b8a0")).castShadow = false;
  for (const [z, ry] of [[-2.9, 0], [1.95, Math.PI]] as const) { sheet([0, 1.3, z], 4.4, 2.7, paper, ry); soft([0, 0.42, z + (ry ? -0.03 : 0.03)], [4.4, 0.84, 0.05], 0.01, trim); soft([0, 0.86, z + (ry ? -0.05 : 0.05)], [4.4, 0.05, 0.09], 0.01, trim); }
  for (const s of [-1, 1]) { sheet([s * 2.0, 1.3, -0.5], 5.2, 2.7, paper, -s * Math.PI / 2); soft([s * 1.97, 0.42, -0.5], [0.05, 0.84, 5.2], 0.01, trim); }
  const rug = cyl([0.1, 0.012, -1.4], 1.25, 0.02, toon("#ffffff", painted("#2f6f78", 512, 512, 1.6, (g) => { g.strokeStyle = "rgba(245,220,170,.8)"; for (const r of [235, 190, 90]) { g.lineWidth = 12; g.beginPath(); g.arc(256, 256, r, 0, 7); g.stroke(); } }))); rug.castShadow = false;
  // --- window with snow falling
  const sky = sheet([-1.05, 1.55, -2.86], 0.8, 1.05, new THREE.MeshBasicMaterial({ fog: false, map: tex(256, 336, (g) => { const q = g.createLinearGradient(0, 0, 0, 336); q.addColorStop(0, "#14285e"); q.addColorStop(1, "#5a86c2"); g.fillStyle = q; g.fillRect(0, 0, 256, 336); g.fillStyle = "#e8f0ff"; g.beginPath(); g.ellipse(128, 345, 190, 56, 0, 0, 7); g.fill(); }) })); void sky;
  const flakes = Array.from({ length: 26 }, () => { const o = ball([-1.05, 1.5, -2.84], rnd(0.008, 0.016), glow("#ffffff", 1)); o.castShadow = false; o.userData = { x: rnd(-0.37, 0.37), y: rnd(0, 1), v: rnd(0.12, 0.25) }; return o; });
  for (const s of [-1, 1]) soft([-1.05 + s * 0.43, 1.55, -2.82], [0.08, 1.2, 0.08], 0.015, trim); for (const y of [1.0, 1.55, 2.1]) soft([-1.05, y, -2.82], [0.9, y === 1.55 ? 0.045 : 0.08, y === 1.0 ? 0.16 : 0.07], 0.015, trim); soft([-1.05, 1.55, -2.82], [0.045, 1.1, 0.06], 0.01, trim);
  for (const s of [-1, 1]) { const c = sheet([-1.05 + s * 0.58, 1.45, -2.76], 0.36, 1.6, toon("#ffffff", painted("#2c6a4a", 256, 512, 1.4, (g) => { for (let i = 0; i < 6; i++) { g.fillStyle = "rgba(4,20,16,.45)"; g.fillRect(i * 44, 0, 16, 512); } }))); c.castShadow = true; }
  // --- presents, picture, side table with a lamp, a door on the far side
  for (const [x, z, w, h, c, r, y] of [[-0.55, -1.75, 0.38, 0.3, "#3f8fd0", 0.3, 0], [-0.3, -1.45, 0.26, 0.2, "#e58fa8", -0.4, 0], [0.8, -1.6, 0.42, 0.24, "#3f9a5f", 0.2, 0], [0.76, -1.62, 0.26, 0.2, "#e8d9b8", -0.2, 0.24]] as const) { const g = group([x, y, z]); g.rotation.y = r; soft([0, h / 2, 0], [w, h, w * 0.85], 0.015, toon("#ffffff", painted(c, 256, 256, 1.2)), g); soft([0, h / 2, 0], [w + 0.01, h + 0.01, 0.05], 0.005, gold, g); soft([0, h / 2, 0], [0.05, h + 0.012, w * 0.86], 0.005, gold, g); for (const s of [-1, 1]) { const o = add(new THREE.TorusGeometry(0.045, 0.014, 8, 20), gold, [s * 0.045, h + 0.035, 0], g); o.rotation.z = s * 0.5; } }
  soft([1.25, 1.65, -2.85], [0.62, 0.5, 0.05], 0.015, gold); sheet([1.25, 1.65, -2.815], 0.5, 0.38, new THREE.MeshLambertMaterial({ map: painted("#7fa6b8", 256, 200, 1, (g) => { g.fillStyle = "#4f7a56"; g.fillRect(0, 120, 256, 80); g.fillStyle = "#e8d9b8"; g.fillRect(90, 80, 70, 60); g.fillStyle = "#a8443a"; g.beginPath(); g.moveTo(80, 82); g.lineTo(125, 46); g.lineTo(170, 82); g.fill(); }) }));
  soft([1.5, 0.5, -2.45], [0.5, 0.05, 0.4], 0.015, toon("#ffffff", wood)); for (const s of [-1, 1]) cyl([1.5 + s * 0.2, 0.25, -2.45], 0.025, 0.5, toon("#5a3826")); cyl([1.5, 0.68, -2.45], 0.05, 0.3, gold, root, 0.03); const shade = cyl([1.5, 0.95, -2.45], 0.19, 0.26, glow("#ffd9a0", 1.0), root, 0.12); void shade; const lh = halo("#ffc27a", 1, 1.6, 0.4); lh.position.set(1.5, 0.95, -2.35); root.add(lh);
  soft([-0.95, 1.05, 1.92], [0.95, 2.1, 0.05], 0.01, trim); soft([-0.95, 1.03, 1.89], [0.8, 2.0, 0.05], 0.01, toon("#ffffff", painted("#5a3a4a", 256, 512, 1.4, (g) => { g.strokeStyle = "rgba(20,8,20,.7)"; g.lineWidth = 8; for (const y of [40, 280]) g.strokeRect(40, y, 176, 190); }))); ball([-0.65, 1.0, 1.84], 0.035, gold);
  // --- fairy lights looped along the wall
  const bulbs = Array.from({ length: 19 }, (_, i) => { const x = -1.95 + i * 0.217, y = 2.36 - 0.1 * Math.abs(Math.sin(i * 0.78)), c = ["#ffd27a", "#ff7a6a", "#8fd0ff", "#ff9fc0"][i % 4], o = ball([x, y, -2.8], 0.026, glow(c, 1.3)), h = halo(c, 1, 0.26, 0.5); o.castShadow = false; h.position.set(x, y, -2.78); root.add(h); return { o, h }; });
  const hemi = light(new THREE.HemisphereLight("#ffe6cc", "#4a3a68", 0.6), [0, 6, 0]), lamp = light(new THREE.PointLight("#ffc080", 5, 5, 1.1), [1.4, 1.3, -2.1]), treeL = light(new THREE.PointLight("#ffd9a0", 4, 4, 1.1), [TX, 1.5, -1.1]), me = light(new THREE.PointLight("#cfe0ff", 2.4, 3, 1.2), [0.2, 1.7, 1.1]), front = light(new THREE.PointLight("#bfe6c8", 0, 4, 1.1), [0, 1.4, -0.9]);
  return { root, update: (t: number) => {
    const inn = t < HIT, dark = (t >= HIT && t < RULE) || t >= REV - 0.05, off = t >= BLINK - 0.1 && t < T[7] && Math.sin(t * 33) > 0.2, rev = (t >= T[4] && t < D28) || (t >= SHOCK && t < T[6]) || (t >= INS && t < REV) || (t >= SCREAM && t < CLIMB);
    hemi.intensity = dark ? 0.42 : 0.62; lamp.intensity = dark ? 1.4 : 4.6; treeL.intensity = t >= CLIMB ? 0 : dark ? 3.2 : off ? 2 : 3.6; me.intensity = inn ? 2.8 : 2.4; front.position.set(0, 1.4, t >= CLIMB ? 0.75 : -0.9); front.intensity = rev ? 5.5 : t >= CLIMB ? 4.5 : t >= HIT && t < RULE ? 2 : 0;
    bulbs.forEach(({ o, h }, i) => { const on = !dark && !off && Math.sin(t * 2.2 + i * 1.7) > -0.75; o.visible = on || !dark; h.visible = on; });
    flakes.forEach((o) => { const q = o.userData, y = (q.y + 10 - t * q.v) % 1; o.position.set(-1.05 + q.x + 0.02 * Math.sin(t + q.y * 9), 1.05 + y, -2.84); });
  } };
};
const cfg: Cfg = { dir: "advent1", names: ["t_tree", "t_half", "t_eyes", "e_shut", "e_grin", "e_open", "paw", "pawr", "sofa", "cal1", "cal3", "back", ...[26, 27, 28, 29].flatMap((n) => [0, 1, 2].map((a) => `d${n}_${a}`)), ...["b27", "b28"].flatMap((n) => [0, 1, 2].map((a) => `${n}_${a}`)), "g28_2", "slam", "reach", "eye", "you", "you_look", "fr", "y_hold"], frames: ADVENT2_FRAMES, shots, cards, build, dim: /none/, hit: HIT, kick: LUNGE, bg: "#0c0a16", rim: ["#6b3510", "#1b3d78"], grade: { ky: [0, 0.09, 0.26, 0.56, 0.83, 0.95, 1], sat: [1.0, 1.14, 1.12] }, sway: () => 0.003, dust: "#ffe9c4" };
export const Advent2Short: React.FC = () => <CardShort cfg={cfg} />;
