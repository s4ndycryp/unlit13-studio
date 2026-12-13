// "Floor Thirteen" PART 6 (choice B: I ran) timeline: shots timed to the narration (floor13/voice/words.json, 30 fps), story state
// (walker, bus, elevator doors, buttons, floor display, light flicker) and the camera grammar of the bridge short:
// cuts on big jumps, smootherstep glides, every hold creeps in, impact kicks flip sign each frame and decay over 7 f.
import type { LightName } from "./lights";
export const FPS = 30;
export const TOTAL = 1942; // 62.23 s voice (floor13g/voice/voice.wav) + 2.5 s floor-13 teaser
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
const FLICK: [number, number, number][] = [[26.95, 0.35, 0.6], [45.9, 0.4, 0.5], [62.23, 0.5, 0.7]];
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
/** cycle phase locked to the distance actually travelled (one cycle = 2 steps of `step` m), so planted feet never slide */
export const strideLock = (pos: (t: number) => V3, t0: number, t: number, step: number) => {
  let d = 0, prev = pos(t0);
  for (let s = t0 + 1 / 60; s <= t; s += 1 / 60) { const q = pos(s); d += Math.hypot(q[0] - prev[0], q[2] - prev[2]); prev = q; }
  return (d / (2 * step)) % 1;
};
// ---------------- Danny's run (voice: floor13g/voice/timeline.json) ----------------
export const RUN = 3.1;  // m/s, a real sprint for a tired 24-year-old
export const STEP = 0.76;
/** distance run since t0 with an accel ramp of `ra` s */
const sRun = (t: number, t0: number, ra = 0.5) => { const u = t - t0; return u <= 0 ? 0 : u < ra ? 0.5 * (RUN / ra) * u * u : 0.5 * RUN * ra + RUN * (u - ra); };
/** distance with ease-out to a stop after `len` m */
const sStop = (t: number, t0: number, len: number) => { const T = (2 * len) / RUN, u = clamp01((t - t0) / T); return len * (1 - (1 - u) * (1 - u)); };
/** the segments of the part: [start time, kind]; dir = which way along z he runs (-1 = toward -z) */
export type Seg = { t0: number; t1: number; run: boolean; dir: 1 | -1; pos: (t: number) => V3 };
export const SEGS: Seg[] = [
  { t0: 0, t1: 6.9, run: true, dir: -1, pos: (t) => { const s = sRun(t, 1.0); return [7.3 - 3.0 * smooth((s - 17) / 4), PAVE_Y, -2.0 - s]; } },     // away from the doorman, past the laundry + the bus stop, and off around the corner
  { t0: 6.9, t1: 12.45, run: true, dir: -1, pos: (t) => [7.4, PAVE_Y, 12.5 - sStop(t, 6.9, 10.3)] },                                          // ...and back from the other end of the block: the same door
  { t0: 12.45, t1: 14.17, run: true, dir: 1, pos: (t) => [7.4, PAVE_Y, 2.2 + sRun(t, 12.5)] },                                                // the other way
  { t0: 14.17, t1: 14.7, run: true, dir: -1, pos: (t) => [-7.6, PAVE_Y, -60 - RUN * (t - 14.17)] },                                           // "three streets"
  { t0: 14.7, t1: 15.6, run: true, dir: -1, pos: (t) => [7.4, PAVE_Y, -100 - RUN * (t - 14.7)] },                                             // "four"
  { t0: 15.6, t1: 24.8, run: true, dir: 1, pos: (t) => [7.4, PAVE_Y, -12.6 + sStop(t, 15.6, 10.2)] },                                         // back at that door again
  { t0: 24.8, t1: 99, run: false, dir: 1, pos: () => [7.5, PAVE_Y, -13.0] },                                                                  // at the bus stop
];
export const segAt = (t: number) => SEGS.find((s) => t >= s.t0 && t < s.t1) ?? SEGS[SEGS.length - 1];
export const danPos = (t: number): V3 => segAt(t).pos(t);
export const DANNY: V3 = [7.5, PAVE_Y, -13.0];
/** running right now? (speed above a jog) */
export const danSpeed = (t: number) => { const s = segAt(t); if (!s.run) return 0; const a = s.pos(Math.max(s.t0, t - 0.05)), b = s.pos(Math.min(s.t1 - 1e-4, t + 0.05)); return Math.hypot(b[0] - a[0], b[2] - a[2]) / 0.1; };
export const danPhase = (t: number) => { const s = segAt(t); return strideLock(s.pos, s.t0, Math.min(t, s.t1 - 1e-4), STEP); };
export const runPos = (t: number): V3 => danPos(t);
export const running = (t: number) => danSpeed(t) > 1.2;
// ---------------- the doorman (old Danny, cap back on) waits at the door ----------------
export const DOOR_SPOT: V3 = [9.25, PAVE_Y, 0.45];
export const doormanAt = (t: number): V3 => { const u = smooth((t - 48.6) / 1.2); return [DOOR_SPOT[0] - 0.1 * u, PAVE_Y, DOOR_SPOT[2] + 1.15 * u]; }; // steps aside as the lobby door swings open
export const dmPos = doormanAt;
export const dmWalking = (t: number) => t > 48.6 && t < 49.8;
export const DM_STEP = 0.5;
export const dmPhoneK = (_t: number) => 0;
export const dmRinging = (_t: number) => false;
export const CAP_OFF = 1e9;
/** the bus is not in this part */
export const BUS_X = 2.5;
export const busFront = (_t: number) => 60;
export const busDoor = (_t: number) => 0;
/** his building: every window dark except one on floor 13 (column TOP_COL), lit at 35.95 */
export const TOP_COL = 1;
export const winLight = (row: number, col: number, t: number) => (row === 13 && col === TOP_COL ? smooth((t - 35.95) / 0.3) * (t > 62.0 ? 0 : 1) : 0);
/** the real Mrs. Okafor in that window: -1 not there, 2 = no hand, 0 = hand on the glass, 1 = mouthing "help" */
export const okaforWin13 = (t: number) => (t < 38.35 ? -1 : t < 43.42 ? 2 : t >= 45.9 && t < 47.6 && Math.floor((t - 45.9) / 0.32) % 2 === 0 ? 1 : 0);
/** the missing poster flickers from Mrs. Okafor to Danny on "changed" */
export const posterDanny = (t: number) => t >= 27.3 || (t >= 26.95 && Math.floor(t * 20) % 2 === 0);
export const SHELTER_DZ = -8;
export const STAIRS_Z = -2.3;
/** the lobby door glow: swings open at 48.9 */
export const doorGlow = (t: number) => 1 + 1.6 * smooth((t - 48.9) / 0.5);
// ---------------- shots ----------------
export type Place = "cab" | "hall" | "day" | "street" | "lobby";
export type ShotDef = { id: number; a: number; b: number; light: LightName; place: Place; phone?: 1 | 2 | 3 | 4 | 9 };
const st = (id: number, a: number, b: number): ShotDef => ({ id, a, b, light: "street", place: "street" });
export const SHOTS: ShotDef[] = [
  st(1, 0, 96),          // "I ran.": he turns from the doorman and charges at us; we back away with him
  st(2, 96, 135),        // "Past the laundry.": side-on tracking
  st(3, 135, 172),       // "Past the bus stop."
  st(4, 172, 222),       // "Around the corner...": from behind, he disappears down the street
  st(5, 222, 272),       // "And there was my building.": he runs in from the other end and skids to a stop
  st(6, 272, 307),       // "Same door.": his POV
  st(7, 307, 360),       // "Same doorman. Waiting.": the grin, cap back on
  st(8, 360, 425),       // "So I ran the other way.": side-on, the other direction
  st(9, 425, 441),       // "Three streets."
  st(10, 441, 468),      // "Four."
  st(11, 468, 550),      // "Every corner led me back to that door.": over the doorman's shoulder
  { id: 12, a: 550, b: 636, light: "street", place: "street", phone: 4 }, // the phone: my own number
  st(13, 636, 666),      // Danny reads it
  { id: 14, a: 666, b: 746, light: "street", place: "street", phone: 4 }, // "I tried for three years."
  st(15, 746, 789),      // "At the bus stop"
  st(16, 789, 897),      // the poster changes: it's him
  st(17, 897, 932),      // "It was me.": Danny
  st(18, 932, 972),      // "Then I looked up."
  st(19, 972, 1110),     // the building, all the way up: one window lit
  st(20, 1110, 1176),    // telephoto: the window, then her
  st(21, 1176, 1209),    // Danny
  st(22, 1209, 1296),    // "Thin. Grey. Not smiling."
  st(23, 1296, 1365),    // the hand on the glass
  st(24, 1365, 1392),    // "help"
  st(25, 1392, 1428),    // Danny
  st(26, 1428, 1485),    // the lobby door swings open
  { id: 27, a: 1485, b: 1560, light: "cab", place: "hall" },   // the elevator, waiting
  { id: 28, a: 1560, b: 1605, light: "cab", place: "hall" },   // 13 already lit
  st(29, 1605, 1650),    // "So what do I do?"
  { id: 30, a: 1650, b: 1728, light: "cab", place: "hall" },   // A: the elevator
  st(31, 1728, 1771),    // B: the stairs
  st(32, 1771, 1867),    // the building, the one lit window
  { id: 33, a: 1867, b: TOTAL, light: "hall", place: "hall" }, // teaser: floor 13
];
export const PHONE_T = { buzz1: 18.84, banner1: 0, open1: 0, msg1: 0, buzz2: 0, msg2: 0, msg3: 0, banner3: 0, knew: 0, me1: 22.35, me2: 0, me3: 0, typing4: 19.5, msg4: 20.3 };
export const XFADE: Record<number, number> = {};
export const DIP_AT = 1e9, DIP_LEN = 1;
export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
export const layersAt = (f: number): { id: number; alpha: number }[] => [{ id: shotAt(f).id, alpha: 1 }];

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
const punchAt = (f: number, f0: number, g = 0.008, n = 22) => (f >= f0 ? pushK(f, f0, 0, g, n) : 1);

