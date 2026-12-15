// Painted-style horror short: AI-painted stills (SDXL-Turbo, local) animated with camera moves,
// punch-in cuts, impact shakes, light flicker, grain and vignette. Overlays: time stamp, fact card, text.
import React from "react";
import { AbsoluteFill, Img, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

export const FPS = 30;
export const VEND = 53.1;
export const PAINT_FRAMES = 1719;
// [start s, image, zoom from, zoom to, focus x, focus y]
type Shot = [number, string, number, number, number, number];
const SHOTS: Shot[] = [
  [0, "s01", 1.0, 1.08, 0.5, 0.5],
  [3.0, "s02", 1.04, 1.14, 0.5, 0.55],
  [6.07, "s02", 1.35, 1.45, 0.5, 0.45],
  [7.7, "s05", 1.0, 1.1, 0.5, 0.42],
  [9.45, "s03", 1.02, 1.12, 0.5, 0.4],
  [10.55, "s00", 1.1, 1.25, 0.5, 0.4],
  [12.27, "s04", 1.0, 1.12, 0.5, 0.5],
  [15.5, "s04", 1.4, 1.55, 0.5, 0.5],
  [18.8, "s05", 1.0, 1.12, 0.5, 0.45],
  [21.1, "s05", 1.4, 1.5, 0.5, 0.4],
  [23.1, "s06", 1.0, 1.1, 0.5, 0.5],
  [26.68, "s07", 1.0, 1.08, 0.5, 0.5],
  [27.32, "s07", 1.3, 1.4, 0.5, 0.6],
  [29.11, "s08", 1.0, 1.12, 0.5, 0.45],
  [30.57, "s08", 1.35, 1.45, 0.5, 0.45],
  [32.05, "s09", 1.0, 1.1, 0.5, 0.55],
  [33.43, "s10", 1.02, 1.14, 0.5, 0.45],
  [35.62, "s09", 1.3, 1.4, 0.5, 0.5],
  [37.02, "s10", 1.35, 1.45, 0.5, 0.4],
  [38.78, "s03", 1.15, 1.25, 0.5, 0.4],
  [39.86, "s11", 1.0, 1.12, 0.5, 0.5],
  [41.67, "s11", 1.35, 1.5, 0.5, 0.5],
  [43.84, "s12", 1.0, 1.15, 0.5, 0.5],
  [46.02, "s13", 1.0, 1.1, 0.5, 0.5],
  [47.84, "s13", 1.3, 1.42, 0.5, 0.45],
  [48.84, "s00", 1.2, 1.35, 0.5, 0.4],
  [50.65, "s14", 1.0, 1.12, 0.5, 0.5],
];
const KICKS: [number, number][] = [[10.55, 1], [15.5, 0.6], [21.1, 0.6], [26.68, 1], [27.32, 0.8], [30.57, 0.7], [32.05, 0.5], [33.43, 0.8], [37.02, 0.6], [41.67, 0.6], [43.84, 1.2], [47.84, 0.6], [48.84, 1.1]];
const LIGHT_OFF = 23.9, LIGHT_ON = 26.68;
const smooth = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };

const Plate: React.FC<{ s: Shot; t1: number; t: number; sx: number; sy: number }> = ({ s, t1, t, sx, sy }) => {
  const [t0, img, z0, z1, fx, fy] = s, u = smooth((t - t0) / Math.max(0.5, t1 - t0)), z = z0 + (z1 - z0) * u;
  return <AbsoluteFill style={{ overflow: "hidden" }}>
    <Img src={staticFile(`paint1/${img}.jpg`)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover",
      transformOrigin: `${fx * 100}% ${fy * 100}%`, transform: `translate(${sx}px, ${sy}px) scale(${z})` }} />
  </AbsoluteFill>;
};

