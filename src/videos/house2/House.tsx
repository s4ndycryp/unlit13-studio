// UNLIT13 look test: 2D cards in a 3D toon bedroom. Ink pass, thin-lens DOF, bloom, grade from the cartoon-3d-short templates.
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, continueRender, delayRender, getInputProps, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { EffectComposer } from "@react-three/postprocessing";
import { BlendFunction, BloomEffect, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { InkPass, noInkFallback, NOINK } from "./ink";
import { LensBlur } from "./lensblur";
import { GradeEffect, GRADES, gradeFor } from "./grade";
import { girl, thing, Pose, Thing } from "./chars";

export const HOUSE_FRAMES = 270; // 9 s at 30 fps
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const glide = (x: number) => { const u = clamp(x); return u * u * u * (u * (6 * u - 15) + 10); }; // quintic, eases both ends
const ramp = (f: number, a: number, b: number) => glide((f - a) / (b - a));
type V = [number, number, number];
const mix = (a: V, b: V, k: number) => a.map((v, i) => v + (b[i] - v) * k) as V;

// ---- story: one unbroken take. 0 eyes slide to the noise | 50 turn | 100 walk up | 165 the door swings | 195 scream, lamp dies
const poseAt = (f: number): Pose => {
  const blink = f % 47 === 23 || f % 47 === 26 ? 0.5 : f % 47 === 24 || f % 47 === 25 ? 0.05 : 0;
  const o: Pose = { view: "front", eye: blink || 1, lx: 0, ly: 0, mouth: "flat", brow: 0.6, br: 5 * Math.sin(f / 7), lift: 0, arms: 0, iris: 27, tilt: 0 };
  if (f < 50) return { ...o, eye: blink || 1.12, lx: f < 12 ? 0 : f < 30 ? -1 : 1, mouth: f < 30 ? "flat" : "o", iris: 22 };
  if (f < 100) return { ...o, view: "side", torch: true, mouth: f < 78 ? "flat" : "o", brow: 0.8, tilt: f < 78 ? 0 : -14 };
  if (f < 165) return { ...o, view: "side", torch: true, walk: true, ph: ((f - 100) / 24) % 1, mouth: "wobble", br: 0 };
  if (f < 198) return { ...o, view: "side", torch: true, eye: 1.15, mouth: "o", iris: 18 };
  const k = ramp(f, 198, 205);
  return { ...o, eye: 1.18, mouth: "scream", brow: 1, lift: 70 * k, arms: k, iris: 13, br: 0, tilt: f < 222 ? 8 * Math.sin(f * 2.2) * (1 - ramp(f, 205, 222)) : 0 };
};
const thingAt = (f: number): Thing => f < 165 ? { grin: 0, lid: ramp(f, 80, 90), lean: 0, reach: 0.25 * ramp(f, 140, 165), lx: -1 } : { grin: ramp(f, 175, 195), lid: 1, lean: -30 * ramp(f, 168, 195), reach: ramp(f, 166, 190), lx: f < 198 ? -1 : 0 };
const girlPos = (f: number): V => (f < 50 ? [0.02, 0, 0.75] : f < 100 ? [-0.55, 0, 1.05] : f < 196 ? mix([-0.55, 0, 1.05], [0.2, 0, 1.6], clamp((f - 100) / 65)) : [-0.22, 0, 0.8]);
const thingPos = (f: number): V => (f < 196 ? [1.04, 0, 2.55] : [0.38, 0, 1.5]);
// camera: two framings are cuts (the scream), everything else is one gliding move that never fully stops
const camAt = (f: number): { pos: V; look: V; fov: number; focus: V; cInf: number } => {
  const creep = (f % 270) * 0.0004, g = girlPos(f);
  if (f >= 196) { const k = ramp(f, 196, 270); return { pos: mix([-0.18, 1.14, -1.55], [-0.24, 1.14, -1.2], k), look: [-0.2, 1.1, 0.8], fov: 40, focus: [g[0], 1.1, g[2]], cInf: 13 }; }
  const A = { p: [0.0, 1.14, -1.05] as V, l: [0.05, 1.1, 0.75] as V, v: 40 }, B = { p: [-0.45, 1.6, -2.7] as V, l: [0.2, 1.05, 1.9] as V, v: 50 }, C = { p: [-0.55, 1.05, -0.95] as V, l: [0.35, 0.95, 2.0] as V, v: 46 }, D = { p: [0.45, 1.3, -0.1] as V, l: [0.75, 1.25, 2.4] as V, v: 38 };
  const k1 = ramp(f, 40, 72), k2 = ramp(f, 96, 150), k3 = ramp(f, 158, 188);
  const pos = mix(mix(mix(A.p, B.p, k1), C.p, k2), D.p, k3), look = mix(mix(mix(A.l, B.l, k1), C.l, k2), D.l, k3);
  return { pos: [pos[0], pos[1], pos[2] + creep], look, fov: A.v + (B.v - A.v) * k1 + (C.v - B.v) * k2 + (D.v - C.v) * k3, focus: f < 60 ? [g[0], 1.1, g[2]] : f < 160 ? [g[0], 0.9, g[2]] : [0.9, 1.3, 2.4], cInf: f < 50 ? 13 : 3 + 6 * k3 };
};

// ---- world
let seed = 4; const rnd = (a: number, b: number) => { seed = (seed * 16807) % 2147483647; return a + (b - a) * (seed / 2147483647); };
const tex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, rep?: [number, number]) => {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); }
  return t;
};
const toonRamp = (() => { const d = new Uint8Array([90, 90, 90, 255, 160, 160, 160, 255, 255, 255, 255, 255]); const t = new THREE.DataTexture(d, 3, 1); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const mat = (c: string, map?: THREE.Texture) => new THREE.MeshToonMaterial({ color: c, map: map ?? null, gradientMap: toonRamp });
const glow = (c: string, k: number) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), fog: false });
const planks = () => tex(512, 512, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = `hsl(${22 + rnd(-4, 4)},${55}%,${34 + rnd(-6, 6)}%)`; g.fillRect(i * 64, 0, 64, 512); g.fillStyle = "#2a130c"; g.fillRect(i * 64, 0, 3, 512); g.fillRect(i * 64, rnd(0, 500), 64, 3); for (let k = 0; k < 18; k++) { g.fillStyle = "rgba(60,25,10,.18)"; g.fillRect(i * 64 + rnd(6, 56), rnd(0, 480), 2, rnd(12, 60)); } } }, [2.5, 3]);
const paper = () => tex(256, 256, (g) => { g.fillStyle = "#2f8b97"; g.fillRect(0, 0, 256, 256); g.fillStyle = "#277a88"; for (let x = 0; x < 256; x += 64) g.fillRect(x, 0, 30, 256); g.fillStyle = "#63b7bd"; for (let i = 0; i < 16; i++) { const x = (i % 4) * 64 + 46, y = Math.floor(i / 4) * 64 + ((i % 4) % 2) * 32 + 12; g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); } }, [3, 2]);
const grain = (base: string) => tex(256, 256, (g) => { g.fillStyle = base; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 60; i++) { g.fillStyle = "rgba(40,15,8,.16)"; g.fillRect(rnd(0, 250), rnd(0, 220), 3, rnd(20, 90)); } });

