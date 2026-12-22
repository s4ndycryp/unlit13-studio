// "Floor Thirteen" PART 6 (choice B: I ran) timeline: shots timed to the narration (floor13/voice/words.json, 30 fps), story state
// (walker, bus, elevator doors, buttons, floor display, light flicker) and the camera grammar of the bridge short:
// cuts on big jumps, smootherstep glides, every hold creeps in, impact kicks flip sign each frame and decay over 7 f.
import { mouthAt } from "./mouth";
import type { LightName } from "./lights";
import { rng } from "./paint";
export const FPS = 30;
export const TOTAL = 1835; // ww1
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
export const LS = [1.15, 9.096, 12.317, 16.189, 19.245, 27.66, 32.212, 37.489, 38.529, 47.965, 51.351]; // ww1
export const VEND = 58.17;
export const T_INSIDE = 49.44; // "Did I get your voice right?"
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
export const ROOM: V3 = [2000, 0, 0]; // vm1: the Leeds bedroom (ring1 layout: bed on the back wall z = -3, door left of it, landing behind)
export const CX = (x: number, y: number, z: number): V3 => [ROOM[0] + x, ROOM[1] + y, ROOM[2] + z];
const RM = CX;
export const HOLE: V3 = RM(0, -50, 0), STATION: V3 = RM(0, -50, 0);
export const SIT: V3 = RM(-0.1, 0, -0.45), HIDE: V3 = SIT, LIE: V3 = SIT, STAND: V3 = SIT;
export const tentOn = (_t: number) => false;
export const youZ = (_t: number) => -0.3;
export const youPos = (_t: number): V3 => RM(-0.1, 0, -0.45);
export const youWalking = (_t: number) => false;
export const youExpr = (t: number): string => t < 5.0 ? "nervous" : t < 9.8 ? "shock" : t < 21.6 ? "nervous" : t < 24.6 ? "shock" : t < 28.4 ? "nervous" : "shock";
export const youPhone = (t: number) => t < 41.7;
/** the bedroom door: shudders on each knock, then creeps open (inward) on "practising" */
export const roomDoor = (t: number) => { let d = 0; for (const x of KNOCKS) if (t >= x && t - x < 0.14) d = 0.012 * (1 - (t - x) / 0.14); return d + 1.0 * smooth((t - 45.3) / 1.6); };
/** the double: on the landing behind the door from the knock on, wearing my slippers */
export const DBL: V3 = RM(-1.47, 0, -3.42);
export const otherPos = (_t: number): V3 => DBL;
export const otherScale = (_t: number) => 1;
export const otherShown = (t: number) => t >= 30.4;
export const otherWalking = (_t: number) => false;
export const otherTilt = (t: number) => (t < 46.5 ? 0.04 : 0.1);
export const otherExpr = (t: number): string => (t >= 46.5 && t < 48.0 && Math.floor(t * 8) % 2 === 1 ? "void" : "voidgrin");
export const slippersHome = (t: number) => t < 37.6;
export const ringBeyond = (t: number) => t >= 35.0 && t < 41.79 ? 0.6 + 0.4 * Math.sin(t * 9) : 0;
export const PHONE_IN: V3 = RM(0.85, 1.15, 0.75);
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
export const clockStr = (t: number) => (t < 28.75 ? "11:58" : t < 29.16 ? ["12:41", "1:17", "1:56", "2:23", "2:48"][Math.min(4, Math.floor((t - 28.75) / 0.082))] : "3:04");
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
export const phoneState = (t: number): [string, number] => {
  if (t >= 41.79) return ["vm", Math.floor(t * 6)];
  if (t >= 32.55) return ["ring", Math.floor(t * 4)];
  if (t >= 26.39) return ["vmnew", 0];
  if (t >= 6.58) return ["vmdate", 0];
  return ["vmnew", 0];
};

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
// ======== THE LAST TRAIN HAS ONE EXTRA STOP (train1). Words: train1/voice/words_fixed.json ========
export const TW = { last: 2.39, just: 4.44, six: 5.72, sway: 8.03, slow: 10.66, not: 13.04, fact: 14.48, trains: 18.42, sign: 20.33, posters: 22.93, doors: 25.92,
  all: 27.38, eyes: 29.1, drill: 30.15, driver: 32.43, guard: 34.41, smiling: 37.25, holds: 38.91, name: 40.77, refl: 42.67, closed: 44.29, everyone: 47.52, ask: 51.01 };
/** the carriage: floor y 0, along z (-8..8, cab beyond -8), walls x +-1.33; the platform is on +x (top y 0, edge x 1.42) */
export const TRN: V3 = [6000, 0, 0];
export const TT = (x: number, y: number, z: number): V3 => [TRN[0] + x, TRN[1] + y, TRN[2] + z];
const V0 = 14, T1 = TW.slow, T2 = TW.sign - 0.4;
export const S_STOP = V0 * T1 + (V0 * (T2 - T1)) / 2;
/** how far the train has gone (the outside moves past by this) */
export const trainS = (t: number) => (t < T1 ? V0 * t : t < T2 ? V0 * T1 + V0 * (t - T1) - (V0 * (t - T1) ** 2) / (2 * (T2 - T1)) : S_STOP);
export const trainV = (t: number) => (t < T1 ? V0 : t < T2 ? V0 * (1 - (t - T1) / (T2 - T1)) : 0);
export const DOORS_Z = [-2.2, 2.95];
export const doorK = (t: number) => smooth((t - TW.doors - 0.4) / 0.7);
/** six sleepers standing in the aisle, swaying as one; they walk out on "all six step off" */
export const SLEEPERS: { who: string; x: number; z: number; d: number; ox: number; oz: number }[] = [
  { who: "ped1", x: -0.4, z: -4.5, d: 0, ox: 2.75, oz: -3.9 }, { who: "miss1", x: 0.3, z: -3.8, d: 0, ox: 3.3, oz: -2.9 }, { who: "ped3", x: -0.15, z: -5.6, d: 0, ox: 2.8, oz: -1.8 },
  { who: "miss2", x: 0.35, z: 4.2, d: 1, ox: 2.8, oz: 0.5 }, { who: "ped2", x: -0.35, z: 4.8, d: 1, ox: 3.35, oz: 1.2 }, { who: "miss3", x: 0.1, z: 5.5, d: 1, ox: 2.75, oz: 1.9 },
];
const SWAYK = (t: number) => 0.035 * Math.sin(t * 2.3) * (0.35 + 0.65 * Math.min(1, trainV(t) / 6));
const walkLeg = (pts: [number, number][], u: number): [number, number] => {
  const L = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), tot = L.reduce((a, b) => a + b, 0); let d = clamp01(u) * tot;
  for (let i = 0; i < L.length; i++) { if (d <= L[i] || i === L.length - 1) { const k = L[i] ? Math.min(1, d / L[i]) : 1; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k]; } d -= L[i]; }
  return pts[pts.length - 1]; };
