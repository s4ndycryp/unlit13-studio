// Shared engine: 2D cards in a 3D set. Each video supplies its set, shots and cards (see bus1/).
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { EffectComposer } from "@react-three/postprocessing";
import { BlendFunction, BloomEffect, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { InkPass, noInkFallback, NOINK } from "./ink";
import { LensBlur } from "../pool1/lensblur";
import { GradeEffect, GradeParams } from "../pool1/grade";

export const clamp = (x: number) => Math.max(0, Math.min(1, x));
export const ease = (x: number) => { const u = clamp(x); return u * u * (3 - 2 * u); };
export type V = [number, number, number];
const mix = (a: V, b: V, k: number) => a.map((v, i) => v + (b[i] - v) * k) as V;
export type Shot = { t: number; a: V; b: V; l: V; m: V; v: number; f: V; c: number };
export const S = (t: number, a: V, b: V, l: V, m: V, v: number, f: V, c = 6): Shot => ({ t, a, b, l, m, v, f, c });
export type Card = { show: boolean; tex: string; pos: V; h: number; roll?: number };
export type Maps = Record<string, THREE.Texture>;
export type World = { root: THREE.Group; update: (t: number) => void };
// Coloured edge light on a cut-out card: warm from the left, cool from the right (opt-in with cfg.rim).
const rimLight = (m: THREE.MeshLambertMaterial, [warm, cool]: [string, string]) => {
  const v = (c: string) => { const k = new THREE.Color(c); return `vec3(${k.r.toFixed(4)}, ${k.g.toFixed(4)}, ${k.b.toFixed(4)})`; };
  m.onBeforeCompile = (sh) => {
    sh.fragmentShader = sh.fragmentShader.replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
#ifdef USE_MAP
  float rl = 1.0 - smoothstep(0.2, 0.8, texture2D(map, vMapUv + vec2(-0.009, 0.002)).a);
  float rr = 1.0 - smoothstep(0.2, 0.8, texture2D(map, vMapUv + vec2(0.009, 0.002)).a);
  totalEmissiveRadiance += ${v(warm)} * rl + ${v(cool)} * rr;
#endif`);
  };
  m.customProgramCacheKey = () => "rim" + warm + cool;
};
export type Cfg = { dir: string; names: string[]; frames: number; shots: Shot[]; cards: (t: number) => Record<string, Card>; build: (maps: Maps) => World; dim: RegExp; kick: number; hit?: number; bg: string; grade?: Partial<GradeParams>; dust?: string; rim?: [string, string]; play?: [number, number, number?][]; sway?: (t: number) => number };
let seed = 7; export const reseed = () => { seed = 7; }; export const rnd = (a: number, b: number) => { seed = (seed * 16807) % 2147483647; return a + (b - a) * (seed / 2147483647); };
export const tex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, rx = 1, ry = 1) => {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")!);
  const x = new THREE.CanvasTexture(c); x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 8; x.wrapS = x.wrapT = THREE.RepeatWrapping; x.repeat.set(rx, ry); return x;
};
const ramp = (() => { const d = new Uint8Array(256 * 4); for (let i = 0; i < 256; i++) { const u = i / 255, st = (x: number, w: number) => ease((u - x + w) / (2 * w)); const v = 255 * (0.12 + 0.3 * st(0.52, 0.14) + 0.33 * st(0.7, 0.16) + 0.25 * st(0.92, 0.12)); d.set([v, v, v, 255], i * 4); } const x = new THREE.DataTexture(d, 256, 1); x.minFilter = x.magFilter = THREE.LinearFilter; x.needsUpdate = true; return x; })();
export const toon = (color: string, map?: THREE.Texture) => new THREE.MeshToonMaterial({ color, map: map ?? null, gradientMap: ramp });
/** surface with real highlights: metal poles, glass, wet floor, porcelain */
export const pbr = (color: string, rough = 0.5, metal = 0, map?: THREE.Texture, bump?: THREE.Texture, bumpScale = 1) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, map: map ?? null, bumpMap: bump ?? null, bumpScale });
/** grime: blotches, streaks and speckle painted over a base colour, so no surface is one flat tone */
export const grime = (g: CanvasRenderingContext2D, w: number, h: number, k = 1, tint = "20,16,30") => {
  for (let i = 0; i < 26; i++) { const x = rnd(0, w), y = rnd(0, h), r = rnd(w * 0.05, w * 0.26), q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${tint},${0.16 * k})`); q.addColorStop(1, `rgba(${tint},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(${tint},${rnd(0.03, 0.12) * k})`; g.fillRect(rnd(0, w), rnd(0, h), rnd(1, 3), rnd(h * 0.05, h * 0.35)); }
  for (let i = 0; i < 260; i++) { g.fillStyle = rnd(0, 1) < 0.6 ? `rgba(${tint},${0.25 * k})` : `rgba(255,245,220,${0.1 * k})`; g.fillRect(rnd(0, w), rnd(0, h), rnd(1, 3), rnd(1, 3)); }
};
export const painted = (color: string, w = 512, h = 512, k = 1, draw?: (g: CanvasRenderingContext2D) => void, rx = 1, ry = 1) => tex(w, h, (g) => { g.fillStyle = color; g.fillRect(0, 0, w, h); draw?.(g); grime(g, w, h, k); }, rx, ry);
const puff = (() => { let x: THREE.Texture | null = null; return () => (x ??= tex(128, 128, (g) => { const q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, "rgba(255,255,255,1)"); q.addColorStop(0.35, "rgba(255,255,255,.42)"); q.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = q; g.fillRect(0, 0, 128, 128); })); })();
/** soft light bloom or haze that always faces the camera */
export const halo = (c: string, k: number, size: number, o = 0.5) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puff(), color: new THREE.Color(c).multiplyScalar(k), transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); s.scale.set(size, size, 1); s.layers.set(NOINK); return s; };
export const glow = (c: string, k: number, o = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), fog: false, transparent: o < 1, opacity: o, depthWrite: o === 1 });


/** night look: deep teal shadows, warm highlights, strong vignette */
const NIGHT: GradeParams = { ky: [0, 0.075, 0.225, 0.52, 0.8, 0.935, 1], sat: [0.92, 1.08, 1.1], tintS: [0.016, -0.014], tintM: [0.002, -0.002], tintH: [-0.02, 0.012], vig: [0.36, 0.42] };
const useMaps = (cfg: Cfg) => {
  const [maps, set] = useState<Maps | null>(null);
  const [h] = useState(() => delayRender("cards"));
  useEffect(() => { Promise.all(cfg.names.map((n) => new THREE.TextureLoader().loadAsync(staticFile(`${cfg.dir}/${n}.png`)).then((t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return [n, t] as const; }))).then((r) => { set(Object.fromEntries(r)); continueRender(h); }); }, [h, cfg]);
  return maps;
};

/** play: an old scene re-cut under a new voice. [new start, old start, old end?]; each piece shows that stretch of the old timeline (old end defaults to the end of that shot) */
const playAt = (cfg: Cfg, t: number) => { const P = cfg.play!; let i = 0; while (i + 1 < P.length && t >= P[i + 1][0]) i++; const [n, a, b] = P[i], e = b ?? (cfg.shots.find((s) => s.t > a + 0.002)?.t ?? a + 1.2) - 0.02, d = (i + 1 < P.length ? P[i + 1][0] : cfg.frames / 30) - n; return a + 0.002 + (e - a) * Math.min(1, (t - n) / Math.max(d, 0.8 * (e - a))); };
const Inner: React.FC<{ maps: Maps; cfg: Cfg }> = ({ maps, cfg }) => {
  const f = useCurrentFrame(), t = cfg.play ? playAt(cfg, f / 30) : f / 30;
  const { camera, scene, advance } = useThree();
  const [wait] = useState(() => delayRender("composer"));
  useEffect(() => { const id = setTimeout(() => { advance(performance.now()); continueRender(wait); }, 150); return () => clearTimeout(id); }, [f, advance, wait]);
  const w = useMemo(() => {
    reseed(); const world = cfg.build(maps); const card: Record<string, THREE.Mesh> = {}, shade: Record<string, THREE.Mesh> = {};
    // floating dust in the light
    const motes = Array.from({ length: 46 }, () => { const s = halo(cfg.dust ?? "#ffe9c4", 1.1, rnd(0.008, 0.022), rnd(0.15, 0.5)); s.userData = { x: rnd(-1.4, 1.4), y: rnd(0.3, 2.5), z: rnd(-4, 3.4), a: rnd(0, 6), v: rnd(0.02, 0.07) }; world.root.add(s); return s; });
    for (const n of Object.keys(cfg.cards(0))) {
      const geo = new THREE.PlaneGeometry(1, 1); geo.translate(0, 0.5, 0);
      const o = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ alphaTest: 0.5, side: THREE.DoubleSide, emissive: new THREE.Color(...(cfg.dim.test(n) ? [0.1, 0.11, 0.13] : [0.17, 0.19, 0.2]) as V) }));
      if (cfg.rim) rimLight(o.material as THREE.MeshLambertMaterial, cfg.rim);
      o.layers.set(NOINK); o.castShadow = true; world.root.add(o); card[n] = o;
      const sh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: puff(), color: "#05030c", transparent: true, opacity: 0.85, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.layers.set(NOINK); world.root.add(sh); shade[n] = sh;
    }
    return { ...world, card, shade, motes };
  }, [maps, cfg]);
  const fx = useMemo(() => ({ ink: new InkPass(scene, camera as THREE.PerspectiveCamera), lens: new LensBlur({ maxCoC: 24, nearScale: 1.2 }), bloom: new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.95, luminanceThreshold: 0.92, luminanceSmoothing: 0.2, mipmapBlur: true, levels: 6, radius: 0.6 }), tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }), grade: new GradeEffect({ ...NIGHT, ...cfg.grade }, 1) }), [camera, scene]);
  const post = useMemo(() => (
    <EffectComposer multisampling={2}>
      <primitive object={fx.ink} dispose={null} /><primitive object={fx.lens.pre} dispose={null} /><primitive object={fx.lens.main} dispose={null} />
      <primitive object={fx.bloom} dispose={null} /><primitive object={fx.tone} dispose={null} /><primitive object={fx.grade} dispose={null} />
    </EffectComposer>
  ), [fx]);
  let i = 0; while (i + 1 < cfg.shots.length && t >= cfg.shots[i + 1].t) i++;
  const s = cfg.shots[i], end = i + 1 < cfg.shots.length ? cfg.shots[i + 1].t : cfg.frames / 30, k = clamp((t - s.t) / (end - s.t));
  const u = 1 - (1 - k) ** 1.6; // keeps creeping, never stops dead
  const cam = camera as THREE.PerspectiveCamera, pos = mix(s.a, s.b, u), look = mix(s.l, s.m, u);
  const kf = Math.round(cfg.kick * 30), age = cfg.hit && f < kf ? f - Math.round(cfg.hit * 30) : f - kf, kick = age >= 0 && age < 14 ? 0.04 * (age % 2 ? 1 : -1) * (1 - age / 14) : 0;
  const sw = cfg.sway?.(t) ?? 0; cam.position.set(pos[0] + kick + sw * 0.6 * Math.sin(t * 2.1), pos[1] + kick + sw * (0.5 * Math.sin(t * 9.3) + 0.5 * Math.sin(t * 5.7)), pos[2]); cam.lookAt(look[0], look[1], look[2]); cam.fov = s.v; cam.updateProjectionMatrix(); cam.layers.enable(NOINK);
  for (const [n, c] of Object.entries(cfg.cards(t))) {
    const o = w.card[n], m = o.material as THREE.MeshLambertMaterial, map = maps[c.tex], img = map.image as HTMLImageElement;
    o.visible = c.show; if (m.map !== map) { m.map = map; m.emissiveMap = map; m.needsUpdate = true; }
    o.position.set(...c.pos); o.scale.set((c.h * img.width) / img.height, c.h, 1);
    const sh = w.shade[n]; sh.visible = c.show && c.pos[1] < 0.2 && c.pos[1] > -0.2; sh.position.set(c.pos[0], 0.012, c.pos[2]); sh.scale.set(c.h * 0.62, c.h * 0.34, 1);
    o.rotation.set(0, Math.atan2(cam.position.x - c.pos[0], cam.position.z - c.pos[2]), c.roll ?? 0);
  }
  w.motes.forEach((s) => { const m = s.userData; s.position.set(m.x + 0.12 * Math.sin(t * 0.5 + m.a), 0.3 + ((m.y + t * m.v) % 2.2), m.z + 0.1 * Math.cos(t * 0.4 + m.a)); });
  w.update(t);
  noInkFallback(w.root);
  const d = new THREE.Vector3(); cam.getWorldDirection(d);
  fx.lens.focus = Math.max(0.3, new THREE.Vector3(...s.f).sub(cam.position).dot(d)); fx.lens.cInf = s.c;
  return <><primitive object={w.root} dispose={null} />{post}</>;
};

/** the opening hit: three frames of glitch over the picture, exactly on the slam */
const HookHit: React.FC<{ at?: number }> = ({ at }) => {
  const a = useCurrentFrame() - Math.round((at ?? -9) * 30); if (a < 0 || a > 5) return null;
  if (a === 0) return <AbsoluteFill style={{ background: "#fff", opacity: 0.55 }} />;
  return <AbsoluteFill>{Array.from({ length: 7 }, (_, i) => { const r = Math.abs(Math.sin((i + 1) * 12.9 + a * 78.2) * 43758) % 1; return <div key={i} style={{ position: "absolute", left: `${(r * 60) - 30}%`, width: "110%", top: `${(i * 14 + r * 9) % 100}%`, height: `${1 + 4 * r}%`, background: ["#ff2038", "#19e6ff", "#fff"][(i + a) % 3], opacity: 0.6 - a * 0.1, mixBlendMode: "screen" }} />; })}</AbsoluteFill>;
};
export const CardShort: React.FC<{ cfg: Cfg }> = ({ cfg }) => {
  const maps = useMaps(cfg);
  return (
    <AbsoluteFill style={{ background: cfg.bg }}>
      {maps && (
        <ThreeCanvas width={1080} height={1920} dpr={0.75} shadows gl={{ antialias: false, stencil: false }} camera={{ fov: 46, near: 0.1, far: 80 }}>
          <Inner maps={maps} cfg={cfg} />
        </ThreeCanvas>
      )}
      <HookHit at={cfg.hit} />
    </AbsoluteFill>
  );
};
export { NOINK };