// (lobby / cab anchors kept for the shared world code)
export const PANEL: V3 = H(0.8, 1.32, 0.02);
export const btnAt = (px: number, py: number, dz = 0.03): V3 => H(0.8 + (px / 512 - 0.5) * 0.34, 1.32 + (0.5 - py / 1024) * 0.68, dz);
export const BTN12: V3 = btnAt(342, 240);
export const BTN13: V3 = btnAt(342, 125);
export const BTNL: V3 = btnAt(256, 930);
export const DISPLAY: V3 = H(0, 2.36, 0.03);
export const NARR_CU: V3 = H(0, 0, -0.4);
export const DOORMAN: V3 = H(0.35, 0, -1.7);
export const DOORMAN_FG: V3 = H(0.5, 0, -1.55);
export const MB1212: V3 = H(0.855, 1.98, -2.58);
export const LOBDISP: V3 = H(0, 2.38, -0.112);
export const BASEMENT: V3 = H(2.97, 1.05, -0.85);
void Lb;
/** eyes */
const dEye = (t = 99): V3 => { const p = danPos(t); return [p[0], 1.66, p[2]]; };
const mEye = (t = 0): V3 => { const p = doormanAt(t); return [p[0], 1.6, p[2]]; };
const SH_Z = (z: number) => z + SHELTER_DZ;
const WIN: V3 = [9.95, 13 * 3.2 + 1.53, 0]; // z filled in by world (column TOP_COL of his building); see winZ()
let WINZ = -3; export const setWinZ = (z: number) => { WINZ = z; };
const win = (dy = 0): V3 => [WIN[0], WIN[1] + dy, WINZ];
const C = (x: number, y: number, z: number): V3 => H(x, y, z);

