// Stickman style test (10 s): Floor 13 hallway, Danny, the smiling Mrs. Okafor. Pure SVG, renders fast.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

export const STICK_FRAMES = 300;
const FPS = 30, W = 1080, H = 1920;
const INK = "#0c0b0f", PALE = "#ece6d8", TEAL = "#3fb6a8", PURP = "#8f74c9", RED = "#ff3b30";
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (x: number) => { const u = clamp(x); return u * u * (3 - 2 * u); };
const hash = (n: number) => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };

// words (video seconds) for captions
const WORDS: [string, number][] = [["FLOOR", 0.3], ["13.", 1.02], ["EVERY", 2.1], ["DOOR", 2.46], ["WAS", 2.7], ["OPEN.", 2.92], ["AND", 3.3], ["AT", 3.8], ["THE", 3.92], ["END", 4.02], ["OF", 4.2], ["THE", 4.38], ["HALL...", 4.5], ["MRS.", 5.4], ["OKAFOR", 5.72], ["WAS", 6.14], ["SMILING", 6.3], ["AT", 6.64], ["ME.", 6.94]];
const CHUNKS = [[0, 2], [2, 6], [6, 10], [10, 13], [13, 16], [16, 19]];

// lights: steady with a horror flicker; harder flicker near the end
const flick = (t: number) => {
  const k = Math.floor(t * 18);
  let v = 1;
  if (hash(k) > (t > 5.3 ? 0.8 : 0.93)) v = 0.35;
  if (t > 9.25 && t < 9.5) v = 0.05;
  return v;
};

// ---------- 3D hallway projection ----------
type Cam = { x: number; y: number; z: number; f: number; vx: number; vy: number };
const P = (c: Cam, X: number, Y: number, Z: number) => { const z = Math.max(0.05, Z - c.z); return [c.vx + (c.f * (X - c.x)) / z, c.vy - (c.f * (Y - c.y)) / z] as const; };
const poly = (c: Cam, pts: [number, number, number][]) => pts.map(([X, Y, Z]) => P(c, X, Y, Z).join(",")).join(" ");
const HW = 1.2, FLOOR = 0, CEIL = 2.6, END = 16;
const DOORS = [2.5, 5.0, 7.5, 10.0, 12.5];

