// "Floor Thirteen" PART 6 (choice B: I ran) timeline: shots timed to the narration (floor13/voice/words.json, 30 fps), story state
// (walker, bus, elevator doors, buttons, floor display, light flicker) and the camera grammar of the bridge short:
// cuts on big jumps, smootherstep glides, every hold creeps in, impact kicks flip sign each frame and decay over 7 f.
import { mouthAt } from "./mouth";
import type { LightName } from "./lights";
import { rng } from "./paint";
export const FPS = 30;
export const TOTAL = 1738; // spin1: George voice end 53.73 + 4.2 s end card
export const warpF = (f: number) => f; // vanish1: the picture runs on the voice's own clock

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
export const winLight = (_row: number, _col: number, _t: number) => 0; // spin1: the power is out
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

// ======== DON'T OPEN THE DOOR. Segment starts (s): mom1/voice/starts.json ========
// 1 alert  2 "emergency alert"  3 laughed  4 knocked  5 DOOR "sweetie"  6 her voice  7 peephole  8 too much smile  9 text
// 10 stopped  11 DOOR "who are you texting"  12 bedroom door  13 mom stood  14 REAL "I heard it too"  15 voice outside  16 DOOR "not me"  17 two moms  18 which one
export const LS = [1.15, 6.329, 11.741, 15.895, 22.118, 27.302, 31.127, 35.81, 41.472, 44.781, 47.94, 51.148]; // spin1/voice/starts.json
export const VEND = 53.73;
export const T_INSIDE = 44.78; // "Not you"
const lc = (i: number, d = 0) => (i <= 1 ? 0 : LS[i - 2]) + d; // 1 = the hook (cold open only), 2.. = script lines 1..16
export const FLAT: V3 = [800, 0, 0];
const FL = (x: number, y: number, z: number): V3 => [FLAT[0] + x, FLAT[1] + y, FLAT[2] + z];
export type Kid = "narr" | "maya" | "leo" | "jay" | "sam" | "thing";
const lerp3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
export const LINE: Record<Kid, V3> = { narr: FL(0.15, 0, -2.4), maya: FL(0, 0, -50), leo: FL(0, 0, -50), jay: FL(0, 0, -50), sam: FL(0, 0, -50), thing: FL(0, 0, -50) };
const K_HALL = FL(0.15, 0, -2.4), K_DOOR = FL(0.12, 0, -0.5), K_BACK = FL(0.05, 0, -1.55);
const W0 = () => lc(4, 0.25), W1 = () => lc(4, 1.6), B0 = () => lc(10, 0.25), B1 = () => lc(10, 1.45);
/** the narrator: in the hall, walks to the door on the knock, backs away when it stops */
export const narrPos = (t: number): V3 => t < B0() ? lerp3(K_HALL, K_DOOR, smooth((t - W0()) / (W1() - W0()))) : lerp3(K_DOOR, K_BACK, smooth((t - B0()) / (B1() - B0())));
export const narrWalking = (t: number) => (t > W0() && t < W1()) || (t > B0() && t < B1());
export const kidPos = (k: Kid, t: number): V3 => (k === "narr" ? narrPos(t) : LINE[k]);
export const kidWalking = (k: Kid, t: number) => k === "narr" && narrWalking(t);
export const kidHidden = (_k: Kid, _t: number) => false;
export const mayaShown = (_t: number) => false;
export const thingShown = (_t: number) => false;
export const thingPos = (_t: number): V3 => LINE.thing;
export const thingTilt = (_t: number) => 0;
export const thingExpr = (_t: number) => "blank" as "blank" | "void" | "voidgrin";
export const thingScale = (_t: number) => 1;
/** the one at the door (on the landing): steps right up to the peephole on "who are you texting?" */
export const copyPos = (t: number): V3 => lerp3(FL(0.04, 0, 1.45), FL(0.02, 0, 0.95), smooth((t - lc(11, -0.3)) / 0.8));
export const copyExpr = (t: number) => {
  const talk = (a: number, b: number) => t >= a && t < b && Math.floor(t * 7) % 2 === 1;
  if (t < lc(8)) return (talk(lc(5), lc(6)) ? "talk" : "smile") as Expr2;
  if (t < lc(8, 0.35)) return "creep" as Expr2;         // the smile keeps stretching...
  if (t < lc(9)) return "voidgrin" as Expr2;             // ...too much smile
  if (t >= lc(11) && t < lc(12)) return (talk(lc(11), lc(12)) ? "voidgrin" : "void") as Expr2;
  if (t >= lc(16) && t < lc(17)) return (talk(lc(16), lc(17)) ? "voidgrin" : "void") as Expr2;
  return "void" as Expr2;
};
export const copyTilt = (t: number) => (t < lc(8) ? 0.02 : t < lc(11) ? 0.08 : 0.16);
/** the one inside: in her bedroom doorway once it creaks open; steps into the hall after "I heard it too" */
export const bedOpen = (t: number) => 1.25 * smooth((t - lc(12, 0.35)) / 1.7);
export const realShown = (t: number) => t >= lc(12, 0.6);
export const realPos = (t: number): V3 => lerp3(FL(-0.02, 0, -5.95), FL(-0.08, 0, -4.95), smooth((t - lc(15, -0.2)) / 1.4));
export const realWalking = (t: number) => t > lc(15, -0.2) && t < lc(15, 1.2);
export const realExpr = (t: number) => {
  if (t >= T_INSIDE + 0.7 && t < T_INSIDE + 0.84) return "void" as Expr2; // a 4-frame flash: is she one too?
  if (t >= T_INSIDE + 0.25) return "creep" as Expr2; // the last look: is she too calm?
  if (t >= lc(14) && t < lc(15) && Math.floor(t * 7) % 2 === 1) return "nervous_talk" as Expr2;
  return (t < lc(14) ? "shock" : "nervous") as Expr2;
};
export type Expr2 = "void" | "voidgrin" | "smile" | "talk" | "creep" | "creep_talk" | "shock" | "nervous" | "nervous_talk" | "smile_closed";
export const kidExpr = (_k: Kid, t: number) => {
  if (t >= lc(3) && t < lc(3, 1.25)) return "smile" as const;
  if (t < lc(4)) return "nervous" as const;
  if (t >= lc(17)) return "nervous" as const;
  return "shock" as const;
};
export const kidPhone = (t: number) => t >= lc(3) && t < lc(4, 0.3);
/** knocks on the front door (s) */
export const KNOCKS: number[] = [];
{ const k = (t0: number, n: number, gap = 0.27) => { for (let i = 0; i < n; i++) KNOCKS.push(t0 + i * gap); };
  void k; }

