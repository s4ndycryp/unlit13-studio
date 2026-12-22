// "Floor Thirteen": original ~70 s horror short in the flat-characters-in-a-3D-toon-world style.
// Post chain (bridge look): ink -> lens blur pre + main -> bloom + NEUTRAL tone map + night grade; MSAA 4.
// Hand-built postprocessing composer (the @react-three/postprocessing wrapper renders black under software WebGL).
// The hook ends on a dip to black; the last beat shows the two part-two choices as an end card.
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, Img, delayRender, continueRender, getInputProps, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useFrame, useThree } from "@react-three/fiber";
import { BlendFunction, BloomEffect, EffectComposer, EffectPass, Pass, RenderPass, ToneMappingEffect, ToneMappingMode, Effect } from "postprocessing";
import { World } from "./world";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { InkPass, noInkFallback } from "./ink";
import { LensBlur } from "./lensblur";
import { GradeEffect, GRADES, gradeFor } from "./grade";
import { shotAt, darkAt, TOTAL, DIP_AT, DIP_LEN, SHOTS, layersAt, dofAt, FPS, CHOICE_A, CHOICE_B, COMMENT, PHONE_T, TEASER, VEND, warpF, camAt, THOUGHTS, GUESTS, thoughtsOn, jayThought, JAY_P } from "./story";

export const SHAD1_FRAMES = TOTAL;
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
  const f = warpF(useCurrentFrame());
  const { camera, scene, gl, size, advance } = useThree();
  const world = useMemo(() => new World(), []);
  // Blender-baked sets (blender/*.py -> public/bake/<name>.glb + .png): lighting baked in Cycles, shown unlit here
  const [h] = useState(() => delayRender("bake")); const [, setBaked] = useState(0);
  useEffect(() => {
    const names = ["bath"];
    Promise.all(names.map((n) => Promise.all([new GLTFLoader().loadAsync(staticFile(`bake/${n}.glb`)), new THREE.TextureLoader().loadAsync(staticFile(`bake/${n}.png`))])
      .then(([g, t]) => world.useBake(n, g.scene, t)))).then(() => { setBaked(1); requestAnimationFrame(() => { advance(performance.now()); continueRender(h); }); }, (e) => { console.error("bake", e); continueRender(h); });
  }, [world, h, advance]);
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


