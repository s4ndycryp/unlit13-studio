// THE COUNTDOWN, episode 3: under the floor (@hideorscream). Rooms: ../kit/flat10, plus the space under the wardrobe floor at x=80
import React from "react";
import * as THREE from "three";
import { CardShort, Card, Cfg, S, V, NOINK, ease, rnd, tex, toon, painted, Maps } from "../kit/Stage";
import { mk, planks, words } from "../kit/build";
import { flat, BX } from "../kit/flat10";
import lines from "./lines.json";

const T = lines.map((l) => l.start), E = lines.map((l) => l.end), at = words(lines);
export const COUNT3_FRAMES = Math.round((lines[lines.length - 1].end + 0.9) * 30);
// beats shared with count3/make.py
const CUT1 = 0.5, CUT2 = 1.08, HIT = E[0] + 0.1, NEVER = at(2, "never") - 0.05, CLIMB = at(3, "both") - 0.1, ONEFOR = at(4, "one") - 0.05, COUGH = at(7, "and") - 0.05, STOP = at(8, "stops") - 0.05, POKE = E[8] + 0.45, HELLO = at(9, "hello") - 0.05, AGAIN = at(9, "then") - 0.05, PHONE = at(11, "phone") - 0.05, ANSWER = at(12, "answer") - 0.05, COME = at(13, "come") - 0.05, GRIN = E[13] + 0.3, SCREAM = at(14, "scream") - 0.05, LUNGE = E[16] + 0.05;
const b = (t: number, a: number, z: number) => t >= a && t < z, UX = 80;
const kitchen = (t: number) => b(t, CUT1, CUT2) || b(t, T[11], T[12]) || b(t, T[13], T[14]) || t >= T[15];
const bedroom = (t: number) => t < CUT1 || b(t, CUT2, CLIMB);
const beside = (t: number) => b(t, CUT2, HIT) || b(t, at(1, "mara") - 0.1, T[2]);
const up = (t: number) => b(t, T[6], T[7]) || b(t, COUGH - 0.9, COUGH) || b(t, T[8], AGAIN) || b(t, T[12], T[13]) || b(t, SCREAM, T[15]);
const shots = [
  S(0, [BX, 1.46, -2.7], [BX, 1.47, -2.6], [BX, 1.45, -1], [BX, 1.47, -1], 56, [BX, 1.45, -2.1], 9),
  S(CUT1, [0.06, 1.64, -2.0], [0.02, 1.64, -2.3], [0, 1.68, -3], [0, 1.68, -3], 40, [0, 1.7, -3], 7),
  S(CUT2, [BX + 0.46, 1.46, -2.4], [BX + 0.22, 1.47, -2.4], [BX - 0.7, 1.4, -2.42], [BX - 0.7, 1.4, -2.42], 48, [BX - 0.4, 1.4, -2.4], 6),
  S(HIT, [BX, 1.5, -2.62], [BX, 1.5, -2.54], [BX, 1.5, -1.7], [BX, 1.5, -1.7], 50, [BX, 1.45, -1.75], 8),
  S(T[1], [BX + 0.9, 1.5, 1.7], [BX + 0.5, 1.45, 0.7], [BX, 1.15, -2], [BX, 1.2, -2], 54, [BX, 1.2, -2], 2),
  S(at(1, "mara") - 0.1, [BX + 0.42, 1.44, -2.4], [BX + 0.32, 1.44, -2.4], [BX - 0.7, 1.38, -2.42], [BX - 0.7, 1.38, -2.42], 46, [BX - 0.4, 1.4, -2.4], 6),
  S(T[2], [BX - 0.12, 1.42, -2.66], [BX - 0.05, 1.42, -2.62], [BX - 0.02, 1.4, -2.0], [BX, 1.4, -2.0], 62, [BX, 1.4, -2.1], 4),
  S(NEVER, [BX, 1.36, -2.64], [BX, 1.34, -2.56], [BX, 1.36, -2.0], [BX, 1.33, -2.0], 63, [BX, 1.4, -2.1], 6),
  S(T[3], [BX + 0.25, 1.3, -2.12], [BX + 0.15, 1.0, -2.14], [BX, 0.0, -2.5], [BX, 0.0, -2.5], 52, [BX, 0.1, -2.45], 5),
  S(CLIMB, [UX + 0.15, -0.1, 0.9], [UX + 0.1, -0.2, 1.1], [UX, 0.8, -0.3], [UX, 0.8, -0.3], 56, [UX, 0.7, -0.2], 4),
  S(T[4], [UX - 0.4, 0.35, -0.6], [UX - 0.3, 0.3, 0.3], [UX + 1.4, 0.2, -0.7], [UX + 1.4, 0.15, 0.3], 50, [UX + 1.3, 0.2, 0], 4),
  S(ONEFOR, [UX + 0.7, 0.25, 0.3], [UX + 0.85, 0.22, 0.1], [UX + 1.4, 0.22, 0.25], [UX + 1.4, 0.2, 0.05], 42, [UX + 1.4, 0.2, 0.1], 7),
  S(T[5], [UX + 0.2, 0.1, 0.7], [UX + 0.1, 0.05, 1.5], [UX + 0.2, 0.15, -1.8], [UX + 0.1, 0.15, -1.8], 58, [UX, 0.2, -1.7], 3),
  S(T[6], [UX + 0.08, -0.2, 1.0], [UX + 0.04, -0.15, 0.85], [UX, 0.8, -0.35], [UX, 0.8, -0.1], 56, [UX, 0.8, -0.2], 4),
  S(T[7], [UX + 0.42, 0.42, 0.02], [UX + 0.34, 0.42, 0.02], [UX - 0.6, 0.38, 0], [UX - 0.6, 0.38, 0], 46, [UX - 0.5, 0.4, 0], 6),
  S(COUGH - 0.9, [UX, 0.05, 0.6], [UX, 0.15, 0.55], [UX, 0.8, 0.1], [UX, 0.8, 0.1], 58, [UX, 0.8, 0.1], 7),
  S(COUGH, [UX + 0.3, 0.44, 0.02], [UX + 0.2, 0.45, 0.02], [UX - 0.6, 0.41, 0], [UX - 0.6, 0.41, 0], 44, [UX - 0.5, 0.4, 0], 7),
  S(T[8], [UX + 0.05, -0.1, 0.8], [UX + 0.02, 0.05, 0.68], [UX, 0.8, 0.0], [UX, 0.8, 0.02], 52, [UX, 0.8, 0], 5),
  S(POKE - 0.05, [UX, 0.2, 0.62], [UX, 0.24, 0.6], [UX, 0.78, 0.0], [UX, 0.76, 0.02], 50, [UX, 0.7, 0], 7),
  S(T[9], [UX + 0.04, 0.05, 0.7], [UX + 0.02, 0.2, 0.55], [UX, 0.86, 0.02], [UX, 0.86, 0.02], 48, [UX, 0.8, 0], 6),
  S(AGAIN, [UX + 0.34, 0.44, 0.02], [UX + 0.24, 0.45, 0.02], [UX - 0.6, 0.4, 0], [UX - 0.6, 0.4, 0], 46, [UX - 0.5, 0.4, 0], 6),
  S(at(9, "better") - 0.3, [UX + 0.02, 0.3, 0.42], [UX + 0.01, 0.36, 0.36], [UX, 0.88, 0.04], [UX, 0.88, 0.04], 44, [UX, 0.8, 0], 8),
  S(T[10], [UX + 0.26, 0.45, 0.02], [UX + 0.18, 0.46, 0.02], [UX - 0.6, 0.42, 0], [UX - 0.6, 0.42, 0], 44, [UX - 0.5, 0.4, 0], 7),
  S(T[11], [0.4, 1.55, -1.6], [0.7, 1.45, -2.0], [1.55, 1.1, -2.7], [1.55, 1.1, -2.7], 48, [1.4, 1.1, -2.6], 4),
  S(PHONE, [0.75, 1.32, -2.35], [0.88, 1.28, -2.4], [1.5, 1.15, -2.62], [1.5, 1.14, -2.62], 40, [1.4, 1.1, -2.6], 7),
  S(T[12], [UX + 0.05, -0.2, 1.0], [UX + 0.05, -0.2, 1.1], [UX, 0.8, 0.0], [UX, 0.8, -0.5], 54, [UX, 0.8, -0.2], 4),
  S(T[13], [0.1, 1.5, 0.4], [0.05, 1.55, -0.6], [0, 1.55, -3], [0, 1.65, -3], 46, [0, 1.6, -3], 4),
  S(at(13, "says") - 0.05, [-0.3, 1.7, -1.5], [-0.22, 1.72, -1.8], [0.06, 1.74, -3], [0.06, 1.76, -3], 42, [0, 1.8, -3], 7),
  S(COME, [0.05, 1.66, -2.1], [0.02, 1.66, -2.25], [0, 1.68, -3], [0, 1.68, -3], 38, [0, 1.7, -3], 8),
  S(GRIN, [0.05, 1.7, -1.6], [0, 1.74, -1.95], [0, 1.78, -3], [0, 1.8, -3], 42, [0, 1.8, -3], 7),
  S(T[14], [UX + 0.32, 0.44, 0.02], [UX + 0.22, 0.45, 0.02], [UX - 0.6, 0.41, 0], [UX - 0.6, 0.41, 0], 44, [UX - 0.5, 0.4, 0], 7),
  S(SCREAM, [UX, 0.1, 0.65], [UX, 0.22, 0.55], [UX, 0.85, 0.02], [UX, 0.85, 0.02], 50, [UX, 0.8, 0], 7),
  S(T[15], [0.1, 1.6, -1.1], [0.05, 1.62, -1.35], [0, 1.95, -3], [0, 1.97, -3], 46, [0, 1.7, -3], 5),
  S(T[16], [0.65, 1.42, -2.3], [0.8, 1.38, -2.36], [1.5, 1.33, -2.62], [1.5, 1.32, -2.62], 46, [1.4, 1.1, -2.6], 7),
  S(LUNGE - 0.03, [0, 1.6, -1.5], [0, 1.6, -1.55], [0, 1.86, -3], [0, 1.86, -3], 48, [0, 1.7, -2.6], 7),
];
const cards = (t: number): Record<string, Card> => {
  const br = 0.006 * Math.sin(t * 2.2), wob = 0.004 * Math.sin(t * 9), shake = 0.004 * Math.sin(t * 43), lg = ease((t - LUNGE) / 0.2), hl = ease((t - HIT + 0.05) / 0.15), talk = Math.sin(t * 15) > -0.1;
  let v: Card = { show: false, tex: "v_cover", pos: [0, br, -3.0], h: 2.28 };
  if (b(t, CUT1, CUT2)) v = { ...v, show: true, tex: "v_open", pos: [0, br, -3.0 + 0.12 * ease((t - CUT1) / 0.5)], roll: 0.012 * Math.sin(t * 34) };
  else if (t < CUT1) v = { ...v, show: true, tex: "v_open", pos: [BX - 0.02 + 0.004 * Math.sin(t * 40), br, -1.1 - 0.3 * ease(t / 0.4)], h: 2.2, roll: 0.02 * Math.sin(t * 9) };
  else if (b(t, T[13], T[14])) v = { ...v, show: true, tex: t < at(13, "says") ? (talk ? "v_phoneO" : "v_phone") : t >= GRIN ? "v_phoneG" : t < E[13] && talk ? "v_phoneO" : "v_phone", roll: 0.012 * Math.sin(t * 2) };
  else if (b(t, T[15], T[16])) v = { ...v, show: true, tex: "v_phoneG", roll: 0.012 * Math.sin(t * 2) };
  else if (t >= LUNGE - 0.03) v = { ...v, show: true, tex: "v_open", pos: [0, -0.04 * lg, -3.0 + 0.6 * lg] };
  // Mara: beside you in the coats, then beside you under the floor
  const un = !bedroom(t) && !kitchen(t) && !up(t) && (b(t, T[7], COUGH - 0.9) || b(t, COUGH, T[8]) || b(t, AGAIN, at(9, "better") - 0.3) || b(t, T[10], T[11]) || b(t, T[14], SCREAM));
  const m = b(t, CUT2, HIT) ? "m_fear" : b(t, T[1], T[2]) ? "m_side" : b(t, COUGH, T[8]) ? "m_fear" : b(t, AGAIN, T[10]) ? "m_side" : b(t, T[10], T[11]) ? "m_whisper" : b(t, T[14], SCREAM) ? "m_fear" : "m_sad";
  const ring = b(t, T[11], T[12]) ? 0.05 * Math.sin(t * 60) * (Math.sin(t * 5.2) > 0 ? 1 : 0) : 0, poke = b(t, POKE, T[9]) ? ease((t - POKE) / 0.35) : 0;
  return {
    v, w: { show: beside(t) || un, tex: m, pos: un ? [UX - 0.6 + (b(t, COUGH, T[8]) ? shake : 0), -0.36 + br, 0] : [BX - 0.62 + shake, 0.64 + br * 0.6, -2.42], h: 1.1, roll: 0.02 * Math.sin(t * 1.3) + wob + (un ? 0.07 : 0) },
    grab: { show: t < CUT1 || b(t, HIT - 0.05, T[1]), tex: t < CUT1 ? "v_reach" : "f_open", pos: t < CUT1 ? [BX + 0.075, 1.08 + 0.1 * ease((t + 0.12) / 0.2) + 0.006 * Math.sin(t * 38), -2.26 - 0.12 * ease((t - 0.12) / 0.2)] : [BX + 0.01 * Math.sin(t * 40), 1.08, -1.72 - 0.42 * hl], h: t < CUT1 ? 0.36 : 0.74, roll: t < CUT1 ? 0.2 - 0.12 * ease(t / 0.3) : 0.06 * Math.sin(t * 30) },
    clamp: { show: b(t, CUT2, HIT - 0.05) || b(t, COUGH, T[8]) || b(t, T[10], T[11]), tex: "m_hand", pos: t < HIT ? [BX + 0.1, 1.335 - 0.12 * (1 - ease((t - CUT2) / 0.15)) + shake, -2.42] : [UX + (b(t, COUGH, T[8]) ? 0.06 : 0.0), 0.33 - 0.1 * (1 - ease((t - (t > T[10] ? T[10] : COUGH)) / 0.25)) + shake, 0], h: 0.1, roll: 0.02 * Math.sin(t * 2) },
    nails: { show: b(t, POKE, T[9]) || b(t, SCREAM + 0.9, T[15]), tex: "v_reachL", pos: [UX + 0.04 + 0.02 * Math.sin(t * 2.3), (t > SCREAM ? 2.39 - 0.42 * ease((t - SCREAM - 0.9) / 0.25) : 2.39 - 0.36 * poke) + 0.02 * Math.sin(t * 5), 0.06], h: -1.62, roll: 0.05 * Math.sin(t * 3) },
    ring: { show: b(t, T[11], T[12]) || b(t, T[16], LUNGE - 0.03), tex: t < T[12] ? "y_ring" : "y_text", pos: [1.45, 0.95 + Math.abs(ring) * 0.1, -2.62], h: 0.42, roll: ring },
  };
};
const build = (maps: Maps) => {
  const F = flat(maps), root = F.root, B = mk(root);
  // the writing in the dust, inside the wardrobe doors
  const dust = new THREE.Mesh(new THREE.PlaneGeometry(0.38, 0.38), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, fog: false, map: tex(620, 620, (g) => { const q = g.createRadialGradient(310, 310, 60, 310, 310, 310); q.addColorStop(0, "rgba(214,196,168,.62)"); q.addColorStop(0.75, "rgba(200,180,150,.45)"); q.addColorStop(1, "rgba(200,180,150,0)"); g.fillStyle = q; g.fillRect(0, 0, 620, 620); g.fillStyle = "#2a120a"; g.strokeStyle = "#2a120a"; g.lineWidth = 5; g.textAlign = "center"; g.font = "bold 86px 'DejaVu Sans'"; ["NEVER", "THE SAME", "PLACE", "TWICE"].forEach((w, i) => { g.save(); g.translate(310 + (i % 2 ? 8 : -8), 170 + i * 108); g.rotate((i % 2 ? 1 : -1) * 0.03); g.fillText(w, 0, 0); g.strokeText(w, 0, 0); g.restore(); }); }) })); dust.position.set(BX, 1.36, -2.12); dust.rotation.y = Math.PI; dust.layers.set(NOINK); root.add(dust);
  // the floorboard in the wardrobe
  const wd = toon("#ffffff", planks("#8a5a34", 3)), hole = B.box([BX, 0.106, -2.42], [0.5, 0.012, 0.62], new THREE.MeshBasicMaterial({ color: "#020106" })), lidG = B.group([BX - 0.25, 0.115, -2.42]), lid = B.soft([0.25, 0.01, 0], [0.5, 0.035, 0.62], 0.008, toon("#ffffff", planks("#a8713f", 2)), lidG); void hole; void lid; const grip = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.28), new THREE.MeshLambertMaterial({ map: maps.m_hand, alphaTest: 0.5, side: THREE.DoubleSide, emissive: "#ffffff", emissiveMap: maps.m_hand, emissiveIntensity: 0.12 })); grip.rotation.x = -Math.PI / 2; grip.position.set(0.52, 0.036, 0.02); grip.layers.set(NOINK); lidG.add(grip);
  const shoes = root.children.filter((o) => Math.abs(o.position.y - 0.16) < 1e-6 && Math.abs(o.position.z + 2.35) < 1e-6);
  // --- under the floor
  const earth = toon("#ffffff", painted("#3a2c3a", 512, 512, 2.4, undefined as any, 2, 2)), beam = toon("#ffffff", planks("#6a4a3c", 2)), board = toon("#ffffff", planks("#7a5644", 1));
  B.box([UX, -0.55, 0], [3.4, 0.1, 4.4], earth).castShadow = false;
  for (let i = 0; i < 14; i++) { const x = -1.52 + i * 0.225 + (i > 6 ? 0.15 : 0); B.soft([UX + x, 0.82, 0], [0.165, 0.04, 4.4], 0.006, board); }
  for (const z of [-1.35, 1.45]) B.soft([UX, 0.72, z], [3.2, 0.16, 0.12], 0.012, beam);
  const tally = (w: number, h: number, seed: number) => tex(w, h, (g) => { g.fillStyle = "#4e3850"; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 128) { g.fillStyle = `rgba(20,8,26,${0.1 + ((y / 128 + seed) % 3) * 0.1})`; g.fillRect(0, y, w, 128); g.fillStyle = "#140a18"; g.fillRect(0, y, w, 6); } for (let y = 18; y < h - 40; y += 62) for (let x = 16; x < w - 60; x += 82) { if (rnd(0, 1) < 0.05) continue; for (let k = 0; k < 5; k++) { g.strokeStyle = k % 2 ? "#f0cfa0" : "#e0b888"; g.lineWidth = rnd(3.5, 6); g.beginPath(); if (k < 4) { g.moveTo(x + k * 14 + rnd(-2, 2), y + rnd(-3, 5)); g.lineTo(x + k * 14 + rnd(-3, 3), y + 44 + rnd(-5, 4)); } else { g.moveTo(x - 8, y + 36 + rnd(-4, 4)); g.lineTo(x + 54, y + 8 + rnd(-4, 4)); } g.stroke(); } } });
  const wallM = (w: number, h: number, s: number) => toon("#ffffff", tally(w, h, s)); B.sheet([UX + 1.55, 0.13, 0], 4.4, 1.36, wallM(2200, 680, 0), -Math.PI / 2); B.sheet([UX - 1.55, 0.13, 0], 4.4, 1.36, wallM(2200, 680, 1), Math.PI / 2); B.sheet([UX, 0.13, -2.1], 3.2, 1.36, wallM(1600, 680, 2)); B.sheet([UX, 0.13, 2.1], 3.2, 1.36, wallM(1600, 680, 1), Math.PI);
  for (const [x, z] of [[-1.2, -1.2], [1.2, -1.3]]) B.soft([UX + x, 0.1, z], [0.16, 1.3, 0.16], 0.012, beam);
  const over = B.box([UX, 2.4, 0], [9, 0.05, 11], new THREE.MeshBasicMaterial({ color: "#3f8f86", fog: false })); over.castShadow = false;
  const flatCard = (n: string, w: number, h: number, y: number) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshLambertMaterial({ map: maps[n], alphaTest: 0.5, side: THREE.DoubleSide, emissive: "#ffffff", emissiveMap: maps[n], emissiveIntensity: 0.4 })); o.rotation.x = Math.PI / 2; o.position.set(UX, y, 0); o.layers.set(NOINK); root.add(o); return o; };
  const soles = [flatCard("soleL", 0.42, 1.0, 0.86), flatCard("soleR", 0.42, 1.0, 0.86)], faces = ["f_o", "f_calm", "f_open"].map((n) => flatCard(n, 0.86, 1.03, 0.87)), lying = flatCard("v_stand", 0.86, 2.04, 0.875); faces.forEach((o) => { const k = 0.57, g = new THREE.PlaneGeometry(0.86, 1.03 * k), u = g.attributes.uv; g.translate(0, 1.03 * (1 - k) / 2, 0); for (let i = 0; i < u.count; i++) u.setY(i, 1 - k + k * u.getY(i)); o.geometry = g; });
  const motes = Array.from({ length: 90 }, (_, i) => { const o = new THREE.Mesh(new THREE.SphereGeometry(rnd(0.004, 0.011), 6, 5), new THREE.MeshBasicMaterial({ color: i % 3 ? "#e8d8b0" : "#a89878", fog: false })); o.layers.set(NOINK); o.userData = { x: rnd(-0.6, 0.6), z: rnd(-0.6, 0.8), p: rnd(0, 1), v: rnd(0.5, 1.1) }; root.add(o); return o; });
  const uTop = B.light(new THREE.PointLight("#8effe0", 0, 5, 1.2), [UX, 1.35, 0]), uFill = B.light(new THREE.PointLight("#c8a8ff", 0, 4, 1.2), [UX + 0.6, 0.2, 0.9]), uWarm = B.light(new THREE.PointLight("#ffb070", 0, 3, 1.3), [UX + 0.3, 0.6, -0.2]);
  return { root, update: (t: number) => {
    const A = kitchen(t), R = bedroom(t), U = !A && !R, S_ = beside(t), O = b(t, T[1], at(1, "mara") - 0.1), flick = Math.sin(t * 47) > 0.93 ? 0.55 : 1, close = A;
    F.fridge.intensity = A ? 6.2 * flick : 0; F.fh.visible = A; F.rim.intensity = A ? 3.4 : 0; F.fill.intensity = A ? 3.6 : 0; F.fill.position.set(close && (b(t, T[11], T[12]) || b(t, T[16], LUNGE)) ? 0.7 : 0.8, 2.0, -1.5); F.hallL.intensity = A ? 4 : 0; F.feet.forEach((g) => { g.visible = false; }); F.tips.forEach((o) => { o.visible = false; });
    const gap = t < CUT1 ? 0.16 + 0.2 * ease(t / 0.4) : b(t, HIT - 0.05, T[1]) ? 0.12 + 0.9 * ease((t - HIT + 0.05) / 0.15) : b(t, T[2], T[3]) ? 0.0 : 0.1; F.doors[0].rotation.y = O ? -0.16 : -gap; F.doors[1].rotation.y = O ? 0.06 : gap;
    F.front.forEach((o) => { o.visible = O; }); F.side.forEach((o) => { const u = o.userData; o.visible = S_; o.position.z = u.z + u.s * 0.19; o.rotation.z = 0.03 * Math.sin(t * 1.7 + u.i); });
    dust.visible = b(t, T[2], T[3]); grip.visible = b(t, T[3], CLIMB); shoes.forEach((o) => { o.visible = !grip.visible; }); (dust.material as THREE.MeshBasicMaterial).opacity = 0.35 + 0.65 * ease((t - T[2]) / 1.2); lidG.rotation.z = b(t, T[3], CLIMB) ? 1.15 * ease((t - T[3] - 0.4) / 0.9) : 0;
    F.bed.intensity = R ? 8 : 0; F.doorL.intensity = R ? 5 : 0; F.roomF.intensity = R ? 6 : 0; if (O) F.roomF.position.set(BX + 0.8, 2.2, 0.6); else F.roomF.position.set(BX + 0.5, 1.9, -1.7);
    F.inL.intensity = R ? (S_ ? 3 : b(t, T[2], CLIMB) ? 3.2 : 1.2) : 0; F.inL.position.set(BX + (S_ ? 0.22 : 0.2), b(t, T[3], CLIMB) ? 1.1 : 1.6, b(t, T[2], CLIMB) ? -2.4 : -2.2);
    F.hemi.intensity = A ? 0.5 : U ? 0.42 : S_ ? 0.55 : O ? 1.1 : 0.75; uTop.intensity = U ? 5 : 0; uFill.intensity = U ? (up(t) ? 2.6 : 2.4) : 0; uWarm.intensity = U && b(t, CLIMB, T[6]) ? 3.4 : U ? 2.4 : 0; if (b(t, CLIMB, T[6])) uWarm.position.set(UX + 0.4, 0.35, 0.4); else uWarm.position.set(UX + 0.1, 0.35, 0.3);
    // its feet: over you, stop, and later away to the phone
    const walk = b(t, T[6], T[8] + 0.01) || b(t, COUGH - 0.9, COUGH), back = b(t, T[12], T[13]), stand = b(t, T[8], POKE);
    soles.forEach((o, i) => { const s = back ? (t - T[12]) * 1.5 : (t - T[6]) * 1.25, st = Math.floor(s) + ease((s % 1) / 0.45), mine = Math.floor((st + i) / 2) * 2 - i; o.visible = walk || back || stand; const z = stand ? 0.05 + (i ? 0.08 : 0) : back ? 0.1 - 0.42 * mine : -1.3 + 0.42 * mine; o.position.set(UX + (i ? 0.21 : -0.1), 0.86 + (stand ? 0 : 0.05 * Math.max(0, Math.sin((s + i) * Math.PI))), Math.max(-2.2, Math.min(1.6, z))); o.rotation.z = back ? Math.PI : 0; o.scale.setScalar(1); });
    const fc = b(t, T[9], AGAIN) || b(t, at(9, "better") - 0.3, T[10]) || b(t, SCREAM, SCREAM + 0.9); const say = b(t, HELLO, AGAIN) || b(t, at(9, "better") - 0.3, T[10]) ? (Math.sin(t * 13) > 0 ? 0 : 1) : t >= SCREAM ? 2 : 1; faces.forEach((o, i) => { o.visible = fc && i === say; o.position.set(UX + 0.04 + 0.01 * Math.sin(t * 1.5), 0.87, 0.1); o.rotation.z = 0; });
    lying.visible = fc; lying.position.set(UX + 0.04, 0.875, 0.1 - 0.4545); lying.rotation.z = 0; const fall = b(t, T[6], T[9]) ; motes.forEach((o) => { const u = o.userData, k = ((t - T[6]) * u.v * 0.7 + u.p) % 1; o.visible = fall; o.position.set(UX + u.x + 0.02 * Math.sin(t * 3 + u.p * 9), 0.79 - 1.2 * k * k, u.z); });
  } };
};
const cfg: Cfg = { dir: "count3", names: ["v_cover", "v_stand", "v_open", "v_reach", "v_reachL", "v_phone", "v_phoneO", "v_phoneG", "f_calm", "f_open", "f_o", "tips", "c_0", "c_1", "c_2", "c_3", "m_side", "m_fear", "m_sad", "m_whisper", "m_hand", "soleL", "soleR", "y_ring", "y_text"], frames: COUNT3_FRAMES, shots, cards, build, dim: /none/, hit: HIT, kick: LUNGE, bg: "#0a1016", grade: { sat: [1.0, 1.1, 1.08] }, sway: () => 0.004, dust: "#d8ffe8" };
export const Count3Short: React.FC = () => <CardShort cfg={cfg} />;