// ======== WHAT IF YOU FELL INTO A BLACK HOLE (hole1). Line starts: hole1/voice/starts.json ========
// 1 hook  2 tether snaps  3 drift  4 radio  5 FACT  6 you see people  7 hundreds  8 old suits  9 faces  10 turns its head
// 11 your suit  12 your face  13 waiting  14 D you took so long  15 its hand  16 kick or take
export const ROOM: V3 = [2000, 0, 0]; // space: the black hole at the origin, the station 160 m out on +z
export const CX = (x: number, y: number, z: number): V3 => [ROOM[0] + x, ROOM[1] + y, ROOM[2] + z];
const RM = CX;
export const HOLE: V3 = RM(0, 0, 0), STATION: V3 = RM(0, 8, 165);
export const SIT: V3 = RM(0, 4, 150), HIDE: V3 = SIT, LIE: V3 = SIT, STAND: V3 = SIT;
export const tentOn = (_t: number) => false;
/** you: drift from the station toward the hole, faster and faster, then (time stretching) almost stop beside it */
export const youZ = (t: number) => { const a = lc(2, 3.8), b = lc(6), c = lc(13);
  if (t < b) { const u = clamp01((t - a) / (b - a)); return 152 - 90 * u * u; } const u = clamp01((t - b) / (c - b)); return 62 - 20 * (1 - (1 - u) * (1 - u)); };
