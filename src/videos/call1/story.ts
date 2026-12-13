// "Floor Thirteen" PART 6 (choice B: I ran) timeline: shots timed to the narration (floor13/voice/words.json, 30 fps), story state
// (walker, bus, elevator doors, buttons, floor display, light flicker) and the camera grammar of the bridge short:
// cuts on big jumps, smootherstep glides, every hold creeps in, impact kicks flip sign each frame and decay over 7 f.
import type { LightName } from "./lights";
export const FPS = 30;
export const TOTAL = 1650; // set from call1/voice/starts.json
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
export const doorOpen = (t: number) => (t < LS8[13] ? dayOpen(t) : 0);
export const crackL = (_t: number) => true;
/** light flicker multiplier: the street lamp buzz, the reveal, the stinger */
const FLICK: [number, number, number][] = []; // filled once the part 8 line starts are known (below)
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
export const winLight = (row: number, col: number, _t: number) => (row === 3 && col === 1 ? 0 : (row * 7 + col * 3) % 5 === 0 ? 0.9 : 0);
/** the real Mrs. Okafor in that window: -1 not there, 2 = no hand, 0 = hand on the glass, 1 = mouthing "help" */
export const okaforWin13 = (_t: number) => -1;
/** the missing poster flickers from Mrs. Okafor to Danny on "changed" */
export const posterDanny = (_t: number) => false;
export const SHELTER_DZ = -8;
export const STAIRS_Z = -2.3;
/** the lobby door glow: swings open at 48.9 */
export const doorGlow = (t: number) => 1 + 1.6 * smooth((t - 48.9) / 0.5);
// ---------------- part 7 (voice: floor13h/voice/voice.wav, words: timeline.json) ----------------
export const STAIR: V3 = [600, 0, 0];   // stairwell: floor n landing at y = stairY(n), flights between
export const stairY = (n: number) => (n - 9) * 3.2;
const Sx = (x: number, y: number, z: number): V3 => [STAIR[0] + x, STAIR[1] + y, STAIR[2] + z];

