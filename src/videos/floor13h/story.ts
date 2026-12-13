// "Floor Thirteen" PART 6 (choice B: I ran) timeline: shots timed to the narration (floor13/voice/words.json, 30 fps), story state
// (walker, bus, elevator doors, buttons, floor display, light flicker) and the camera grammar of the bridge short:
// cuts on big jumps, smootherstep glides, every hold creeps in, impact kicks flip sign each frame and decay over 7 f.
import type { LightName } from "./lights";
export const FPS = 30;
export const TOTAL = 1930; // 63.13 s voice (floor13h/voice/voice.wav) + 1.2 s end sting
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
export const doorOpen = (_t: number) => 0;
export const crackL = (_t: number) => true;
/** light flicker multiplier: the street lamp buzz, the reveal, the stinger */
const FLICK: [number, number, number][] = [[30.28, 0.3, 0.5], [46.5, 0.45, 0.6], [63.1, 1.1, 0.85]];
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
// ---------------- part 7 (voice: floor13h/voice/voice.wav, words: timeline.json) ----------------
export const STAIR: V3 = [600, 0, 0];   // stairwell: floor n landing at y = stairY(n), flights between
export const stairY = (n: number) => (n - 9) * 3.2;
const Sx = (x: number, y: number, z: number): V3 => [STAIR[0] + x, STAIR[1] + y, STAIR[2] + z];
/** stair lights going out below him, one floor at a time */
const OFF: Record<string, number> = { "9:0": 6.45, "9:1": 6.7, "10:0": 6.95, "10:1": 7.2, "11:0": 7.45, "11:1": 8.45, "12:0": 9.52, "12:1": 12.42 };
export const stairLit = (n: number, mid: boolean, t: number) => {
  const o = OFF[`${n}:${mid ? 1 : 0}`]; if (o === undefined || t < o - 0.12) return 1;
  if (t >= o) return 0; return Math.floor((t - o) * 60) % 2 ? 1 : 0.15; // a quick stutter, then dark
};
/** the stairwell gets darker as the lights die behind him */
export const stairK = (t: number) => (t < 9.52 ? 1 : 0.62);
/** Danny on the stairs (a montage: each shot puts him on its own floor) */
const flightB = (n: number, z: number): V3 => [0.92, z < 0 ? stairY(n) - Math.min(1.6, -z * 0.4) : stairY(n), z];
export const climbPos = (t: number): V3 => {
  if (t < 1.75) { const z = 1.2 - 1.5 * Math.max(0, t - 0.1); return [-0.92, z < 0 ? Math.min(1.6, -z * 0.4) : 0, z]; }
  if (t < 4.12) return flightB(10, -1.3 + 2.0 * (t - 3.3));
  if (t < 4.52) return flightB(11, -0.8 + 2.0 * (t - 4.12));
  if (t < 5.2) return flightB(12, -1.0 + 2.0 * (t - 4.52));
  if (t < 10.2) return [0.9, stairY(12), 0.45];
  const z = -4.4 + 1.2 * (t - 10.3);
  if (z > 0) { const u = Math.min(1, z / 0.45); return [0.92 - 0.4 * u, stairY(13), 0.35 * u]; } // steps off the flight, faces the door
  return z < -4.0 ? [0.92, stairY(12) + 1.6, z] : flightB(13, z);
};
export const climbing = (t: number) => (t < 1.75 && t > 0.1) || (t >= 3.3 && t < 5.2) || (t >= 10.3 && t < 14.3);
/** floor 13 (hall coords): Danny comes in through the stair door at 18.55, stands at DAN_H */
export const DAN_H: V3 = [0.3, 0, -1.8];
export const danHall = (t: number): V3 => { const u = clamp01((t - 18.55) / 0.95); return [1.7 + (DAN_H[0] - 1.7) * u, 0, -1.6 + (DAN_H[2] + 1.6) * u]; };
export const hallStairDoor = (t: number) => smooth((t - 18.35) / 0.4) * (1 - smooth((t - 19.75) / 0.3));
/** the real Mrs. Okafor steps out of the first room on the left */
export const OKA_H: V3 = [0.8, 0, -2.35];
export const okaReal = (t: number): V3 | null => { if (t < 28.95) return null; const u = clamp01((t - 28.95) / 1.25); return [-1.55 + (OKA_H[0] + 1.55) * u, 0, -3.2 + (OKA_H[2] + 3.2) * u]; };
/** door 1211 at the end of the hall opens; the copy steps out and comes slowly up the hall */
export const door1211 = (t: number) => smooth((t - 42.95) / 0.6);
export const copyAt = (t: number): V3 | null => {
  if (t < 44.35) return null;
  if (t >= 63.1) return [0.1, 0, -2.95];
  const z = t < 49.8 ? -26.6 + 1.5 * smooth((t - 44.4) / 1.5) : -25.1 + 0.5 * (t - 49.8);
  return [0, 0, z];
};
export const copyMoving = (t: number) => (t > 44.4 && t < 45.9) || (t > 49.8 && t < 63.1);

