// Drowning Is Silent: 2D cards in a 3D Victorian baths. Timed from the narration (lines.json).
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { EffectComposer } from "@react-three/postprocessing";
import { BlendFunction, BloomEffect, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { InkPass, noInkFallback, NOINK } from "./ink";
import { LensBlur } from "./lensblur";
import { GradeEffect, GRADES, gradeFor } from "./grade";
import lines from "./lines.json";

const T = lines.map((l) => l.start);
export const POOL_FRAMES = Math.round((lines[lines.length - 1].end + 0.9) * 30);
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const ease = (x: number) => { const u = clamp(x); return u * u * (3 - 2 * u); };
type V = [number, number, number];
const mix = (a: V, b: V, k: number) => a.map((v, i) => v + (b[i] - v) * k) as V;

// ---- shots: [start, camera from, camera to, look from, look to, vertical fov, focus point, blur]
type Shot = { t: number; a: V; b: V; l: V; m: V; v: number; f: V; c: number };
const S = (t: number, a: V, b: V, l: V, m: V, v: number, f: V, c = 6): Shot => ({ t, a, b, l, m, v, f, c });
const DEEP: V = [-0.5, 0.7, 3.6], DEE: V = [0.9, 1.6, 0.1], OFF: V = [-40, 1.55, 0], CUBE: V = [0.3, 0.7, 2.4];
const SHOTS: Shot[] = [
  S(0, [-0.5, 0.75, 1.5], [-0.5, 0.68, 1.9], [-0.5, 0.62, 3.6], [-0.5, 0.62, 3.6], 44, DEEP, 4),
  S(T[1], [1.8, 2.9, -3.4], [1.0, 2.3, -2.6], [0.2, 1.1, 4], [0.2, 1.1, 4], 56, DEE, 2),
  S(T[2], [2.4, 1.9, -2.2], [1.7, 1.75, -1.6], [0.5, 1.15, 1.5], [0.6, 1.2, 1.5], 50, DEE, 3),
  S(T[3], [2.6, 2.1, -1.6], [2.0, 1.8, -1.1], [-0.3, 0.3, 2], [-0.3, 0.3, 1.2], 46, [0, 0.3, 0.7], 5),
  S(T[4], [0.55, 1.25, -1.0], [0.4, 1.05, -0.8], [-0.1, 0.3, 0.5], [-0.1, 0.3, 0.5], 42, [-0.1, 0.33, 0.4], 9),
  S(T[5], [0.6, 1.75, 2.1], [0.75, 1.75, 1.8], [0.9, 1.6, 0.1], [0.9, 1.65, 0.1], 40, DEE, 9),
  S(T[6], [0.4, 1.7, -0.6], [0.1, 1.4, 0.2], [-0.5, 0.2, 5], [-0.5, 0.15, 5], 48, DEEP, 3),
  S(T[7], [0.2, 4.1, 0.9], [0.0, 3.4, 1.6], [-0.4, 0, 3.7], [-0.4, 0, 3.9], 46, [-0.4, 0, 3.7], 3),
  S(T[8], [-0.5, 0.55, 0.9], [-0.5, 0.65, 1.4], [-0.5, 0.55, 3.6], [-0.5, 0.65, 3.6], 46, DEEP, 7),
  S(T[9], [-0.5, 0.85, 1.7], [-0.5, 0.8, 2.15], [-0.5, 0.68, 3.6], [-0.5, 0.68, 3.6], 40, DEEP, 10),
  S(T[10], [-39.1, 1.8, -3.2], [-39.4, 1.7, -2.6], [-40.1, 1.2, 0], [-40.1, 1.25, 0], 46, OFF, 3),
  S(T[11], [-40, 1.65, -2.0], [-40, 1.65, -1.7], [-40, 1.55, 0], [-40, 1.58, 0], 40, OFF, 9),
  S(T[12], [-40, 1.5, -2.6], [-40, 1.5, -2.25], [-40, 1.45, -0.6], [-40, 1.45, -0.6], 40, [-40, 1.5, -0.6], 14),
  S(T[13], [1.5, 0.85, 0.15], [1.1, 0.95, 0.05], [-1, 1.15, -0.15], [-1, 1.2, -0.15], 50, [0, 1.2, -0.2], 5),
  S(T[14], [-39.6, 1.6, -3.3], [-39.4, 1.6, -2.7], [-39.45, 1.45, 1], [-39.35, 1.5, 1], 46, [-39.2, 1.5, 0.9], 4),
  S(T[15], [-40.1, 1.7, -1.8], [-40.05, 1.68, -1.55], [-40, 1.55, 0], [-40, 1.58, 0], 42, OFF, 9),
  S(T[16], [-40.2, 1.75, -2.4], [-40.1, 1.7, -2.0], [-40, 1.55, 0], [-40, 1.6, 0], 44, OFF, 5),
  S(T[17], [-40, 1.8, -3.2], [-40, 1.75, -2.7], [-40, 2.25, 0], [-40, 2.2, 0], 50, OFF, 4),
  S(T[18], [-40.0, 1.85, -1.7], [-39.98, 1.9, -0.75], [-39.98, 1.95, 0.45], [-39.98, 1.92, 0.45], 42, [-40, 1.9, 0.4], 6),
];

type Card = { show: boolean; tex: string; pos: V; h: number; roll?: number; flat?: boolean };
const cards = (t: number): Record<string, Card> => {
  const fr = Math.floor(t * 30), on = (a: number, b = 99) => t >= T[a] && t < (b > 18 ? 1e9 : T[b]);
  const blink = fr % 83 < 4, breathe = 0.006 * Math.sin(t * 4);
  const office = on(10, 13) || on(14);
  const torch = on(5, 10);
  const tex = office ? (on(11, 13) ? "dee_look_phone" : "dee_shock_phone") : torch ? (on(7, 10) ? "dee_shock_torch" : "dee_calm_torch") : blink ? "dee_blink_none" : "dee_calm_none";
  const walk = ease((t - T[13]) / (T[14] - T[13]));
  const two = Math.floor(t * 12) / 12;
  return {
    dee: { show: (on(1, 4) && !on(3, 4)) || on(5, 6) || (office && !on(18)), tex, pos: office ? [-40, 0.02 + breathe, 0] : [DEE[0], 0.27 + breathe, DEE[2]], h: 1.75 },
    // frame 0: something's hand coming up out of black water
    rise: { show: t < T[1], tex: Math.floor(fr / 10) % 2 ? "hand_a" : "hand_b", pos: [-0.5, 1.0 + 0.28 * ease(t / 2.2), 3.6], h: 1.25, roll: Math.PI },
    tap: { show: on(3, 6) && t < T[5] + 1.3, tex: Math.floor(t * 3.2) % 2 ? "hand_a" : "hand_b", pos: [-0.1, 0.37, 0.05], h: 1.05, flat: true },
    head: { show: on(8, 10), tex: on(9) && (t - T[9]) > 1.8 ? "creep_open" : "creep_shut", pos: [-0.5, -1.2 + 1.18 * ease((t - T[8]) / 2.6), 3.6], h: 1.35, roll: on(9) ? 0.3 * ease((t - T[9]) / 0.8) : 0 },
    walker: { show: on(13, 14), tex: "creepbody", pos: [-4.6 + 4.4 * walk, 0.27 + 0.05 * Math.abs(Math.sin(two * 9)), 0.2], h: 2.3, roll: 0.05 * Math.sin(two * 9) },
    shade: { show: on(14, 15) && t > T[14] + 1.2, tex: "creep_shut", pos: [-39.2, 0.95, 1.05], h: 1.5 },
    reach: { show: on(16, 18), tex: "hand_a", pos: [-39.74, 0.74 + 0.45 * (1 - ease((t - T[16]) / 1.6)), -0.12], h: 0.62, roll: -0.55 },
    behind: { show: on(16, 18), tex: t > T[17] ? "creep_grin" : "creep_open", pos: [-39.6, 0.35 + 0.55 * ease((t - T[16]) / 2.2), 0.5], h: 1.75 },
    face: { show: on(18), tex: "creep_grin", pos: [-40, 0.85, 0.45], h: 1.7 },
    phone: { show: on(12, 13), tex: "phone_999", pos: [-40, 0.95, -0.6], h: 1.05 },
  };
};

let seed = 7; const rnd = (a: number, b: number) => { seed = (seed * 16807) % 2147483647; return a + (b - a) * (seed / 2147483647); };
const tex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, rx = 1, ry = 1) => {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")!);
  const x = new THREE.CanvasTexture(c); x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 8; x.wrapS = x.wrapT = THREE.RepeatWrapping; x.repeat.set(rx, ry); return x;
};
const tiles = (base: string, alt: string, grout: string, rx: number, ry: number) => tex(256, 256, (g) => {
  g.fillStyle = grout; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) { g.fillStyle = rnd(0, 1) < 0.18 ? alt : base; g.fillRect(x * 64 + (y % 2) * 32 + 2, y * 32 + 2, 60, 28); if (y % 2 && x === 3) g.fillRect(2 - 32, y * 32 + 2, 60, 28); }
}, rx, ry);
const ramp = (() => { const d = new Uint8Array([100, 100, 100, 255, 170, 170, 170, 255, 255, 255, 255, 255]); const x = new THREE.DataTexture(d, 3, 1); x.minFilter = x.magFilter = THREE.NearestFilter; x.needsUpdate = true; return x; })();
const toon = (color: string, map?: THREE.Texture) => new THREE.MeshToonMaterial({ color, map: map ?? null, gradientMap: ramp });
const glow = (c: string, k: number, o = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), fog: false, transparent: o < 1, opacity: o, depthWrite: o === 1 });