const sleeperU = (i: number, t: number) => (t - (TW.all - 0.3 + 0.14 * i)) / 2.4;
export const sleeperPos = (i: number, t: number): V3 => { const s = SLEEPERS[i], u = sleeperU(i, t);
  if (u <= 0) return TT(s.x + SWAYK(t), 0, s.z);
  const dz = DOORS_Z[s.d], [x, z] = walkLeg([[s.x, s.z], [0.75, dz + (s.z < dz ? -0.25 : 0.25)], [1.9, dz], [s.ox, s.oz]], u); return TT(x, 0, z); };
export const sleeperWalking = (i: number, t: number) => { const u = sleeperU(i, t); return u > 0 && u < 1; };
/** me, by the window between the doors; at the end, in the open doorway */
export const youT = (t: number): V3 => (t >= TW.ask - 0.02 ? TT(0.95, 0, DOORS_Z[0] + 0.15) : TT(0.5 + SWAYK(t) * 0.6, 0, -0.45));
/** the guard: walks up the platform to my window, smiling; holds the ticket to the glass */
export const guardPos = (t: number): V3 => { const u = smooth((t - TW.guard) / 4.1); return TT(2.5 - 0.45 * u, 0, -9.5 + 9.05 * u); };
export const guardWalking = (t: number) => t > TW.guard + 0.2 && t < TW.guard + 3.9;
export const ticketK = (t: number) => smooth((t - TW.holds) / 0.45);
export const TICKET: V3 = TT(1.44, 1.48, -0.45);
export const DRIVER: V3 = TT(0, 0, -9.05);
export const REFL: V3 = TT(2.1, 0, -0.45);
// ---------------- shots ----------------
export type Place = "room" | "cab" | "hall" | "day" | "street" | "lobby" | "stairs" | "flat" | "phone" | "phonef" | "peep" | "tube" | "train" | "party" | "lift" | "base" | "tower" | "park" | "sky" | "cloud" | "dst" | "dpeep" | "dhall" | "cliff" | "beach" | "fpod" | "fsq" | "bath" | "sara" | "dom";
export type ShotDef = { id: number; a: number; b: number; light: LightName; place: Place; phone?: 1 | 2 | 3 | 4 | 9 };
const sF = (t: number) => Math.round(t * FPS);
// ======== WHAT IF YOU COULD HEAR EVERY THOUGHT (think1): a house party in Manchester, 11:47 PM ========
export const PARTY: V3 = [2600, 0, 0];
export const PX = (x: number, y: number, z: number): V3 => [PARTY[0] + x, PARTY[1] + y, PARTY[2] + z];
export const VW = { music: 4.94, everyone: 7.57, mouths: 9.37, hearing: 10.85, fact: 12.42, inhere: 16.52, roar: 17.46, mate: 18.03, outloud: 21.25, glad: 22.47, but: 23.42, begging: 24.62, dont: 25.32, corner: 25.86,
  nerves: 26.59, noise: 28.17, then: 29.95, stops: 31.17, except: 32.87, calm: 33.85, counting: 34.95, num: 35.97, inc: 39.1, cornerR: 39.28, tall: 40.14, nomouth: 41.02, his: 42.06, eating: 44.38, jay: 46.22, silent: 47.6, sil2: 48.28, d: 49.11, ask: 52.33 };
export const YOU_P: V3 = PX(-0.15, 0, 0.35), JAY_P: V3 = PX(0.62, 0, -0.25), TALL_P: V3 = PX(2.55, 0, -2.95);
export type Guest = { who: string; p: V3; tilt: number };
export const GUESTS: Guest[] = [
  { who: "g1", p: PX(-1.35, 0, -1.7), tilt: 0.03 }, { who: "miss1", p: PX(-0.7, 0, -2.45), tilt: -0.04 }, { who: "ped2", p: PX(0.35, 0, -2.75), tilt: 0.02 },
  { who: "g2", p: PX(-1.15, 0, -3.05), tilt: -0.05 }, { who: "ped3", p: PX(-2.0, 0, -0.65), tilt: 0.04 }, { who: "g3", p: PX(-0.05, 0, -1.55), tilt: -0.03 }, { who: "miss2", p: PX(-1.85, 0, -2.75), tilt: 0.05 },
];
/** thoughts: on from "everyone's still talking" until "every thought ... stops" */
export const thoughtsOn = (t: number) => t >= VW.everyone - 0.1 && t < VW.stops;
export const THOUGHTS: { txt: string; g: number; dy: number; dx: number }[] = [
  { txt: "is my hair ok", g: 0, dy: 0, dx: 0.1 }, { txt: "I hate this song", g: 1, dy: 0.1, dx: 0 }, { txt: "he never texted back", g: 2, dy: 0, dx: 0.1 },
  { txt: "I want to go home", g: 3, dy: -0.1, dx: 0 }, { txt: "who invited HIM", g: 4, dy: 0.1, dx: 0.15 }, { txt: "don't cry. not here", g: 5, dy: 0, dx: -0.15 }, { txt: "my rent is late", g: 6, dy: 0.38, dx: -0.25 },
];
/** Jay's real thought, in red, while he begs */
export const jayThought = (t: number) => t >= VW.but + 0.6 && t < VW.nerves + 0.4;
/** the count: the only thought left, in the corner */
export const countOn = (t: number) => t >= VW.num - 0.05;
export const countStr = (t: number) => { const n = 5997 + Math.floor(Math.max(0, t - VW.num) / 2.2); return n.toLocaleString("en-GB"); };
export const tallShown = (t: number) => t >= VW.inc - 0.02;
/** the corner lamp: off (a dark corner) until "in the corner", then stutters on */
export const cornerLamp = (t: number) => (t < VW.cornerR ? 0.05 : t < VW.cornerR + 0.35 ? (Math.floor((t - VW.cornerR) * 24) % 2 ? 1 : 0.1) : 1);
/** party bulbs: colour cycling while there are thoughts, then frozen dim red */
export const bulbsLive = (t: number) => t < VW.stops;
export const youExprP = (t: number) => (t < VW.everyone ? "nervous" : t < VW.mate ? "shock" : t < VW.but ? "nervous" : t < VW.nerves ? "shock" : t < VW.then ? "nervous" : "shock");
export const jayExprP = (t: number) => (t < VW.outloud ? "smile" : t < VW.glad + 0.5 ? (Math.floor(t * 7) % 2 ? "talk" : "smile") : t < VW.stops ? "smile" : "smile_closed");
export const guestEmpty = (t: number) => t >= VW.stops;