// ---------------- shots ----------------
export type Place = "cab" | "hall" | "day" | "street" | "lobby" | "stairs";
export type ShotDef = { id: number; a: number; b: number; light: LightName; place: Place; phone?: 1 | 2 | 3 | 4 | 9 };
const sF = (t: number) => Math.round(t * FPS);
const BEATS: [number, Place][] = [
  [0, "stairs"], [1.75, "stairs"], [3.3, "stairs"], [4.12, "stairs"], [4.52, "stairs"], [5.2, "stairs"], [7.6, "stairs"],           // 1-7
  [10.2, "stairs"], [13.25, "stairs"], [15.35, "stairs"], [17.42, "stairs"],                                                         // 8-11
  [18.3, "hall"], [19.9, "hall"], [21.25, "hall"], [22.4, "hall"], [24.2, "hall"], [26.0, "hall"], [27.5, "hall"],                    // 12-18
  [28.6, "hall"], [30.25, "hall"], [31.5, "hall"], [33.1, "hall"], [35.45, "hall"], [37.5, "hall"],                                    // 19-24
  [41.1, "hall"], [42.7, "hall"], [44.05, "hall"], [46.25, "hall"], [47.45, "hall"], [48.3, "hall"],                                   // 25-30
  [49.85, "hall"], [51.95, "hall"], [53.55, "hall"], [55.25, "hall"], [58.65, "hall"], [61.2, "hall"], [63.1, "hall"],                 // 31-37
];
export const SHOTS: ShotDef[] = BEATS.map(([t, place], i) => ({ id: i + 1, a: sF(t), b: i + 1 < BEATS.length ? sF(BEATS[i + 1][0]) : TOTAL, light: place === "stairs" ? "stair" : "hall", place }));
export const PHONE_T = { buzz1: 0, banner1: 0, open1: 0, msg1: 0, buzz2: 0, msg2: 0, msg3: 0, banner3: 0, knew: 0, me1: 0, me2: 0, me3: 0, typing4: 0, msg4: 0 };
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
export const WIN13: V3 = [9.95, 13 * 3.2 + 1.53, 0]; let WINZ = -3; export const setWinZ = (z: number) => { WINZ = z; }; void WINZ;
const C = (x: number, y: number, z: number): V3 => H(x, y, z);
/** eyes */
const sEye = (t: number): V3 => { const p = climbPos(t); return Sx(p[0], p[1] + 1.64, p[2]); };
const hEye = (t: number): V3 => { const p = danHall(t); return C(p[0], 1.64, p[2]); };
const oEye = (t: number): V3 => { const p = okaReal(t) ?? OKA_H; return C(p[0], 1.56, p[2]); };
const cEye = (t: number): V3 => { const p = copyAt(t) ?? [0, 0, -26.6]; return C(p[0], 1.52, p[2]); };
/** aim a touch below the eyes so they sit on the upper third */
const lo = (p: V3): V3 => [p[0], p[1] - 0.14, p[2]];
const DOOR13: V3 = Sx(-0.2, stairY(13) + 1.32, 1.49);
const y12 = stairY(12), y13 = stairY(13);
const CLOCK: V3 = C(-3.688, 1.9, -3.05);
const NAMEP: V3 = C(-1.288, 1.58, -1.6);