export const youPos = (t: number): V3 => RM(0.3 * Math.sin(t * 0.4), 4 + 0.15 * Math.sin(t * 0.9), youZ(t));
export const youWalking = (_t: number) => false;
export const youExpr = (t: number): string => t < lc(2, 3.8) ? "nervous" : "shock";
export const youPhone = (_t: number) => false;
export const roomDoor = (_t: number) => 0;
/** IT: the frozen one with your name tag, waiting just ahead of where you stop */
export const ITP: V3 = RM(1.1, 3.3, 39.6);
export const otherPos = (t: number): V3 => t < lc(15) ? ITP : lerp3(ITP, RM(-0.7, 2.5, 41.0), smooth((t - lc(15)) / 1.0));
export const otherScale = (_t: number) => 1.15;
export const otherShown = (t: number) => t >= lc(6);
export const otherWalking = (_t: number) => false;
export const otherTilt = (t: number) => t < lc(10) ? 18 : 18 - 40 * smooth((t - lc(10, 0.3)) / 2.2);
export const otherExpr = (t: number): string => (t >= lc(14) && t < lc(15) && Math.floor(t * 7) % 2 === 1 ? "talk" : t >= lc(15) ? "smile" : "voidgrin");
/** the crowd of frozen ones: a loose shell in front of the hole (z 18..48), kept clear of your path */
export const CROWD: [V3, number, number][] = [];
{ let k = 0; for (let i = 0; CROWD.length < 34; i++) { const r1 = Math.sin(i * 12.9898) * 43758.5453 % 1, r2 = Math.sin(i * 78.233) * 43758.5453 % 1, r3 = Math.sin(i * 37.719) * 43758.5453 % 1;
  const x = (Math.abs(r1) - 0.5) * 50, y = 4 + (Math.abs(r2) - 0.5) * 34, z = 18 + Math.abs(r3) * 30;
  if (Math.hypot(x, y - 4) < 5 && z > 30) continue; CROWD.push([RM(x, y, z), k++ % 3, ((i * 47) % 60) - 30]); } }
export const P1: V3 = RM(-3.2, 5.6, 44), P2: V3 = RM(3.6, 1.4, 43);
CROWD.push([P1, 0, -12], [P2, 1, 14]);
export const crowdShown = (t: number) => t >= lc(6);
export const beachY = (_z: number) => 0;
export const seaEdge = (_t: number) => 0;
export const boatTip = (_t: number, _i: number) => 0;
export const OUT_T = () => 1e9;
export const frontLit = (_t: number) => 1;
export const torchOn = (_t: number) => 0;
export const snapT = () => lc(2, 1.2);
export const STEPS: number[] = [];
export const FLASH1 = -10;
export const clockStr = (_t: number) => "0:00";
export let SMASH = 1e9, OUT = 1e9, SMILE = 0, CRACK = 0;
export const winState = (_t: number) => ({ smash: -1, face: false, k: 0.5 });
export let TAPS: number[] = KNOCKS;
export const BANGS: number[] = [];
export const sinceTap = (t: number) => { let d = 99; for (const x of KNOCKS) if (t >= x) d = t - x; return d; };
export const sinceBang = (_t: number) => 99;
export const mayaTilt = (_t: number) => 0;
export const mayaExpr = (_t: number) => "voidgrin" as const;
export const torchK = (_t: number) => 0;
export const houseK = (_t: number) => 0.75;
export const lanternK = (_t: number) => 0.45;
export const doorShake = (_t: number): number => 0;
export const PHONE_ST: V3 = [0, -50, 0], PHONE_FL: V3 = [0, -50, 0];
export const phoneState = (_t: number): [string, number] => ["off", 0];