// ======== WHAT IF GRAVITY FLIPPED FOR 10 SECONDS (grav1): a park in Leeds, 12:04 PM ========
export const PARK: V3 = [3200, 0, 0], CLOUD: V3 = [3200, 0, 3000];
export const PK = (x: number, y: number, z: number): V3 => [PARK[0] + x, PARK[1] + y, PARK[2] + z];
export const CO = (x: number, y: number, z: number): V3 => [CLOUD[0] + x, CLOUD[1] + y, CLOUD[2] + z];
export const GW = { coffee: 3.87, spill: 5.07, then: 6.78, flip: 7.26, dogs: 8.82, match: 10.48, fact: 12.24, tower: 17.5, itll: 20.08, back: 23.3, but: 24.26, land: 25.74, solid: 27.36, first: 29.49,
  foot: 30.85, way: 32.45, into: 34.38, some: 35.48, stand: 36.02, pale: 38.29, noface: 40.47, slit: 41.53, grav: 44.2, home: 45.54, idont: 47.08, ankle: 48.68, d: 49.44, ask: 52.3 };
/** height above the park once gravity flips: slow off the grass, then fast; 400 m by the clouds */
export const riseY = (t: number, delay = 0) => { const u = (t - GW.flip - delay) / (GW.land - GW.flip); return u <= 0 ? 0 : 400 * Math.min(1, u) ** 2.2; };
export const RISERS: { who: string; x: number; z: number; d: number; tilt: number }[] = [
  { who: "g1", x: -3.2, z: -4.5, d: 0.15, tilt: 0.1 }, { who: "g2", x: 2.8, z: -6.0, d: 0.35, tilt: -0.12 }, { who: "g3", x: -1.2, z: -8.5, d: 0.05, tilt: 0.08 },
  { who: "ped2", x: 4.5, z: -3.0, d: 0.25, tilt: -0.09 }, { who: "ped3", x: -5.0, z: -2.0, d: 0.45, tilt: 0.14 }, { who: "miss1", x: 1.2, z: -10.5, d: 0.2, tilt: -0.1 } ];
export const NARR_G: V3 = PK(0, 0, 0);
export const narrGPos = (t: number): V3 => PK(0, riseY(t), 0);
export const riserPos = (i: number, t: number): V3 => { const r = RISERS[i]; return PK(r.x + 0.4 * Math.sin(t + i), riseY(t, r.d) * (0.92 + 0.03 * i), r.z); };
/** on the cloud: I drop onto it at "land"; three others already there fall away when gravity flips back */
export const narrCPos = (t: number): V3 => CO(0, t < GW.land ? 4.5 * (1 - smooth((t - GW.but) / (GW.land - GW.but))) ** 1.6 : 0, 0);
export const ONCLOUD: { who: string; p: V3; tilt: number }[] = [{ who: "ped2", p: CO(-2.4, 0, -2.2), tilt: 0.1 }, { who: "g3", p: CO(2.6, 0, -3.0), tilt: -0.12 }, { who: "miss1", p: CO(-1.0, 0, -4.8), tilt: 0.08 }];
export const cloudFall = (t: number) => (t < GW.grav ? 0 : 4.9 * (t - GW.grav) ** 2);
export const CAT_FAR: V3 = CO(0.3, 0, -10.5), CAT_NEAR: V3 = CO(1.05, 0, -0.75), CAT_S = 1.5;
export const catPos = (t: number): V3 => (t < GW.idont ? CAT_FAR : CAT_NEAR);
export const catShown = (t: number) => t >= GW.some - 0.05;
export const catOpen = (t: number) => (t >= GW.slit + 0.3 && t < GW.grav ? 0.35 : t >= GW.d && t < GW.d + 1.2 ? (Math.floor(t * 7) % 2 ? 1 : 0.5) : 0);
export const youExprG = (t: number) => (t < GW.spill ? "neutral" : t < GW.itll ? "shock" : t < GW.land ? "nervous" : t < GW.first ? "shock" : t < GW.into ? "nervous" : "shock");
// ======== THE ELEVATOR BUTTON YOU MUST NEVER PRESS (lift1): a tower block lift in Birmingham, 2:13 AM ========
export const LIFT: V3 = [2800, 0, 0], TOWER: V3 = [2800, 0, 400];
export const LX = (x: number, y: number, z: number): V3 => [LIFT[0] + x, LIFT[1] + y, LIFT[2] + z];
export const TWX = (x: number, y: number, z: number): V3 => [TOWER[0] + x, TOWER[1] + y, TOWER[2] + z];
export const LW = { quiet: 4.06, nobody: 5.75, step: 7.44, below: 9.6, theres: 10.96, zero: 13.1, lit: 13.88, fact: 14.49, parts: 17.05, nobody2: 19.61, press: 20.84, twelve: 21.16, lift: 22.0, down: 22.54,
  display: 23.8, one: 24.75, zero2: 25.8, m1: 26.05, old: 26.78, stops: 29.71, jolt: 29.81, doors: 30.51, orange: 33.51, standing: 35.18, red: 37.26, bent: 38.36, his: 40.23, glow: 40.67, grin: 42.59, ears: 44.61,
  behind: 45.39, neigh: 47.49, d: 50.64, ask: 52.96 };