const buildWorld = () => {
  seed = 4;
  const root = new THREE.Group();
  const add = (geo: THREE.BufferGeometry, m: THREE.Material, p: V, parent: THREE.Object3D = root, cast = true) => { const o = new THREE.Mesh(geo, m); o.position.set(...p); o.castShadow = cast; o.receiveShadow = true; parent.add(o); return o; };
  const box = (p: V, d: V, m: THREE.Material, parent?: THREE.Object3D, cast = true) => add(new THREE.BoxGeometry(...d), m, p, parent, cast);
  const ball = (p: V, r: number, m: THREE.Material, s: V = [1, 1, 1], parent?: THREE.Object3D) => { const o = add(new THREE.SphereGeometry(r, 20, 14), m, p, parent); o.scale.set(...s); return o; };
  const cyl = (p: V, r: number, h: number, m: THREE.Material, r2 = r) => add(new THREE.CylinderGeometry(r2, r, h, 24), m, p);
  const wall = mat("#ffffff", paper()), wood = mat("#ffffff", grain("#8a4526")), wood2 = mat("#ffffff", grain("#b06534")), cream = mat("#f1dfb8"), red = mat("#c2283a"), pink = mat("#e0587a"), teal = mat("#1fa592"), yellow = mat("#f2b632"), blue = mat("#3457b8"), white = mat("#eee8dc"), dark = mat("#0b0710"), brass = mat("#d79a3a");
  const q = (w: number, h: number, m: THREE.Material, p: V, rx: number, ry = 0) => { const o = add(new THREE.PlaneGeometry(w, h), m, p, root, false); o.rotation.set(rx, ry, 0); return o; };
  q(5, 9, mat("#ffffff", planks()), [0, 0, -1], -Math.PI / 2); q(5, 9, mat("#cdb99a"), [0, 3.2, -1], Math.PI / 2);
  q(9, 3.2, wall, [-2.5, 1.6, -1], 0, Math.PI / 2); q(9, 3.2, wall, [2.5, 1.6, -1], 0, -Math.PI / 2);
  // back wall with a real window hole
  const X0 = -1.55, X1 = -0.35, Z0 = 1.05, Z1 = 2.45;
  const piece = (x0: number, x1: number, y0: number, y1: number) => { const m = wall.clone(); m.map = paper(); m.map.repeat.set((x1 - x0) * 0.6, (y1 - y0) * 0.6); box([(x0 + x1) / 2, (y0 + y1) / 2, 3.06], [x1 - x0, y1 - y0, 0.12], m, root, false); };
  piece(-2.5, X0, 0, 3.2); piece(X1, 2.5, 0, 3.2); piece(X0, X1, 0, Z0); piece(X0, X1, Z1, 3.2);
  for (const x of [X0, (X0 + X1) / 2, X1]) box([x, (Z0 + Z1) / 2, 3], [0.055, Z1 - Z0 + 0.06, 0.09], cream);
  for (const y of [Z0, (Z0 + Z1) / 2, Z1]) box([(X0 + X1) / 2, y, 3], [X1 - X0 + 0.06, 0.055, 0.09], cream);
  box([(X0 + X1) / 2, Z0 - 0.05, 2.93], [1.42, 0.06, 0.22], cream);
  add(new THREE.SphereGeometry(0.34, 24, 18), glow("#fff0c0", 2.6), [-1.55, 2.75, 7], root, false);
  q(14, 10, new THREE.MeshBasicMaterial({ map: tex(64, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, "#0d1650"); gr.addColorStop(0.55, "#2d3f9a"); gr.addColorStop(0.75, "#8a55b0"); g.fillStyle = gr; g.fillRect(0, 0, 64, 256); }), fog: false }), [-1, 2, 9], 0, Math.PI);
  for (let i = 0; i < 60; i++) add(new THREE.SphereGeometry(rnd(0.008, 0.018), 6, 6), glow("#dfe8ff", 3), [rnd(-4, 2), rnd(1.4, 4.5), 8.9], root, false);
  for (let i = 0; i < 14; i++) { const h = rnd(0.6, 1.7), x = -3.6 + i * 0.32, z = 7.6 + rnd(0, 1); box([x, h / 2, z], [0.3, h, 0.3], dark); if (i % 2) box([x, h - 0.2, z - 0.16], [0.07, 0.09, 0.01], glow("#ffb648", 2)); }
  for (const [x0, x1] of [[-1.92, -1.46], [-0.44, 0.02]]) { const g = new THREE.PlaneGeometry(x1 - x0, 2.15, 40, 1), p = g.attributes.position as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) p.setZ(i, 0.055 * Math.sin(((p.getX(i) / (x1 - x0)) + 0.5) * 22)); g.computeVertexNormals(); const m = mat("#c2283a"); m.side = THREE.DoubleSide; add(g, m, [(x0 + x1) / 2, 1.62, 2.86]); }
  const rod = cyl([-0.95, 2.74, 2.84], 0.02, 2.2, brass); rod.rotation.z = Math.PI / 2;
  box([0, 0.09, 2.97], [5, 0.18, 0.05], cream); box([-2.47, 0.09, 0], [0.05, 0.18, 7], cream); box([2.47, 0.09, 0], [0.05, 0.18, 7], cream);
  // wardrobe
  const X = 1.16, Z = 2.62;
  box([X - 0.68, 1.1, Z], [0.08, 2.2, 0.66], wood); box([X + 0.68, 1.1, Z], [0.08, 2.2, 0.66], wood); box([X, 2.24, Z], [1.52, 0.12, 0.72], wood); box([X, 0.08, Z], [1.44, 0.16, 0.66], wood); box([X, 2.34, Z - 0.02], [1.62, 0.07, 0.8], wood2); box([X, 1.14, Z + 0.3], [1.3, 2.0, 0.04], dark, root, false);
  const doors = [-1, 1].map((s) => { const h = new THREE.Group(); h.position.set(X + s * 0.64, 0, Z - 0.35); root.add(h); box([-s * 0.318, 1.16, 0], [0.63, 1.98, 0.05], wood2, h); box([-s * 0.318, 1.66, -0.035], [0.45, 0.76, 0.02], wood, h); box([-s * 0.318, 0.66, -0.035], [0.45, 0.86, 0.02], wood, h); ball([-s * 0.56, 1.14, -0.07], 0.035, brass, [1, 1, 1], h); return h; });
  // bed, teddy, nightstand, lamp
  box([-1.72, 0.28, 1.35], [1.35, 0.26, 2.25], wood); box([-1.72, 0.72, 2.45], [1.45, 1.1, 0.12], wood2); box([-1.72, 0.48, 1.35], [1.28, 0.18, 2.15], white);
  for (const x of [-2.4, -1.04]) { cyl([x, 1.32, 2.45], 0.06, 0.1, brass); box([x, 0.25, 0.25], [0.09, 0.5, 0.09], wood2); }
  const duvet = new THREE.PlaneGeometry(1.46, 1.7, 40, 50); duvet.rotateX(-Math.PI / 2); const p = duvet.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) { const u = p.getX(i) / 0.73, v = p.getZ(i); p.setY(i, 0.04 * Math.sin(u * 7 + v * 6) * Math.sin(v * 9) - 0.3 * Math.max(0, Math.abs(u) - 0.86) / 0.14); }
  duvet.computeVertexNormals(); add(duvet, mat("#1fa592"), [-1.72, 0.61, 1.05]);
  box([-1.72, 0.63, 1.9], [1.4, 0.05, 0.16], white); ball([-1.72, 0.68, 2.16], 0.3, pink, [1.7, 0.42, 0.75]);
  for (let i = 0; i < 30; i++) ball([-1.72 + rnd(-0.6, 0.6), 0.655, rnd(0.35, 1.7)], 0.03, yellow, [1, 0.12, 1]);
  const bear = mat("#b06a2a"); ball([-1.3, 0.79, 2.02], 0.13, bear, [1, 1.1, 0.9]); ball([-1.3, 0.99, 2.01], 0.105, bear);
  for (const d of [-1, 1]) { ball([-1.3 + d * 0.08, 1.08, 2.02], 0.042, bear); ball([-1.3 + d * 0.14, 0.81, 1.98], 0.05, bear, [1, 1.6, 1]); ball([-1.3 + d * 0.035, 1.01, 1.918], 0.012, dark); }
  box([-0.72, 0.31, 2.66], [0.46, 0.62, 0.42], wood2); box([-0.72, 0.45, 2.44], [0.36, 0.15, 0.02], wood); ball([-0.72, 0.45, 2.42], 0.02, brass); cyl([-0.72, 0.67, 2.66], 0.08, 0.05, brass); cyl([-0.72, 0.81, 2.66], 0.018, 0.28, brass);
  const shade = glow("#ffb04a", 1.5); add(new THREE.CylinderGeometry(0.11, 0.17, 0.22, 24, 1, true), shade, [-0.72, 1.02, 2.66], root, false);
  // shelves, rug, posters, blocks, fairy lights
  for (const y of [1.75, 2.18]) { box([2.34, y, 1.35], [0.3, 0.045, 1.3], wood2); let z = 0.8; while (z < 1.75) { const w = rnd(0.045, 0.09), h = rnd(0.2, 0.34); box([2.36, y + h / 2 + 0.022, z], [0.2, h, w], [red, teal, yellow, blue, cream, pink][Math.floor(rnd(0, 6))]); z += w + 0.008; } ball([2.34, y + 0.12, 1.9], 0.09, yellow); }
  [[1.05, red], [0.86, cream], [0.66, teal], [0.4, yellow]].forEach(([r, m], i) => cyl([0.05, 0.004 + i * 0.003, 1.05], r as number, 0.006, m as THREE.Material));
  for (const [x, y, m] of [[0.18, 1.7, yellow], [0.14, 2.3, pink]] as const) { box([x, y, 2.975], [0.34, 0.44, 0.015], cream); box([x, y, 2.962], [0.28, 0.38, 0.01], blue); ball([x, y + 0.04, 2.95], 0.08, m, [1, 1, 0.15]); }
  [[0.55, 0.5, red], [0.72, 0.62, blue], [-0.55, 0.35, yellow], [0.62, 0.55, teal]].forEach(([x, z, m], i) => { const b = box([x as number, i === 3 ? 0.195 : 0.065, z as number], [0.13, 0.13, 0.13], m as THREE.Material); b.rotation.y = rnd(0, 1.5); });
  for (let i = 0; i < 25; i++) ball([-2.45 + i * 0.2, 2.92 - 0.09 * Math.abs(Math.sin(i * 0.8)), 2.93], 0.022, glow(["#ff6a2a", "#ffd23a", "#3ae0c8", "#ff4a8a"][i % 4], 3));

  // ---- cards: 800x1200 canvas, lit by the scene, a little self-light so faces stay readable
  const card = (h: number, self: number) => {
    const c = document.createElement("canvas"); c.width = 800; c.height = 1200;
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const geo = new THREE.PlaneGeometry((h * 2) / 3, h); geo.translate(0, h / 2, 0);
    const o = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ map: t, emissiveMap: t, emissive: new THREE.Color(self, self, self), alphaTest: 0.5, side: THREE.DoubleSide }));
    o.layers.set(NOINK); o.castShadow = true; o.receiveShadow = false; root.add(o);
    let key = "";
    return { o, draw: (k: string, fn: (g: CanvasRenderingContext2D) => void) => { if (k === key) return; key = k; const g = c.getContext("2d")!; g.clearRect(0, 0, 800, 1200); fn(g); t.needsUpdate = true; } };
  };
  const her = card(1.62, 0.3), it = card(2.2, 0.55);

  // ---- light: warm lamp key, cold blue fill and moon, violet from inside the wardrobe
  const light = <T extends THREE.Light>(l: T, p: V) => { l.position.set(...p); root.add(l); return l; };
  light(new THREE.HemisphereLight("#8fa6ff", "#4a2350", 0.8), [0, 3, 0]);
  const lamp = light(new THREE.PointLight("#ff9a3c", 5, 7, 1.6), [-0.62, 1.15, 2.4]);
  const moon = light(new THREE.DirectionalLight("#86a8ff", 1.6), [-2.2, 3.6, 5]); moon.castShadow = true; moon.shadow.mapSize.set(2048, 2048);
  const key = light(new THREE.SpotLight("#ffd9ae", 4.5, 9, 0.75, 0.7, 1.2), [-1.4, 2.6, -1.2]); key.target.position.set(0.1, 0.6, 1.4); root.add(key.target); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0006;
  light(new THREE.PointLight("#ff4f9a", 1.4, 4, 1.5), [2.0, 1.8, 0.7]);
  const inside = light(new THREE.PointLight("#9a2bff", 0, 3, 1.4), [X, 1.8, Z - 0.05]);
  const torch = light(new THREE.SpotLight("#fff0c0", 0, 5, 0.27, 0.5, 1), [0, 0, 0]); root.add(torch.target);
  return { root, doors, her, it, key, lamp, shade, inside, torch };
};

