// "Floor Thirteen" PART 2 (choice B) timeline: shots timed to the narration (floor13/voice/words.json, 30 fps), story state
// (walker, bus, elevator doors, buttons, floor display, light flicker) and the camera grammar of the bridge short:
// cuts on big jumps, smootherstep glides, every hold creeps in, impact kicks flip sign each frame and decay over 7 f.
import type { LightName } from "./lights";
export const FPS = 30;
export const TOTAL = 1726; // 57.5 s (floor13c/voice/voice.wav + tail)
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

// ---------------- story state (t = seconds; voice: floor13c/voice/voice.wav) ----------------
/** part 3: the cab doors stand open behind him the whole time */
export const doorOpen = (_t: number) => 1;
export const crackL = (_t: number) => true;
/** light flicker multiplier (1 = steady) */
const FLICK: [number, number, number][] = [ // [start s, duration s, depth]; negative depth = a bright pulse
  [21.9, 0.25, 0.4], [44.1, 0.4, 0.7], [44.55, 0.12, -0.6],
];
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

// ---------------- shots ----------------
export type Place = "cab" | "hall" | "day";
/** phone: a 2D phone-screen shot (no 3D render); 1 = first texts, 2 = more texts + his own number, 3 = the thread from "Me" */
export type ShotDef = { id: number; a: number; b: number; light: LightName; place: Place; phone?: 1 | 2 | 3 };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 92, light: "day", place: "day" },       // hook: him, asking
  { id: 2, a: 92, b: 238, light: "day", place: "day" },     // the doorman MS: "You went up to thirteen, Mr. Hayes. Three years ago."
  { id: 3, a: 238, b: 330, light: "day", place: "day" },    // doorman CU: "You never came down."
  { id: 4, a: 330, b: 380, light: "day", place: "day" },    // him: "Then my phone buzzed."
  { id: 5, a: 380, b: 548, light: "day", place: "day", phone: 1 }, // phone: Unknown, "Don't listen to him."
  { id: 6, a: 548, b: 585, light: "day", place: "day" },    // him: "I looked up."
  { id: 7, a: 585, b: 700, light: "day", place: "day" },    // the doorman, smiling
  { id: 8, a: 700, b: 810, light: "day", place: "day" },    // smiling: "Mr. Hayes... someone's been waiting for you."
  { id: 9, a: 810, b: 862, light: "day", place: "day" },    // "Downstairs.": the basement door, ajar
  { id: 10, a: 862, b: 1166, light: "day", place: "day", phone: 2 }, // phone: more texts, then his own number
  { id: 11, a: 1166, b: 1228, light: "day", place: "day" }, // him: "It was mine."
  { id: 12, a: 1228, b: 1323, light: "day", place: "day", phone: 3 }, // phone: "It's me. Three years ago. RUN."
  { id: 13, a: 1323, b: 1365, light: "day", place: "day" }, // stinger: the smile, very close, lights stutter
  { id: 14, a: 1365, b: TOTAL, light: "day", place: "day" },// the choice
];
export const PHONE_T = { buzz1: 12.3, banner1: 13.1, open1: 15.5, msg1: 16.52, buzz2: 28.86, msg2: 30.71, msg3: 32.24, banner3: 34.51, knew: 36.71, me1: 41.16, me2: 42.05, me3: 43.49 };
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
/** the basement door on the lobby's right wall (faces -x), ajar */
export const BASEMENT: V3 = H(2.97, 1.05, -0.85);
const nEye = (): V3 => H(0, 1.58, -0.4), dEye = (): V3 => H(0.35, 1.42, -1.7);
const still = (f: number) => ({ pos: H(0, 1.6, 3), look: H(0, 1.5, 0), fov: 40, f }); // phone shots: unused 3D camera