export const LYOU: V3 = LX(-0.2, 0, 1.55), ATT_P: V3 = LX(0, 0, -1.35), ATT_S = 1.1;
export const NEIGH: { who: string; p: V3; tilt: number }[] = [
  { who: "g1", p: LX(-0.45, 0, -2.7), tilt: 0.08 }, { who: "miss1", p: LX(0.4, 0, -3.3), tilt: -0.1 }, { who: "g2", p: LX(-0.35, 0, -4.0), tilt: 0.12 },
  { who: "ped2", p: LX(0.38, 0, -4.7), tilt: -0.07 }, { who: "g3", p: LX(-0.3, 0, -5.4), tilt: 0.1 } ];
/** doors: shut for the ride, slide open when it stops */
export const liftDoor = (t: number) => smooth((t - LW.doors) / 0.8);
export const liftDisp = (t: number) => (t < LW.zero2 ? "1" : t < LW.m1 ? "0" : "-1");
export const zeroGlow = (t: number) => (t < LW.nobody2 ? 1 : 0.55 + 0.45 * Math.abs(Math.sin(t * 5)));
export const lit12 = (t: number) => t >= LW.twelve;
export const cabFlick = (t: number) => { const n = Math.floor(t * 30);
  if (t >= LW.down && t < LW.down + 0.4) return [1, 0.2, 1, 0.1, 1, 1, 0.3, 1, 1, 1, 0.2, 1][n % 12];
  if (t >= LW.old && t < LW.stops) return [1, 1, 1, 0.25, 1, 1, 1, 1, 0.1, 1, 1, 0.4, 1, 1, 1, 1, 1, 1][n % 18];
  if (t >= LW.jolt && t < LW.jolt + 0.3) return n % 2 ? 0.15 : 1; return 1; };
export const attShown = (t: number) => t >= LW.standing - 0.04;
export const attTalk = (t: number) => t >= LW.d && t < LW.d + 0.9 && Math.floor(t * 7) % 2 === 0;
export const youExprL = (t: number) => (t < LW.zero ? "nervous" : t < LW.press ? "shock" : t < LW.down ? "nervous" : t < LW.old ? "shock" : t < LW.stops ? "nervous" : "shock");

// ======== THE THING WEARING THE DELIVERY DRIVER (door1): a terraced street in Bristol, 9:47 PM ========
export const DSTR: V3 = [3600, 0, 0];
export const DX = (x: number, y: number, z: number): V3 => [DSTR[0] + x, DSTR[1] + y, DSTR[2] + z];
export const DW = { bell: 3.67, peep: 6.44, parcel: 8.98, arms: 11.01, bend: 11.57, fact: 13.61, alive: 18.37, behind: 19.77, empty: 22.65, just: 25.11, leans: 27.51, closer: 28.11, face: 29.40,
  nose: 31.0, my: 32.76, mynose: 32.98, blinks: 33.94, speaks: 34.80, voice: 36.9, across: 37.88, two: 40.70, two2: 41.2, pen: 42.69, sig: 45.05, d: 47.40, ask: 50.59 };
export const MIM_S = 1.15;
export const NARR_D: V3 = DX(0.1, 0, -1.7), NB1: V3 = DX(-5.75, 0, 12.2), NB2: V3 = DX(-4.85, 0, 12.2);
export const mimPos = (t: number): V3 => { const u = smooth((t - DW.leans) / 0.7); return DX(0.05 - 0.02 * u, 0, 0.85 - 0.45 * u); };
export const mimFace = (t: number): "half" | "load" | "me" => (t < DW.face ? "half" : t < DW.my ? "load" : "me");
export const mimHold = (t: number): "parcel" | "screen" => (t >= DW.sig - 0.4 && t < DW.d ? "screen" : "parcel");
export const mimSide = (t: number) => t >= DW.blinks + 0.1 && t < DW.blinks + 0.5;
export const mimTalk = (t: number) => (t >= DW.speaks && t < DW.across - 0.3) || (t >= DW.d && t < DW.d + 1.5) ? Math.floor(t * 7) % 2 === 0 : false;
export const twoShown = (t: number) => t >= DW.across;
export const penOut = (t: number) => smooth((t - DW.pen - 0.2) / 1.0);
export const flapOpen = (t: number) => (t >= DW.speaks && t < DW.across) || t >= DW.pen ? 1 : 0;
export const youExprD = (t: number) => (t < DW.bell ? "neutral" : t < DW.nose ? "nervous" : "shock");
// ======== WHAT IF A SECOND MOON APPEARED (moon2): a caravan park on the cliffs at Whitby, 11:12 PM ========
export const CLIFF: V3 = [4200, 0, 0];
export const KX = (x: number, y: number, z: number): V3 => [CLIFF[0] + x, CLIFF[1] + y, CLIFF[2] + z];
export const MW = { look: 4.94, two: 7.13, newo: 7.75, round: 10.51, fact: 11.35, just: 18.34, sea: 20.78, pulls: 21.24, boats: 23.90, dog: 25.38, blink: 28.62, blinks: 29.10, lid: 29.92, back: 32.04,
  beach: 32.69, heads: 35.71, tipped: 36.65, neigh: 38.30, open: 39.92, slip: 40.80, turns: 43.58, straight: 45.46, me: 46.40, feet: 46.66, walking: 47.80, d: 48.62, ask: 51.33 };
/** sprite offsets from the camera (sky dome radius 900): the real moon and the new one */
export const MOON_D: V3 = [-330, 300, 640], EYE_D: V3 = [170, 260, 620];
export const seaZ = (t: number) => 14 + 140 * Math.min(1, Math.max(0, (t - MW.pulls) / 6)) ** 1.5;
export const eyeLid = (t: number) => { const u = t - MW.blinks; return u < 0 ? 0 : u < 0.35 ? u / 0.35 : u < 2.6 ? 1 : u < 2.95 ? 1 - (u - 2.6) / 0.35 : 0; };
export const eyeIris = (t: number) => (t < MW.newo ? 0.12 : t < MW.blink ? 0.12 + 0.2 * Math.min(1, (t - MW.newo) / 20) : 1);
/** pupil: looks down at the beach, then turns to look straight at me */
export const eyePupil = (t: number): [number, number] => { const u = smooth((t - MW.turns) / (MW.me - MW.turns)); return [-0.35 * (1 - u), 0.45 * (1 - u)]; };
export const NARR_C = (t: number): V3 => KX(0.4, 0, -3.2 + 1.4 * smooth((t - MW.feet) / 4.5));
export const narrWalkC = (t: number) => t > MW.feet && t < MW.feet + 4.5;
export const WALKERS: V3[] = [KX(-6, -30, 26), KX(-3.2, -30, 31), KX(-0.5, -30, 24), KX(2.4, -30, 29), KX(5.1, -30, 34), KX(7.8, -30, 27), KX(-8.5, -30, 33), KX(1.2, -30, 38)];
export const walkerPos = (i: number, t: number): V3 => { const w = WALKERS[i]; return [w[0], w[1], w[2] + Math.max(0, t - MW.beach + 1) * 0.55]; };
export const youExprM = (t: number) => (t < MW.two ? "neutral" : t < MW.blink ? "nervous" : t < MW.feet ? "shock" : "dazed");