const CAMS: Record<number, Key[]> = {
  // 1: MS facing him (doorman behind him); he turns and charges at us, we back off at his speed
  1: [{ f: 0, s: (f) => { const t = T(f), p = danPos(t), back = 3.0 + 0.25 * clamp01((t - 1) / 2); return dolly([p[0] - 0.55, 1.5, p[2] - back], [p[0], 1.45, p[2]], pushK(f, 0, 0.0015), { fov: 42, roll: 0.03 }); } }],
  2: [{ f: 96, s: (f) => { const p = danPos(T(f)); return { pos: [3.7, 1.35, p[2] - 0.5], look: [p[0], 1.3, p[2] - 0.2], fov: 46, roll: -0.02 }; } }],
  3: [{ f: 135, s: (f) => zoom([4.3, 1.1, SH_Z(-12.0)], [8.2, 1.25, SH_Z(-5.5)], 46, pushK(f, 135, 0.0015), { roll: 0.03 }) }],
  4: [{ f: 172, s: (f) => { const p = danPos(T(f)); return zoom([4.0, 1.45, -29.0], [p[0], 1.25, p[2]], 36, pushK(f, 172, 0.0025), { roll: -0.02 }); } }],
  5: [{ f: 222, s: (f) => zoom([8.3, 1.5, -3.5], [7.4, 1.3, Math.max(2.2, danPos(T(f))[2] - 0.5)], 26, pushK(f, 222, 0.002), { roll: 0.02 }) }],
  6: [{ f: 272, s: (f) => dolly([7.45, 1.66, 2.3], [9.4, 1.45, 0.3], pushK(f, 272, 0.004, 0.009, 18), { fov: 44, roll: 0.0 }) }],
  7: [{ f: 307, s: (f) => dolly([7.0, 1.62, 1.6], mEye(), pushK(f, 307, 0.003) * punchAt(f, 310, 0.012, 18), { fov: 34, roll: -0.05 }) }],
  8: [{ f: 360, s: (f) => { const p = danPos(T(f)); return { pos: [3.8, 1.35, p[2] + 0.4], look: [p[0], 1.3, p[2] + 0.2], fov: 46, roll: 0.02 }; } }],
  9: [{ f: 425, s: (f) => { const p = danPos(T(f)); return { pos: [-3.4, 1.2, p[2] - 0.4], look: [p[0], 1.25, p[2] - 0.2], fov: 48, roll: -0.04 }; } }],
  10: [{ f: 441, s: (f) => { const p = danPos(T(f)); return { pos: [p[0] - 0.5, 0.65, p[2] - 3.2], look: [p[0], 1.35, p[2]], fov: 50, roll: 0.05 }; } }],
  11: [{ f: 468, s: (f) => zoom([9.7, 1.9, 3.9], [7.6, 1.3, Math.min(-2.4, danPos(T(f))[2])], 38, pushK(f, 468, 0.0015) * punchAt(f, 524, 0.01, 22), { roll: 0.03 }) }],
  12: [{ f: 550, s: still }],
  13: [{ f: 636, s: (f) => dolly([6.2, 1.62, -0.6], dEye(T(f)), pushK(f, 636, 0.004), { fov: 36, roll: 0.04 }) }],
  14: [{ f: 666, s: still }],
  15: [{ f: 746, s: (f) => zoom([4.0, 1.5, SH_Z(-1.8)], [8.6, 1.35, SH_Z(-6.6)], 44, pushK(f, 746, 0.0018), { roll: -0.02 }) }],
  16: [{ f: 789, s: (f) => dolly([7.55, 1.48, SH_Z(-8.9)], [9.64, 1.45, SH_Z(-8.9)], pushK(f, 789, 0.0018) * punchAt(f, 893, 0.012, 20), { fov: 44, roll: 0.02 }) }],
  17: [{ f: 897, s: (f) => dolly([6.3, 1.62, -11.2], dEye(), pushK(f, 897, 0.004) * punchAt(f, 897, 0.014, 18), { fov: 36, roll: -0.05 }) }],
  18: [{ f: 932, s: (f) => dolly([6.4, 1.15, -11.6], dEye(), pushK(f, 932, 0.004), { fov: 38, roll: 0.06 }) }],
  19: [
    { f: 972, s: (f) => zoom([6.6, 1.25, -15.5], [9.0, 4.0, -6.0], 62, pushK(f, 972, 0.0008), { roll: 0.0 }) },
    { f: 990, dur: 80, s: (f) => ({ pos: [6.6, 1.25, -15.5] as V3, look: win(-6), fov: 58 * (1 - 0.0014 * (f - 990)), roll: 0.03 }) },
  ],
  20: [{ f: 1110, s: (f) => zoom([-2.0, 31.5, WINZ - 1.0], win(-0.1), 26, pushK(f, 1110, 0.006), { roll: -0.01 }) }],
  21: [{ f: 1176, s: (f) => dolly([6.4, 1.2, -11.6], dEye(), pushK(f, 1176, 0.004), { fov: 36, roll: -0.05 }) }],
  22: [{ f: 1209, s: (f) => zoom([-2.0, 31.5, WINZ - 1.0], win(-0.05), 7.5, pushK(f, 1209, 0.0025), { roll: 0.01 }) }],
  23: [{ f: 1296, s: (f) => zoom([-2.0, 31.5, WINZ - 1.0], [WIN[0], WIN[1] + 0.15, WINZ + 0.35], 5.5, pushK(f, 1296, 0.002), { roll: -0.01 }) }],
  24: [{ f: 1365, s: (f) => zoom([-2.0, 31.5, WINZ - 1.0], [WIN[0], WIN[1] + 0.1, WINZ - 0.05], 3.4, pushK(f, 1365, 0.002) * punchAt(f, 1378, 0.012, 14), { roll: 0.02 }) }],
  25: [{ f: 1392, s: (f) => dolly([6.3, 1.25, -11.4], dEye(), pushK(f, 1392, 0.005), { fov: 34, roll: 0.05 }) }],
  26: [{ f: 1428, s: (f) => zoom([6.9, 1.6, -11.8], [9.3, 1.5, 0.2], 30, pushK(f, 1428, 0.002) * punchAt(f, 1466, 0.008), { roll: -0.02 }) }],
  27: [{ f: 1485, s: (f) => dolly(C(-0.35, 1.25, -4.4), C(0, 1.45, 1.2), pushK(f, 1485, 0.004), { fov: 46, roll: 0.03 }) }],
  28: [{ f: 1560, s: (f) => dolly(C(0.5, 1.5, 0.75), BTN13, pushK(f, 1560, 0.004) * punchAt(f, 1563, 0.012, 18), { fov: 40, roll: -0.03 }) }],
  29: [{ f: 1605, s: (f) => dolly([6.25, 1.62, -11.3], dEye(), pushK(f, 1605, 0.004), { fov: 36, roll: 0.04 }) }],
  30: [{ f: 1650, s: (f) => dolly(C(0.0, 1.5, -3.6), C(0, 1.35, 1.2), pushK(f, 1650, 0.006), { fov: 46, roll: -0.02 }) }],
  31: [{ f: 1728, s: (f) => dolly([7.0, 1.5, STAIRS_Z - 2.6], [9.95, 1.3, STAIRS_Z], pushK(f, 1728, 0.006), { fov: 42, roll: 0.03 }) }],
  32: [{ f: 1771, s: (f) => zoom([0.5, 1.2, -25.0], [8.6, 16.0, -5.0], 56, Math.exp(0.0015 * (f - 1771)), { roll: 0.01 }) }],
  33: [{ f: 1867, s: (f) => dolly(C(0, 1.55, -1.4), C(0, 1.4, OKAFOR_Z), pushK(f, 1867, 0.012, 0.03, 10), { fov: 40, roll: 0.04 }) }],
};
function still(f: number) { return { pos: [0, 1.6, 3] as V3, look: [0, 1.5, 0] as V3, fov: 40, f }; }