// ======== PART 8: the finale. Line starts (s) of the body voice: floor13i/voice/starts.json ========
export const LS8 = [0.25, 4.82, 10.733, 13.622, 16.439, 19.149, 23.214, 25.646, 28.599, 33.099, 35.285, 43.175, 49.023, 52.994, 57.163];
const ls = (i: number, d = 0) => LS8[i - 1] + d;
export const SWAP = ls(11, 1.6), GONE = ls(12, -0.75), K14 = ls(15, 0.5);
export const stairLit = (_n: number, _mid: boolean, _t: number) => 1;
export const stairK = (_t: number) => 1;
const y10 = stairY(10);
/** running down a flight below landing n (x > 0 side): z from 0.5 to -4.3 */
const flight = (n: number, x: number, u: number): V3 => { const z = 0.5 - 4.8 * clamp01(u); return [x, z < 0 ? stairY(n) - Math.min(1.6, -z * 0.4) : stairY(n), z]; };
const RUNS: [number, number, number][] = [[ls(2), ls(2, 1.85), 12], [ls(2, 2.2), ls(3, 0.2), 11]];
export const D10: V3 = [0.55, y10, 0.45], O10: V3 = [1.08, y10, 0.85];
export const danS = (t: number): V3 => { for (const [a, b, n] of RUNS) if (t >= a && t < b + 0.35) return flight(n, 0.72, (t - a) / (b - a)); return D10; };
export const okaS = (t: number): V3 => { for (const [a, b, n] of RUNS) if (t >= a && t < b + 0.35) { const p = flight(n, 1.12, (t - a - 0.25) / (b - a)); return p; } return O10; };
export const runningS = (t: number) => RUNS.some(([a, b]) => t >= a && t < b);
/** the copy: waits on the mid-landing below, then creeps up the flight */
export const copyS = (t: number): V3 => { const u = smooth((t - ls(6)) / (ls(9, 1.5) - ls(6))), z = -4.6 + 3.55 * u; return [0.95, z < 0 ? y10 - Math.min(1.6, -z * 0.4) : y10, z]; };
export const copyMovingS = (t: number) => t > ls(6) && t < ls(9, 1.5);
/** the doorman (old Danny): out of the floor door, down to the copy */
const DM0: V3 = [-0.8, y10, 1.15], DM1: V3 = [0.15, y10, -0.05], DM2: V3 = [0.45, y10 - 0.14, -0.35];
export const dmS = (t: number): V3 => {
  if (t < ls(10, 0.3)) { const u = smooth((t - ls(9, 0.5)) / 2.0); return [DM0[0] + (DM1[0] - DM0[0]) * u, y10, DM0[2] + (DM1[2] - DM0[2]) * u]; }
  const u = smooth((t - ls(11, 0.1)) / 1.2); return [DM1[0] + (DM2[0] - DM1[0]) * u, DM1[1] + (DM2[1] - DM1[1]) * u, DM1[2] + (DM2[2] - DM1[2]) * u];
};
export const dmWalkingS = (t: number) => (t > ls(9, 0.5) && t < ls(9, 2.5)) || (t > ls(11, 0.1) && t < ls(11, 1.3));
export const doorGlowS = (t: number) => smooth((t - ls(9, -0.1)) / 0.4) * (1 - 0.6 * smooth((t - ls(9, 2.5)) / 1.0));
/** hall (opening shots): the part 7 positions, then the dash to the stair door */
export const DAN_H: V3 = [0.3, 0, -1.8];
export const OKA_H: V3 = [0.8, 0, -2.35];
const DOORH: V3 = [1.95, 0, -1.6];
export const danHall = (t: number): V3 => { const u = smooth((t - ls(1, 1.9)) / 2.0); return [DAN_H[0] + (DOORH[0] - DAN_H[0]) * u, 0, DAN_H[2] + (DOORH[2] - DAN_H[2]) * u]; };
export const okaHall = (t: number): V3 => { const u = smooth((t - ls(1, 2.1)) / 2.0); return [OKA_H[0] + (DOORH[0] - OKA_H[0]) * u, 0, OKA_H[2] + (DOORH[2] - OKA_H[2]) * u]; };
export const hallRun = (t: number) => t > ls(1, 1.9) && t < ls(1, 4.0);
export const hallStairDoor = (t: number) => smooth((t - ls(1, 2.4)) / 0.45);
export const okaReal = (_t: number): V3 | null => OKA_H;
export const COPY_H: V3 = [0.1, 0, -4.2];
export const door1211 = (_t: number) => 1;
export const copyAt = (_t: number): V3 | null => COPY_H;
export const copyMoving = (_t: number) => false;
export const climbPos = (t: number): V3 => danS(t);
export const climbing = (t: number) => runningS(t);
/** the lobby by day: the cab doors open, they walk out; the panel's 14 */
export const dayOpen = (t: number) => smooth((t - ls(12, 0.15)) / 0.9);
export const danDay = (t: number): V3 => { const u = smooth((t - ls(12, 0.2)) / 1.6); return [-0.28, 0, 0.75 - 1.1 * u]; };
export const okaDay = (t: number): V3 => { const u = smooth((t - ls(12, 0.45)) / 1.6); return [0.32, 0, 0.9 - 1.15 * u]; };
export const p14 = (t: number) => (t < K14 ? 0 : t < K14 + 0.3 ? (Math.floor((t - K14) * 20) % 2 ? 1 : 0.25) : 1);