// ---------------- fut1: York, the year 3026 (FUT): the square, statue at the origin on a plinth, the Minster behind (z < -38), my pod kiosk at z 16 ----------------
export const FUT: V3 = [5400, 0, 0];
export const FX = (x: number, y: number, z: number): V3 => [FUT[0] + x, FUT[1] + y, FUT[2] + z];
export const FW = { pod: 4.27, y3026: 6.67, lid: 8.41, dust: 9.87, outside: 11.98, minster: 12.62, silent: 15.2, square: 17.24, statue: 18.22, hoodie: 20.74, fact: 22.41, so: 28.65,
  plaque: 31.52, last: 32.48, then: 35.29, steps: 37.27, grey: 40.13, mouths: 41.59, kneels: 43.69, above: 45.73, grinds: 46.19, eyes: 48.74, look: 49.78, me: 50.74, d: 51.33, ask: 53.09 };
export const STATUE_S = 5, PLINTH_H = 1.4, STATUE_P = FX(0, PLINTH_H, 0), POD_P = FX(0, 0.15, 16.2);
/** me: inside the pod, step out when the lid opens, walk into the square, stop 7 m from the statue */
export const NARR_F = (t: number): V3 => { const u = smooth((t - (FW.lid + 0.8)) / 1.4), w = smooth((t - FW.outside) / 5.0); return FX(0, 0.15 * (1 - u), 16.2 - 1.6 * u - 7.6 * w); };
export const narrWalkF = (t: number) => (t > FW.lid + 0.8 && t < FW.lid + 2.2) || (t > FW.outside && t < FW.outside + 5);
export const podLid = (t: number) => smooth((t - FW.lid) / 0.9);
/** the grey people: four columns, in step, from the four streets, ending in a ring round me; they kneel */
export const FCROWD: { from: V3; to: V3 }[] = (() => { const out: { from: V3; to: V3 }[] = []; const me = NARR_F(99);
  for (let s = 0; s < 4; s++) for (let k = 0; k < 7; k++) { const a = s * Math.PI / 2 + Math.PI / 4, row = Math.floor(k / 2), col = k % 2 ? 0.7 : -0.7;
    const dx = Math.cos(a), dz = Math.sin(a), px = -dz, pz = dx, R = 4.2 + row * 1.6, ang = a + (col > 0 ? 0.18 : -0.18) / (1 + row * 0.3);
    out.push({ from: [me[0] + dx * (46 + row * 1.6) + px * col, 0, me[2] + dz * (46 + row * 1.6) + pz * col], to: [me[0] + Math.cos(ang) * R, 0, me[2] + Math.sin(ang) * R] }); } return out; })();
export const fcrowdPos = (i: number, t: number): V3 => { const c = FCROWD[i], u = Math.min(1, Math.max(0, (t - FW.then + 0.6) / (FW.kneels - FW.then - 0.4))), k = smooth((t - FW.kneels - (i % 7) * 0.07) / 0.5);
  return [c.from[0] + (c.to[0] - c.from[0]) * u, -0.85 * k, c.from[2] + (c.to[2] - c.from[2]) * u]; };
export const fcrowdWalk = (t: number) => t > FW.then - 0.6 && t < FW.kneels;
export const statueLook = (t: number) => -0.9 * smooth((t - FW.eyes) / 0.9);
export const youExprF = (t: number) => (t < FW.lid ? "dazed" : t < FW.square ? "nervous" : t < FW.then ? "shock" : "dazed");

// ---------------- shad1: my bathroom in Leeds (BATH): x -1.6..1.6, z -1.5..1.5, sink + mirror on the back wall, the shadow wall x = -1.6, the door in the front wall at x 0.6..1.4 ----------------
export const BATH: V3 = [6000, 0, 0];
export const BX = (x: number, y: number, z: number): V3 => [BATH[0] + x, BATH[1] + y, BATH[2] + z];
export const BW = { shadow: 5.36, waves: 7.49, didnt: 8.7, light: 12.76, instead: 13.7, taller: 15.86, fact: 17.5, but: 24.08, points: 27.63, finger: 29.69, dont: 32.36,
  slides: 35.0, door: 36.74, now: 38.28, from: 40.43, knock1: 41.47, knock2: 41.75, then: 42.79, name: 43.47, und: 45.96, two: 46.86, mine: 48.6, arms: 50.04, d: 51.32, ask: 53.36 };
export const NARR_B: V3 = BX(0.35, 0, -0.75);
/** the shadow on the wall: where it stands along the wall (z), its size and how dark; gone once it slides under the door */
export const shadZ = (t: number) => -0.75 + 2.3 * smooth((t - BW.slides) / 1.7);
export const shadS = (t: number) => (1 + 0.38 * smooth((t - BW.instead) / 2.0)) * (1 - 0.8 * smooth((t - BW.slides - 0.4) / 1.4));
export const shadA = (t: number) => (t > BW.door + 0.1 ? 0 : 0.55 + 0.35 * smooth((t - BW.instead) / 2.0));
export const shadWave = (t: number) => (t > BW.waves - 0.3 && t < BW.didnt + 0.3 ? 0.5 + 0.5 * Math.sin((t - BW.waves) * 9) : t > BW.points - 0.2 && t < BW.dont ? 1 : 0);
/** under the door: mine and the long one, sliding in across the floor from the hall */
export const underZ = (t: number, k: number) => 3.9 - 2.35 * smooth((t - BW.two + 0.6 - k * 0.7) / 1.8);
export const youExprB = (t: number) => (t < BW.shadow ? "neutral" : t < BW.light ? "nervous" : t < BW.name ? "shock" : "dazed");