const Hallway: React.FC<{ c: Cam; t: number; doorOpen: (i: number, side: number) => number; endLight?: number }> = ({ c, t, doorOpen, endLight = 1 }) => {
  const L = flick(t);
  const wall = `rgb(${Math.round(38 * L + 8)},${Math.round(52 * L + 8)},${Math.round(40 * L + 8)})`;
  const items: React.ReactNode[] = [];
  // shell
  items.push(<polygon key="ceil" points={poly(c, [[-HW, CEIL, 0.3], [HW, CEIL, 0.3], [HW, CEIL, END], [-HW, CEIL, END]])} fill="#111416" />);
  items.push(<polygon key="floor" points={poly(c, [[-HW, FLOOR, 0.3], [HW, FLOOR, 0.3], [HW, FLOOR, END], [-HW, FLOOR, END]])} fill={`rgb(${Math.round(40 * L)},${Math.round(22 * L)},${Math.round(20 * L)})`} />);
  items.push(<polygon key="lw" points={poly(c, [[-HW, FLOOR, 0.3], [-HW, CEIL, 0.3], [-HW, CEIL, END], [-HW, FLOOR, END]])} fill={wall} />);
  items.push(<polygon key="rw" points={poly(c, [[HW, FLOOR, 0.3], [HW, CEIL, 0.3], [HW, CEIL, END], [HW, FLOOR, END]])} fill={wall} />);
  items.push(<polygon key="end" points={poly(c, [[-HW, FLOOR, END], [HW, FLOOR, END], [HW, CEIL, END], [-HW, CEIL, END]])} fill={`rgb(${Math.round(30 * endLight * L)},${Math.round(34 * endLight * L)},${Math.round(26 * endLight * L)})`} />);
  // carpet runner + skirting lines
  items.push(<polygon key="run" points={poly(c, [[-0.5, FLOOR, 0.3], [0.5, FLOOR, 0.3], [0.5, FLOOR, END], [-0.5, FLOOR, END]])} fill={`rgba(90,20,24,${0.55 * L})`} />);
  for (const s of [-1, 1]) items.push(<polyline key={"sk" + s} points={poly(c, [[s * HW, 0.12, 0.3], [s * HW, 0.12, END]])} stroke={INK} strokeWidth={4} fill="none" />);
  // doors (dark doorway, then the panel swinging into the room)
  DOORS.forEach((z0, i) => {
    for (const side of [-1, 1]) {
      const X = side * HW, a = doorOpen(i, side) * 1.35;
      items.push(<polygon key={`dw${i}${side}`} points={poly(c, [[X, FLOOR, z0], [X, 2.1, z0], [X, 2.1, z0 + 0.95], [X, FLOOR, z0 + 0.95]])} fill="#030304" stroke={INK} strokeWidth={5} />);
      const ex = X + side * 0.95 * Math.sin(a), ez = z0 + 0.95 * Math.cos(a);
      items.push(<polygon key={`dp${i}${side}`} points={poly(c, [[X, FLOOR, z0], [X, 2.1, z0], [ex, 2.1, ez], [ex, FLOOR, ez]])} fill={`rgb(${Math.round(70 * L)},${Math.round(48 * L)},${Math.round(34 * L)})`} stroke={INK} strokeWidth={5} />);
      const [nx, ny] = P(c, X + side * 0.85 * Math.sin(a), 1.0, z0 + 0.85 * Math.cos(a));
      items.push(<circle key={`dk${i}${side}`} cx={nx} cy={ny} r={Math.max(2, 1500 / (z0 - c.z + 1) / 60)} fill="#c8b070" opacity={L} />);
      // room number plate
      const [px, py] = P(c, X, 2.3, z0 + 0.48);
      items.push(<text key={`n${i}${side}`} x={px} y={py} fontSize={Math.min(46, 130 / Math.max(0.5, z0 - c.z))} opacity={z0 - c.z < 1.2 ? 0 : 1} fill={`rgba(220,210,180,${0.8 * L})`} textAnchor="middle" fontFamily="Inter Display" fontWeight={900}>{`13${String.fromCharCode(65 + i)}${side > 0 ? 2 : 1}`}</text>);
    }
  });
  // red 13 sign on the right wall
  {
    const [sx, sy] = P(c, HW - 0.01, 2.0, 4.2);
    const sz = Math.max(10, 300 / Math.max(0.3, 4.2 - c.z));
    items.push(<text key="13" x={sx - sz * 0.15} y={sy} fontSize={sz} fill={RED} fontFamily="Inter Display" fontWeight={900} textAnchor="end" filter="url(#glow)" opacity={0.6 + 0.4 * L}>13</text>);
  }
  // ceiling lights + pools
  for (let z = 1.5; z < END; z += 2.5) {
    const on = z > 13 ? endLight : 1;
    items.push(<polygon key={"l" + z} points={poly(c, [[-0.35, CEIL - 0.01, z], [0.35, CEIL - 0.01, z], [0.35, CEIL - 0.01, z + 0.9], [-0.35, CEIL - 0.01, z + 0.9]])} fill={`rgba(235,245,200,${L * on})`} filter="url(#glow)" />);
    const [fx, fy] = P(c, 0, FLOOR, z + 0.45), [fx2] = P(c, 1.0, FLOOR, z + 0.45), [, fy2] = P(c, 0, FLOOR, z + 1.3);
    items.push(<ellipse key={"p" + z} cx={fx} cy={fy} rx={Math.abs(fx2 - fx)} ry={Math.max(2, Math.abs(fy - fy2))} fill={`rgba(210,230,170,${0.12 * L * on})`} />);
  }
  return <g>{items}</g>;
};