// ======== THE CALL, part 1. Line starts (s): call1/voice/starts.json ========
export const LS = [0.25, 4.6, 8.0, 11.6, 13.0, 18.6, 22.3, 25.2, 27.4, 30.0, 37.6, 40.6, 43.6, 46.4, 48.2];
export const VEND = 51.0;
const lc = (i: number, d = 0) => LS[i - 1] + d;
export const FLAT: V3 = [800, 0, 0];
const FL = (x: number, y: number, z: number): V3 => [FLAT[0] + x, FLAT[1] + y, FLAT[2] + z];
/** street: he walks home up the right pavement toward his building (+z) and stops when he answers */
export const DAN_X = 7.6;
const WALK = 1.3, STOP_T = () => lc(2, -0.2);
export const danWalk = (t: number): V3 => {
  const T1 = STOP_T(), T0 = T1 - 0.5, x = Math.min(Math.max(t, 0), T1);
  const s = x < T0 ? WALK * x : WALK * T0 + WALK * ((x - T0) - (x - T0) ** 2 / (2 * 0.5));
  return [DAN_X, PAVE_Y, -34 + s];
};
export const danWalking = (t: number) => t < STOP_T() - 0.1;
/** the phone: [screen state, sub-frame] */
export const phoneState = (t: number): [string, number] => {
  if (t < lc(1, 2.1)) return ["off", 0];
  if (t < lc(2, 0.45)) return ["ring", Math.floor(t * 3) % 3];
  if (t < lc(4)) return ["live", Math.floor(t - lc(2, 0.45))];
  if (t < lc(5, 0.4)) return ["ended", 0];
  if (t < lc(5, 1.7)) return ["calling", Math.floor(t * 3) % 3];
  if (t < lc(11)) return ["vm", Math.floor(t * 8) % 8];
  const k = Math.floor((t - lc(11, 1.15)) * 9);
  if (k < 12) return ["type", Math.max(0, k)];
  return ["sent", t > lc(12, 1.0) ? 1 : 0];
};
export const phoneRinging = (t: number) => t > lc(1, 2.1) && t < lc(2, 0.45);
/** where the phone insert sits: the street, then the flat hallway */
export const PHONE_ST: V3 = [DAN_X - 0.6, 1.3, -60];
export const PHONE_FL: V3 = FL(0.3, 1.3, -2.6);
/** the flat: front door at z = 0 (opens inward), hallway to z = -5.5, his bedroom door at the end */
export const frontDoor = (t: number) => smooth((t - lc(8, 0.1)) / 0.7);
export const MUM_P: V3 = FL(-0.05, 0, -0.4);
const DF0: V3 = FL(-0.1, 0, -0.9), DF1: V3 = FL(-0.3, 0, -4.3);
export const danFlat = (t: number): V3 => { const u = clamp01((t - lc(10)) / 3.4); return [DF0[0] + (DF1[0] - DF0[0]) * u, 0, DF0[2] + (DF1[2] - DF0[2]) * u]; };
export const danFlatWalking = (t: number) => t > lc(10) && t < lc(10, 3.4);
export const bedDoor = (t: number) => 0.5 * smooth((t - lc(13, 0.35)) / 1.3);
export const COPY_P: V3 = FL(0.3, 0, -6.25);
/** the blue game-light under / behind his bedroom door */
export const gameLight = (t: number) => 0.7 + 0.3 * Math.sin(t * 13.1) * Math.sin(t * 5.3 + 1) + (Math.floor(t * 6) % 5 === 0 ? -0.25 : 0);
// ---------------- shots ----------------
export type Place = "cab" | "hall" | "day" | "street" | "lobby" | "stairs" | "flat" | "phone" | "phonef";
export type ShotDef = { id: number; a: number; b: number; light: LightName; place: Place; phone?: 1 | 2 | 3 | 4 | 9 };
const sF = (t: number) => Math.round(t * FPS);
const BEATS: [number, Place][] = [
  [0, "street"], [lc(1, 2.0), "street"], [lc(1, 3.0), "phone"],                         // 1-3 walking home; it rings: "me"
  [lc(2), "street"], [lc(3), "street"], [lc(3, 2.2), "street"], [lc(4), "phone"],       // 4-7 his own voice; dead line
  [lc(5), "street"], [lc(5, 2.6), "phone"], [lc(6), "street"], [lc(7), "street"],       // 8-11 voicemail; the bedroom light
  [lc(8), "flat"], [lc(9), "flat"],                                                     // 12-13 Mum
  [lc(10), "flat"], [lc(10, 2.8), "flat"], [lc(10, 4.6), "flat"],                       // 14-16 the hallway, the light, the laugh
  [lc(11), "phonef"], [lc(12), "flat"], [lc(13), "flat"], [lc(14), "flat"],             // 17-20 the text, the tone, the crack, "You're late."
  [lc(15), "flat"], [lc(15, 1.9), "flat"],                                              // 21-22 run or call back?
];
const LIGHT_OF: Record<Place, LightName> = { stairs: "stair", hall: "hall", day: "day", cab: "cab", street: "street", lobby: "lobby", flat: "lobby", phone: "street", phonef: "lobby" };
export const SHOTS: ShotDef[] = BEATS.map(([t, place], i) => ({ id: i + 1, a: sF(t), b: i + 1 < BEATS.length ? sF(BEATS[i + 1][0]) : TOTAL, light: LIGHT_OF[place], place }));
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