// ---------------- ww1: Sarajevo, 28 June 1914 (SARA). The Appel Quay runs along x: river (Miljacka) for z < -3 (water y -1.2, bed -1.33),
// stone parapet z -3..-2.7, pavement to z -1, road z -1..7 (the cars drive +x at z 2), pavement z 7..9, facades at z 9.
// Franz Joseph Street opens at x 16..24 going +z; Schiller's deli on its east corner; the Latin Bridge crosses at x 16..20.
export const SARA: V3 = [7000, 0, 0];
export const SX = (x: number, y: number, z: number): V3 => [SARA[0] + x, SARA[1] + y, SARA[2] + z];
export const WW = { arch: 3.46, six: 9.1, first: 12.32, second: 14.26, throws: 14.78, bounce: 16.31, blows: 17.45, he: 19.25, swallow: 19.32, jumps: 20.62,
  luckily: 21.98, unl: 24.61, deep: 26.82, later: 27.66, nobody: 30.5, drv: 32.21, wrong: 33.13, stops: 34.21, reverse: 34.71, right: 35.63, princip: 36.33,
  two: 37.49, shot2: 37.69, then: 38.53, dom: 40.09, aus: 41.19, ser: 41.65, rus: 42.61, ger: 43.87, fra: 45.31, bri: 46.53, bel: 47.17,
  five: 47.97, war: 50.12, car: 51.35, plate: 51.9, eleven: 55.12, day: 57.03 };
const lin2 = (t: number, a: number, b: number, va: number, vb: number) => va + (vb - va) * clamp01((t - a) / (b - a));
/** the Archduke's car: x along the quay, z across, yaw (0 = facing +x) */
export const car1 = (t: number): { p: V3; yaw: number; v: number } => {
  if (t < WW.he) return { p: SX(-45 + 2.6 * t, 0, 2), yaw: 0, v: 2.6 };
  if (t < WW.later) return { p: SX(60, 0, 2), yaw: 0, v: 0 };
  if (t >= WW.car) return { p: SX(-20, 0, 2), yaw: 0, v: 0 };
  if (t < WW.drv) { const x = -24 + 3.0 * (t - WW.later); return { p: SX(x, 0, 2), yaw: 0, v: 3 }; }
  // the wrong turn: along the quay to the corner, swing into Franz Joseph Street, stop, then reverse a little
  const T0 = WW.drv, T1 = WW.wrong + 0.3, T2 = WW.stops + 0.1, T3 = WW.reverse, T4 = WW.right + 0.2;
  if (t < T1) { const x = lin2(t, T0, T1, 9, 17.2); return { p: SX(x, 0, 2), yaw: 0, v: 3 }; }
  if (t < T2) { const u = smooth((t - T1) / (T2 - T1)), a = u * Math.PI / 2; return { p: SX(17.2 + 2.6 * Math.sin(a), 0, 2 + 2.6 * (1 - Math.cos(a))), yaw: -a, v: 2 }; }
  const back = 1.2 * smooth((t - T3) / (T4 - T3));
  return { p: SX(19.8, 0, 4.6 - back), yaw: -Math.PI / 2, v: t > T3 && t < T4 ? -1 : 0 };
};
export const car2 = (t: number): { p: V3; yaw: number; hit: number } => {
  const x = t < WW.blows ? -54 + 2.6 * t : -54 + 2.6 * WW.blows + 0.8 * smooth((t - WW.blows) / 0.6);
  return { p: SX(x, 0, 2), yaw: 0, hit: clamp01((t - WW.blows) / 0.2) };
};
export const THROWER: V3 = SX(-5, 0.12, -2.25);
export const NERVOUS: V3 = SX(-9, 0.12, -2.25);
export const PRINCIP: V3 = SX(22.6, 0.12, 7.6);
/** the bomb: from the thrower's hand, off the back of the car, under the car behind */
export const bombP = (t: number): V3 | null => {
  if (t < WW.throws || t > WW.blows) return null;
  const a: V3 = [THROWER[0] + 0.3, 2.0, THROWER[2] + 0.2], c1 = car1(WW.bounce).p, b: V3 = [c1[0] - 1.5, 1.45, c1[2]], c2 = car2(WW.blows - 0.15).p, c: V3 = [c2[0] + 0.6, 0.12, c2[2]];
  const arc = (p: V3, q: V3, u: number, h: number): V3 => [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u + 4 * h * u * (1 - u), p[2] + (q[2] - p[2]) * u];
  return t < WW.bounce ? arc(a, b, (t - WW.throws) / (WW.bounce - WW.throws), 1.6) : arc(b, c, (t - WW.bounce) / (WW.blows - 0.15 - WW.bounce), 0.9);
};
/** Cabrinovic: on the pavement, then over the parapet into 13 cm of river */
export const cabP = (t: number): V3 => {
  if (t < WW.jumps) return THROWER;
  const u = clamp01((t - WW.jumps) / 0.75), a = THROWER, b: V3 = SX(-5.6, -1.33, -5.2);
  return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u + 4 * 1.3 * u * (1 - u), a[2] + (b[2] - a[2]) * u];
};
/** the dominoes on the quay, east of the corner: [flag, fall start] in chain order */
export const DOMS: [string, number][] = [["aus", WW.aus], ["ser", WW.ser], ["rus", WW.rus], ["ger", WW.ger], ["fra", WW.fra], ["bel", WW.bri + 0.1], ["gbr", WW.bel]];
export const DOM_X = (i: number) => 40 + i * 2.3;
export const domAng = (t: number, i: number) => { const t0 = DOMS[i][1]; return t < t0 ? 0 : (i === DOMS.length - 1 ? 1.5 : 1.25) * smooth((t - t0) / 0.6) ** 1.3; };
/** soldiers marching along the quay at the end of the dominoes */
export const soldierP = (t: number, i: number): V3 => { const row = Math.floor(i / 4), file = i % 4; return SX(-14 + 1.45 * (t - WW.five) - row * 1.4, 0, 0.8 + file * 1.1); };
const BEATS_OLD: [number, Place, LightName][] = ([0, VW.music, VW.everyone, VW.mouths, VW.hearing, VW.fact, VW.inhere, VW.mate, VW.outloud, VW.but, VW.dont, VW.nerves, VW.noise, VW.then,
  VW.except, VW.calm, VW.inc, VW.tall, VW.his, VW.eating, VW.jay, VW.d, VW.ask, VEND] as number[]).map((t) => [t, "party", "house"]);
