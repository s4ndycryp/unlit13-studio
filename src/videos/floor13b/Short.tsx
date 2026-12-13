// "Floor Thirteen": original ~70 s horror short in the flat-characters-in-a-3D-toon-world style.
// Post chain (bridge look): ink -> lens blur pre + main -> bloom + NEUTRAL tone map + night grade; MSAA 4.
// Hand-built postprocessing composer (the @react-three/postprocessing wrapper renders black under software WebGL).
// The hook ends on a dip to black; the last beat shows the two part-two choices as an end card.
import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill, getInputProps, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useFrame, useThree } from "@react-three/fiber";
import { BlendFunction, BloomEffect, EffectComposer, EffectPass, Pass, RenderPass, ToneMappingEffect, ToneMappingMode, Effect } from "postprocessing";
import { World } from "./world";
import { InkPass, noInkFallback } from "./ink";
import { LensBlur } from "./lensblur";
import { GradeEffect, GRADES, gradeFor } from "./grade";
import { darkAt, TOTAL, DIP_AT, DIP_LEN, SHOTS, layersAt, dofAt, FPS, CHOICE_A, CHOICE_B, COMMENT } from "./story";

export const FLOOR13B_FRAMES = TOTAL;
type PostToggles = { ink: boolean; lens: boolean; bloom: boolean; grade: boolean; card: boolean };
const toggles = (): PostToggles => ({ ink: true, lens: true, bloom: true, grade: true, card: true, ...((getInputProps() as { post?: Partial<PostToggles> }).post ?? {}) });

const makeBloom = () => {
  const b = new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.6, luminanceThreshold: 1.0, luminanceSmoothing: 0.2, mipmapBlur: true, levels: 6, radius: 0.65 });
  const mip = b.mipmapBlurPass, setSize = mip.setSize.bind(mip);
  mip.setSize = (w: number, h: number) => setSize(Math.round((1920 * w) / Math.max(h, 1)), 1920);
  return b;
};
const fwd = new THREE.Vector3(), fpt = new THREE.Vector3();

const Inner: React.FC<{ id: number }> = ({ id }) => {
  const f = useCurrentFrame();
  const { camera, scene, gl, size } = useThree();
  const world = useMemo(() => new World(), []);
  const on = useMemo(toggles, []);
  const fx = useMemo(() => ({
    ink: new InkPass(scene, camera as THREE.PerspectiveCamera),
    lens: new LensBlur({ maxCoC: 24, nearScale: 1.2 }),
    bloom: makeBloom(),
    tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }),
    grade: new GradeEffect(GRADES.street, 1),
  }), [camera, scene]);
  const composer = useMemo(() => {
    const c = new EffectComposer(gl, { multisampling: 4, frameBufferType: THREE.HalfFloatType });
    const cam0 = camera as THREE.PerspectiveCamera;
    c.addPass(new RenderPass(scene, cam0));
    if (on.ink) c.addPass(fx.ink as unknown as Pass);
    if (on.lens) { c.addPass(new EffectPass(cam0, fx.lens.pre)); c.addPass(new EffectPass(cam0, fx.lens.main)); }
    const last: Effect[] = [];
    if (on.bloom) last.push(fx.bloom);
    last.push(fx.tone);
    if (on.grade) last.push(fx.grade);
    c.addPass(new EffectPass(cam0, ...last));
    return c;
  }, [gl, scene, camera, fx, on]);
  useEffect(() => { composer.setSize(size.width, size.height); }, [composer, size]);
  useEffect(() => () => fx.ink.dispose(), [fx]);
  useFrame(() => { composer.render(); }, 1);
  const cam = camera as THREE.PerspectiveCamera;
  const target = world.update(id, f, cam, scene);
  noInkFallback(world.root);
  const d = dofAt(f);
  cam.getWorldDirection(fwd);
  if (d.focus) fpt.set(...d.focus(f)); else fpt.copy(target);
  fx.lens.focus = Math.max(0.2, fpt.sub(cam.position).dot(fwd));
  fx.lens.cInf = d.cInf;
  gradeFor(fx.grade, SHOTS[id - 1].light);
  return <primitive object={world.root} dispose={null} />;
};

const dprOverride = () => (getInputProps() as { post?: { dpr?: number } }).post?.dpr;
const ShotView: React.FC<{ id: number; alpha: number }> = ({ id, alpha }) => (
  <AbsoluteFill style={{ opacity: alpha }}>
    <ThreeCanvas width={1080} height={1920} {...(dprOverride() ? { dpr: dprOverride() } : {})} shadows gl={{ antialias: false, stencil: false, powerPreference: "high-performance" }}
      camera={{ fov: 40, near: 0.05, far: 1500 }}>
      <Inner id={id} />
    </ThreeCanvas>
  </AbsoluteFill>
);