// ======== WHAT IF EARTH STOPPED SPINNING (spin1). Line starts: spin1/voice/starts.json, words: spin1/voice/words_fixed.json ========
// 0 3:33 Bank  1 tea slides  2 ankle  3 FACT  4 lights back / bruise  5 outside cars  6 shoes  7 stars out / fingers  8 shook off  9 D keeping you
// 10 ground turns  11 run or hold on
export const W = { bank: 2.47, cup: 6.47, side: 8.53, jolt: 10.41, dark: 11.74, ankle: 12.96, cold: 14.14, fact: 15.89, stops: 20.5, back: 22.12, nobody: 23.34,
  but: 24.32, five: 26.16, out: 27.3, crushed: 28.68, shoes: 31.13, thousands: 32.45, stars: 35.81, grey: 37.45, same: 39.59, shook: 41.47, crumbs: 43.03,
  not: 44.78, keeping: 45.58, ground: 47.94, mouth: 50.14, run: 51.15, off: 1e9 };
export const darkOn = (_t: number) => true;
export const lampK = (_t: number, _i = 3) => 1;
export const coldK = (_t: number) => 0;
export const winK = (_t: number) => 0; // the power's gone: every window dark, only the street lamps (on their own circuit)
export const pramPos = (_t: number): V3 => [0, -50, 0];
export const ringK = (_t: number) => 0;
/** the Tube: a round tunnel along z (axis y = 1.9, r = 2.7), rails at x = +-0.72 on the sleepers (top y 0.22) */
export const TUBE: V3 = [3000, 0, 0];
export const TB = (x: number, y: number, z: number): V3 => [TUBE[0] + x, TUBE[1] + y, TUBE[2] + z];
export const RAIL_Y = 0.22;
export const tubeYou = (_t: number): V3 => TB(0.15, 0.12, -2.0);
/** tunnel lights: on, then the jolt kills them (a dying flicker), black until "the lights come back" (a stutter) */
export const tubeK = (t: number) => { if (t < W.jolt) return 1; if (t < W.jolt + 0.35) return [1, 0, 0.7, 0, 0.3, 0, 0, 0.15, 0, 0, 0][Math.floor((t - W.jolt) * 30)] ?? 0;
  if (t < W.back - 0.1) return 0; if (t < W.back + 0.4) return [0.4, 0, 0, 0.8, 0, 1, 0.3, 1, 1, 0.6, 1, 1, 1, 1, 1][Math.floor((t - W.back + 0.1) * 30)] ?? 1; return 1; };
/** the cup of tea on the right-hand rail beside me: slides sideways (+x) along the railhead on "slides", tips off on "sideways" */
export const cupPos = (t: number): { p: V3; tip: number } => { const u = clamp01((t - W.cup - 0.45) / 1.6), fall = clamp01((t - W.side + 0.1) / 0.4), jit = t > W.cup + 0.3 && fall === 0 ? 0.003 * Math.sin(t * 90) : 0;
  return { p: TB(0.72 + 0.035 * u * u + 0.16 * fall + jit, RAIL_Y - 0.1 * fall * fall, -1.25), tip: 1.5 * fall }; };