const LB_T: [number, Place, LightName][] = (([0, WW.arch, WW.six, WW.first, WW.second, WW.bounce, WW.blows - 0.05, WW.he, WW.luckily, WW.unl, WW.later, WW.nobody, WW.drv, WW.reverse - 0.15, WW.princip - 0.1, WW.two, WW.then, WW.ger - 0.25, WW.five, WW.car, WW.eleven]) as number[]).map((t, i) => [t, (["sara","sara","sara","sara","sara","sara","sara","sara","sara","sara","sara","sara","sara","sara","sara","sara","dom","dom","sara","sara","sara"] as Place[])[i], "day"]);
const BEATS = LB_T; void BEATS_OLD;
const LIGHT_OF: Record<Place, LightName> = { room: "street", stairs: "stair", hall: "hall", day: "day", cab: "cab", street: "street", lobby: "lobby", flat: "house", phone: "street", phonef: "house", peep: "house", tube: "hall", train: "train", party: "house", lift: "cab", base: "house", tower: "street", park: "park", sky: "park", cloud: "cloud", dst: "street", dpeep: "street", dhall: "house", cliff: "street", beach: "street", fpod: "noon", fsq: "noon", bath: "house", sara: "day", dom: "day" };
void LIGHT_OF;
export const SHOTS: ShotDef[] = BEATS.map(([t, place, light], i) => ({ id: i + 1, a: sF(t), b: i + 1 < BEATS.length ? sF(BEATS[i + 1][0]) : TOTAL, light, place }));
export const PEEP = (id: number) => SHOTS[id - 1]?.place === "peep";
export const PHONE_T = { answer: 0, fact: 999, factEnd: 999, talk: [] as [number, number][], alert: 0, text: 0, textB: 0, buzz1: 0, buzz2: 0 };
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
const yT = (t: number): V3 => eyeOf(youT(t), 1.5);
void tE; void sE; void CUP; void ANK; void HL; void FC;
const slE = (i: number, t: number): V3 => eyeOf(sleeperPos(i, t), 1.5);
const gE = (t: number): V3 => eyeOf(guardPos(t), 1.55);
const DZ0 = DOORS_Z[0];
const nEy = (): V3 => eyeOf(youPos(0), 1.5), dEy = (): V3 => eyeOf(DBL, 1.5);
const DOORC: V3 = RM(-1.245, 1.05, -3.0), CLOCKV: V3 = RM(1.22, 0.615, -2.66), SLIP: V3 = RM(1.03, 0.03, -0.72);
const phoneCam = (f: number, f0: number, r = 0.02): Shot => zoom(off(PHONE_IN, [0.03, -0.02, 0.6]), off(PHONE_IN, [0, -0.035, 0]), 27, pushK(f, f0, 0.003), { roll: r });
const pyE = (): V3 => eyeOf(YOU_P, 1.5), pjE = (): V3 => eyeOf(JAY_P, 1.5), ptE = (): V3 => eyeOf(TALL_P, 1.97), pgE = (i: number): V3 => eyeOf(GUESTS[i].p, 1.5);
const SPK: V3 = PX(1.35, 0.95, -3.3), CORNER: V3 = PX(2.55, 1.5, -3.1);
const z1 = (n: number, s: (f: number) => Shot): Key[] => [{ f: F([0, VW.music, VW.everyone, VW.mouths, VW.hearing, VW.fact, VW.inhere, VW.mate, VW.outloud, VW.but, VW.dont, VW.nerves, VW.noise, VW.then, VW.except, VW.calm, VW.inc, VW.tall, VW.his, VW.eating, VW.jay, VW.d, VW.ask, VEND][n - 1]), s }];
const st = (n: number) => F([0, VW.music, VW.everyone, VW.mouths, VW.hearing, VW.fact, VW.inhere, VW.mate, VW.outloud, VW.but, VW.dont, VW.nerves, VW.noise, VW.then, VW.except, VW.calm, VW.inc, VW.tall, VW.his, VW.eating, VW.jay, VW.d, VW.ask, VEND][n - 1]);
void pyE; void pjE; void ptE; void pgE; void SPK; void CORNER; void z1; void st;
const LST = LB_T.map((b) => b[0]);
const l1 = (n: number, s: (f: number) => Shot): Key[] => [{ f: F(LST[n - 1]), s }];
const lt = (n: number) => F(LST[n - 1]);
void (0 as unknown as typeof LYOU); const lyE = (): V3 => eyeOf(LYOU, 1.5), atE = (): V3 => eyeOf(ATT_P, 819 * 0.00216 * ATT_S), nbE = (i: number): V3 => eyeOf(NEIGH[i].p, 1.5); void lyE; void atE; void nbE;
const gyE = (t: number): V3 => eyeOf(narrGPos(t), 1.5), cyE = (t: number): V3 => eyeOf(narrCPos(t), 1.5), caH = (t: number): V3 => eyeOf(catPos(t), 865 * 0.00216 * CAT_S);
const GCUP: V3 = PK(1.55, 0.55, 0.3);
const cnE = (t: number): V3 => eyeOf(NARR_C(t), 1.5);
/** a camera looking at a sky sprite: the sprite sits at cam + D, so aim along D */
const atSky = (pos: V3, D: V3, fov: number, k: number, roll = 0): Shot => zoom(pos, off(pos, D), fov, k, { roll });
const CAR: V3 = KX(3, 0, -7), MSLIP: V3 = KX(3.05, 0.3, -5.45);
const c1 = (t: number) => car1(t).p, ffE = (t: number): V3 => off(c1(t), [-0.9, 1.75, -0.35]);
const CAMS: Record<number, Key[]> = {
  1: l1(1, (f) => zoom(SX(-50, 5.5, -11), SX(-30, 1.2, 4), 46, pushK(f, 0, 0.0015), { roll: 0.02 })),
  2: l1(2, (f) => zoom(off(c1(T(f)), [1.8, 1.9, -4.2]), off(c1(T(f)), [-0.7, 1.45, 0]), 44, pushK(f, lt(2), 0.002), { roll: -0.02 })),
  3: l1(3, (f) => zoom(SX(-18 + 0.5 * (T(f) - WW.six), 1.9, 1.2), SX(-7, 1.4, -2.4), 40, pushK(f, lt(3), 0.002), { roll: 0.02 })),
  4: l1(4, (f) => zoom(off(eyeOf(NERVOUS), [0.4, 0.05, 1.6]), eyeOf(NERVOUS), 40, pushK(f, lt(4), 0.003), { roll: -0.02 })),
  5: l1(5, (f) => zoom(off(THROWER, [2.6, 1.3, 3.2]), off(THROWER, [0.6, 1.6, 0.6]), 50, pushK(f, lt(5), 0.002), { roll: 0.03 })),
  6: l1(6, (f) => zoom(off(c1(WW.bounce), [-4.2, 2.6, 3.4]), off(c1(WW.bounce), [-1.6, 1.0, 0]), 48, pushK(f, lt(6), 0.003), { roll: -0.02 })),
  7: l1(7, (f) => zoom(off(car2(WW.blows).p, [6, 3.0, -6.5]), off(car2(WW.blows).p, [0, 1.2, 0]), 50, pushK(f, lt(7), 0.002) * punchAt(f, F(WW.blows), 0.012, 14), { roll: 0.03 })),
  8: l1(8, (f) => zoom(off(THROWER, [1.6, 1.7, 4.6]), off(THROWER, [-0.3, 0.6, -1.6]), 52, pushK(f, lt(8), 0.002), { roll: -0.02 })),
  9: l1(9, (f) => zoom(off(cabP(WW.unl), [0.3, 1.35, 1.7]), off(cabP(WW.unl), [0, 1.35, 0]), 40, pushK(f, lt(9), 0.003), { roll: 0.02 })),
  10: l1(10, (f) => zoom(SX(-2.6, 0.9, -11.5), SX(-5.4, -0.9, -5.2), 46, pushK(f, lt(10), 0.002) * punchAt(f, F(WW.deep), 0.01, 14), { roll: -0.02 })),
  11: l1(11, (f) => zoom(off(c1(T(f)), [5.5, 2.2, 5.5]), off(c1(T(f)), [-0.5, 1.3, 0]), 44, pushK(f, lt(11), 0.0015), { roll: 0.02 })),
  12: l1(12, (f) => zoom(off(c1(T(f)), [2.6, 1.75, -1.3]), off(c1(T(f)), [0.55, 1.65, -0.35]), 38, pushK(f, lt(12), 0.003), { roll: -0.02 })),
  13: l1(13, (f) => zoom(SX(4, 10, -8), SX(18.5, 0.5, 4), 50, pushK(f, lt(13), 0.0015), { roll: 0.02 })),
  14: l1(14, (f) => zoom(SX(13.5, 1.6, 0.2), SX(21.5, 1.3, 6.4), 50, pushK(f, lt(14), 0.003), { roll: -0.02 })),
  15: l1(15, (f) => zoom(off(eyeOf(PRINCIP), [-0.9, 0.0, -1.5]), eyeOf(PRINCIP), 38, pushK(f, lt(15), 0.004), { roll: 0.02 })),
  16: l1(16, (f) => zoom(SX(15, 2.4, -6), SX(23, 9, 9), 58, pushK(f, lt(16), 0.002) * punchAt(f, F(WW.two), 0.012, 10) * punchAt(f, F(WW.shot2), 0.012, 10), { roll: 0.04 })),
  17: l1(17, (f) => zoom(SX(36 + 0.9 * (T(f) - WW.then), 2.6, -6.5), SX(DOM_X(1) + 0.9 * (T(f) - WW.then), 1.6, 2), 50, pushK(f, lt(17), 0.0015), { roll: -0.02 })),
  18: l1(18, (f) => zoom(SX(DOM_X(3) + 1.5 * (T(f) - WW.ger), 2.2, -5.5), SX(DOM_X(5) + 1.0 * (T(f) - WW.ger), 1.4, 2), 52, pushK(f, lt(18), 0.002), { roll: 0.02 })),
  19: l1(19, (f) => zoom(SX(-2, 2.4, -1.6), SX(-14, 1.4, 2), 54, pushK(f, lt(19), 0.0015), { roll: -0.03 })),
  20: l1(20, (f) => zoom(off(c1(WW.car), [-4.9, 0.85, 0.35]), off(c1(WW.car), [-2.2, 0.75, 0]), 30, pushK(f, lt(20), 0.004), { roll: 0.02 })),
  21: l1(21, (f) => zoom(off(c1(WW.car), [-5.5 - 2.5 * smooth((T(f) - WW.eleven) / 3), 1.6, 3.2]), off(c1(WW.car), [-1.2, 1.0, 0]), 44, 1, { roll: -0.02 })),
};
void nE; void cpE; void rE; void BEDD; void FRONT; void peep;

// impact kicks (seconds, gain): the knocks, the smile, the face at the lens, the door, "not me"
const KICKS: [number, number][] = [[0.3, 0.5], [WW.bounce, 0.5], [WW.blows, 1.2], [WW.jumps + 0.7, 0.6], [WW.deep, 0.5], [WW.stops, 0.5], [WW.two, 1.1], [WW.shot2, 1.1], [WW.aus, 0.5], [WW.bel + 0.5, 0.8], [WW.war, 0.7]];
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
  { f: 0, cInf: 0 }, { f: lt(2), cInf: 10, focus: () => ffE(T(lt(2))) }, { f: lt(3), cInf: 0 }, { f: lt(4), cInf: 12, focus: () => eyeOf(NERVOUS) }, { f: lt(5), cInf: 0 }, { f: lt(9), cInf: 12, focus: () => eyeOf(cabP(WW.unl)) }, { f: lt(10), cInf: 0 }, { f: lt(15), cInf: 12, focus: () => eyeOf(PRINCIP) }, { f: lt(16), cInf: 0 }, { f: lt(20), cInf: 12, focus: () => off(c1(WW.car), [-2.1, 0.8, 0]) }, { f: lt(21), cInf: 0 }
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