// ---------- stick figures ----------
type Who = "danny" | "okafor";
type Face = "scared" | "grin" | "back";
const Stick: React.FC<{ x: number; y: number; s: number; who: Who; face: Face; walk?: number; wave?: number; t: number }> = ({ x, y, s, who, face, walk = -1, wave = -1, t }) => {
  const sw = 13, body = who === "danny" ? TEAL : PURP;
  const sw2 = walk >= 0 ? Math.sin(walk * Math.PI * 2) : 0;
  const leg = (dir: number) => { const a = (dir * sw2 * 26 * Math.PI) / 180; return `M0,-200 L${Math.sin(a) * 100},${-200 + Math.cos(a) * 100} L${Math.sin(a) * 100 + Math.sin(a * 0.5) * 100},0`; };
  const arm = (dir: number) => {
    if (who === "okafor" && dir > 0 && wave >= 0) { const a = -2.4 + 0.35 * Math.sin(wave * Math.PI * 2); return `M0,-370 L${Math.cos(a + 0.9) * 70 + 50},${-370 - 40} L${50 + Math.cos(a) * 20 + 60},${-370 - 140}`; }
    const a = (-dir * sw2 * 30 * Math.PI) / 180; return `M0,-370 L${dir * 30 + Math.sin(a) * 85},${-370 + Math.cos(a) * 85} L${dir * 40 + Math.sin(a) * 160},${-370 + Math.cos(a) * 160}`;
  };
  const bob = walk >= 0 ? -Math.abs(Math.cos(walk * Math.PI * 2)) * 10 : 0;
  const blink = face !== "grin" && hash(Math.floor(t * 3)) > 0.9 && (t * 3) % 1 < 0.25;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={110} ry={18} fill="rgba(0,0,0,.55)" />
      <g transform={`translate(0,${bob})`} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d={leg(1)} stroke={PALE} strokeWidth={sw} /><path d={leg(-1)} stroke={PALE} strokeWidth={sw} />
        {who === "okafor" && <path d="M-60,-150 L0,-390 L60,-150 Z" fill={PURP} stroke={INK} strokeWidth={6} />}
        <path d="M0,-400 L0,-200" stroke={body} strokeWidth={who === "danny" ? 26 : 14} />
        <path d={arm(1)} stroke={PALE} strokeWidth={sw} /><path d={arm(-1)} stroke={PALE} strokeWidth={sw} />
        {who === "danny" && face !== "back" && <path d="M-34,-404 Q0,-380 34,-404" stroke={TEAL} strokeWidth={16} />}
        <Head who={who} face={face} blink={blink} />
      </g>
    </g>
  );
};
const Head: React.FC<{ who: Who; face: Face; blink: boolean; cy?: number }> = ({ who, face, blink, cy = -470 }) => (
  <g transform={`translate(0,${cy})`}>
    <circle r={66} fill={PALE} stroke={INK} strokeWidth={8} />
    {who === "danny" && <path d="M-66,-8 Q-70,-70 -20,-74 L-10,-92 L6,-70 L24,-90 L34,-66 Q72,-52 66,-6 Q40,-40 0,-34 Q-40,-40 -66,-8 Z" fill="#1a1420" stroke={INK} strokeWidth={6} />}
    {who === "danny" && face === "back" && <circle r={66} fill="#1a1420" stroke={INK} strokeWidth={8} />}
    {who === "okafor" && <path d="M-74,6 Q-80,-84 0,-88 Q80,-84 74,6 Q60,-30 0,-34 Q-60,-30 -74,6 Z" fill="#f6f3ec" stroke={INK} strokeWidth={6} />}
    {face === "scared" && (blink ? <g stroke={INK} strokeWidth={6}><path d="M-38,6 L-14,6" /><path d="M14,6 L38,6" /></g> : <g>
      <circle cx={-26} cy={6} r={17} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={26} cy={6} r={17} fill="#fff" stroke={INK} strokeWidth={5} />
      <circle cx={-26} cy={8} r={5} fill={INK} /><circle cx={26} cy={8} r={5} fill={INK} />
      <path d="M-44,-20 L-12,-12 M44,-20 L12,-12" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <ellipse cx={0} cy={40} rx={11} ry={15} fill={INK} /></g>)}
    {face === "grin" && <g>
      <circle cx={-26} cy={0} r={19} fill="none" stroke={INK} strokeWidth={5} /><circle cx={26} cy={0} r={19} fill="none" stroke={INK} strokeWidth={5} /><path d="M-7,0 L7,0" stroke={INK} strokeWidth={4} />
      <circle cx={-26} cy={1} r={4.5} fill={INK} /><circle cx={26} cy={1} r={4.5} fill={INK} />
      <path d="M-50,26 Q0,74 50,26 Q0,44 -50,26 Z" fill="#fff" stroke={INK} strokeWidth={5} />
      {[-36, -24, -12, 0, 12, 24, 36].map((x) => <path key={x} d={`M${x},${34 + (1 - (x / 50) ** 2) * 6} L${x},${30 + (1 - (x / 50) ** 2) * 22}`} stroke={INK} strokeWidth={2.5} />)}
    </g>}
  </g>
);

// ---------- shots ----------
const Caption: React.FC<{ t: number }> = ({ t }) => {
  const ci = CHUNKS.findIndex(([a, b]) => t >= WORDS[a][1] - 0.05 && (b >= WORDS.length ? t < 7.6 : t < WORDS[b][1] - 0.05));
  if (ci < 0) return null;
  const [a, b] = CHUNKS[ci];
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 1500, textAlign: "center", fontFamily: "Inter Display", fontWeight: 900, fontSize: 92, lineHeight: 1.1, color: "#fff", WebkitTextStroke: "14px #0c0b0f", paintOrder: "stroke fill", letterSpacing: 2 }}>
      {WORDS.slice(a, b).map(([w, s], i) => {
        const on = t >= s && (a + i + 1 >= b || t < WORDS[a + i + 1][1]);
        return <span key={i} style={{ color: on ? "#ffd84d" : "#fff", display: "inline-block", transform: `scale(${on ? 1.08 : 1})`, margin: "0 12px" }}>{w}</span>;
      })}
    </div>
  );
};