/** the hand: up through the sleepers round my ankle from "something grabs" until the lights come back */
export const grabK = (t: number) => (t < W.ankle - 0.35 ? 0 : t < W.back ? smooth((t - W.ankle + 0.35) / 0.25) : 0);
/** the street: everything that wasn't held down slid east (+x) at a thousand km/h */
export const youS: V3 = [-7.3, PAVE_Y, 3.0];
export const sunYou = (_t: number): V3 => youS;
export const sunYouRun = (_t: number) => false;
export const starsK = (t: number) => (t < W.stars + 0.6 ? 1 : 1 - smooth((t - W.stars - 0.6) / 0.5));
/** the world starts turning again: everything loose slides away from me, toward the end of the street */
export const slideZ = (t: number) => { const u = Math.max(0, t - W.ground - 0.3); return -0.9 * u * u; };
export const groundRoll = (t: number) => 0.09 * smooth((t - W.ground) / 4.5);
/** the street blocks (same rng as the facades in world.ts): [side, z top, width, roof height] */
export const streetBlocks = () => { const out: [number, number, number, number][] = [];
  for (const side of [1, -1]) { let z = 70, i = side > 0 ? 0 : 50;
    while (z > -210) { const r = rng(i * 13 + 7), cols = 3 + Math.floor(r() * 3), w = cols * 3, rows0 = 5 + Math.floor(r() * 9), his = side > 0 && z >= 0 && z - w <= 0, rows = his ? 14 : rows0;
      out.push([side, z, w, rows * 3.2]); z -= w + 0.2 + r() * 0.4; i++; } }
  return out; };
/** the hands: four fingers over the widest roof on each side between z -24 and -56 */
export const HANDS = [1, -1].map((side) => { const b = streetBlocks().filter(([s, z, w]) => s === side && z - w > -60 && z < -22).sort((p, q) => q[2] - p[2])[0];
  const [, z, w, h] = b, zc = z - w / 2, sp = Math.min(3.1, (w - 3.2) / 3); return { side, h, zc, zs: [-1.5, -0.5, 0.5, 1.5].map((k) => zc + k * sp) }; });
