// "Floor Thirteen" PART 2 (choice B) timeline: shots timed to the narration (floor13/voice/words.json, 30 fps), story state
// (walker, bus, elevator doors, buttons, floor display, light flicker) and the camera grammar of the bridge short:
// cuts on big jumps, smootherstep glides, every hold creeps in, impact kicks flip sign each frame and decay over 7 f.
import type { LightName } from "./lights";
export const FPS = 30;
export const TOTAL = 1856; // 61.9 s (floor13d/voice/voice.wav + tail)
/** the 60 s cut: 361 new frames inserted at 1212 (40.4 s); everything after shifts by SH seconds */
export const SH = 0; // (part 2 only)
export type V3 = [number, number, number];

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const lin = (pts: [number, number][], x: number) => {
  if (x <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
    return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
  }
  return pts[pts.length - 1][1];
};

// ---------------- places (one world, far apart) ----------------
export const LOB: V3 = [200, 0, 0];   // lobby origin
export const HALL: V3 = [400, 0, 0];  // elevator cab (z 0..2.2, door at z = 0) + floor-13 hallway (z < 0)
export const HALL_LEN = 26;
export const OKAFOR_Z = -23;
const H = (x: number, y: number, z: number): V3 => [HALL[0] + x, HALL[1] + y, HALL[2] + z];
const Lb = (x: number, y: number, z: number): V3 => [LOB[0] + x, LOB[1] + y, LOB[2] + z];

// ---------------- story state (t = seconds; voice: floor13d/voice/voice.wav) ----------------
export const doorOpen = (_t: number) => 1;
export const crackL = (_t: number) => true;
/** light flicker multiplier: the street lamp buzz, the reveal, the stinger */
const FLICK: [number, number, number][] = [[17.3, 0.6, 0.6], [36.3, 0.3, 0.5], [46.9, 0.4, 0.7]];
export const flicker = (t: number) => {
  let k = 1;
  for (const [t0, d, a] of FLICK) {
    if (t < t0 || t > t0 + d) continue;
    const n = Math.floor((t - t0) * FPS);
    const on = [0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1][n % 18];
    k *= a < 0 ? 1 - a * (n < 2 ? 1 : 0) : on ? 1 : 1 - a;
  }
  return k;
};
export const dispPulse = (_t: number) => 1;
export const JABS: { f: number; px: [number, number] }[] = [];
export const handAt = (_f: number): { px: [number, number]; u: number } | null => null;
/** street (world origin): right pavement x 6..10 (top y 0.15), facade at x = 10; his building's doorway at z = 0 */
export const PAVE_Y = 0.15;
export const DOORWAY: V3 = [9.96, 1.35, 0];
/** he runs out of the doorway and along the pavement (6.9 .. 12.4 s), then stands at (7.3, -2.0) */
export const runPos = (t: number): V3 => {
  // shortcut: test-bed path (16 m in 5.3 s, a real ~3 m/s run); Part 5 authors its own path
  const u = clamp01((t - 6.9) / 5.3), e = u < 0.8 ? u / 0.9 : 0.8 / 0.9 + (1 - Math.pow(1 - (u - 0.8) / 0.2, 2)) * 0.2 / 1.8;
  return [9.4 + (7.3 - 9.4) * smooth(clamp01(u * 3)), PAVE_Y, 14 - 16 * e];
};
export const running = (t: number) => t < 12.2;
/** cycle phase locked to the distance actually travelled (one cycle = 2 steps of `step` m), so planted feet never slide */
export const strideLock = (pos: (t: number) => V3, t0: number, t: number, step: number) => {
  let d = 0, prev = pos(t0);
  for (let s = t0 + 1 / 60; s <= t; s += 1 / 60) { const q = pos(s); d += Math.hypot(q[0] - prev[0], q[2] - prev[2]); prev = q; }
  return (d / (2 * step)) % 1;
};
/** the bus (front bumper z) on the near lane x = 2.5: arrives from far -z... no: from +z behind him, stops with its door beside him */
export const BUS_X = 2.5;
export const busFront = (t: number) => (t < 20.2 ? 60 : t < 25.7 ? -7.5 + 67.5 * Math.pow(1 - (t - 20.2) / 5.5, 2) : -7.5);
/** the bus door (right side, near the front): 0 shut .. 1 open */
export const busDoor = (t: number) => smooth((t - 27.5) / 0.6);
// ---------------- shots ----------------
export type Place = "cab" | "hall" | "day" | "street" | "lobby";
/** phone: a 2D phone-screen shot (no 3D render); 1 = first texts, 2 = more texts + his own number, 3 = the thread from "Me" */
export type ShotDef = { id: number; a: number; b: number; light: LightName; place: Place; phone?: 1 | 2 | 3 | 4 | 9 };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 207, light: "street", place: "street", phone: 9 },  // cold open: recap flashes of parts 1-3 (composited later; no render here)
  { id: 2, a: 207, b: 262, light: "street", place: "street" },  // "So I ran.": he bursts out of the doorway toward us
  { id: 3, a: 262, b: 372, light: "street", place: "street" },  // running along the pavement, side-on
  { id: 4, a: 372, b: 505, light: "street", place: "street" },  // "it was night. Two A.M.": the aerial, the moon
  { id: 5, a: 505, b: 560, light: "street", place: "street" },  // "The streetlights were buzzing."
  { id: 6, a: 560, b: 640, light: "street", place: "street" },  // "Then I heard an engine.": his face, headlights
  { id: 7, a: 640, b: 830, light: "street", place: "street" },  // the bus pulls in and stops
  { id: 8, a: 830, b: 890, light: "street", place: "street" },  // "the doors opened"
  { id: 9, a: 890, b: 1060, light: "street", place: "street", phone: 4 }, // phone: my own number, "Don't get on."
  { id: 10, a: 1060, b: 1095, light: "street", place: "street" }, // "Then I saw her."
  { id: 11, a: 1095, b: 1230, light: "street", place: "street" }, // the back window: Mrs. Okafor, waving
  { id: 12, a: 1230, b: 1270, light: "street", place: "street" }, // "I turned around."
  { id: 13, a: 1270, b: 1430, light: "street", place: "street" }, // the doorman in the doorway, smiling, phone to his ear
  { id: 14, a: 1430, b: TOTAL, light: "street", place: "street" }, // the choice
];
export const PHONE_T = { buzz1: 29.85, banner1: 0, open1: 0, msg1: 0, buzz2: 0, msg2: 0, msg3: 0, banner3: 0, knew: 0, me1: 0, me2: 0, me3: 0, typing4: 32.4, msg4: 33.96 };
export const XFADE: Record<number, number> = {};
export const DIP_AT = 1e9, DIP_LEN = 1;
export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
export const layersAt = (f: number): { id: number; alpha: number }[] => {
  for (const s of SHOTS) {
    const x = XFADE[s.id];
    if (x && f >= s.a - x / 2 && f < s.a + x / 2) return [{ id: s.id - 1, alpha: 1 }, { id: s.id, alpha: (f - (s.a - x / 2) + 1) / (x + 1) }];
  }
  return [{ id: shotAt(f).id, alpha: 1 }];
};