const CAMS: Record<number, Key[]> = {
  1: [{ f: 0, s: (f) => dolly(H(-0.45, 1.5, -2.05), nEye(), pushK(f, 0, 0.003, 0.008, 30) * (f >= 38 ? pushK(f, 38, 0, 0.006, 20) : 1), { fov: 40, roll: 0.035 }) }],
  2: [{ f: 92, s: (f) => dolly(H(-0.05, 1.52, -0.6), H(0.35, 1.38, -1.7), pushK(f, 92, 0.0018) * (f >= 160 ? pushK(f, 160, 0, 0.005, 25) : 1), { fov: 50, roll: -0.02 }) }],
  3: [{ f: 238, s: (f) => dolly(H(0.18, 1.5, -0.75), dEye(), pushK(f, 238, 0.0022) * (f >= 266 ? pushK(f, 266, 0, 0.006, 30) : 1), { fov: 38, roll: 0.03 }) }],
  4: [{ f: 330, s: (f) => dolly(H(-0.4, 1.4, -1.7), H(0, 1.35, -0.4), pushK(f, 330, 0.003), { fov: 40, roll: -0.03 }) }],
  5: [{ f: 380, s: still }],
  6: [{ f: 548, s: (f) => dolly(H(-0.45, 1.5, -2.0), nEye(), pushK(f, 548, 0.005), { fov: 40, roll: 0.04 }) }],
  7: [{ f: 585, s: (f) => dolly(H(0.15, 1.5, -0.6), dEye(), pushK(f, 585, 0.0028) * (f >= 657 ? pushK(f, 657, 0, 0.008, 20) : 1), { fov: 36, roll: -0.025 }) }],
  8: [{ f: 700, s: (f) => dolly(H(0.05, 1.48, -0.7), dEye(), pushK(f, 700, 0.0025) * (f >= 705 ? pushK(f, 705, 0, 0.005, 25) : 1), { fov: 34, roll: 0.03 }) }],
  9: [{ f: 810, s: (f) => zoom(H(0.2, 1.55, -0.45), [BASEMENT[0], 1.55, BASEMENT[2]], 56, pushK(f, 810, 0.003) * (f >= 811 ? pushK(f, 811, 0, 0.005, 22) : 1), { roll: -0.03 }) }],
  10: [{ f: 862, s: still }],
  11: [{ f: 1166, s: (f) => dolly(H(-0.32, 1.54, -1.45), nEye(), pushK(f, 1166, 0.004) * (f >= 1170 ? pushK(f, 1170, 0, 0.012, 18) : 1), { fov: 34, roll: -0.045 }) }],
  12: [{ f: 1228, s: still }],
  13: [{ f: 1323, s: (f) => dolly(H(0.3, 1.44, -1.05), dEye(), pushK(f, 1323, 0.006), { fov: 30, roll: 0.06 }) }],
  14: [{ f: 1365, s: (f) => dolly(H(-2.8, 1.55, -0.3), H(1.05, 1.1, -1.1), pushK(f, 1365, 0.0009), { fov: 60 }) }],
};

// impact kicks (seconds, gain)
const KICKS: [number, number][] = [[0.3, 0.5], [12.3, 0.5], [21.9, 0.5], [27.04, 0.7], [39.0, 0.8], [44.1, 1.2]];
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
  { f: 0, cInf: 13, focus: nEye }, { f: 92, cInf: 10, focus: dEye }, { f: 238, cInf: 13, focus: dEye }, { f: 330, cInf: 11, focus: nEye },
  { f: 548, cInf: 13, focus: nEye }, { f: 585, cInf: 14, focus: dEye }, { f: 700, cInf: 13, focus: dEye }, { f: 810, cInf: 10 },
  { f: 1166, cInf: 14, focus: nEye }, { f: 1323, cInf: 15, focus: dEye }, { f: 1365, cInf: 6, focus: () => H(0.2, 1.4, -1.0) },
];
export const dofAt = (f: number) => {
  let i = 0; while (i + 1 < DOF.length && f >= DOF[i + 1].f) i++;
  const d = DOF[i], p = DOF[Math.max(0, i - 1)];
  const k = d.dur ? Math.min(1, (f - d.f) / d.dur) : 1;
  return { cInf: p.cInf + (d.cInf - p.cInf) * k, focus: d.focus };
};
/** end-card choice timing (seconds) */
/** the silence before the ding: screen darkness 0..1 */
export const darkAt = (t: number) => (t > 44.1 && t < 44.5 ? 0.35 : 0);
export const CHOICE_A = 47.25, CHOICE_B = 49.90, COMMENT = 53.51;