/** its face: rising over the end of the street */
export const FACE: V3 = [0, 50, -238];
export const FACE_S = 90;
export const faceTalk = (t: number) => (t >= W.not - 0.05 && t < W.not + 1.6 ? Math.floor(t * 7) % 2 : 0);
export const faceK = (t: number) => smooth((t - W.stars - 0.3) / 1.2);
export const frostPos = (_t: number): V3 => [0, -50, 0];
export const frostShown = (_t: number) => false;
export const frostTilt = (_t: number) => 0;
export const frostTalk = (_t: number) => 0;
export const frostLook = (_t: number) => 0;
// ---------------- shots ----------------
export type Place = "room" | "cab" | "hall" | "day" | "street" | "lobby" | "stairs" | "flat" | "phone" | "phonef" | "peep" | "tube";
export type ShotDef = { id: number; a: number; b: number; light: LightName; place: Place; phone?: 1 | 2 | 3 | 4 | 9 };
const sF = (t: number) => Math.round(t * FPS);
const BEATS: [number, Place, LightName][] = [
  [0, "tube", "hall"], [W.bank, "tube", "hall"], [W.cup, "tube", "hall"], [W.side, "tube", "hall"], [W.jolt, "tube", "hall"],          // 1 me on the tracks / 2 the tunnel / 3 the cup / 4 me + cup / 5 the jolt
  [W.dark, "tube", "dark"], [W.cold, "tube", "dark"], [W.fact, "tube", "dark"], [W.stops, "tube", "dark"], [W.back, "tube", "hall"],   // 6 the hand / 7 me / 8 FACT dark tunnel / 9 me / 10 lights back
  [W.but, "tube", "hall"], [W.out, "street", "street"], [W.crushed, "street", "street"], [W.shoes, "street", "street"], [W.thousands, "street", "street"], // 11 bruise / 12 the pile / 13 crushed / 14 shoes / 15 high
  [W.stars, "street", "street"], [W.grey, "street", "street"], [W.same, "street", "street"], [W.shook, "street", "street"], [W.not, "street", "street"], // 16 me looks up / 17 fingers / 18 closer / 19 aerial / 20 face
  [W.ground, "street", "street"], [W.run, "street", "street"], [VEND, "street", "street"],                                               // 21 turning / 22 me / 23 end card
];
const LIGHT_OF: Record<Place, LightName> = { room: "street", stairs: "stair", hall: "hall", day: "day", cab: "cab", street: "street", lobby: "lobby", flat: "house", phone: "street", phonef: "house", peep: "house", tube: "hall" };
void LIGHT_OF;
export const SHOTS: ShotDef[] = BEATS.map(([t, place, light], i) => ({ id: i + 1, a: sF(t), b: i + 1 < BEATS.length ? sF(BEATS[i + 1][0]) : TOTAL, light, place }));
export const PEEP = (id: number) => SHOTS[id - 1]?.place === "peep";
export const PHONE_T = { answer: 0, fact: W.fact + 0.25, factEnd: W.back - 0.15, talk: [] as [number, number][], alert: 0, text: 0, textB: 0, buzz1: 0, buzz2: 0 };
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
// breathing room: any camera closer than 2.2 m to its subject is eased back (1.25 m -> 1.87 m), wides untouched
const breathe = (d: number) => (d < 2.2 ? (2.2 - (2.2 - d) * 0.35) / d : 1);
const dolly = (pos: V3, look: V3, k: number, rest: Partial<Cam> = {}): Shot => {
  const d0 = Math.hypot(pos[0] - look[0], pos[1] - look[1], pos[2] - look[2]), m = k * breathe(d0);
  return { pos: [look[0] + (pos[0] - look[0]) * m, look[1] + (pos[1] - look[1]) * m, look[2] + (pos[2] - look[2]) * m], look, ...rest };
};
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
// DON'T OPEN THE DOOR: eyes + anchors
const nE = (t: number): V3 => eyeOf(narrPos(t), 1.12);
const cpE = (t: number): V3 => eyeOf(copyPos(t), 1.56);
const rE = (t: number): V3 => eyeOf(realPos(t), 1.56);
const BEDD: V3 = FL(0, 1.05, -5.55), FRONT: V3 = FL(0, 1.05, 0.02), PEEPH: V3 = FL(0, 1.58, 0.06);
/** the peephole: just outside the door, very wide lens (the round mask + barrel is drawn in Short.tsx) */
const peep = (f: number, f0: number, rate: number, look: V3 = FL(0.02, 1.38, 1.5)): Shot => zoom(FL(0, 1.58, 0.14), look, 92, pushK(f, f0, rate), { roll: 0 });
export let WIN3: V3 = [0, 0, 0]; export const setWin3 = (_z: number) => {};
const KEYH: V3 = PEEPH, GAP: V3 = FL(0.0, 0.08, 0.03); void GAP; void KEYH;
const yE = (t: number): V3 => eyeOf(youPos(t), 1.05);
const iE = (t: number): V3 => eyeOf(otherPos(t), 847 * 0.00216 * 1.15);
const iChest = (t: number): V3 => eyeOf(otherPos(t), 640 * 0.00216 * 1.15);
const pE = (p: V3): V3 => eyeOf(p, 847 * 0.00216 * 1.2);
const tE = (t: number): V3 => eyeOf(tubeYou(t), 1.5);
const sE = (_t: number): V3 => eyeOf(youS, 1.5);
const CUP = (t: number): V3 => cupPos(t).p;
const ANK: V3 = TB(0.15, 0.16, -2.0);
export const BRUISE: V3 = TB(40, 1.0, 0);
const HL = HANDS.find((h) => h.side < 0)!;
const FC = (dy = 0): V3 => [FACE[0], FACE[1] + dy, FACE[2]];
const CAMS: Record<number, Key[]> = {
  2: [{ f: 0, s: (f) => dolly(off(tE(T(f)), [0.55, 0.0, 2.3]), off(tE(T(f)), [0, -0.2, 0]), pushK(f, 0, 0.003), { fov: 44, roll: -0.03 }) }],
  3: [{ f: F(W.bank), s: (f) => dolly(TB(-1.1, 1.7, 6), TB(0.2, 1.2, -14), pushK(f, F(W.bank), 0.002), { fov: 50, roll: 0.02 }) }],
  4: [{ f: F(W.cup), s: (f) => dolly(TB(0.25, 0.62, -0.35), CUP(T(f)), pushK(f, F(W.cup), 0.004), { fov: 40, roll: 0.03 }) }],
  5: [{ f: F(W.side), s: (f) => dolly(TB(1.7, 1.05, 1.6), TB(0.45, 0.75, -1.6), pushK(f, F(W.side), 0.003), { fov: 46, roll: -0.03 }) }],
  6: [{ f: F(W.jolt), s: (f) => dolly(TB(0.9, 1.5, 4), TB(0, 1.4, -10), pushK(f, F(W.jolt), 0.002), { fov: 52, roll: 0.05 }) }],
  7: [{ f: F(W.dark), s: (f) => dolly(TB(1.25, 0.55, -1.0), off(ANK, [0, 0.12, 0]), pushK(f, F(W.dark), 0.004) * punchAt(f, F(W.ankle), 0.01, 14), { fov: 42, roll: 0.04 }) }],
  8: [{ f: F(W.cold), s: (f) => dolly(off(tE(T(f)), [0.4, 0.0, 1.7]), off(tE(T(f)), [0, -0.15, 0]), pushK(f, F(W.cold), 0.005), { fov: 42, roll: -0.04 }) }],
  9: [{ f: F(W.fact), s: (f) => dolly(TB(0.2, 1.6, 3.5), TB(0, 1.5, -20), pushK(f, F(W.fact), 0.0015), { fov: 55, roll: 0.02 }) }],
  10: [{ f: F(W.stops), s: (f) => dolly(off(tE(T(f)), [-0.5, 0.05, 1.6]), off(tE(T(f)), [0, -0.15, 0]), pushK(f, F(W.stops), 0.005), { fov: 42, roll: 0.03 }) }],
  11: [{ f: F(W.back), s: (f) => dolly(TB(-0.9, 2.0, 5), TB(0.1, 1.0, -6), pushK(f, F(W.back), 0.002), { fov: 50, roll: -0.02 }) }],
  12: [{ f: F(W.but), s: (f) => dolly(off(BRUISE, [0, 0, 1.15]), BRUISE, pushK(f, F(W.but), 0.003) * punchAt(f, F(W.five), 0.01, 14), { fov: 44, roll: 0.02 }) }],
  13: [{ f: F(W.out), s: (f) => dolly([-4.5, 2.3, 13], [2.0, 1.2, -12], pushK(f, F(W.out), 0.002), { fov: 50, roll: 0.02 }) }],
  14: [{ f: F(W.crushed), s: (f) => dolly([-2.5, 1.8, 6], [4.0, 0.8, -14], pushK(f, F(W.crushed), 0.003), { fov: 44, roll: -0.03 }) }],
  15: [{ f: F(W.shoes), s: (f) => dolly([-8.3, 0.55, 0.5], [-7.5, 0.15, -9], pushK(f, F(W.shoes), 0.003), { fov: 48, roll: 0.03 }) }],
  16: [{ f: F(W.thousands), s: (f) => dolly([-2, 15, 14], [0, 0, -22], pushK(f, F(W.thousands), 0.0015), { fov: 55, roll: 0.01 }) }],
  17: [{ f: F(W.stars), s: (f) => dolly(off(sE(T(f)), [1.3, -0.35, -1.5]), off(sE(T(f)), [0, 0.1, 0]), pushK(f, F(W.stars), 0.004), { fov: 44, roll: -0.03 }) }],
  18: [{ f: F(W.grey), s: (f) => dolly([3.5, 1.4, HL.zc + 22], [-9, HL.h + 1, HL.zc], pushK(f, F(W.grey), 0.002) * punchAt(f, F(W.grey), 0.008, 14), { fov: 52, roll: 0.03 }) }],
  19: [{ f: F(W.same), s: (f) => dolly([2.5, HL.h - 6, HL.zc + 12], [-8.5, HL.h - 1, HL.zc], pushK(f, F(W.same), 0.003), { fov: 42, roll: -0.03 }) }],
  20: [{ f: F(W.shook), s: (f) => dolly([0, 70, 40], [0, 25, -80], pushK(f, F(W.shook), 0.0015), { fov: 55, roll: 0.0 }) }],
  21: [{ f: F(W.not), s: (f) => zoom([-0.6, 1.6, 4], FC(-2), 26, pushK(f, F(W.not), 0.004) * punchAt(f, F(W.not), 0.01, 14), { roll: 0.02 }) }],
  22: [{ f: F(W.ground), s: (f) => ({ ...dolly(off(sE(T(f)), [0.8, 0.7, 2.8]), [0, 22, -200], pushK(f, F(W.ground), 0.002), { fov: 50 }), roll: groundRoll(T(f)) }) }],
  23: [{ f: F(W.run), s: (f) => ({ ...dolly(off(sE(T(f)), [1.3, -0.05, -1.3]), off(sE(T(f)), [0, -0.15, 0]), pushK(f, F(W.run), 0.005), { fov: 42 }), roll: groundRoll(T(f)) }) }],
  24: [{ f: F(VEND), s: (f) => ({ ...zoom([-3.2, 1.7, 13], [0, 35, -200], 40, pushK(f, F(VEND), 0.002)), roll: groundRoll(T(f)) }) }],
};
for (let i = 1; i <= 23; i++) CAMS[i] = CAMS[i + 1];
void nE; void cpE; void rE; void BEDD; void FRONT; void peep;