// ---------------- camera ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
type Shot = Partial<Cam> & { pos: V3; look: V3 };
type Key = { f: number; dur?: number; cut?: boolean; s: (f: number) => Shot };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
const mix = (a: Cam, b: Cam, k: number): Cam => ({
  pos: a.pos.map((v, i) => v + (b.pos[i] - v) * k) as V3, look: a.look.map((v, i) => v + (b.look[i] - v) * k) as V3,
  fov: a.fov + (b.fov - a.fov) * k, roll: a.roll + (b.roll - a.roll) * k,
});
const full = (c: Shot): Cam => ({ fov: 40, roll: 0, ...c });
const run = (keys: Key[], f: number) => {
  let cur = full(keys[0].s(f));
  for (let i = 1; i < keys.length; i++) {
    const k = keys[i];
    if (f < k.f) break;
    cur = k.cut ? full(k.s(f)) : mix(cur, full(k.s(f)), glide((f - k.f) / (k.dur ?? 24)));
  }
  return cur;
};
const T = (f: number) => f / FPS;
/** push-in factor since f0 (~rate per frame), raised to `punch` for n frames with 8 f soft edges */
const pushK = (f: number, f0: number, rate: number, punch = 0, n = 35) => {
  const x = Math.max(0, f - f0);
  let s = rate * x;
  if (punch > rate) for (let i = 0; i < Math.min(x, n); i++) s += (punch - rate) * Math.max(0, Math.min(1, (i + 0.5) / 8, (n - i - 0.5) / 8));
  return Math.exp(-s);
};
const dolly = (pos: V3, look: V3, k: number, rest: Partial<Cam> = {}): Shot =>
  ({ pos: [look[0] + (pos[0] - look[0]) * k, look[1] + (pos[1] - look[1]) * k, look[2] + (pos[2] - look[2]) * k], look, ...rest });