const CAMS: Record<number, Key[]> = {
  // stairs
  1: [{ f: 0, s: (f) => { const t = T(f), p = climbPos(t); return dolly(Sx(-0.95, 3.3, -5.3), Sx(p[0], p[1] + 1.2, p[2]), pushK(f, 0, 0.004), { fov: 48, roll: 0.05 }); } }],
  2: [{ f: 53, s: (f) => ({ pos: Sx(0, -1.2, -2.0), look: Sx(0.03, 16, -1.2), fov: 70 * Math.exp(-0.0035 * (f - 53)), roll: 0.25 + 0.006 * (f - 53) }) }],
  3: [{ f: 99, s: (f) => dolly(Sx(-0.05, stairY(10) + 2.3, -3.1), Sx(0.75, stairY(10) + 1.15, 0.2), pushK(f, 99, 0.006), { fov: 50, roll: -0.04 }) }],
  4: [{ f: 124, s: (f) => dolly(Sx(-0.05, stairY(11) + 2.25, -2.9), Sx(0.8, stairY(11) + 1.2, 0.3), pushK(f, 124, 0.008), { fov: 46, roll: 0.05 }) }],
  5: [{ f: 136, s: (f) => dolly(Sx(-0.05, y12 + 2.2, -2.7), Sx(0.8, y12 + 1.25, 0.35), pushK(f, 136, 0.008), { fov: 42, roll: -0.05 }) }],
  6: [{ f: 156, s: (f) => ({ pos: Sx(0.0, y12 + 1.2, -1.6), look: Sx(0.05, -2.0, -2.5), fov: 64 * Math.exp(-0.0028 * (f - 156)), roll: 0.12 }) }],
  7: [{ f: 228, s: (f) => dolly(Sx(-0.15, y12 + 1.6, -0.75), sEye(T(f)), pushK(f, 228, 0.004) * punchAt(f, 286, 0.012, 16), { fov: 38, roll: 0.05 }) }],
  8: [{ f: 306, s: (f) => { const p = climbPos(T(f)); return dolly(Sx(0.85, y13 + 1.65, 1.15), Sx(p[0], p[1] + 1.25, p[2]), pushK(f, 306, 0.002), { fov: 52, roll: -0.04 }); } }],
  9: [{ f: 398, s: (f) => dolly(Sx(0.3, y13 + 1.55, -1.9), Sx(0.15, y13 + 1.3, 1.2), pushK(f, 398, 0.003), { fov: 46, roll: 0.03 }) }],
  10: [{ f: 461, s: (f) => dolly(Sx(0.5, y13 + 1.62, -1.1), DOOR13, f < 506 ? pushK(f, 461, 0.0055) : pushK(506, 461, 0.0055), { fov: 40, roll: 0.0 }) }],
  11: [{ f: 523, s: (f) => dolly(Sx(-0.2, y13 + 1.42, -0.2), Sx(-0.2, y13 + 1.45, 1.49), pushK(f, 523, 0.006) * punchAt(f, 524, 0.014, 18), { fov: 42, roll: -0.03 }) }],
  // floor 13
  12: [{ f: 549, s: (f) => dolly(C(-0.85, 1.45, -5.6), C(0.9, 1.25, -1.65), pushK(f, 549, 0.003), { fov: 44, roll: -0.03 }) }],
  13: [{ f: 597, s: (f) => ({ pos: C(0.1, 1.6, -2.3 - 0.035 * (f - 597)), look: C(0, 1.35, -26), fov: 46, roll: 0.0 }) }],
  14: [{ f: 638, s: (f) => ({ pos: C(-0.45, 1.4, -8.0 - 0.012 * (f - 638)), look: C(2.45, 0.95, -8.3 - 0.006 * (f - 638)), fov: 36, roll: 0.03 }) }],
  15: [{ f: 672, s: (f) => dolly(C(0.35, 1.35, -3.35), C(-2.45, 0.95, -3.1), pushK(f, 672, 0.003), { fov: 30, roll: -0.02 }) }],
  16: [{ f: 726, s: (f) => dolly(C(-1.3, 1.75, -3.1), CLOCK, pushK(f, 726, 0.004) * punchAt(f, 755, 0.014, 16), { fov: 22, roll: 0.04 }) }],
  17: [{ f: 780, s: (f) => dolly(C(0.1, 1.6, -3.25), lo(hEye(T(f))), pushK(f, 780, 0.005), { fov: 44, roll: -0.04 }) }],
  18: [{ f: 825, s: (f) => dolly(C(-0.35, 1.6, -0.72), C(-1.3, 1.58, -0.69), pushK(f, 825, 0.004), { fov: 44, roll: 0.03 }) }],
  19: [{ f: 858, s: (f) => dolly(C(0.65, 1.55, -0.3), C(-0.25, 1.35, -2.6), pushK(f, 858, 0.0025), { fov: 46, roll: 0.0 }) }],
  20: [{ f: 908, s: (f) => ({ pos: C(0.3, 1.0, -0.93), look: C(0.3, 1.0, -1.5), fov: 44 * pushK(f, 908, 0.004) * punchAt(f, 908, 0.03, 12), roll: 0.08 }) }],
  21: [{ f: 945, s: (f) => dolly(C(1.2, 1.5, -0.8), lo(oEye(T(f))), pushK(f, 945, 0.004), { fov: 48, roll: -0.04 }) }],
  22: [{ f: 993, s: (f) => dolly(C(1.15, 1.52, -1.0), lo(oEye(T(f))), pushK(f, 993, 0.004), { fov: 42, roll: 0.03 }) }],
  23: [{ f: 1064, s: (f) => dolly(C(-0.2, 1.6, -3.0), lo(hEye(T(f))), pushK(f, 1064, 0.004), { fov: 42, roll: -0.04 }) }],
  24: [{ f: 1125, s: (f) => dolly(C(1.1, 1.54, -1.1), lo(oEye(T(f))), pushK(f, 1125, 0.0045) * punchAt(f, 1173, 0.014, 18), { fov: 44, roll: 0.05 }) }],
  25: [{ f: 1233, s: (f) => zoom(C(0.05, 1.55, -2.8), C(0, 1.15, -26), 18, pushK(f, 1233, 0.0025), { roll: 0.0 }) }],
  26: [{ f: 1281, s: (f) => zoom(C(0.3, 1.5, -6.0), C(0.05, 1.2, -26), 11, pushK(f, 1281, 0.003), { roll: -0.02 }) }],
  27: [{ f: 1322, s: (f) => zoom(C(0.1, 1.45, -7.0), cEye(T(f)), 15, pushK(f, 1322, 0.002), { roll: 0.02 }) }],
  28: [{ f: 1388, s: (f) => zoom(C(0.1, 1.5, -7.0), cEye(T(f)), 4.6, f < 1395 ? 1 : pushK(f, 1395, 0.006) * punchAt(f, 1395, 0.012, 18), { roll: -0.03 }) }],
  29: [{ f: 1424, s: (f) => zoom(C(-0.1, 1.55, -7.5), cEye(T(f)), 3.8, pushK(f, 1424, 0.004) * punchAt(f, 1425, 0.012, 14), { roll: 0.04 }) }],
  30: [{ f: 1449, s: (f) => dolly(C(0.1, 1.5, -4.8), C(0.5, 1.3, -2.05), pushK(f, 1449, 0.004), { fov: 46, roll: -0.03 }) }],
  31: [{ f: 1496, s: (f) => dolly(C(0.4, 1.5, -6.0), C(-0.5, 1.15, -1.7), pushK(f, 1496, 0.004), { fov: 50, roll: 0.03 }) }],
  32: [{ f: 1559, s: (f) => dolly(C(0.05, 1.45, -1.6), [NAMEP[0], NAMEP[1] - 0.25, NAMEP[2]], pushK(f, 1559, 0.005) * punchAt(f, 1576, 0.008, 18), { fov: 52, roll: -0.03 }) }],
  33: [{ f: 1607, s: (f) => dolly(C(0.2, 1.62, -0.6), lo(hEye(T(f))), pushK(f, 1607, 0.004), { fov: 46, roll: 0.03 }) }],
  34: [{ f: 1658, s: (f) => dolly(C(-0.7, 1.45, -0.45), C(1.1, 1.15, -1.75), pushK(f, 1658, 0.003), { fov: 52, roll: -0.03 }) }],
  35: [{ f: 1760, s: (f) => dolly(C(0.75, 1.3, -0.9), C(-1.2, 1.0, -1.75), pushK(f, 1760, 0.003), { fov: 52, roll: 0.03 }) }],
  36: [{ f: 1836, s: (f) => zoom(C(-0.3, 1.6, -0.6), cEye(T(f)), 11, pushK(f, 1836, 0.004), { roll: -0.02 }) }],
  37: [{ f: 1893, s: (f) => dolly(C(0.12, 1.55, -1.35), C(0.1, 1.5, -2.95), pushK(f, 1893, 0.012, 0.03, 10), { fov: 44, roll: 0.05 }) }],
};