// ---------------- the phone (2D, drawn over a blurred lobby still: no 3D render in these shots) ----------------
const UI = "'Inter', 'Helvetica Neue', Arial, sans-serif";
const INKC = "#030303";
const popIn = (f: number, t0: number, fps: number) => (f < t0 * fps ? 0 : spring({ frame: f - Math.round(t0 * fps), fps, config: { damping: 13, stiffness: 210 } }));
const Bubble: React.FC<{ text: string; t0: number; big?: boolean; red?: boolean }> = ({ text, t0, big, red }) => {
  const f = warpF(useCurrentFrame()); const { fps } = useVideoConfig(); const k = popIn(f, t0, fps);
  if (k <= 0) return null;
  return (
    <div style={{ alignSelf: "flex-start", maxWidth: 640, margin: "14px 0 0 34px", padding: big ? "24px 56px" : "24px 36px", borderRadius: 48,
      background: red ? "#c3262b" : "#2c2c30", color: "#f4f4f6", fontFamily: UI, fontSize: big ? 130 : 58, fontWeight: big ? 900 : 500, letterSpacing: big ? 4 : 0,
      transform: `scale(${k})`, transformOrigin: "left bottom", opacity: Math.min(1, k * 1.5) }}>{text}</div>
  );
};
const Typing: React.FC<{ t0: number; t1: number }> = ({ t0, t1 }) => {
  const f = warpF(useCurrentFrame()); const { fps } = useVideoConfig();
  if (f < t0 * fps || f >= t1 * fps) return null;
  return (
    <div style={{ alignSelf: "flex-start", margin: "14px 0 0 34px", padding: "32px 36px", borderRadius: 48, background: "#2c2c30", display: "flex", gap: 14 }}>
      {[0, 1, 2].map((i) => <div key={i} style={{ width: 22, height: 22, borderRadius: 11, background: "#9a9aa2", opacity: 0.35 + 0.65 * Math.max(0, Math.sin((f / fps) * 7 - i * 0.9)) }} />)}
    </div>
  );
};
const StatusBar: React.FC = () => (
  <div style={{ display: "flex", justifyContent: "space-between", padding: "40px 70px 0", color: "#f4f4f6", fontFamily: UI, fontSize: 40, fontWeight: 700 }}>
    <span>3:00</span><span style={{ fontSize: 34 }}>▂▄▆ &nbsp;<span style={{ color: "#ff453a" }}>13%</span></span>
  </div>
);
const Header: React.FC<{ name: string; sub?: string; glow?: number }> = ({ name, sub, glow = 0 }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "26px 0 22px", borderBottom: "2px solid #26262a", background: "#111114" }}>
    <div style={{ width: 120, height: 120, borderRadius: 60, background: "#5a5a62", color: "#f4f4f6", fontFamily: UI, fontSize: 66, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>?</div>
    <div style={{ marginTop: 14, color: "#f4f4f6", fontFamily: UI, fontSize: 46, fontWeight: 600, padding: "2px 14px", borderRadius: 12, background: glow ? `rgba(255,69,58,${0.35 * glow})` : "transparent" }}>{name}</div>
    {sub && <div style={{ marginTop: 6, color: "#8e8e96", fontFamily: UI, fontSize: 30 }}>{sub}</div>}
  </div>
);
const Banner: React.FC<{ t0: number; from: string; text: string; glow?: number; top?: number }> = ({ t0, from, text, glow = 0, top = 100 }) => {
  const f = warpF(useCurrentFrame()); const { fps } = useVideoConfig(); const k = popIn(f, t0, fps);
  if (k <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 30, right: 30, top, transform: `translateY(${(1 - k) * -260}px)`, padding: "26px 30px", borderRadius: 40,
      background: "rgba(58,58,64,0.97)", boxShadow: "0 18px 40px rgba(0,0,0,0.6)", fontFamily: UI, color: "#f4f4f6" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, color: "#b9b9c0" }}><span>MESSAGES</span><span>now</span></div>
      <div style={{ marginTop: 8, fontSize: 46, fontWeight: 700, padding: "0 8px", marginLeft: -8, borderRadius: 10, background: glow ? `rgba(255,69,58,${0.45 * glow})` : "transparent", display: "inline-block" }}>{from}</div>
      <div style={{ marginTop: 4, fontSize: 42 }}>{text}</div>
    </div>
  );
};
const Alert: React.FC<{ big?: boolean }> = ({ big }) => (
  <div style={{ margin: big ? "40px 26px 0" : 0, padding: big ? "40px 40px 46px" : "28px 32px", borderRadius: 40, background: "rgba(40,40,46,0.97)", border: "5px solid #ff3b30", boxShadow: "0 0 70px rgba(255,59,48,0.55)", fontFamily: UI, color: "#f4f4f6" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
      <div style={{ width: big ? 90 : 70, height: big ? 90 : 70, borderRadius: 20, background: "#ff3b30", color: "#fff", fontSize: big ? 66 : 52, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>!</div>
      <div style={{ fontSize: big ? 54 : 44, fontWeight: 900, letterSpacing: 1 }}>EMERGENCY ALERT</div>
    </div>
    <div style={{ marginTop: 18, fontSize: big ? 62 : 42, fontWeight: 600, lineHeight: 1.18 }}>Do not open your door for family members.</div>
    {big && <div style={{ marginTop: 26, fontSize: 84, fontWeight: 900, lineHeight: 1.05, color: "#ff453a" }}>They are not your family.</div>}
  </div>
);
const CallBtn: React.FC<{ col: string; label: string; icon: string; pulse?: number }> = ({ col, label, icon, pulse = 0 }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
    <div style={{ width: 170, height: 170, borderRadius: 85, background: col, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 84, color: "#fff", transform: `scale(${1 + 0.08 * pulse})`, boxShadow: `0 0 ${30 + 50 * pulse}px ${col}` }}>{icon}</div>
    <div style={{ color: "#e8e8ee", fontFamily: UI, fontSize: 36 }}>{label}</div>
  </div>
);
const mmss = (s: number) => { const x = Math.max(0, Math.floor(s)); return `${String(Math.floor(x / 60)).padStart(2, "0")}:${String(x % 60).padStart(2, "0")}`; };
const PhoneShot: React.FC<{ which: 1 | 2 | 3 | 4 | 9; a: number }> = ({ which, a }) => {
  const f = warpF(useCurrentFrame()); const { fps } = useVideoConfig(); const t = f / fps, P = PHONE_T;
  const ringing = which === 1, bz = ringing ? (Math.floor(t * 2.2) % 2 === 0 ? (f % 2 ? 1 : -1) * 7 : 0) : 0;
  const sway = Math.sin(t * 1.3) * 6, bob = Math.sin(t * 0.9) * 8, zoomK = 0.8 * (1 + 0.0004 * (f - a)), pulse = 0.5 + 0.5 * Math.sin(t * Math.PI * 2.2);
  const talking = P.talk.some(([x, y]) => t >= x && t < y), wave = (i: number) => talking ? 0.25 + 0.75 * Math.abs(Math.sin(t * 17 + i * 1.7) * Math.sin(t * 6.3 + i * 0.9)) : 0.06;
  const factK = popIn(f, P.fact, fps);
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <Img src={staticFile(which === 3 ? "room1/bg_tent.jpg" : "room1/bg_room.jpg")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "blur(16px) brightness(0.55) saturate(1.1)", transform: `scale(${1.12 + 0.0004 * (f - a)})` }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 50%, rgba(120,170,255,${which === 3 ? 0.3 : 0.16}) 15%, rgba(0,0,0,0.75) 100%)` }} />
      <div style={{ position: "absolute", left: 100, top: 300, width: 880, height: 1520, transform: `translate(${bz + sway}px, ${bob}px) rotate(${-2.5 + sway * 0.08}deg) scale(${zoomK})`, transformOrigin: "50% 42%" }}>
        {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: -94, top: 880 + i * 140, width: 112, height: 112, borderRadius: 56, background: "#f5c9a0", border: `9px solid ${INKC}`, zIndex: 2 }} />)}
        <div style={{ position: "absolute", inset: 0, borderRadius: 120, background: "#0b0b0e", border: `12px solid ${INKC}`, boxShadow: "0 40px 80px rgba(0,0,0,0.7)" }}>
          <div style={{ position: "absolute", inset: 22, borderRadius: 96, overflow: "hidden", display: "flex", flexDirection: "column", alignItems: "center",
            background: which === 3 ? "linear-gradient(#05070f, #0d1430)" : "linear-gradient(#1b2a4a, #0a0d18)" }}>
            <div style={{ alignSelf: "stretch" }}><StatusBar /></div>
            <div style={{ marginTop: 70, position: "relative", width: 260, height: 260, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {ringing && [0, 1, 2].map((i) => { const u = ((t * 0.9 + i / 3) % 1); return <div key={i} style={{ position: "absolute", width: 260 + 300 * u, height: 260 + 300 * u, borderRadius: "50%", border: `5px solid rgba(120,200,255,${0.6 * (1 - u)})` }} />; })}
              <div style={{ width: 240, height: 240, borderRadius: 120, background: "linear-gradient(#6a7a9a, #3a4660)", color: "#fff", fontFamily: UI, fontSize: 110, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>ME</div>
            </div>
            <div style={{ marginTop: 40, color: "#fff", fontFamily: UI, fontSize: 110, fontWeight: 800, padding: "0 30px", borderRadius: 24, background: ringing ? `rgba(255,59,48,${0.35 * pulse})` : "transparent" }}>Me</div>
            <div style={{ marginTop: 10, color: "#b9c2d8", fontFamily: UI, fontSize: 44 }}>{ringing ? "mobile · 07700 900313" : mmss(t - P.answer)}</div>
            {!ringing && <div style={{ marginTop: 60, display: "flex", gap: 14, alignItems: "center", height: 220 }}>
              {Array.from({ length: 15 }, (_, i) => <div key={i} style={{ width: 22, height: 20 + 200 * wave(i), borderRadius: 11, background: "#6fd3ff" }} />)}
            </div>}
            <div style={{ flex: 1 }} />
            {ringing ? <div style={{ display: "flex", gap: 260, marginBottom: 120 }}><CallBtn col="#ff3b30" label="Decline" icon="✕" /><CallBtn col="#34c759" label="Accept" icon="✆" pulse={pulse} /></div>
              : <div style={{ marginBottom: 120 }}><CallBtn col="#ff3b30" label={which === 3 ? "Hang up?" : "End"} icon="✕" pulse={which === 3 ? pulse : 0} /></div>}
          </div>
        </div>
        <div style={{ position: "absolute", right: -70, top: 1000, width: 140, height: 300, borderRadius: 70, background: "#f5c9a0", border: `9px solid ${INKC}`, transform: "rotate(-14deg)" }} />
      </div>
      {which === 1 && factK > 0 && t < P.factEnd && <div style={{ position: "absolute", left: 70, right: 70, top: 120, transform: `translateY(${(1 - factK) * -300}px) rotate(-2deg)`, padding: "26px 36px", borderRadius: 34, background: "#ffd23f", color: "#120b1c", fontFamily: "'Arial Black', Arial, sans-serif", boxShadow: "0 20px 50px rgba(0,0,0,0.6)" }}>
        <div style={{ fontSize: 44, fontWeight: 900, letterSpacing: 3 }}>REAL FACT</div>
        <div style={{ fontSize: 58, fontWeight: 900, lineHeight: 1.08 }}>Caller ID can be faked in seconds. It's called SPOOFING.</div>
      </div>}
    </AbsoluteFill>
  );
};
/** looking through the peephole: a round brass-rimmed window, the rest is the dark door */
const Peephole: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 46%, rgba(0,0,0,0) 0px, rgba(0,0,0,0) 330px, rgba(0,0,0,0.55) 430px, rgba(8,6,6,1) 470px, rgba(8,6,6,1) 100%)" }} />
    <div style={{ position: "absolute", left: 540 - 478, top: 0.46 * 1920 - 478, width: 956, height: 956, borderRadius: 478, border: "10px solid rgba(160,130,70,0.35)", boxShadow: "inset 0 0 80px rgba(0,0,0,0.9)" }} />
  </AbsoluteFill>
);
const shotAtF = (f: number) => shotAt(f).id;
const clampN = (x: number) => Math.max(0, Math.min(1, x));
const smoothN = (x: number) => { const u = clampN(x); return u * u * (3 - 2 * u); };

/** the part-two choice: two chips that pop in on "A" and "B", pulse together on "Comment A or B" */
const Choice: React.FC = () => {
  const f = warpF(useCurrentFrame());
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
      {/* A/B chips now come from the HyperFrames overlay (scripts/hf_overlay.py) */}
      {false && chip(CHOICE_A - 0.05, "A", "", "#9be15d", 1180)}
    </AbsoluteFill>
  );
};

/** the hook title: series tag + the choice that won, slammed in over the first 2.5 s (series recognition + context) */
const Hook: React.FC = () => {
  const f = warpF(useCurrentFrame());
  const { fps } = useVideoConfig();
  const s1 = spring({ frame: f - 2, fps, config: { damping: 11, stiffness: 190 } });
  const s2 = spring({ frame: f - 10, fps, config: { damping: 11, stiffness: 190 } });
  const out = interpolate(f, [62, 75], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const font = "'Arial Black', 'Helvetica Neue', Arial, sans-serif";
  return (
    <AbsoluteFill style={{ alignItems: "center", opacity: out }}>
      <div style={{ marginTop: 300, padding: "14px 44px", borderRadius: 26, background: "#ffb547", color: "#140c1c", fontFamily: font, fontSize: 64, fontWeight: 900, letterSpacing: 4, transform: `scale(${s1})` }}>UNLIT13 · PART 3</div>
      <div style={{ marginTop: 34, display: "flex", alignItems: "center", gap: 26, padding: "22px 40px", borderRadius: 34, background: "rgba(14,10,24,0.86)", border: "6px solid #ff5a4e", boxShadow: "0 0 60px #ff5a4e66", transform: `scale(${s2})`, opacity: s2 }}>
        <div style={{ width: 104, height: 104, borderRadius: 52, background: "#ff5a4e", color: "#120b1c", fontFamily: font, fontSize: 76, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>B</div>
        <div style={{ color: "#f6f1e6", fontFamily: font, fontSize: 60, fontWeight: 900, lineHeight: 1.05 }}>YOU CHOSE B</div>
      </div>
    </AbsoluteFill>
  );
};

/** REAL FACT card for the stairs story (no phone screen to carry it) */
/** think1: thought bubbles drawn flat over the picture, pinned above each head by projecting through the shot's camera */
const project = (f: number, p: [number, number, number]) => {
  const c = camAt(shotAt(f).id, f), d = [p[0] - c.pos[0], p[1] - c.pos[1], p[2] - c.pos[2]];
  const fw = new THREE.Vector3(c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]).normalize();
  const rt = new THREE.Vector3().crossVectors(fw, new THREE.Vector3(0, 1, 0)).normalize(), up = new THREE.Vector3().crossVectors(rt, fw);
  const r2 = rt.clone().multiplyScalar(Math.cos(c.roll)).addScaledVector(up, Math.sin(c.roll)), u2 = up.clone().multiplyScalar(Math.cos(c.roll)).addScaledVector(rt, -Math.sin(c.roll));
  const D = new THREE.Vector3(...d), z = D.dot(fw); if (z < 0.3) return null;
  const th = Math.tan((c.fov * Math.PI) / 360), x = D.dot(r2) / (z * th * (1080 / 1920)), y = D.dot(u2) / (z * th);
  return { X: (x + 1) * 540, Y: (1 - y) * 960, s: 1 / (z * th) };
};
const Thoughts: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS; const items: React.ReactNode[] = [];
  const bub = (key: string, txt: string, p: [number, number, number], w: number, red: boolean, pop: number) => { const q = project(f, p); if (!q) return;
    const px = Math.min(560, w * q.s * 540), fs = Math.max(20, Math.min(58, px / (txt.length * 0.52)));
    if (q.X < -px || q.X > 1080 + px || q.Y < -100 || q.Y > 1150) return;
    items.push(<div key={key} style={{ position: "absolute", left: q.X - px / 2, top: q.Y - fs, width: px, transform: `scale(${pop})`, textAlign: "center", padding: `${fs * 0.3}px ${fs * 0.4}px`, borderRadius: fs * 1.2,
      background: red ? "#c0392b" : "rgba(248,246,255,.95)", color: red ? "#fff" : "#1a1424", border: "4px solid #140f1c", fontFamily: "Arial, sans-serif", fontStyle: "italic", fontWeight: 900, fontSize: fs, lineHeight: 1.05, boxShadow: "0 8px 24px rgba(0,0,0,.45)" }}>{txt}</div>); };
  if (thoughtsOn(t)) THOUGHTS.forEach((th, i) => { const g = GUESTS[th.g].p; const pop = Math.min(1, Math.max(0, (t - 7.47 - i * 0.12) / 0.2)); if (pop > 0) bub("t" + i, th.txt, [g[0] + th.dx, 2.02 + th.dy + 0.025 * Math.sin(t * 2.2 + i * 1.7), g[2]], 0.8, false, pop); });
  if (jayThought(t)) bub("jay", "DON'T LOOK AT THE CORNER", [JAY_P[0], 2.05 + 0.02 * Math.sin(t * 3), JAY_P[2]], 1.1, true, 1);
  return <AbsoluteFill style={{ pointerEvents: "none" }}>{items}</AbsoluteFill>;
};
const FactCard: React.FC = () => {
  const f = warpF(useCurrentFrame()); const { fps } = useVideoConfig(); const t = f / fps, P = PHONE_T, k = popIn(f, P.fact, fps);
  if (k <= 0 || t >= P.factEnd) return null;
  return <div style={{ position: "absolute", left: 70, right: 70, top: 120, transform: `translateY(${(1 - k) * -300}px) rotate(-2deg)`, padding: "26px 36px", borderRadius: 34, background: "#ffd23f", color: "#120b1c", fontFamily: "'Arial Black', Arial, sans-serif", boxShadow: "0 20px 50px rgba(0,0,0,0.6)" }}>
    <div style={{ fontSize: 44, fontWeight: 900, letterSpacing: 3 }}>REAL FACT</div>
    <div style={{ fontSize: 54, fontWeight: 900, lineHeight: 1.08 }}>About 1 in 13 people get sleep paralysis, and many see a dark 'shadow person'.</div>
  </div>;
};
/** time + place stamps, typed on (viral 'where/when' card) */
const STAMPS: [string, number, number][] = [["11:50 PM  ·  LEEDS", 1.2, 6.2]];
const Stamp: React.FC = () => {
  const t = useCurrentFrame() / FPS, st = STAMPS.find(([, a, e]) => t >= a && t <= e);
  if (!st) return null;
  const [s, a, e] = st, n = Math.min(s.length, Math.floor((t - a) * 22)), o = Math.min(1, (e - t) / 0.25);
  return <div style={{ position: "absolute", left: 0, right: 0, top: 230, textAlign: "center", opacity: o, color: "#ff3b3b", fontFamily: "'Courier New', monospace", fontWeight: 700, fontSize: 52, letterSpacing: 4, textShadow: "0 0 18px rgba(255,40,40,0.7), 0 4px 10px #000" }}>
    <span style={{ background: "rgba(0,0,0,0.55)", padding: "10px 22px" }}>{s.slice(0, n)}{n < s.length && Math.floor(t * 4) % 2 ? "▌" : ""}</span></div>;
};
/** Mum's text: a lock-screen banner on the buzz, then the message itself */
const MumText: React.FC = () => { // (unused in spin1)
  const f = useCurrentFrame(), t = f / FPS, a = 28.8, e = 35.2, m = 31.4;
  if (t < a || t > e) return null;
  const k = popIn(f, a, FPS), o = Math.min(1, (e - t) / 0.2), full = t >= m, km = full ? popIn(f, m, FPS) : 0;
  return <div style={{ position: "absolute", left: 60, right: 60, top: 120, opacity: o, transform: `translateY(${(1 - k) * -260}px)` }}>
    <div style={{ borderRadius: 40, background: "rgba(28,30,40,0.92)", border: "2px solid rgba(255,255,255,0.12)", boxShadow: "0 24px 60px rgba(0,0,0,0.7)", padding: "26px 32px", fontFamily: UI, color: "#fff" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 64, height: 64, borderRadius: 16, background: "#34c759", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 38 }}>💬</div>
        <div style={{ flex: 1 }}><div style={{ fontSize: 36, fontWeight: 800 }}>Mum ❤️</div><div style={{ fontSize: 28, color: "#9a9aa8" }}>{full ? "now" : "1 new message"}</div></div>
      </div>
      {full && <div style={{ marginTop: 18, fontSize: 50, fontWeight: 700, lineHeight: 1.15, opacity: km, transform: `scale(${0.92 + 0.08 * km})`, transformOrigin: "left top" }}>Come outside, love. We're all out here.</div>}
    </div></div>;
};
export const Shad1Short: React.FC = () => {
  const f = warpF(useCurrentFrame());
  const on = toggles();
  const dip = f >= DIP_AT && f < DIP_AT + DIP_LEN ? interpolate(f, [DIP_AT, DIP_AT + 3, DIP_AT + DIP_LEN], [0, 1, 0]) : 0;
  return (
    <AbsoluteFill style={{ background: "#07060c" }}>
      {layersAt(f).map((l, i) => SHOTS[l.id - 1].phone ? <PhoneShot key={"ph" + l.id} which={SHOTS[l.id - 1].phone!} a={SHOTS[l.id - 1].a} /> : <ShotView key={i ? "over" : "base"} id={l.id} alpha={l.alpha} />)}
      {SHOTS[shotAtF(f) - 1].place.endsWith("peep") && <Peephole />}
      {dip > 0 && <AbsoluteFill style={{ background: "#000", opacity: dip }} />}
      {darkAt(f / FPS) > 0 && <AbsoluteFill style={{ background: "#000", opacity: darkAt(f / FPS) }} />}
      {false && <Hook />}
      {null}
      <FactCard />
      <Stamp />
      {on.card && f >= CHOICE_A * FPS - 2 && f < TEASER * FPS && <Choice />}
    </AbsoluteFill>
  );
};