const zoom = (pos: V3, look: V3, fov: number, k: number, rest: Partial<Cam> = {}): Shot =>
  ({ pos, look, fov: (360 / Math.PI) * Math.atan(Math.tan((fov * Math.PI) / 360) * k), ...rest });

// panel on the cab's front wall, right of the door (plane centre x .8, y 1.32, 0.34 x 0.68 m, 512 x 1024 px texture)
export const PANEL: V3 = H(0.8, 1.32, 0.02);
export const btnAt = (px: number, py: number, dz = 0.03): V3 => H(0.8 + (px / 512 - 0.5) * 0.34, 1.32 + (0.5 - py / 1024) * 0.68, dz);
export const BTN12: V3 = btnAt(342, 240);
export const BTN13: V3 = btnAt(342, 125);
export const BTNL: V3 = btnAt(256, 930);
export const DISPLAY: V3 = H(0, 2.36, 0.03);
/** where people stand (part 3: he has stepped out of the cab into the lobby) */
export const NARR_CU: V3 = H(0, 0, -0.4);
export const DOORMAN: V3 = H(0.35, 0, -1.7);
export const DOORMAN_FG: V3 = H(0.5, 0, -1.55);
export const MB1212: V3 = H(0.855, 1.98, -2.58);
export const LOBDISP: V3 = H(0, 2.38, -0.112);
export const BASEMENT: V3 = H(2.97, 1.05, -0.85);
const nEye = (): V3 => H(0, 1.58, -0.4), dEye = (): V3 => H(0.35, 1.42, -1.7);
/** street eyes: him on the pavement, the doorman in the doorway */
const sEye = (t = 99): V3 => { const p = runPos(t); return [p[0], 1.72, p[2]]; };
const DM: V3 = [9.5, PAVE_Y, 0];
const dmEye = (): V3 => [DM[0], 1.62, DM[2]];
const still = (f: number) => ({ pos: [0, 1.6, 3] as V3, look: [0, 1.5, 0] as V3, fov: 40, f });
void nEye; void dEye;

const CAMS: Record<number, Key[]> = {
  1: [{ f: 0, s: still }],
  2: [{ f: 207, s: (f) => { const p = runPos(T(f)); return dolly([p[0] - 1.3, 1.25, p[2] - 3.2], [p[0], 1.45, p[2]], pushK(f, 207, 0.002, 0.008, 25), { fov: 44, roll: 0.05 }); } }],
  3: [{ f: 262, s: (f) => { const p = runPos(T(f)); return dolly([3.6, 1.35, p[2] - 0.6], [p[0], 1.4, p[2] - 0.3], pushK(f, 262, 0.0015), { fov: 46, roll: -0.03 }); } }],
  4: [{ f: 372, s: (f) => { const u = glide((f - 372) / 90); return { pos: [2.5 - 1.5 * u, 24 - 8 * u, 14 - 3 * u] as V3, look: [7.0, 1.5 + u, -6] as V3, fov: 48, roll: -0.02 }; } }],
  5: [{ f: 505, s: (f) => zoom([4.6, 1.6, -11.0], [5.6, 5.5, -14.2], 40, pushK(f, 505, 0.003, 0.006, 30), { roll: 0.05 }) }],
  6: [{ f: 560, s: (f) => dolly([6.0, 1.62, -4.2], sEye(), pushK(f, 560, 0.004) * (f >= 595 ? pushK(f, 595, 0, 0.007, 20) : 1), { fov: 38, roll: -0.04 }) }],
  7: [
    { f: 640, s: (f) => zoom([8.6, 1.4, -10.5], [BUS_X + 1.2, 1.7, busFront(T(f)) + 1.0], 44, pushK(f, 640, 0.0012), { roll: 0.02 }) },
    { f: 760, cut: true, s: (f) => zoom([8.8, 1.3, -8.6], [BUS_X + 1.4, 2.0, -6.0], 40, pushK(f, 760, 0.002, 0.006, 25), { roll: -0.03 }) },
  ],
  8: [{ f: 830, s: (f) => zoom([6.4, 1.4, -4.6], [BUS_X + 1.3, 1.5, -6.0], 42, pushK(f, 830, 0.003, 0.008, 25), { roll: 0.04 }) }],
  9: [{ f: 890, s: still }],
  10: [{ f: 1060, s: (f) => dolly([6.1, 1.6, -3.9], sEye(), pushK(f, 1060, 0.005), { fov: 36, roll: 0.04 }) }],
  11: [{ f: 1095, s: (f) => zoom([7.6, 1.8, 0.4], [BUS_X + 1.3, 2.1, 1.9], 40, pushK(f, 1095, 0.0025) * (f >= 1105 ? pushK(f, 1105, 0, 0.007, 25) : 1), { roll: -0.02 }) }],
  12: [{ f: 1230, s: (f) => dolly([6.0, 1.6, -4.1], sEye(), pushK(f, 1230, 0.004), { fov: 36, roll: -0.05 }) }],
  13: [{ f: 1270, s: (f) => dolly([7.3, 1.55, -1.6], dmEye(), pushK(f, 1270, 0.0025) * (f >= 1335 ? pushK(f, 1335, 0, 0.006, 25) : 1) * (f >= 1383 ? pushK(f, 1383, 0, 0.01, 18) : 1), { fov: 38, roll: 0.03 }) }],
  14: [{ f: 1430, s: (f) => dolly([8.9, 1.75, 7.0], [5.2, 1.35, -3.5], pushK(f, 1430, 0.0009), { fov: 52 }) }],
};