const popIn = (f: number, t0: number, fps: number) => (f < t0 * fps ? 0 : spring({ frame: f - Math.round(t0 * fps), fps, config: { damping: 13, stiffness: 210 } }));
const FactCard: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps, k = popIn(f, 12.4, fps);
  if (k <= 0 || t >= 18.6) return null;
  return <div style={{ position: "absolute", left: 70, right: 70, top: 120, transform: `translateY(${(1 - k) * -300}px) rotate(-2deg)`, padding: "26px 36px", borderRadius: 34, background: "#ffd23f", color: "#120b1c", fontFamily: "'Arial Black', Arial, sans-serif", boxShadow: "0 20px 50px rgba(0,0,0,0.6)" }}>
    <div style={{ fontSize: 44, fontWeight: 900, letterSpacing: 3 }}>REAL FACT</div>
    <div style={{ fontSize: 54, fontWeight: 900, lineHeight: 1.08 }}>People blink about 15-20 times a minute. Stop, and your eyes burn within seconds.</div>
  </div>;
};
const TextMsg: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps, a = 32.6, e = 38.7, k = popIn(f, a, fps);
  if (k <= 0 || t >= e) return null;
  const msg = "I'm not allowed to blink. Not until you do.", n = t < 35.7 ? 0 : Math.min(msg.length, Math.floor((t - 35.7) * 22));
  return <div style={{ position: "absolute", left: 80, right: 80, top: 150, transform: `translateY(${(1 - k) * -260}px)`, padding: "26px 34px", borderRadius: 34, background: "rgba(28,28,34,0.94)", color: "#f2f2f5", fontFamily: "Arial, sans-serif", boxShadow: "0 20px 50px rgba(0,0,0,0.7)", border: "3px solid #3a3a44" }}>
    <div style={{ fontSize: 34, fontWeight: 700, color: "#ff5a4e", letterSpacing: 2 }}>NEXT DOOR · now</div>
    <div style={{ fontSize: 50, fontWeight: 700, lineHeight: 1.12, marginTop: 8, minHeight: 56 }}>{n ? msg.slice(0, n) : "●●●"}</div>
  </div>;
};
const Stamp: React.FC = () => {
  const t = useCurrentFrame() / FPS, s = "3:12 AM  ·  MY BEDROOM", a = 0.4, e = 5.4;
  if (t < a || t > e) return null;
  const n = Math.min(s.length, Math.floor((t - a) * 22)), o = Math.min(1, (e - t) / 0.25);
  return <div style={{ position: "absolute", left: 0, right: 0, top: 230, textAlign: "center", opacity: o, color: "#ff3b3b", fontFamily: "'Courier New', monospace", fontWeight: 700, fontSize: 52, letterSpacing: 4, textShadow: "0 0 18px rgba(255,40,40,0.7), 0 4px 10px #000" }}>
    <span style={{ background: "rgba(0,0,0,0.55)", padding: "10px 22px" }}>{s.slice(0, n)}{n < s.length && Math.floor(t * 4) % 2 ? "▌" : ""}</span></div>;
};

const rnd = (i: number) => { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); };
export const PaintShort: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  let i = 0; while (i + 1 < SHOTS.length && t >= SHOTS[i + 1][0]) i++;
  const t1 = i + 1 < SHOTS.length ? SHOTS[i + 1][0] : PAINT_FRAMES / FPS;
  // impact shake: flips sign every frame, decays over 7 frames
  let sx = 0, sy = 0, flash = 0;
  for (const [k, g] of KICKS) { const n = f - Math.round(k * FPS); if (n >= 0 && n < 8) { const a = g * 28 * (1 - n / 8); sx += (n % 2 ? -1 : 1) * a; sy += (n % 2 ? 1 : -1) * a * 0.6; if (n < 2) flash = Math.max(flash, 0.35 * g * (1 - n / 2)); } }
  // slow handheld-free drift + lamp flicker; the light-off beat drops to near black
  const flick = 0.92 + 0.08 * rnd(Math.floor(f / 2)) - (rnd(Math.floor(f / 3) + 7) > 0.97 ? 0.35 : 0);
  const dark = t >= LIGHT_OFF && t < LIGHT_ON ? 0.72 * smooth((t - LIGHT_OFF) / 0.12) : 0;
  const cut = f - Math.round(SHOTS[i][0] * FPS), cutFlash = cut >= 0 && cut < 2 ? 0.12 * (1 - cut / 2) : 0;
  const red = t >= 43.84 && t < 46.0 ? 0.18 * (0.6 + 0.4 * Math.sin(t * 9)) : 0;
  return (
    <AbsoluteFill style={{ background: "#05050a" }}>
      <AbsoluteFill style={{ filter: `brightness(${flick}) contrast(1.08) saturate(0.9)` }}>
        <Plate s={SHOTS[i]} t1={t1} t={t} sx={sx} sy={sy} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,8,0.75) 100%)" }} />
      {red > 0 && <AbsoluteFill style={{ background: "#8a0008", mixBlendMode: "multiply", opacity: red * 2 }} />}
      {dark > 0 && <AbsoluteFill style={{ background: "#000", opacity: dark }} />}
      <AbsoluteFill style={{ backgroundImage: `url(${staticFile("paint1/noise.png")})`, backgroundPosition: `${Math.floor(rnd(f) * 512)}px ${Math.floor(rnd(f + 99) * 512)}px`, opacity: 0.07, mixBlendMode: "overlay" }} />
      {flash + cutFlash > 0 && <AbsoluteFill style={{ background: "#fff", opacity: flash + cutFlash }} />}
      <Stamp />
      <FactCard />
      <TextMsg />
    </AbsoluteFill>
  );
};
