// THE WHISTLER, El Silbon (@hideorscream, 29 Dec, folklore of Venezuela): a farmhouse room with an open door and window; outside a fence, dry grass, palms and a moon
import React from "react";
import * as THREE from "three";
import { CardShort, Card, Cfg, S, V, NOINK, ease, rnd, tex, toon, painted, glow, halo, Maps } from "../kit/Stage";
import { mk, planks, words } from "../kit/build";
import { ThreatCard } from "../kit/ThreatCard";
import lines from "./lines.json";

const T = lines.map((l) => l.start), E = lines.map((l) => l.end), at = words(lines);
export const SILBON1_FRAMES = Math.round((lines[lines.length - 1].end + 0.9) * 30);
// beats shared with silbon1/make.py
const NEAR = at(0, "threat") - 0.05, HIT = at(0, "nine") + 0.04, NEARER = at(1, "quieter") - 0.05, BAD = T[2], FAR = at(2, "they") - 0.05, WHO = at(1, "and") - 0.05, QUIET = at(2, "quiet") - 0.05, DOGS = at(3, "but") - 0.05, LOUD = at(4, "and") - 0.05, LEAVE = at(4, "gets") - 0.05, STOP = at(5, "and") - 0.05, SHUT = E[5] - 0.1, DROP = at(6, "drops") - 0.05, SACK = at(6, "it's") - 0.05, WAKE = at(7, "and") - 0.05, HIDE = at(7, "hide") - 0.05, SHORT = at(7, "he's") - 0.05, SCREAM = at(8, "or") - 0.05, LUNGE = E[8] + 0.05;
const b = (t: number, a: number, z: number) => t >= a && t < z, WX = -1.35;
const shots = [
  S(0, [0.12, 1.5, 0.1], [0.06, 1.5, -0.5], [0, 1.3, -6], [0, 1.35, -6], 46, [0, 1.6, -7], 3),
  S(NEAR, [-0.08, 1.5, -0.9], [-0.04, 1.55, -1.3], [0, 1.6, -5], [0, 1.68, -5], 42, [0, 1.7, -5], 4),
  S(HIT, [0, 1.5, -1.25], [0, 1.52, -1.5], [0, 1.62, -3], [0, 1.64, -3], 50, [0, 1.6, -2.9], 6),
  S(T[1], [-0.75, 1.35, -3.6], [-0.5, 1.35, -3.3], [0.15, 1.0, -1.2], [0.15, 1.05, -1.2], 50, [0, 1.2, -1.2], 3),
  S(WHO, [0.3, 1.5, -2.2], [0.15, 1.5, -2.7], [0, 1.45, -6], [0, 1.5, -6], 40, [0, 1.5, -6], 3),
  S(NEARER, [WX + 0.12, 1.5, -1.0], [WX + 0.06, 1.52, -1.4], [WX, 1.5, -3.3], [WX, 1.52, -3.3], 46, [WX, 1.5, -3.3], 6),
  S(BAD, [0.05, 1.42, -2.6], [0.03, 1.44, -2.3], [0, 1.42, -1.2], [0, 1.44, -1.2], 38, [0, 1.4, -1.2], 6),
  S(FAR, [0.2, 1.45, -0.6], [0.14, 1.45, -1.2], [0.15, 1.7, -14], [0.15, 1.7, -14], 40, [0, 1.5, -14], 2),
  S(QUIET, [WX + 0.4, 1.5, -1.0], [WX + 0.16, 1.52, -1.6], [WX, 1.5, -3.3], [WX, 1.52, -3.3], 44, [WX, 1.5, -3.3], 7),
  S(T[3], [0.45, 1.75, -3.2], [0.5, 1.72, -3.55], [0.42, 1.72, -5], [0.45, 1.68, -5], 44, [0.4, 1.7, -5], 6),
  S(DOGS, [0.4, 0.75, -4.0], [0.36, 0.76, -3.75], [0.32, 0.72, -2.8], [0.32, 0.74, -2.8], 46, [0.32, 0.7, -2.8], 5),
  S(T[4], [0.1, 0.8, -4.4], [0.18, 0.82, -4.05], [0.2, 0.85, -2.8], [0.24, 0.85, -2.8], 48, [0.3, 0.7, -2.8], 4),
  S(LOUD, [-0.1, 1.4, -0.4], [-0.05, 1.42, -0.9], [0.1, 1.3, -10], [0.1, 1.35, -10], 38, [0, 1.4, -10], 2),
  S(LEAVE, [0.3, 1.35, -2.9], [0.24, 1.36, -2.65], [0.02, 1.3, -1.2], [0.02, 1.32, -1.2], 44, [0, 1.3, -1.2], 5),
  S(T[5], [0.55, 0.75, -0.9], [0.5, 0.6, -1.25], [0.3, 0.3, -2.5], [0.3, 0.28, -2.5], 46, [0.3, 0.3, -2.5], 5),
  S(STOP, [WX + 0.25, 1.5, -1.3], [WX + 0.05, 1.5, -1.9], [WX, 1.5, -3.3], [WX, 1.5, -3.3], 44, [WX, 1.5, -3.3], 7),
  S(SHUT + 0.45, [0.12, 1.35, 1.0], [0.1, 1.36, 0.7], [0.06, 1.05, -1.2], [0.06, 1.05, -1.2], 58, [-0.2, 1.3, -0.6], 3),
  S(SACK, [0.7, 0.75, -0.6], [0.62, 0.7, -0.95], [0.45, 0.5, -2.0], [0.45, 0.62, -2.0], 48, [0.45, 0.5, -2.0], 5),
  S(T[7], [0.05, 1.4, -2.6], [0.03, 1.42, -2.35], [0, 1.4, -1.2], [0, 1.4, -1.2], 40, [0, 1.4, -1.2], 6),
  S(WAKE, [0.5, 0.55, -1.3], [0.42, 0.45, -1.55], [0.3, 0.3, -2.5], [0.24, 0.3, -2.5], 42, [0.3, 0.3, -2.5], 6),
  S(HIDE, [0.35, 0.75, -0.7], [0.45, 0.62, -0.95], [0.4, 0.28, -2.0], [0.45, 0.28, -2.0], 48, [0.4, 0.3, -2.0], 5),
  S(SHORT, [0.35, 1.2, -0.2], [0.3, 1.3, -0.65], [0.25, 1.5, -2.3], [0.22, 1.7, -2.3], 50, [0.2, 1.6, -2.3], 5),
  S(T[8], [-0.05, 1.4, -2.55], [-0.03, 1.42, -2.35], [0, 1.4, -1.2], [0, 1.4, -1.2], 38, [0, 1.4, -1.2], 6),
  S(SCREAM, [0, 1.5, -1.0], [0, 1.52, -1.35], [0, 1.6, -2.8], [0, 1.62, -2.8], 48, [0, 1.6, -2.7], 6),
];
const cards = (t: number): Record<string, Card> => {
  const br = 0.006 * Math.sin(t * 2.2), shake = 0.005 * Math.sin(t * 41), hl = ease((t - HIT + 0.03) / 0.16), lg = ease((t - LUNGE + 0.03) / 0.2);
  const walk = (a: number) => 0.05 * Math.abs(Math.sin((t - a) * 5));
  // the Whistler, whole
  let w: Card = { show: false, tex: "w_carry", pos: [0, 0, -7], h: 2.55, roll: 0.012 * Math.sin(t * 1.7) };
  if (t < NEAR) w = { ...w, show: true, pos: [0, 0, -7 + 0.15 * t] };
  else if (t < HIT) w = { ...w, show: true, pos: [0, 0, -5] };
  else if (b(t, WHO, NEARER)) w = { ...w, show: true, pos: [0, walk(WHO), -6.4 + 0.5 * (t - WHO)] };
  else if (b(t, FAR, QUIET)) w = { ...w, show: true, pos: [0.15, 0, -14] };
  else if (b(t, T[3], DOGS)) w = { ...w, show: true, pos: [0, 0, -5] };
  else if (b(t, LOUD, LEAVE)) w = { ...w, show: true, pos: [0.1, walk(LOUD), -8 - 3 * (t - LOUD)], roll: 0.04 * Math.sin((t - LOUD) * 5) };
  else if (b(t, SACK, T[7])) w = { ...w, show: true, tex: "w_low", pos: [0.1, 0, -2.6] };
  else if (b(t, HIDE, SHORT)) w = { ...w, show: false };
  else if (b(t, SHORT, T[8])) w = { ...w, show: true, tex: "w_reach", h: 2.35, pos: [0.15, br, -2.3] };
  // his face
  let f: Card = { show: false, tex: "f_whistle", pos: [WX, 0.72 + br, -3.3], h: 1.3, roll: 0.02 * Math.sin(t * 1.9) };
  if (b(t, NEARER, BAD) || b(t, QUIET, T[3])) f = { ...f, show: true };
  else if (b(t, HIT, T[1])) f = { ...f, show: true, tex: "f_grin", h: 0.95, pos: [0, 1.37, -3.2 + 0.4 * hl], roll: 0.012 * Math.sin(t * 34) };
  else if (b(t, STOP, SHUT + 0.45)) f = { ...f, show: true, tex: t < SHUT ? "f_whistle" : "f_shut" };
  else if (t >= SCREAM) f = { ...f, show: true, tex: "f_grin", pos: [0, 0.84 + br, -2.8 + 0.45 * lg], h: 1.3 * (1 + 0.15 * lg), roll: 0.03 * Math.sin(t * 2) + 0.02 * lg * Math.sin(t * 40) };
  // you
  const front = b(t, BAD, FAR) || b(t, T[1], WHO) || b(t, T[4], LOUD) || b(t, LEAVE, T[5]) || b(t, T[7], WAKE) || b(t, T[8], SCREAM), alone = b(t, SHUT + 0.45, SACK);
  const yt = b(t, T[1], WHO) || b(t, LEAVE, T[5]) ? "y_look" : b(t, T[4], LOUD) || (alone && t < DROP + 0.12) ? "y_side" : b(t, T[7], WAKE) ? "y_scream" : "y_shock";
  const fall = ease((t - DROP + 0.2) / 0.22);
  return {
    w, f,
    y: { show: front || alone, tex: yt, pos: [alone ? -0.2 : 0, br + (yt === "y_shock" || yt === "y_scream" ? shake : 0), alone ? -0.5 : -1.2], h: 1.68, roll: 0.008 * Math.sin(t * 1.5) },
    dog: { show: b(t, T[1], WHO) || b(t, DOGS, LOUD), tex: b(t, T[4], LOUD) && Math.sin((t - T[4]) * 13) > -0.2 ? "l_bark" : "l_sit", pos: [0.36, b(t, T[4], LOUD) ? 0.03 * Math.max(0, Math.sin((t - T[4]) * 13)) : 0, t < WHO ? -1.5 : -2.8], h: 0.92, roll: b(t, T[4], LOUD) ? 0.03 * Math.sin((t - T[4]) * 13) : 0.012 * Math.sin(t * 2) },
    sleep: { show: b(t, T[5], STOP) || b(t, WAKE, HIDE) || b(t, SHORT, T[8]), tex: "l_sleep", pos: [t >= SHORT ? 0.85 : 0.3, 0, t >= SHORT ? -2.0 : -2.5], h: 0.52 + 0.012 * Math.sin(t * 2.4) },
    sack: { show: b(t, DROP - 0.2, T[7]), tex: "sack", pos: [t < SACK ? 0.38 : 0.45, 1.7 * (1 - fall) + 0.03 * Math.sin(Math.max(0, t - DROP) * 40) * Math.exp(-Math.max(0, t - DROP) * 9), -2.0], h: 0.95, roll: 0.05 * (1 - fall) },
    count: { show: b(t, HIDE, SHORT), tex: "count", pos: [0.45 + 0.02 * Math.sin(t * 3), 0.02 + 0.02 * Math.max(0, Math.sin((t - HIDE) * 7)), -2.0], h: 0.62 },
  };
};
const build = (maps: Maps) => {
  const root = new THREE.Group(), B = mk(root);
  // painted walls: ochre with a blue band, blotched plaster, a doorway and a window with no glass
  const wall = (rx = 1) => painted("#c98d4c", 512, 512, 1.5, (g) => { for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(${i % 2 ? "255,214,150" : "96,46,30"},${rnd(0.05, 0.16)})`; g.beginPath(); g.ellipse(rnd(0, 512), rnd(0, 512), rnd(20, 90), rnd(10, 50), rnd(0, 3), 0, 7); g.fill(); } for (let i = 0; i < 9; i++) { g.strokeStyle = "rgba(50,20,20,.5)"; g.lineWidth = 2; g.beginPath(); let x = rnd(0, 512), y = rnd(0, 512); g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += rnd(-26, 26); y += rnd(8, 30); g.lineTo(x, y); } g.stroke(); } }, rx, 1);
  const W = toon("#ffffff", wall()), band = toon("#ffffff", painted("#2f6a8a", 256, 256, 1.6)), wood = toon("#ffffff", planks("#7a4a28", 5)), dark = toon("#ffffff", planks("#4a2c1c", 3)), Z = -3;
  const seg = (x0: number, x1: number, y0: number, y1: number) => { B.box([(x0 + x1) / 2, (y0 + y1) / 2, Z], [x1 - x0, y1 - y0, 0.16], W); };
  seg(-2.6, -1.95, 0, 2.8); seg(-1.95, -0.75, 0, 0.95); seg(-1.95, -0.75, 2.12, 2.8); seg(-0.75, -0.62, 0, 2.8); seg(-0.62, 0.62, 2.3, 2.8); seg(0.62, 2.6, 0, 2.8);
  for (const s of [-1, 1]) { const o = B.box([s * 2.6, 1.4, -0.5], [0.12, 2.8, 5.2], W); o.receiveShadow = true; B.box([s * 2.52, 0.42, -0.5], [0.06, 0.84, 5.2], band); }
  B.box([1.61, 0.42, Z + 0.1], [1.98, 0.84, 0.05], band); B.box([-1.61, 0.42, Z + 0.1], [1.98, 0.84, 0.05], band); B.box([0, 1.4, 2.0], [5.2, 2.8, 0.1], W); B.box([0, 0.42, 1.94], [5.2, 0.84, 0.05], band);
  // frames, open shutters and door
  for (const x of [-0.66, 0.66]) B.box([x, 1.15, Z + 0.06], [0.1, 2.36, 0.16], dark); B.box([0, 2.34, Z + 0.06], [1.42, 0.12, 0.16], dark);
  for (const y of [0.95, 2.12]) B.box([WX, y, Z + 0.08], [1.34, 0.09, 0.2], dark); for (const x of [-1.97, -0.73]) B.box([x, 1.53, Z + 0.08], [0.08, 1.2, 0.2], dark);
  const door = B.group([0.64, 0, Z + 0.1]); door.rotation.y = -0.35; B.box([0.62, 1.12, 0.02], [1.2, 2.22, 0.07], wood, door); for (const y of [0.4, 1.8]) B.box([0.62, y, 0.08], [1.1, 0.14, 0.04], dark, door);
  B.box([0, -0.05, -0.5], [5.2, 0.1, 5.2], toon("#ffffff", planks("#8a5632", 7, 2, 2))); for (let i = 0; i < 6; i++) B.box([0, 2.72, -2.7 + i * 0.9], [5.2, 0.16, 0.16], dark); B.box([0, 2.86, -0.5], [5.2, 0.06, 5.2], toon("#ffffff", planks("#a8864a", 14, 2, 1)));
  // a woven rug, a table with an oil lamp, a clay water jar, cups, a cuatro on the wall, a rope, a stool, a hammock hook and maize
  const rug = tex(512, 320, (g) => { const c = ["#a8322c", "#e0a83c", "#23607c", "#f0dcae", "#a8322c", "#1c3c5a"]; for (let i = 0; i < 16; i++) { g.fillStyle = c[i % 6]; g.fillRect(i * 32, 0, 32, 320); } for (let i = 0; i < 16; i++) for (let k = 0; k < 10; k++) { g.fillStyle = c[(i + 3) % 6]; g.beginPath(); g.moveTo(i * 32 + 16, k * 32 + 4); g.lineTo(i * 32 + 28, k * 32 + 16); g.lineTo(i * 32 + 16, k * 32 + 28); g.lineTo(i * 32 + 4, k * 32 + 16); g.fill(); } });
  const r = B.box([0.2, 0.012, -1.9], [2.3, 0.02, 1.5], toon("#ffffff", rug)); r.receiveShadow = true;
  B.box([-1.75, 0.74, -1.75], [1.1, 0.07, 0.7], wood); for (const [x, z] of [[-2.2, -2.0], [-1.3, -2.0], [-2.2, -1.48], [-1.3, -1.48]]) B.box([x, 0.36, z], [0.07, 0.72, 0.07], dark);
  const metal = toon("#5a7a72"), clay = toon("#ffffff", painted("#b0522c", 256, 256, 1.6)); B.cyl([-2.0, 0.84, -1.75], 0.09, 0.12, metal, undefined, 0.07); B.cyl([-2.0, 0.92, -1.75], 0.05, 0.05, metal); const gl = B.cyl([-2.0, 1.04, -1.75], 0.055, 0.2, glow("#ffc46a", 1.5, 0.55), undefined, 0.035); gl.castShadow = false; const fl = B.ball([-2.0, 1.0, -1.75], 0.028, glow("#ffe2a0", 3)); fl.scale.y = 1.8; fl.castShadow = false;
  for (const [x, c] of [[-1.62, "#e9e2d0"], [-1.45, "#3f7fa0"]] as [number, string][]) { B.cyl([x, 0.83, -1.7], 0.045, 0.1, toon(c)); }
  const jar = B.ball([1.85, 0.34, -2.45], 0.3, clay); jar.scale.y = 1.15; B.cyl([1.85, 0.72, -2.45], 0.13, 0.14, clay, undefined, 0.17); B.cyl([2.15, 0.22, -1.7], 0.18, 0.44, dark); 
  const cu = B.group([2.05, 1.62, Z + 0.14]); cu.rotation.z = 0.2; const cw = toon("#ffffff", painted("#c9772c", 256, 256, 1.3)); for (const [y, q] of [[-0.18, 0.19], [0.06, 0.14]]) { const o = B.cyl([0, y, 0], q, 0.08, cw, cu); o.rotation.x = Math.PI / 2; } { const o = B.cyl([0, -0.06, 0.045], 0.05, 0.02, toon("#1c0f14"), cu); o.rotation.x = Math.PI / 2; } B.box([0, 0.4, 0.02], [0.05, 0.6, 0.04], dark, cu); B.box([0, 0.72, 0.02], [0.09, 0.14, 0.04], dark, cu);
  for (let i = 0; i < 5; i++) { const o = B.cyl([-0.9 - i * 0.0, 2.45, -2.4 + i * 0.12], 0.035, 0.2, toon(i % 2 ? "#e8b43c" : "#d8952a"), undefined, 0.02); o.rotation.z = 0.2 * (i % 2 ? 1 : -1); }
  // the night outside: sky, moon, grass, fence, palms
  const sky = tex(1024, 768, (g) => { const q = g.createLinearGradient(0, 0, 0, 768); q.addColorStop(0, "#0c1c4a"); q.addColorStop(0.45, "#1f4a84"); q.addColorStop(0.68, "#5a86a0"); q.addColorStop(0.8, "#d8a85c"); q.addColorStop(1, "#8a5a2c"); g.fillStyle = q; g.fillRect(0, 0, 1024, 768); for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(255,250,225,${rnd(0.3, 1)})`; const s = rnd(1, 3.5); g.fillRect(rnd(0, 1024), rnd(0, 430), s, s); } for (let i = 0; i < 7; i++) { g.fillStyle = "rgba(12,24,60,.35)"; g.beginPath(); g.ellipse(rnd(0, 1024), rnd(300, 520), rnd(90, 220), rnd(8, 22), 0, 0, 7); g.fill(); } });
  const sk = new THREE.Mesh(new THREE.PlaneGeometry(44, 26), new THREE.MeshBasicMaterial({ map: sky, fog: false })); sk.position.set(0, 7.5, -30); sk.layers.set(NOINK); root.add(sk);
  const moon = new THREE.Mesh(new THREE.CircleGeometry(1.5, 48), glow("#fff0c4", 1.2)); moon.position.set(1.7, 7.6, -29); moon.layers.set(NOINK); root.add(moon); const mh = halo("#ffe9b0", 0.6, 7, 0.35); mh.position.set(1.7, 7.6, -29.5); root.add(mh);
  const gr = B.box([0, -0.12, -18], [44, 0.1, 30], toon("#ffffff", painted("#a8823a", 512, 512, 1.8, undefined, 6, 5))); gr.castShadow = false;
  const blade = tex(256, 256, (g) => { for (let i = 0; i < 46; i++) { const x = rnd(8, 248), h = rnd(90, 246), l = rnd(-40, 40); g.fillStyle = ["#e0b450", "#b88a34", "#7a5a2c", "#f0d078"][i % 4]; g.strokeStyle = "#2a1a1c"; g.lineWidth = 2; g.beginPath(); g.moveTo(x - 6, 256); g.quadraticCurveTo(x, 256 - h * 0.6, x + l, 256 - h); g.quadraticCurveTo(x + 6, 256 - h * 0.5, x + 6, 256); g.fill(); g.stroke(); } });
  const gm = new THREE.MeshLambertMaterial({ map: blade, alphaTest: 0.5, side: THREE.DoubleSide, emissive: "#3a2c1a" }), tufts: THREE.Mesh[] = [];
  for (let i = 0; i < 74; i++) { const z = -4.2 - Math.pow(rnd(0, 1), 1.3) * 16, x = rnd(-1, 1) * (2.4 - z * 0.45), clear = Math.abs(x) < 0.75, h = clear ? 0.28 : rnd(0.45, 0.9), geo = new THREE.PlaneGeometry(h * 1.4, h); geo.translate(0, h / 2, 0); const o = new THREE.Mesh(geo, gm); o.position.set(x, -0.08, z); o.rotation.y = rnd(-0.3, 0.3); o.layers.set(NOINK); o.userData.p = rnd(0, 6); root.add(o); tufts.push(o); }
  for (let i = 0; i < 9; i++) if (i !== 4) { const x = -7.2 + i * 1.8; const o = B.box([x, 0.55, -8.6], [0.14, 1.4 + 0.1 * (i % 3), 0.14], dark); o.rotation.z = 0.05 * (i % 2 ? 1 : -1); } for (const s of [-1, 1]) for (const y of [0.5, 0.95]) B.box([s * 4.5, y, -8.6], [5.6, 0.07, 0.06], dark);
  const frond = tex(512, 640, (g) => { g.lineJoin = "round"; g.fillStyle = "#4a3426"; g.strokeStyle = "#1a1016"; g.lineWidth = 6; g.beginPath(); g.moveTo(236, 640); g.quadraticCurveTo(244, 420, 250, 200); g.lineTo(268, 200); g.quadraticCurveTo(268, 420, 276, 640); g.fill(); g.stroke(); for (let i = 0; i < 11; i++) { const a = -Math.PI * (0.02 + 0.096 * i), L = 210, x = 258 + L * Math.cos(a), y = 200 + L * 0.72 * Math.sin(a) + 70 * Math.abs(Math.cos(a)); for (let k = -6; k <= 6; k++) { const u = 0.35 + 0.05 * (k + 6); g.fillStyle = k % 2 ? "#2c6a4c" : "#1c4a3c"; g.strokeStyle = "#0c1a1c"; g.lineWidth = 2; const mx = 258 + (x - 258) * u, my = 200 + (y - 200) * u - 26 * Math.sin(u * 3); g.beginPath(); g.moveTo(258, 200); g.lineTo(mx, my); g.lineTo(x + k * 7 * Math.sin(a), y + 22 + k * 7 * Math.cos(a) + 8 * (k % 2)); g.lineTo(mx + 6, my + 14); g.closePath(); g.fill(); g.stroke(); } } });
  const pm = new THREE.MeshLambertMaterial({ map: frond, alphaTest: 0.5, side: THREE.DoubleSide, emissive: "#24403c" }), palms = [[-3.4, -13, 5.4], [-7.5, -19, 7.4], [6.6, -18, 6.6], [-1.7, -23, 5.6]].map(([x, z, h]) => { const geo = new THREE.PlaneGeometry(h * 0.8, h); geo.translate(0, h / 2, 0); const o = new THREE.Mesh(geo, pm); o.position.set(x, -0.1, z); o.layers.set(NOINK); root.add(o); return o; });
  // the whistle you can see: rings going out from his mouth, wide when it's loud, tiny when it's quiet
  const rings = [0, 1, 2, 3].map(() => { const o = new THREE.Mesh(new THREE.TorusGeometry(1, 0.03, 8, 48), new THREE.MeshBasicMaterial({ color: "#ffe9a8", transparent: true, depthWrite: false, fog: false })); o.layers.set(NOINK); root.add(o); return o; });
  const hemi = B.light(new THREE.HemisphereLight("#8fb0e0", "#6a4a34", 0.75), [0, 3, 0]), lamp = B.light(new THREE.PointLight("#ffb45a", 7, 9, 1.6), [-1.7, 1.35, -1.35]), fill = B.light(new THREE.PointLight("#ffd9a8", 4, 6, 1.6), [0.3, 1.7, -2.4]), out = B.light(new THREE.PointLight("#ffdca0", 14, 14, 1.4), [0.8, 2.6, -3.4]), mo = B.light(new THREE.DirectionalLight("#a8c8ff", 1.5), [3, 7, -2]);
  mo.target.position.set(0, 0, -9); root.add(mo.target); lamp.castShadow = true; lamp.shadow.mapSize.set(1024, 1024); lamp.shadow.bias = -0.004;
  return { root, update: (t: number) => {
    const fk = 1 + 0.08 * Math.sin(t * 13) + 0.05 * Math.sin(t * 29), look = (v: V) => fill.position.set(...v);
    lamp.intensity = 7 * fk; fl.scale.x = fk; hemi.intensity = 0.75;
    const back = b(t, BAD, FAR) || b(t, T[1], WHO) || b(t, DOGS, LOUD) || b(t, LEAVE, T[5]) || b(t, T[7], WAKE) || b(t, T[8], SCREAM);
    if (back) look([0.5, 1.7, -3.4]); else if (b(t, NEARER, BAD) || b(t, QUIET, T[3]) || b(t, STOP, SHUT + 0.45)) look([WX + 0.35, 1.7, -2.3]); else if (b(t, SHUT + 0.45, SACK)) look([0.5, 1.8, 0.4]); else look([0.35, 1.6, -1.4]);
    fill.intensity = t < HIT || b(t, WHO, NEARER) || b(t, FAR, QUIET) || b(t, LOUD, LEAVE) ? 1.5 : 5; out.intensity = b(t, FAR, QUIET) || b(t, LOUD, LEAVE) ? 26 : 14; out.position.set(0.8, 2.6, b(t, FAR, QUIET) ? -11.5 : b(t, LOUD, LEAVE) ? -7 : -3.4);
    door.rotation.y = -0.35 + 0.03 * Math.sin(t * 0.9); palms.forEach((o, i) => { o.rotation.z = 0.015 * Math.sin(t * 1.1 + i); }); tufts.forEach((o) => { o.rotation.z = 0.07 * Math.sin(t * 1.6 + o.userData.p); });
    const far = b(t, FAR, QUIET) ? 1 : b(t, LOUD, LEAVE) ? 1 : 0, W0: [boolean, V, number] = t < NEAR ? [true, [0, 2.16, -6.85], 0.85] : t < HIT ? [true, [0, 2.16, -4.85], 0.42] : b(t, NEARER, BAD) ? [true, [WX, 1.2, -3.22], 0.13] : b(t, WHO, NEARER) ? [true, [0, 2.16, -6.0], 0.6] : b(t, FAR, QUIET) ? [true, [0.15, 2.16, -13.8], 2.9] : b(t, QUIET, T[3]) ? [true, [WX, 1.2, -3.22], 0.13] : b(t, LOUD, LEAVE) ? [true, [0.1, 2.16, -8 - 3 * (t - LOUD)], 2.4] : b(t, STOP, SHUT) ? [true, [WX, 1.2, -3.22], 0.07] : [false, [0, 0, 0], 1];
    rings.forEach((o, i) => { const k = (t * (far ? 0.9 : 0.8) + i / 4) % 1; o.visible = W0[0]; o.position.set(...W0[1]); o.scale.setScalar(Math.max(0.01, k * W0[2])); (o.material as THREE.MeshBasicMaterial).opacity = 0.75 * (1 - k); });
  } };
};
const cfg: Cfg = { dir: "silbon1", names: ["f_whistle", "f_shut", "f_grin", "w_carry", "w_low", "w_reach", "sack", "count", "l_sit", "l_bark", "l_sleep", "y_look", "y_shock", "y_scream", "y_side"], frames: SILBON1_FRAMES, shots, cards, build, dim: /^none$/, kick: LUNGE, hit: HIT, bg: "#0c1c4a", dust: "#ffdca0", rim: ["#6b3510", "#1b3d78"], grade: { ky: [0, 0.09, 0.26, 0.56, 0.83, 0.95, 1], sat: [1.0, 1.14, 1.12] } };
export const Silbon1Short: React.FC = () => <><CardShort cfg={cfg} /><ThreatCard name="EL SILBÓN" aka="THE WHISTLER" place="VENEZUELA" level={9} word="DEADLY" from={NEAR} hit={HIT} until={T[1]} /></>;