// impact kicks (seconds, gain)
const KICKS: [number, number][] = [[3.32, 0.5], [4.14, 0.5], [4.54, 0.6], [9.52, 0.7], [17.48, 1.0], [19.95, 0.6], [25.18, 0.5], [30.28, 1.1], [39.16, 0.8], [43.16, 0.5], [46.5, 0.7], [47.5, 0.6], [52.52, 0.6], [63.1, 1.2]];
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
const at = (t: number) => sF(t);
export const DOF: Dof[] = [
  { f: 0, cInf: 8, focus: (f) => sEye(T(f)) }, { f: at(1.75), cInf: 0 }, { f: at(3.3), cInf: 6, focus: (f) => sEye(T(f)) }, { f: at(5.2), cInf: 0 },
  { f: at(7.6), cInf: 13, focus: (f) => sEye(T(f)) }, { f: at(10.2), cInf: 6, focus: (f) => sEye(T(f)) }, { f: at(13.25), cInf: 9, focus: (f) => sEye(T(f)) },
  { f: at(15.35), cInf: 10, focus: () => DOOR13 }, { f: at(18.3), cInf: 6, focus: (f) => hEye(T(f)) }, { f: at(19.9), cInf: 0 },
  { f: at(21.25), cInf: 7, focus: () => C(-2.7, 1.0, -7.4) }, { f: at(22.4), cInf: 9, focus: () => C(-2.75, 1.0, -3.1) }, { f: at(24.2), cInf: 12, focus: () => CLOCK },
  { f: at(26.0), cInf: 13, focus: (f) => hEye(T(f)) }, { f: at(27.5), cInf: 12, focus: () => C(-1.3, 1.58, -0.69) }, { f: at(28.6), cInf: 12, focus: (f) => hEye(T(f)) },
  { f: at(30.25), cInf: 14, focus: () => C(0.3, 1.0, -1.5) }, { f: at(31.5), cInf: 13, focus: (f) => oEye(T(f)) }, { f: at(35.45), cInf: 13, focus: (f) => hEye(T(f)) },
  { f: at(37.5), cInf: 14, focus: (f) => oEye(T(f)) }, { f: at(41.1), cInf: 5, focus: () => C(0, 1.2, -26) }, { f: at(44.05), cInf: 7, focus: (f) => cEye(T(f)) },
  { f: at(48.3), cInf: 11, focus: (f) => hEye(T(f)) }, { f: at(49.85), cInf: 9, focus: () => C(-1.2, 1.2, -1.65) }, { f: at(51.95), cInf: 13, focus: () => NAMEP },
  { f: at(53.55), cInf: 13, focus: (f) => hEye(T(f)) }, { f: at(55.25), cInf: 8, focus: () => C(1.2, 1.15, -1.7) }, { f: at(58.65), cInf: 8, focus: () => C(-1.2, 1.0, -1.7) },
  { f: at(61.2), cInf: 6, focus: (f) => hEye(T(f)) }, { f: at(63.1), cInf: 12, focus: (f) => cEye(T(f)) },
];
export const dofAt = (f: number) => {
  let i = 0; while (i + 1 < DOF.length && f >= DOF[i + 1].f) i++;
  const d = DOF[i], p = DOF[Math.max(0, i - 1)];
  const k = d.dur ? Math.min(1, (f - d.f) / d.dur) : 1;
  return { cInf: p.cInf + (d.cInf - p.cInf) * k, focus: d.focus };
};
/** the blackout at the very end */
export const darkAt = (t: number) => (t > 64.15 ? 1 : 0);
/** end-card choice timing (seconds) */
export const CHOICE_A = 55.3, CHOICE_B = 58.75, COMMENT = 61.24, TEASER = 63.1;