/** the part-two choice: two chips that pop in on "A" and "B", pulse together on "Comment A or B" */
const Choice: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const chip = (t0: number, letter: string, text: string, col: string, y: number) => {
    const s = spring({ frame: f - Math.round(t0 * fps), fps, config: { damping: 12, stiffness: 160 } });
    if (f < t0 * fps) return null;
    const pulse = f >= COMMENT * fps ? 1 + 0.05 * Math.sin(((f - COMMENT * fps) / fps) * Math.PI * 3) * Math.exp(-(f - COMMENT * fps) / 60) : 1;
    return (
      <div style={{ position: "absolute", left: 90, right: 90, top: y, display: "flex", alignItems: "center", gap: 34, padding: "30px 40px",
        background: "rgba(14,10,24,0.86)", border: `6px solid ${col}`, borderRadius: 40, transform: `scale(${s * pulse})`, opacity: s,
        boxShadow: `0 0 60px ${col}66`, fontFamily: "'Arial Black', 'Helvetica Neue', Arial, sans-serif" }}>
        <div style={{ width: 140, height: 140, borderRadius: 70, background: col, color: "#120b1c", fontSize: 100, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>{letter}</div>
        <div style={{ color: "#f6f1e6", fontSize: 64, fontWeight: 900, lineHeight: 1.05, letterSpacing: 1 }}>{text}</div>
      </div>
    );
  };
  return (
    <AbsoluteFill>
      {chip(CHOICE_A - 0.05, "A", "GO BACK UP TO MY APARTMENT", "#9be15d", 1180)}
      {chip(CHOICE_B - 0.05, "B", "ASK THE DOORMAN WHAT HAPPENED", "#ff5a4e", 1440)}
    </AbsoluteFill>
  );
};

/** the hook title: series tag + the choice that won, slammed in over the first 2.5 s (series recognition + context) */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s1 = spring({ frame: f - 2, fps, config: { damping: 11, stiffness: 190 } });
  const s2 = spring({ frame: f - 10, fps, config: { damping: 11, stiffness: 190 } });
  const out = interpolate(f, [62, 75], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const font = "'Arial Black', 'Helvetica Neue', Arial, sans-serif";
  return (
    <AbsoluteFill style={{ alignItems: "center", opacity: out }}>
      <div style={{ marginTop: 300, padding: "14px 44px", borderRadius: 26, background: "#ffb547", color: "#140c1c", fontFamily: font, fontSize: 64, fontWeight: 900, letterSpacing: 4, transform: `scale(${s1})` }}>UNLIT13 · PART 2</div>
      <div style={{ marginTop: 34, display: "flex", alignItems: "center", gap: 26, padding: "22px 40px", borderRadius: 34, background: "rgba(14,10,24,0.86)", border: "6px solid #ff5a4e", boxShadow: "0 0 60px #ff5a4e66", transform: `scale(${s2})`, opacity: s2 }}>
        <div style={{ width: 104, height: 104, borderRadius: 52, background: "#ff5a4e", color: "#120b1c", fontFamily: font, fontSize: 76, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>B</div>
        <div style={{ color: "#f6f1e6", fontFamily: font, fontSize: 60, fontWeight: 900, lineHeight: 1.05 }}>YOU CHOSE B</div>
      </div>
    </AbsoluteFill>
  );
};

export const Floor13BShort: React.FC = () => {
  const f = useCurrentFrame();
  const on = toggles();
  const dip = f >= DIP_AT && f < DIP_AT + DIP_LEN ? interpolate(f, [DIP_AT, DIP_AT + 3, DIP_AT + DIP_LEN], [0, 1, 0]) : 0;
  return (
    <AbsoluteFill style={{ background: "#07060c" }}>
      {layersAt(f).map((l, i) => <ShotView key={i ? "over" : "base"} id={l.id} alpha={l.alpha} />)}
      {dip > 0 && <AbsoluteFill style={{ background: "#000", opacity: dip }} />}
      {darkAt(f / FPS) > 0 && <AbsoluteFill style={{ background: "#000", opacity: darkAt(f / FPS) }} />}
      {on.card && f < 76 && <Hook />}
      {on.card && f >= CHOICE_A * FPS - 2 && <Choice />}
    </AbsoluteFill>
  );
};