// impact kicks (seconds, gain)
const KICKS: [number, number][] = [[1.0, 0.6], [9.06, 0.5], [10.34, 0.7], [17.56, 0.6], [18.84, 0.4], [26.95, 0.5], [29.9, 1.0], [35.95, 0.6], [38.4, 0.6], [45.96, 1.1], [48.9, 0.6], [52.08, 0.6], [55.0, 0.4], [57.6, 0.4], [62.23, 1.2]];
export const kickAt = (t: number) => {
  let a = 0;
  for (const [t0, g] of KICKS) {
    const n = Math.floor((t - t0) * FPS + 1e-6);
    if (n >= 0 && n < 7) a += g * (n % 2 ? -1 : 1) * (1 - n / 7) ** 1.5;
  }
  return a;
};
export const camAt = (id: number, f: number): Cam => {
  const c = run(CAMS[id], f), a = kickAt(T(f));
  if (!a) return c;
  const d: V3 = [c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]];
  const L = Math.hypot(...d), h = Math.hypot(d[0], d[2]) || 1;
  const m = (3 / 640) * Math.tan((c.fov * Math.PI) / 360) * L * a;
  return { ...c, look: [c.look[0] - (d[2] / h) * m, c.look[1] + 0.6 * m, c.look[2] + (d[0] / h) * m], roll: c.roll + a * 0.004 };
};