const build = (maps: Record<string, THREE.Texture>) => {
  seed = 7;
  const root = new THREE.Group();
  const add = (geo: THREE.BufferGeometry, m: THREE.Material, p: V, cast = true) => { const o = new THREE.Mesh(geo, m); o.position.set(...p); o.castShadow = cast; o.receiveShadow = true; root.add(o); return o; };
  const box = (p: V, d: V, m: THREE.Material, cast = true) => add(new THREE.BoxGeometry(...d), m, p, cast);
  const cyl = (p: V, r: number, h: number, m: THREE.Material, r2 = r) => add(new THREE.CylinderGeometry(r2, r, h, 20), m, p);
  const cream = toon("#e9ddba"), stone = toon("#d8c9a4", tiles("#ffffff", "#e8dcc0", "#8d8266", 6, 1)), wall = toon("#ffffff", tiles("#2a7d86", "#3a9aa0", "#123c48", 7, 3)), dado = toon("#ffffff", tiles("#e6e0c8", "#b8323c", "#7a745c", 10, 0.4)), poolT = toon("#ffffff", tiles("#54c4c0", "#3aa8ac", "#d8f2ea", 6, 2)), brass = toon("#d9a441"), red = toon("#c8333d"), white = toon("#f2efe6"), iron = toon("#27414f");
  // deck between the two pools, side decks, pool shells
  box([0, 0.12, -0.2], [14, 0.26, 1.6], stone);
  for (const s of [-1, 1]) { box([s * 6, 0.12, 6.3], [2, 0.26, 11.6], stone); box([s * 6, 0.12, -5.3], [2, 0.26, 8.6], stone); box([s * 5, -0.3, 6.3], [0.05, 0.9, 11.6], poolT, false); box([s * 5, -0.3, -5.3], [0.05, 0.9, 8.6], poolT, false); }
  for (const z of [0.62, -1.02]) { box([0, 0.27, z], [10, 0.07, 0.14], cream); box([0, -0.3, z], [10, 0.9, 0.04], poolT, false); }
  // walls, dado, arched windows, moon (both ends)
  for (const [z, d] of [[12.6, -1], [-10.1, 1]] as const) {
    box([0, 3.2, z], [14, 6.4, 0.2], wall, false); box([0, 0.85, z + d * 0.12], [14, 1.2, 0.06], dado, false);
    for (const x of [-4, 0, 4]) {
      const sh = new THREE.Shape(); sh.moveTo(-1, 0); sh.lineTo(-1, 1.7); sh.absarc(0, 1.7, 1, Math.PI, 0, true); sh.lineTo(1, 0); sh.closePath();
      const w = add(new THREE.ShapeGeometry(sh, 24), glow("#24428c", 1), [x, 1.9, z + d * 0.14], false); w.rotation.y = d < 0 ? Math.PI : 0;
      const rim = add(new THREE.TorusGeometry(1.02, 0.07, 8, 32, Math.PI), cream, [x, 3.6, z + d * 0.18]); rim.rotation.y = d < 0 ? Math.PI : 0;
      for (const dx of [-1.02, 0, 1.02]) box([x + dx, dx ? 2.75 : 3.2, z + d * 0.18], [0.08, dx ? 1.7 : 2.6, 0.08], cream, false);
      box([x, 3.0, z + d * 0.18], [2.1, 0.07, 0.07], cream, false); box([x, 1.88, z + d * 0.2], [2.3, 0.12, 0.2], cream);
    }
    add(new THREE.SphereGeometry(0.34, 24, 18), glow("#eefbff", 2.4), [d < 0 ? -0.9 : 1.1, 4.0, z + d * 0.22], false);
    for (const x of [-2, 2, -6, 6]) { cyl([x, 2.6, z + d * 0.5], 0.2, 5.2, cream); cyl([x, 0.3, z + d * 0.5], 0.3, 0.2, stone); cyl([x, 5.2, z + d * 0.5], 0.3, 0.24, stone); const lamp = add(new THREE.SphereGeometry(0.13, 16, 12), glow("#ffc46a", 2.6), [x, 2.7, z + d * 0.78], false); lamp.castShadow = false; }
  }
  for (const s of [-1, 1]) { const w = box([s * 7.05, 3.2, 1.2], [0.2, 6.4, 22.8], wall, false); w.receiveShadow = true; box([s * 6.92, 0.85, 1.2], [0.06, 1.2, 22.8], dado, false); }
  for (let z = -8; z <= 11; z += 3.8) { const b = box([0, 6.0, z], [14, 0.14, 0.14], iron, false); b.castShadow = false; }
  // life rings, ladder, lane ropes, bench, towel
  for (const [x, y, z, ry] of [[-6.9, 2.0, 3, Math.PI / 2], [6.9, 2.0, 6, -Math.PI / 2], [2, 1.7, 12.4, Math.PI], [-2.6, 1.6, -9.9, 0]]) { const r = add(new THREE.TorusGeometry(0.4, 0.11, 12, 32), red, [x, y, z]); r.rotation.y = ry; for (let k = 0; k < 4; k++) { const a = (k * Math.PI) / 2 + Math.PI / 4, s = add(new THREE.TorusGeometry(0.4, 0.115, 12, 8, 0.4), white, [x, y, z]); s.rotation.set(0, ry, a - 0.2); } }
  for (const x of [2.5, 2.9]) { cyl([x, 0.55, 0.75], 0.03, 1.0, brass); }
  for (let y = 0; y < 3; y++) box([2.7, -0.05 + y * 0.18, 0.75], [0.4, 0.04, 0.1], brass);
  for (const x of [-2.6, 1.9]) for (let z = 1.2; z < 12; z += 0.34) { const f = add(new THREE.SphereGeometry(0.07, 10, 8), [red, white, iron][Math.floor(z / 1.7) % 3], [x, 0.02, z]); f.scale.set(1, 0.8, 1.5); }
  box([-3.4, 0.55, -0.82], [1.6, 0.08, 0.4], toon("#8a5230")); for (const x of [-4.1, -2.7]) box([x, 0.38, -0.82], [0.08, 0.3, 0.35], iron); box([-3.2, 0.62, -0.82], [0.5, 0.08, 0.42], toon("#f2b632"));
  // water: two animated sheets
  const water = toon("#0b5c62", tex(512, 512, (g) => { g.fillStyle = "#c8ffff"; g.fillRect(0, 0, 512, 512); g.strokeStyle = "#ffffff"; g.lineWidth = 7; g.fillStyle = "#5fb6c4"; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 60; i++) { const x = rnd(0, 440), y = rnd(10, 500); g.globalAlpha = rnd(0.25, 0.8); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 25, y - 16, x + 55, y); g.stroke(); } }, 3, 4));
  water.emissive = new THREE.Color("#04303a");
  const sheets = [[6.6, 11.9], [-5.6, 9.1]].map(([z, len]) => { const g = new THREE.PlaneGeometry(10, len, 40, 46); g.rotateX(-Math.PI / 2); const o = add(g, water, [0, 0, z], false); o.layers.set(NOINK); return o; });
  const rings = Array.from({ length: 6 }, () => { const r = add(new THREE.TorusGeometry(0.5, 0.012, 6, 40), glow("#bffcf0", 1, 0.55), [0, 0.015, 0], false); r.rotation.x = Math.PI / 2; r.layers.set(NOINK); return r; });
  // floats stacked by the deck, lamps that can be switched off are tagged by colour
  for (let k = 0; k < 5; k++) box([2.1, 0.32 + k * 0.09, -0.1], [0.7, 0.08, 0.42], [red, brass, white][k % 3]);
  // office
  const paint = toon("#4b6a66"), wood = toon("#7a4a2c"), dark = toon("#2a2320");
  box([-40, -0.06, 0], [8, 0.1, 6], toon("#57493c"), false);
  box([-41.75, 2, 1], [3.5, 4, 0.12], paint, false); box([-37.3, 2, 1], [2.3, 4, 0.12], paint, false); box([-39.2, 3.4, 1], [1.7, 1.4, 0.12], paint, false);
  box([-39.2, 0.7, 1.04], [1.6, 1.4, 0.08], wood); box([-39.2, 2.55, 1.04], [1.6, 0.34, 0.08], wood); box([-39.82, 1.85, 1.04], [0.36, 1.2, 0.08], wood); box([-38.58, 1.85, 1.04], [0.36, 1.2, 0.08], wood);
  add(new THREE.PlaneGeometry(0.95, 1.1), glow("#5f8f8a", 0.8), [-39.2, 1.85, 1.06], false).rotation.y = Math.PI;
  add(new THREE.SphereGeometry(0.05, 10, 8), brass, [-38.55, 1.15, 0.96], false);
  box([-41.4, 0.75, 0.55], [1.3, 0.08, 0.6], wood); box([-41.4, 0.36, 0.7], [1.2, 0.72, 0.1], dark); box([-41.3, 2.2, 0.92], [0.9, 0.6, 0.04], cream, false);
  add(new THREE.SphereGeometry(0.1, 14, 10), glow("#ffc46a", 2.2), [-41.6, 1.05, 0.5], false);
  // cards
  const card: Record<string, THREE.Mesh> = {};
  for (const n of ["dee", "rise", "tap", "head", "walker", "shade", "reach", "behind", "face", "phone"]) {
    const geo = new THREE.PlaneGeometry(1, 1); geo.translate(0, 0.5, 0);
    const o = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ alphaTest: 0.5, side: THREE.DoubleSide, emissive: new THREE.Color(0.17, 0.19, 0.2) }));
    o.layers.set(NOINK); o.castShadow = n === "dee" || n === "walker";
    if (/creep|hand|head|walker|behind|face|reach|rise|tap/.test(n)) (o.material as THREE.MeshLambertMaterial).emissive = new THREE.Color(0.05, 0.07, 0.07);
    if (n === "shade") { const m = o.material as THREE.MeshLambertMaterial; m.color = new THREE.Color("#000000"); m.emissive = new THREE.Color("#000000"); } root.add(o); card[n] = o;
  }
  const under = add(new THREE.PlaneGeometry(1.2, 2.6), new THREE.MeshBasicMaterial({ map: maps.creepbody, color: new THREE.Color("#8fb8ae"), transparent: true, opacity: 0.55, depthWrite: false }), [-0.4, 0.04, 3.7], false); under.rotation.set(-Math.PI / 2, 0, 0.5); under.layers.set(NOINK);
  const light = <L extends THREE.Light>(l: L, p: V) => { l.position.set(...p); root.add(l); return l; };
  light(new THREE.HemisphereLight("#8fb0e0", "#0d3a40", 0.75), [0, 5, 0]);
  const moon = light(new THREE.DirectionalLight("#9fbcff", 0.85), [-3, 7, 4]); moon.castShadow = true; moon.shadow.mapSize.set(1024, 1024); Object.assign(moon.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9 });
  const lamps = [light(new THREE.PointLight("#ffac55", 9, 9, 1.5), [2.8, 2.4, -0.2]), light(new THREE.PointLight("#ffac55", 7, 8, 1.5), [-3, 2.4, 11]), light(new THREE.PointLight("#ffac55", 6, 7, 1.5), [2, 2.2, -5])];
  light(new THREE.PointLight("#39e6d0", 3, 7, 1.4), [-0.5, 0.7, 2.2]);
  light(new THREE.PointLight("#ffb865", 5, 7, 1.4), [-41.5, 1.5, -0.2]); light(new THREE.PointLight("#8fb6ff", 4, 6, 1.4), [-39, 2.4, -1.6]);
  const torch = light(new THREE.SpotLight("#fff2c4", 0, 14, 0.3, 0.45, 1.0), [0.55, 1.5, 0.3]); torch.target.position.set(-0.4, 0, 3.7); root.add(torch.target);
  const glows: THREE.Mesh[] = []; root.traverse((o) => { const m = (o as THREE.Mesh).material as THREE.MeshBasicMaterial | undefined; if (m?.isMeshBasicMaterial && m.color.r > 1.5 && m.color.b < 1 && o.position.x > -20) glows.push(o as THREE.Mesh); });
  return { root, card, sheets, rings, lamps, glows, torch, under, maps };
};