const Inner: React.FC = () => {
  const f = useCurrentFrame();
  const { camera, scene, advance } = useThree();
  // the composer is built in an effect, after Remotion's first draw: draw again once it exists, then let the frame be captured
  const [wait] = useState(() => delayRender("composer"));
  useEffect(() => { const t = setTimeout(() => { advance(performance.now()); continueRender(wait); }, 300); return () => clearTimeout(t); }, [f, advance, wait]);
  const w = useMemo(buildWorld, []);
  const fx = useMemo(() => {
    const bloom = new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.7, luminanceThreshold: 1.0, luminanceSmoothing: 0.2, mipmapBlur: true, levels: 6, radius: 0.6 });
    return { ink: new InkPass(scene, camera as THREE.PerspectiveCamera), lens: new LensBlur({ maxCoC: 24, nearScale: 1.2 }), bloom, tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }), grade: new GradeEffect(GRADES.golden, 0.7) };
  }, [camera, scene]);
  const post = useMemo(() => (
    <EffectComposer multisampling={4}>
      {["ink","pre","main","bloom","tone","grade"].filter((k) => !((getInputProps() as any).off ?? []).includes(k)).map((k) => <primitive key={k} object={({ ink: fx.ink, pre: fx.lens.pre, main: fx.lens.main, bloom: fx.bloom, tone: fx.tone, grade: fx.grade } as any)[k]} dispose={null} />)}
    </EffectComposer>
  ), [fx]);
  const two = f - (f % 2), pose = poseAt(two), mon = thingAt(two); // drawings on twos, camera and movement on ones
  w.her.draw(JSON.stringify(pose), (g) => girl(g, pose));
  w.it.draw(JSON.stringify(mon), (g) => thing(g, mon));
  const gp = girlPos(f), tp = thingPos(f), c = camAt(f), cam = camera as THREE.PerspectiveCamera;
  const shake = f >= 198 && f < 212 ? 0.02 * (f % 2 ? 1 : -1) * (1 - (f - 198) / 14) : 0;
  cam.position.set(c.pos[0] + shake, c.pos[1] + shake * 0.6, c.pos[2]); cam.lookAt(...c.look); cam.fov = c.fov; cam.updateProjectionMatrix(); cam.layers.enable(NOINK);
  w.her.o.position.set(...gp); w.it.o.position.set(...tp);
  for (const o of [w.her.o, w.it.o]) o.rotation.set(0, Math.PI + Math.atan2(o.position.x - cam.position.x, o.position.z - cam.position.z), 0);
  w.it.o.visible = f >= 70; // nothing in the wardrobe until the door has moved
  const open = f < 50 ? 0.1 + 0.08 * ramp(f, 8, 30) : 0.18 + 0.4 * ramp(f, 56, 90) + 0.42 * ramp(f, 166, 184);
  w.doors[0].rotation.y = 1.9 * open; w.doors[1].rotation.y = -0.3 * ramp(f, 80, 110);
  const dead = f >= 210, flick = [62, 63, 68, 196, 197, 202, 203, 207].includes(f) ? 0.2 : 1;
  w.lamp.intensity = dead ? 0 : 5 * flick; w.shade.color.set("#ffb04a").multiplyScalar(dead ? 0.08 : 1.5 * flick);
  w.inside.intensity = 3.5 * open;
  w.key.intensity = dead ? 1.2 : 4.5;
  w.torch.intensity = f >= 50 && f < 196 ? 14 : 0; w.torch.position.set(gp[0] + 0.34, 0.8, gp[2] - 0.07); w.torch.target.position.set(1.0, 1.15, 2.3);
  w.her.o.scale.x = pose.view === "side" ? -1 : 1; w.it.o.scale.x = -1; // cards face the camera, the wardrobe is screen-left
  noInkFallback(w.root);
  const d = new THREE.Vector3(); cam.getWorldDirection(d);
  fx.lens.focus = Math.max(0.3, new THREE.Vector3(...c.focus).sub(cam.position).dot(d)); fx.lens.cInf = c.cInf;
  gradeFor(fx.grade, "golden"); fx.grade.amount = 0.7;
  return <><primitive object={w.root} dispose={null} />{post}</>;
};

export const HouseShort: React.FC = () => (
  <AbsoluteFill style={{ background: "#05030a" }}>
    <ThreeCanvas width={1080} height={1920} shadows gl={{ antialias: false, stencil: false }} camera={{ fov: 40, near: 0.1, far: 60 }}>
      <Inner />
    </ThreeCanvas>
  </AbsoluteFill>
);