// impact kicks (seconds, gain)
const KICKS: [number, number][] = [[6.9, 0.8], [19.72, 0.5], [25.62, 0.7], [29.9, 0.4], [33.96, 0.8], [37.34, 0.6], [44.5, 0.5], [46.1, 0.6], [47.0, 1.2]];
export const kickAt = (t: number) => {
  let a = 0;
  for (const [t0, g] of KICKS) {
    const n = Math.floor((t - t0) * FPS + 1e-6);
    if (n >= 0 && n < 7) a += g * (n % 2 ? -1 : 1) * (1 - n / 7) ** 1.5;
  }
  return a;
};
const climb = (_t: number) => 0;
export const camAt = (id: number, f: number): Cam => {
  const c = run(CAMS[id], f), t = T(f), a = kickAt(t), s = climb(t);
  if (!a && !s) return c;
  const d: V3 = [c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]];
  const L = Math.hypot(...d), h = Math.hypot(d[0], d[2]) || 1;
  const m = (3 / 640) * Math.tan((c.fov * Math.PI) / 360) * L * a;
  return { ...c, pos: [c.pos[0], c.pos[1] + s, c.pos[2]], look: [c.look[0] - (d[2] / h) * m, c.look[1] + 0.6 * m + s, c.look[2] + (d[0] / h) * m], roll: c.roll + a * 0.004 };
};

// ---------------- lens ----------------
export type Dof = { f: number; dur?: number; cInf: number; focus?: (f: number) => V3 };
export const DOF: Dof[] = [
  { f: 0, cInf: 0 }, { f: 207, cInf: 10, focus: () => sEye(7.5) }, { f: 262, cInf: 8, focus: () => sEye(10) }, { f: 372, cInf: 0 }, { f: 505, cInf: 6 },
  { f: 560, cInf: 13, focus: sEye }, { f: 640, cInf: 5 }, { f: 830, cInf: 9 }, { f: 1060, cInf: 13, focus: sEye }, { f: 1095, cInf: 11 },
  { f: 1230, cInf: 13, focus: sEye }, { f: 1270, cInf: 13, focus: dmEye }, { f: 1430, cInf: 5, focus: () => [7.4, 1.5, -2.2] as V3 },
];
export const dofAt = (f: number) => {
  let i = 0; while (i + 1 < DOF.length && f >= DOF[i + 1].f) i++;
  const d = DOF[i], p = DOF[Math.max(0, i - 1)];
  const k = d.dur ? Math.min(1, (f - d.f) / d.dur) : 1;
  return { cInf: p.cInf + (d.cInf - p.cInf) * k, focus: d.focus };
};
/** end-card choice timing (seconds) */
/** the silence before the ding: screen darkness 0..1 */
export const darkAt = (t: number) => (t > 47.0 && t < 47.5 ? 0.4 : 0);
export const CHOICE_A = 50.6, CHOICE_B = 53.64, COMMENT = 57.34;