export const StickTest: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const shake = (t0: number, g: number) => { const n = Math.floor((t - t0) * FPS); return n >= 0 && n < 8 ? g * (n % 2 ? -1 : 1) * (1 - n / 8) : 0; };
  const sh = shake(2.1, 14) + shake(7.3, 26) + shake(5.4, 8);
  let scene: React.ReactNode;
  if (t < 2.0) { // A: Danny walks into the hall (back view), we follow
    const dz = 2.2 + 1.25 * t, c: Cam = { x: 0.15, y: 1.55, z: dz - 2.6, f: 900, vx: W / 2, vy: 860 };
    const [fx, fy] = P(c, 0.1, 0, dz), s = (1.75 * c.f) / (dz - c.z) / 540;
    scene = <><Hallway c={c} t={t} doorOpen={() => 0} /><Stick x={fx} y={fy} s={s} who="danny" face="back" walk={(t * 1.25) / 1.4} t={t} /></>;
  } else if (t < 3.3) { // B: "every door was open": doors bang open, near to far
    const c: Cam = { x: -0.55, y: 1.1, z: 0.6 + 0.4 * (t - 2), f: 820, vx: W / 2 + 120, vy: 900 };
    scene = <Hallway c={c} t={t} doorOpen={(i, side) => ease((t - 2.1 - i * 0.12 - (side > 0 ? 0.06 : 0)) / 0.18)} />;
  } else if (t < 5.3) { // C: Danny close-up
    const k = 1 + 0.06 * (t - 3.3);
    const c: Cam = { x: 0, y: 1.6, z: 3.5, f: 700, vx: W / 2, vy: 900 };
    scene = <><g style={{ filter: "blur(10px)" }}><Hallway c={c} t={t} doorOpen={() => 1} /></g>
      <g transform={`translate(${W / 2},${820 + 470 * 2.9 * k}) scale(${2.9 * k})`}><Stick x={0} y={0} s={1} who="danny" face="scared" t={t} /></g>
      <path d={`M${W / 2 + 170},${700 + (t - 3.3) * 110} q14,24 0,34 q-14,-10 0,-34z`} fill="#9fd8ff" opacity={0.85} /></>;
  } else if (t < 7.3) { // D: down the hall, she's at the end, waving; slow zoom
    const z = 1.0 + 7 * ease((t - 5.3) / 2.0), c: Cam = { x: 0, y: 1.6, z: 0.2, f: 900 * z, vx: W / 2, vy: 930 };
    const oz = 15.2, [ox, oy] = P(c, 0, 0, oz), s = (1.62 * c.f) / (oz - c.z) / 540;
    scene = <><Hallway c={c} t={t} doorOpen={() => 1} endLight={0.6} /><Stick x={ox} y={oy} s={s} who="okafor" face="grin" wave={(t - 5.3) / 1.6} t={t} /></>;
  } else { // E: her face. Too wide a grin. Then the lights die.
    const k = 1 + 0.05 * (t - 7.3);
    const c: Cam = { x: 0, y: 1.6, z: 10, f: 900, vx: W / 2, vy: 930 };
    scene = <><g style={{ filter: "blur(14px)" }}><Hallway c={c} t={t} doorOpen={() => 1} endLight={0.4} /></g>
      <g transform={`translate(${W / 2},${760 + 470 * 3.6 * k}) scale(${3.6 * k})`}><Stick x={0} y={0} s={1} who="okafor" face="grin" wave={(t - 7.3) / 1.6} t={t} /></g></>;
  }
  const L = flick(t), dark = t > 9.75 ? 1 : 0;
  return (
    <AbsoluteFill style={{ background: "#050506", overflow: "hidden" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", transform: `translate(${sh}px,${-sh * 0.6}px)` }}>
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
          <radialGradient id="vig" cx="50%" cy="48%" r="70%"><stop offset="55%" stopColor="#000" stopOpacity="0" /><stop offset="100%" stopColor="#000" stopOpacity=".85" /></radialGradient>
          <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={f % 30} /><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 .22 0" /></filter>
        </defs>
        {scene}
        <rect width={W} height={H} fill="url(#vig)" />
        <rect width={W} height={H} fill="#000" opacity={(1 - L) * 0.55} />
        <rect width={W} height={H} filter="url(#grain)" opacity={0.5} />
      </svg>
      <Caption t={t} />
      <div style={{ position: "absolute", top: 150, left: 0, right: 0, textAlign: "center", fontFamily: "Inter Display", fontWeight: 900, fontSize: 48, letterSpacing: 6, color: "#9b93b8", opacity: t < 3.3 ? 1 : 0 }}>UNLIT<span style={{ color: "#ffd08a" }}>13</span> · PART 7</div>
      <AbsoluteFill style={{ background: "#000", opacity: dark }}>
        <div style={{ position: "absolute", top: 820, left: 0, right: 0, textAlign: "center", fontFamily: "Inter Display", fontWeight: 900, fontSize: 150, color: RED, opacity: t > 9.8 ? 1 : 0 }}>FLOOR 13</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