// part 8 eyes
const H8 = (p: V3): V3 => C(p[0], p[1], p[2]);
const S8 = (p: V3): V3 => Sx(p[0], p[1], p[2]);
const eyeOf = (p: V3, h = 1.62): V3 => [p[0], p[1] + h, p[2]];
const dE = (t: number) => S8(eyeOf(danS(t), 1.64)), oE = (t: number) => S8(eyeOf(okaS(t), 1.56)), cE = (t: number) => S8(eyeOf(copyS(t), 1.52)), mE = (t: number) => S8(eyeOf(dmS(t), 1.66));
const off = (p: V3, d: V3): V3 => [p[0] + d[0], p[1] + d[1], p[2] + d[2]];
const mid = (a: V3, b: V3): V3 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
const y11 = stairY(11), y12b = stairY(12);
const SIGN11: V3 = Sx(0.75, y11 + 1.65, 1.49), SIGN10: V3 = Sx(0.75, y10 + 1.65, 1.49), DOOR10: V3 = Sx(-0.8, y10 + 1.1, 1.45);
export const BTN14: V3 = btnAt(170, 125);
const F = (t: number) => sF(t);
// THE CALL eyes + anchors
const dW = (t: number): V3 => eyeOf(danWalk(t), 1.64), dF = (t: number): V3 => eyeOf(danFlat(t), 1.64);
const mumE: V3 = eyeOf(MUM_P, 1.6), copyE: V3 = eyeOf(COPY_P, 1.6);
export let WIN3: V3 = [9.95, 3 * 3.2 + 1.53, -4]; export const setWin3 = (z: number) => { WIN3 = [9.95, 3 * 3.2 + 1.53, z]; };
const ph = (p: V3, d: V3): V3 => off(p, d);
const BDOOR: V3 = FL(0, 1.1, -5.5);
const CAMS: Record<number, Key[]> = {
  // 1-3 walking home at night; the phone lights up; caller ID: Me
  1: [{ f: 0, s: (f) => dolly(off(dW(T(f)), [-1.2, 0.35, 7.5]), off(dW(T(f)), [0, -0.5, 0]), pushK(f, 0, 0.0015), { fov: 46, roll: 0.03 }) }],
  2: [{ f: F(lc(1, 2.0)), s: (f) => dolly(off(dW(T(f)), [-0.55, -0.1, 2.1]), off(lo(dW(T(f))), [0, -0.28, 0]), pushK(f, F(lc(1, 2.0)), 0.004), { fov: 42, roll: -0.04 }) }],
  3: [{ f: F(lc(1, 3.0)), s: (f) => dolly(ph(PHONE_ST, [0.02, 0.03, 0.34]), PHONE_ST, pushK(f, F(lc(1, 3.0)), 0.004) * punchAt(f, F(lc(2, -0.6)), 0.03, 14), { fov: 40, roll: 0.05 }) }],
  // 4-7 his own voice: "Don't go home"; the street; the line goes dead
  4: [{ f: F(lc(2)), s: (f) => dolly(off(dW(T(f)), [0.45, -0.1, 2.05]), off(lo(dW(T(f))), [0, -0.2, 0]), pushK(f, F(lc(2)), 0.004), { fov: 42, roll: 0.04 }) }],
  5: [{ f: F(lc(3)), s: (f) => dolly(off(dW(T(f)), [-0.15, -0.06, 1.6]), off(lo(dW(T(f))), [0, -0.15, 0]), pushK(f, F(lc(3)), 0.007), { fov: 40, roll: -0.06 }) }],
  6: [{ f: F(lc(3, 2.2)), s: (f) => dolly(off(dW(T(f)), [-4.5, 5.5, -6.0]), off(dW(T(f)), [0, -1.2, 0]), pushK(f, F(lc(3, 2.2)), 0.003), { fov: 50, roll: 0.06 }) }],
  7: [{ f: F(lc(4)), s: (f) => dolly(ph(PHONE_ST, [-0.03, 0.02, 0.3]), PHONE_ST, pushK(f, F(lc(4)), 0.004), { fov: 40, roll: -0.04 }) }],
  // 8-11 voicemail; the copy's message; the bedroom light is on
  8: [{ f: F(lc(5)), s: (f) => dolly(off(dW(T(f)), [-0.6, 0.0, 1.9]), off(lo(dW(T(f))), [0, -0.2, 0]), pushK(f, F(lc(5)), 0.003), { fov: 44, roll: 0.03 }) }],
  9: [{ f: F(lc(5, 2.6)), s: (f) => dolly(ph(PHONE_ST, [0.03, 0.0, 0.32]), PHONE_ST, pushK(f, F(lc(5, 2.6)), 0.005), { fov: 40, roll: 0.03 }) }],
  10: [{ f: F(lc(6)), s: (f) => dolly(off(dW(T(f)), [0.25, -0.06, 1.8]), off(lo(dW(T(f))), [0, -0.18, 0]), pushK(f, F(lc(6)), 0.006), { fov: 40, roll: -0.03 }) }],
  11: [{ f: F(lc(7)), s: (f) => dolly([3.0, 1.3, WIN3[2] - 12], WIN3, pushK(f, F(lc(7)), 0.004) * punchAt(f, F(lc(7, 1.2)), 0.02, 16), { fov: 48, roll: -0.05 }) }],
  // 12-13 Mum opens the door; his bedroom door glows blue at the end of the hall
  12: [{ f: F(lc(8)), s: (f) => dolly(FL(0.2, 1.6, 2.0), FL(-0.05, 1.35, -1.2), pushK(f, F(lc(8)), 0.003), { fov: 52, roll: 0.02 }) }],
  13: [{ f: F(lc(9)), s: (f) => dolly(FL(0.15, 1.6, 1.55), off(lo(mumE), [0, -0.22, 0]), pushK(f, F(lc(9)), 0.004), { fov: 44, roll: -0.03 }) }],
  // 14-16 down the hallway (seen from beside his bedroom door), the light under it, his face
  14: [{ f: F(lc(10)), s: (f) => dolly(FL(0.55, 1.9, -5.15), off(dF(T(f)), [0, -0.35, 0]), pushK(f, F(lc(10)), 0.002), { fov: 56, roll: 0.05 }) }],
  15: [{ f: F(lc(10, 2.8)), s: (f) => dolly(FL(0.12, 0.22, -4.85), FL(0.0, 0.14, -5.5), pushK(f, F(lc(10, 2.8)), 0.006), { fov: 48, roll: -0.03 }) }],
  16: [{ f: F(lc(10, 4.6)), s: (f) => dolly(FL(0.0, 1.5, -5.42), off(lo(dF(T(f))), [0, -0.18, 0]), pushK(f, F(lc(10, 4.6)), 0.006), { fov: 44, roll: 0.04 }) }],
  // 17-20 he texts; behind the door his text tone goes off; the door opens a crack; "You're late."
  17: [{ f: F(lc(11)), s: (f) => dolly(ph(PHONE_FL, [0.02, 0.03, 0.32]), PHONE_FL, pushK(f, F(lc(11)), 0.004), { fov: 40, roll: -0.03 }) }],
  18: [{ f: F(lc(12)), s: (f) => dolly(FL(0.45, 1.5, -3.1), BDOOR, pushK(f, F(lc(12)), 0.005) * punchAt(f, F(lc(12, 1.0)), 0.02, 14), { fov: 46, roll: 0.04 }) }],
  19: [{ f: F(lc(13)), s: (f) => dolly(FL(0.5, 1.45, -3.9), FL(0.2, 1.2, -5.6), pushK(f, F(lc(13)), 0.006), { fov: 44, roll: -0.04 }) }],
  20: [{ f: F(lc(14)), s: (f) => dolly(FL(0.42, 1.6, -4.45), copyE, pushK(f, F(lc(14)), 0.004) * punchAt(f, F(lc(14, 0.05)), 0.03, 14), { fov: 36, roll: 0.05 }) }],
  // 21-22 run... or call my own number back?
  21: [{ f: F(lc(15)), s: (f) => dolly(FL(0.1, 1.5, -5.42), off(lo(dF(T(f))), [0, -0.18, 0]), pushK(f, F(lc(15)), 0.006), { fov: 44, roll: -0.05 }) }],
  22: [{ f: F(lc(15, 1.9)), s: (f) => dolly(FL(0.42, 1.6, -4.4), copyE, pushK(f, F(lc(15, 1.9)), 0.003), { fov: 40, roll: 0.04 }) }],
};
const H8_ = H8; void H8_; void S8; void oEye; void cEye; void sEye; void CLOCK; void NAMEP; void DOOR13; void y12; void y13; void DOOR10;