// ---------------- lens ----------------
export type Dof = { f: number; dur?: number; cInf: number; focus?: (f: number) => V3 };
const dF = (f: number) => dEye(T(f));
export const DOF: Dof[] = [
  { f: 0, cInf: 9, focus: dF }, { f: 96, cInf: 6, focus: dF }, { f: 135, cInf: 4, focus: dF }, { f: 172, cInf: 3, focus: dF }, { f: 222, cInf: 6, focus: dF },
  { f: 272, cInf: 9, focus: () => mEye() }, { f: 307, cInf: 13, focus: () => mEye() }, { f: 360, cInf: 6, focus: dF }, { f: 425, cInf: 5, focus: dF }, { f: 441, cInf: 7, focus: dF },
  { f: 468, cInf: 4, focus: dF }, { f: 636, cInf: 13, focus: dF }, { f: 746, cInf: 5, focus: dF }, { f: 789, cInf: 10, focus: () => [9.64, 1.45, SH_Z(-8.9)] as V3 },
  { f: 897, cInf: 13, focus: dF }, { f: 972, cInf: 0 }, { f: 1110, cInf: 6, focus: () => win() }, { f: 1176, cInf: 13, focus: dF }, { f: 1209, cInf: 7, focus: () => win() },
  { f: 1392, cInf: 13, focus: dF }, { f: 1428, cInf: 6, focus: () => [9.3, 1.5, 0.3] as V3 }, { f: 1485, cInf: 7, focus: () => C(0, 1.4, 0.4) }, { f: 1560, cInf: 12, focus: () => BTN13 },
  { f: 1605, cInf: 13, focus: dF }, { f: 1650, cInf: 7, focus: () => C(0, 1.4, 0.4) }, { f: 1728, cInf: 8, focus: () => [9.95, 1.3, STAIRS_Z] as V3 }, { f: 1771, cInf: 0 },
  { f: 1867, cInf: 6, focus: () => C(0, 1.4, OKAFOR_Z) },
];
export const dofAt = (f: number) => {
  let i = 0; while (i + 1 < DOF.length && f >= DOF[i + 1].f) i++;
  const d = DOF[i], p = DOF[Math.max(0, i - 1)];
  const k = d.dur ? Math.min(1, (f - d.f) / d.dur) : 1;
  return { cInf: p.cInf + (d.cInf - p.cInf) * k, focus: d.focus };
};
/** the blackout into the teaser */
export const darkAt = (t: number) => (t > 62.1 && t < 62.23 ? 0.8 : 0);
/** end-card choice timing (seconds) */
export const CHOICE_A = 55.0, CHOICE_B = 57.6, COMMENT = 59.04, TEASER = 62.23;