// impact kicks (seconds, gain): the knocks, the smile, the face at the lens, the door, "not me"
const KICKS: [number, number][] = [[0.3, 0.6], [W.cup + 0.6, 0.3], [W.jolt, 1.0], [W.ankle, 0.8], [W.back, 0.5], [W.five, 0.5], [W.out, 0.6], [W.crushed, 0.5], [W.stars, 0.6], [W.grey, 0.8], [W.not, 0.9], [W.ground, 0.7], [W.run, 0.5]];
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
  { f: 0, cInf: 11, focus: (f) => tE(T(f)) }, { f: F(W.bank), cInf: 0 }, { f: F(W.cup), cInf: 13, focus: (f) => CUP(T(f)) }, { f: F(W.side), cInf: 9, focus: (f) => tE(T(f)) },
  { f: F(W.jolt), cInf: 0 }, { f: F(W.dark), cInf: 12, focus: () => ANK }, { f: F(W.cold), cInf: 12, focus: (f) => tE(T(f)) }, { f: F(W.fact), cInf: 0 },
  { f: F(W.stops), cInf: 12, focus: (f) => tE(T(f)) }, { f: F(W.back), cInf: 0 }, { f: F(W.but), cInf: 8, focus: () => BRUISE }, { f: F(W.out), cInf: 0 },
  { f: F(W.shoes), cInf: 9, focus: () => [-7.6, 0.2, -3] as V3 }, { f: F(W.thousands), cInf: 0 }, { f: F(W.stars), cInf: 11, focus: (f) => sE(T(f)) }, { f: F(W.grey), cInf: 0 },
  { f: F(W.run), cInf: 11, focus: (f) => sE(T(f)) }, { f: F(VEND), cInf: 0 },
];
export const dofAt = (f: number) => {
  let i = 0; while (i + 1 < DOF.length && f >= DOF[i + 1].f) i++;
  const d = DOF[i], p = DOF[Math.max(0, i - 1)];
  const k = d.dur ? Math.min(1, (f - d.f) / d.dur) : 1;
  return { cInf: p.cInf + (d.cInf - p.cInf) * k, focus: d.focus };
};
/** torch off: total darkness; it eases as the face (its own pale glow) rises beside you; the end card stays dim */
export const darkAt = (_t: number) => 0;
export const CHOICE_A = VEND + 0.1, CHOICE_B = VEND + 0.45, COMMENT = VEND + 1.2, TEASER = 1e6;
