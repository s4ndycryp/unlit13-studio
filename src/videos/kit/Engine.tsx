// Shared engine: 2D cards in a 3D set. Each video supplies its set, shots and cards (see bus1/).
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { EffectComposer } from "@react-three/postprocessing";
import { BlendFunction, BloomEffect, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { InkPass, noInkFallback, NOINK } from "../pool1/ink";
import { LensBlur } from "../pool1/lensblur";
import { GradeEffect, GRADES, gradeFor } from "../pool1/grade";

export const clamp = (x: number) => Math.max(0, Math.min(1, x));
export const ease = (x: number) => { const u = clamp(x); return u * u * (3 - 2 * u); };
export type V = [number, number, number];
const mix = (a: V, b: V, k: number) => a.map((v, i) => v + (b[i] - v) * k) as V;
export type Shot = { t: number; a: V; b: V; l: V; m: V; v: number; f: V; c: number };
export const S = (t: number, a: V, b: V, l: V, m: V, v: number, f: V, c = 6): Shot => ({ t, a, b, l, m, v, f, c });
export type Card = { show: boolean; tex: string; pos: V; h: number; roll?: number };
export type Maps = Record<string, THREE.Texture>;
export type World = { root: THREE.Group; update: (t: number) => void };
export type Cfg = { dir: string; names: string[]; frames: number; shots: Shot[]; cards: (t: number) => Record<string, Card>; build: (maps: Maps) => World; dim: RegExp; kick: number; bg: string };
let seed = 7; export const reseed = () => { seed = 7; }; export const rnd = (a: number, b: number) => { seed = (seed * 16807) % 2147483647; return a + (b - a) * (seed / 2147483647); };
export const tex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, rx = 1, ry = 1) => {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")!);
  const x = new THREE.CanvasTexture(c); x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 8; x.wrapS = x.wrapT = THREE.RepeatWrapping; x.repeat.set(rx, ry); return x;
};
const tiles = (base: string, alt: string, grout: string, rx: number, ry: number) => tex(256, 256, (g) => {
  g.fillStyle = grout; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) { g.fillStyle = rnd(0, 1) < 0.18 ? alt : base; g.fillRect(x * 64 + (y % 2) * 32 + 2, y * 32 + 2, 60, 28); if (y % 2 && x === 3) g.fillRect(2 - 32, y * 32 + 2, 60, 28); }
}, rx, ry);
const ramp = (() => { const d = new Uint8Array([100, 100, 100, 255, 170, 170, 170, 255, 255, 255, 255, 255]); const x = new THREE.DataTexture(d, 3, 1); x.minFilter = x.magFilter = THREE.NearestFilter; x.needsUpdate = true; return x; })();
export const toon = (color: string, map?: THREE.Texture) => new THREE.MeshToonMaterial({ color, map: map ?? null, gradientMap: ramp });
export const glow = (c: string, k: number, o = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), fog: false, transparent: o < 1, opacity: o, depthWrite: o === 1 });


const useMaps = (cfg: Cfg) => {
  const [maps, set] = useState<Maps | null>(null);
  const [h] = useState(() => delayRender("cards"));
  useEffect(() => { Promise.all(cfg.names.map((n) => new THREE.TextureLoader().loadAsync(staticFile(`${cfg.dir}/${n}.png`)).then((t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return [n, t] as const; }))).then((r) => { set(Object.fromEntries(r)); continueRender(h); }); }, [h, cfg]);
  return maps;
};

const Inner: React.FC<{ maps: Maps; cfg: Cfg }> = ({ maps, cfg }) => {
  const f = useCurrentFrame(), t = f / 30;
  const { camera, scene, advance } = useThree();
  const [wait] = useState(() => delayRender("composer"));
  useEffect(() => { const id = setTimeout(() => { advance(performance.now()); continueRender(wait); }, 150); return () => clearTimeout(id); }, [f, advance, wait]);
  const w = useMemo(() => {
    reseed(); const world = cfg.build(maps); const card: Record<string, THREE.Mesh> = {};
    for (const n of Object.keys(cfg.cards(0))) {
      const geo = new THREE.PlaneGeometry(1, 1); geo.translate(0, 0.5, 0);
      const o = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ alphaTest: 0.5, side: THREE.DoubleSide, emissive: new THREE.Color(...(cfg.dim.test(n) ? [0.05, 0.07, 0.07] : [0.17, 0.19, 0.2]) as V) }));
      o.layers.set(NOINK); world.root.add(o); card[n] = o;
    }
    return { ...world, card };
  }, [maps, cfg]);
  const fx = useMemo(() => ({ ink: new InkPass(scene, camera as THREE.PerspectiveCamera), lens: new LensBlur({ maxCoC: 24, nearScale: 1.2 }), bloom: new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.7, luminanceThreshold: 1.0, luminanceSmoothing: 0.2, mipmapBlur: true, levels: 6, radius: 0.6 }), tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }), grade: new GradeEffect(GRADES.golden, 0.5) }), [camera, scene]);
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
  const age = f - Math.round(cfg.kick * 30), kick = age >= 0 && age < 14 ? 0.04 * (age % 2 ? 1 : -1) * (1 - age / 14) : 0;
  cam.position.set(pos[0] + kick, pos[1] + kick, pos[2]); cam.lookAt(look[0], look[1], look[2]); cam.fov = s.v; cam.updateProjectionMatrix(); cam.layers.enable(NOINK);
  for (const [n, c] of Object.entries(cfg.cards(t))) {
    const o = w.card[n], m = o.material as THREE.MeshLambertMaterial, map = maps[c.tex], img = map.image as HTMLImageElement;
    o.visible = c.show; if (m.map !== map) { m.map = map; m.emissiveMap = map; m.needsUpdate = true; }
    o.position.set(...c.pos); o.scale.set((c.h * img.width) / img.height, c.h, 1);
    o.rotation.set(0, Math.atan2(cam.position.x - c.pos[0], cam.position.z - c.pos[2]), c.roll ?? 0);
  }
  w.update(t);
  noInkFallback(w.root);
  const d = new THREE.Vector3(); cam.getWorldDirection(d);
  fx.lens.focus = Math.max(0.3, new THREE.Vector3(...s.f).sub(cam.position).dot(d)); fx.lens.cInf = s.c;
  gradeFor(fx.grade, "golden"); fx.grade.amount = 0.5;
  return <><primitive object={w.root} dispose={null} />{post}</>;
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
    </AbsoluteFill>
  );
};
export { NOINK };