const NAMES = ["creep_shut", "creep_open", "creep_grin", "creepbody", "hand_a", "hand_b", "phone_999", "dee_calm_none", "dee_blink_none", "dee_calm_torch", "dee_shock_torch", "dee_shock_phone", "dee_look_phone"];
const useMaps = () => {
  const [maps, set] = useState<Record<string, THREE.Texture> | null>(null);
  const [h] = useState(() => delayRender("pool cards"));
  useEffect(() => { Promise.all(NAMES.map((n) => new THREE.TextureLoader().loadAsync(staticFile(`pool1/${n}.png`)).then((t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return [n, t] as const; }))).then((r) => { set(Object.fromEntries(r)); continueRender(h); }); }, [h]);
  return maps;
};

const Inner: React.FC<{ maps: Record<string, THREE.Texture> }> = ({ maps }) => {
  const f = useCurrentFrame(), t = f / 30;
  const { camera, scene, advance } = useThree();
  const [wait] = useState(() => delayRender("composer"));
  useEffect(() => { const id = setTimeout(() => { advance(performance.now()); continueRender(wait); }, 150); return () => clearTimeout(id); }, [f, advance, wait]);
  const w = useMemo(() => build(maps), [maps]);
  const fx = useMemo(() => ({ ink: new InkPass(scene, camera as THREE.PerspectiveCamera), lens: new LensBlur({ maxCoC: 24, nearScale: 1.2 }), bloom: new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.7, luminanceThreshold: 1.0, luminanceSmoothing: 0.2, mipmapBlur: true, levels: 6, radius: 0.6 }), tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }), grade: new GradeEffect(GRADES.golden, 0.5) }), [camera, scene]);
  const post = useMemo(() => (
    <EffectComposer multisampling={2}>
      <primitive object={fx.ink} dispose={null} /><primitive object={fx.lens.pre} dispose={null} /><primitive object={fx.lens.main} dispose={null} />
      <primitive object={fx.bloom} dispose={null} /><primitive object={fx.tone} dispose={null} /><primitive object={fx.grade} dispose={null} />
    </EffectComposer>
  ), [fx]);
  let i = 0; while (i + 1 < SHOTS.length && t >= SHOTS[i + 1].t) i++;
  const s = SHOTS[i], end = i + 1 < SHOTS.length ? SHOTS[i + 1].t : POOL_FRAMES / 30, k = clamp((t - s.t) / (end - s.t));
  const u = 1 - (1 - k) ** 1.6; // keeps creeping, never stops dead
  const cam = camera as THREE.PerspectiveCamera, pos = mix(s.a, s.b, u), look = mix(s.l, s.m, u);
  // jolt when the last thing lunges, and a slow kick when the door goes
  const kickAge = f - Math.round(T[18] * 30), kick = kickAge >= 0 && kickAge < 14 ? 0.04 * (kickAge % 2 ? 1 : -1) * (1 - kickAge / 14) : 0;
  const whip = 0;
  cam.position.set(pos[0] + kick, pos[1] + kick, pos[2]); cam.lookAt(look[0] + whip, look[1], look[2]); cam.fov = s.v; cam.updateProjectionMatrix(); cam.layers.enable(NOINK);
  const C = cards(t);
  for (const [n, c] of Object.entries(C)) {
    const o = w.card[n], m = o.material as THREE.MeshLambertMaterial, map = w.maps[c.tex], img = map.image as HTMLImageElement;
    o.visible = c.show; if (m.map !== map) { m.map = map; m.emissiveMap = map; m.needsUpdate = true; }
    o.position.set(...c.pos); o.scale.set((c.h * img.width) / img.height, c.h, 1);
    if (n === "shade") o.rotation.set(0, Math.PI, 0); else if (c.flat) o.rotation.set(Math.PI / 2, 0, 0); else o.rotation.set(0, Math.atan2(cam.position.x - c.pos[0], cam.position.z - c.pos[2]), c.roll ?? 0);
  }
  const lit = t < T[2] + 1.7; // she switches the lamps off
  w.lamps.forEach((l, n) => { l.intensity = lit ? [9, 7, 6][n] : n === 0 ? 1.2 : 0.4; });
  w.glows.forEach((g) => { g.visible = lit; });
  w.torch.intensity = t >= T[5] && t < T[8] ? 30 : t >= T[8] && t < T[10] ? 3 : 0;
  w.under.visible = t >= T[7] && t < T[8];
  for (const sh of w.sheets) { const p = sh.geometry.attributes.position as THREE.BufferAttribute; for (let v = 0; v < p.count; v++) { const x = p.getX(v), z = p.getZ(v) + sh.position.z; p.setY(v, 0.018 * Math.sin(x * 2.6 + t * 2.1) + 0.014 * Math.sin(z * 3.3 - t * 1.7)); } p.needsUpdate = true; sh.geometry.computeVertexNormals(); }
  w.rings.forEach((r, n) => { const q = (t * (n < 3 ? 0.45 : 0.25) + n / 3) % 1; r.visible = t < T[10] && !(n >= 3 && t < T[3]); r.position.set(-0.5 + (n < 3 ? 0 : 0.9), 0.02, n < 3 ? 3.6 : 6.5); r.scale.setScalar(0.5 + q * 1.8); (r.material as THREE.MeshBasicMaterial).opacity = 0.3 * (1 - q); });
  noInkFallback(w.root);
  const d = new THREE.Vector3(); cam.getWorldDirection(d);
  fx.lens.focus = Math.max(0.3, new THREE.Vector3(...s.f).sub(cam.position).dot(d)); fx.lens.cInf = s.c;
  gradeFor(fx.grade, "golden"); fx.grade.amount = 0.5;
  return <><primitive object={w.root} dispose={null} />{post}</>;
};

export const PoolShort: React.FC = () => {
  const maps = useMaps();
  return (
    <AbsoluteFill style={{ background: "#061621" }}>
      {maps && (
        <ThreeCanvas width={1080} height={1920} dpr={0.75} shadows gl={{ antialias: false, stencil: false }} camera={{ fov: 46, near: 0.1, far: 80 }}>
          <Inner maps={maps} />
        </ThreeCanvas>
      )}
    </AbsoluteFill>
  );
};