// impact kicks (seconds, gain)
const KICKS: [number, number][] = [[lc(1, 2.05), 0.5], [lc(2, -0.6), 0.9], [lc(3), 1.1], [lc(4, 0.1), 0.5], [lc(7, 1.2), 0.7], [lc(8, 0.1), 0.4], [lc(12, 1.0), 1.0], [lc(13, 0.35), 0.5], [lc(14, 0.05), 1.2]];
FLICK.push([lc(3, 2.2), 0.8, 0.55], [lc(12, 1.0), 0.4, 0.4], [lc(14, 0.05), 0.35, 0.5]);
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
export const DOF: Dof[] = [
  { f: 0, cInf: 3, focus: (f) => dW(T(f)) }, { f: F(lc(1, 2.0)), cInf: 9, focus: (f) => dW(T(f)) }, { f: F(lc(1, 3.0)), cInf: 16, focus: () => PHONE_ST },
  { f: F(lc(2)), cInf: 12, focus: (f) => dW(T(f)) }, { f: F(lc(3, 2.2)), cInf: 0, focus: (f) => dW(T(f)) }, { f: F(lc(4)), cInf: 16, focus: () => PHONE_ST },
  { f: F(lc(5)), cInf: 10, focus: (f) => dW(T(f)) }, { f: F(lc(5, 2.6)), cInf: 16, focus: () => PHONE_ST }, { f: F(lc(6)), cInf: 12, focus: (f) => dW(T(f)) },
  { f: F(lc(7)), cInf: 2, focus: () => WIN3 }, { f: F(lc(8)), cInf: 5, focus: () => mumE }, { f: F(lc(9)), cInf: 11, focus: () => mumE },
  { f: F(lc(10)), cInf: 5, focus: (f) => dF(T(f)) }, { f: F(lc(10, 2.8)), cInf: 12, focus: () => FL(0, 0.06, -5.5) }, { f: F(lc(10, 4.6)), cInf: 12, focus: (f) => dF(T(f)) },
  { f: F(lc(11)), cInf: 16, focus: () => PHONE_FL }, { f: F(lc(12)), cInf: 7, focus: () => BDOOR }, { f: F(lc(14)), cInf: 13, focus: () => copyE },
  { f: F(lc(15)), cInf: 12, focus: (f) => dF(T(f)) }, { f: F(lc(15, 1.9)), cInf: 12, focus: () => copyE },
];
export const dofAt = (f: number) => {
  let i = 0; while (i + 1 < DOF.length && f >= DOF[i + 1].f) i++;
  const d = DOF[i], p = DOF[Math.max(0, i - 1)];
  const k = d.dur ? Math.min(1, (f - d.f) / d.dur) : 1;
  return { cInf: p.cInf + (d.cInf - p.cInf) * k, focus: d.focus };
};
export const darkAt = (_t: number) => 0;
export const CHOICE_A = 1e6, CHOICE_B = 1e6, COMMENT = 1e6, TEASER = 1e6;
