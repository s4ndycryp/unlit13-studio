// "Floor Thirteen" PART 6 (choice B: I ran) timeline: shots timed to the narration (floor13/voice/words.json, 30 fps), story state
// (walker, bus, elevator doors, buttons, floor display, light flicker) and the camera grammar of the bridge short:
// cuts on big jumps, smootherstep glides, every hold creeps in, impact kicks flip sign each frame and decay over 7 f.
import type { LightName } from "./lights";
export const FPS = 30;
export const TOTAL = 1683; // hide2/voice/starts.json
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

// ======== HIDE AND SEEK, part 2 (A: run for the door). Line starts (s): hide2/voice/starts.json ========
export const LS = [0.25, 5.377, 7.595, 12.462, 16.75, 20.111, 22.815, 26.649, 30.582, 33.015, 34.675, 37.324, 40.054, 43.458, 48.551]; // hide2/voice/starts.json
export const VEND = 51.799;
const lc = (i: number, d = 0) => LS[i - 1] + d;
export const FLAT: V3 = [800, 0, 0];
const FL = (x: number, y: number, z: number): V3 => [FLAT[0] + x, FLAT[1] + y, FLAT[2] + z];
export type Kid = "narr" | "maya" | "leo" | "jay" | "sam" | "thing";
/** where part 1 left them */
export const LINE: Record<Kid, V3> = { narr: FL(0.35, 0, -3.2), maya: FL(-0.3, 0, -3.5), leo: FL(0.45, 0, -2.6), jay: FL(-0.4, 0, -2.4), sam: FL(0.1, 0, -3.85), thing: FL(-0.02, 0, -4.9) };
/** huddled at the front door */
const DOOR: Record<Kid, V3> = { narr: FL(0.55, 0, -1.25), maya: FL(-0.55, 0, -1.5), leo: FL(0.62, 0, -0.8), jay: FL(-0.45, 0, -0.42), sam: FL(-0.78, 0, -2.0), thing: LINE.thing };
/** at the door, beside each other (lines 7-15) */
const NARR_D: V3 = FL(0.22, 0, -0.55), MAYA_D: V3 = FL(-0.22, 0, -0.72), JAY_B: V3 = FL(-0.62, 0, -0.42);
const ORD: Record<Kid, number> = { narr: 0, maya: 1, leo: 2, jay: 3, sam: 4, thing: 5 };
const lerp3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const RUN0 = 0.35;
export const kidPos = (k: Kid, t: number): V3 => {
  if (k === "thing") return LINE.thing;
  const o = ORD[k];
  let p = lerp3(LINE[k], DOOR[k], smooth((t - RUN0 - 0.12 * o) / 1.4));
  if (k === "jay") p = lerp3(p, JAY_B, smooth((t - lc(5, -0.6)) / 0.9));
  if (k === "narr") p = lerp3(p, NARR_D, smooth((t - lc(7)) / 0.6));
  if (k === "maya") p = lerp3(p, MAYA_D, smooth((t - lc(7, 0.5)) / 0.9));
  return p;
};
export const kidWalking = (k: Kid, t: number) => k !== "thing" && ((t > RUN0 + 0.12 * ORD[k] && t < RUN0 + 1.4 + 0.12 * ORD[k]) || (k === "jay" && t > lc(5, -0.6) && t < lc(5, 0.3)) || (k === "narr" && t > lc(7) && t < lc(7, 0.6)) || (k === "maya" && t > lc(7, 0.5) && t < lc(7, 1.4)));
export const kidHidden = (_k: Kid, _t: number) => false;
/** the thing: at the end of the hall, counting... then gone */
export const thingShown = (t: number) => t < lc(12, 0.9);
export const thingTilt = (t: number) => 0.5 + 0.08 * Math.sin(t * 1.7);
export const thingExpr = (_t: number) => "voidgrin" as "blank" | "void" | "voidgrin";
export const thingScale = (_t: number) => 1.28;
/** the hammer (seconds): three spoken taps, then steady hammering until "The hammering stopped." */
export let TAPS: number[] = [];
export const BANGS: number[] = [];
export let SMILE = 0, CRACK = 0;
const setBeats = (spoken: number[], stop: number, bangs: number[], smile: number) => {
  TAPS = [...spoken]; for (let x = spoken[2] + 0.62; x < stop; x += 0.58 + 0.05 * Math.sin(x * 7)) TAPS.push(x);
  BANGS.length = 0; BANGS.push(...bangs); SMILE = smile; CRACK = smile + 1.0;
};
setBeats([lc(5, 1.65), lc(5, 2.09), lc(5, 2.67)], lc(8, 0.38), [lc(7, 0.14), lc(7, 0.49), lc(7, 0.84)], lc(14, 3.5));
/** seconds since the last hit at or before t (for shakes and dust) */
export const sinceTap = (t: number) => { let d = 99; for (const x of TAPS) if (x <= t) d = t - x; return d; };
export const sinceBang = (t: number) => { let d = 99; for (const x of BANGS) if (x <= t) d = t - x; return d; };
/** Maya: scared... then the slow turn, the smile, the crack */
export const mayaTilt = (t: number) => -0.32 * smooth((t - lc(14, 1.8)) / 1.6);
export const mayaExpr = (t: number) => (t < SMILE ? "nervous" : t < CRACK ? "creep" : "voidgrin") as "nervous" | "creep" | "voidgrin";
export const kidExpr = (k: Kid, t: number) => {
  if (k === "maya") return mayaExpr(t);
  if (k === "narr" && t >= lc(7) && t < lc(7, 3.0)) return "shock" as const;
  return (t < lc(4, 1.5) ? "nervous" : t < lc(10) ? "shock" : "shock") as "nervous" | "shock";
};
/** no torches now: just moonlight and the light under the door */
export const torchK = (_t: number) => 0;
export const houseK = (_t: number) => 0.5;
/** the lantern outside: flares and gutters with every swing */
export const lanternK = (t: number) => (t < lc(5, 1.0) ? 0.35 : t < lc(8, 0.2) ? 0.8 - 0.6 * Math.exp(-sinceTap(t) * 6) * (sinceTap(t) < 0.5 ? 1 : 0) : 0.55);
export const doorShake = (t: number): number => { const a = sinceTap(t), b = sinceBang(t); return (a < 0.2 ? 0.006 * Math.sin(a * 140) * (1 - a / 0.2) : 0) + (b < 0.25 ? 0.012 * Math.sin(b * 110) * (1 - b / 0.25) : 0) + (t > lc(4, 1.6) && t < lc(4, 3.4) ? 0.004 * Math.sin(t * 90) : 0); };
export const PHONE_ST: V3 = [0, -50, 0], PHONE_FL: V3 = [0, -50, 0];
export const phoneState = (_t: number): [string, number] => ["off", 0];
// ---------------- shots ----------------
export type Place = "cab" | "hall" | "day" | "street" | "lobby" | "stairs" | "flat" | "phone" | "phonef";
export type ShotDef = { id: number; a: number; b: number; light: LightName; place: Place; phone?: 1 | 2 | 3 | 4 | 9 };
const sF = (t: number) => Math.round(t * FPS);
const BEATS: [number, Place][] = [
  [0, "flat"], [lc(1, 2.4), "flat"],                                   // 1-2 we ran (toward the lens) / narr running
  [lc(2), "flat"], [lc(3), "flat"],                                    // 3-4 down the hall: it's counting / CU three... four... five
  [lc(4), "flat"], [lc(4, 1.7), "flat"],                               // 5-6 Jay at the handle / the boarded door rattles
  [lc(5), "flat"], [lc(6), "flat"],                                    // 7-8 tap tap tap (light under the door) / narr: someone is nailing it shut
  [lc(7), "flat"], [lc(8), "flat"],                                    // 9-10 he bangs on the door / the keyhole
  [lc(9, 0.9), "flat"], [lc(10), "flat"], [lc(11), "flat"],            // 11-13 narr listening / "Maya's voice" / Maya right next to me
  [lc(12), "flat"], [lc(14), "flat"], [CRACK - 0.05, "flat"],          // 14-16 the empty hall / Maya turns... smiles / her face splits
  [lc(15), "flat"], [lc(15, 2.6), "flat"],                             // 17-18 narr: window or upstairs / end hold on her
];
const LIGHT_OF: Record<Place, LightName> = { stairs: "stair", hall: "hall", day: "day", cab: "cab", street: "street", lobby: "lobby", flat: "house", phone: "street", phonef: "house" };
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
// HIDE AND SEEK eyes + anchors
const kE = (k: Kid, t: number, h = 1.2): V3 => eyeOf(kidPos(k, t), h);
export let WIN3: V3 = [0, 0, 0]; export const setWin3 = (_z: number) => {};
const thE = (_t: number): V3 => eyeOf(LINE.thing, 1.2 * 1.28);
const KEYH: V3 = FL(-0.3, 1.0, 0.03), GAP: V3 = FL(0.0, 0.08, 0.03);
const CAMS: Record<number, Key[]> = {
  // 1-2 we ran: kids charge straight at the lens (at the door); the thing far behind them
  1: [{ f: 0, s: (f) => dolly(FL(0.02, 1.5, -0.05), FL(0.0, 0.95, -3.0), pushK(f, 0, -0.003), { fov: 56, roll: 0.04 }) }],
  2: [{ f: F(lc(1, 2.4)), s: (f) => dolly(FL(0.45, 1.5, -5.45), FL(0.05, 1.0, -1.5), pushK(f, F(lc(1, 2.4)), 0.003), { fov: 46, roll: -0.05 }) }],
  // 3-4 it kept counting: over the kids' heads down the hall / CU on it
  3: [{ f: F(lc(2)), s: (f) => dolly(FL(0.2, 1.62, -0.35), off(thE(T(f)), [0, -0.3, 0]), pushK(f, F(lc(2)), 0.004), { fov: 36, roll: 0.03 }) }],
  4: [{ f: F(lc(3)), s: (f) => dolly(FL(0.05, 1.25, -2.4), off(thE(T(f)), [0, -0.15, 0]), pushK(f, F(lc(3)), 0.005), { fov: 46, roll: -0.05 }) }],
  // 5-6 Jay pulls the handle / the door won't move
  5: [{ f: F(lc(4)), s: (f) => dolly(off(kE("jay", T(f)), [0.25, 1.0, -1.5]), off(kE("jay", T(f)), [0.15, -0.25, 0]), pushK(f, F(lc(4)), 0.004), { fov: 46, roll: 0.03 }) }],
  6: [{ f: F(lc(4, 1.7)), s: (f) => dolly(FL(0.1, 2.0, -2.3), FL(-0.3, 0.9, -0.3), pushK(f, F(lc(4, 1.7)), 0.004) * punchAt(f, F(lc(4, 2.6)), 0.012, 10), { fov: 48, roll: -0.04 }) }],
  // 7 tap. tap. tap.: low on the light under the door, dust falling
  7: [{ f: F(lc(5)), s: (f) => dolly(FL(0.1, 0.45, -1.05), GAP, pushK(f, F(lc(5)), 0.005), { fov: 46, roll: 0.03 }) }],
  8: [{ f: F(lc(6)), s: (f) => dolly(off(kE("narr", T(f)), [-0.2, 0.05, -1.9]), off(kE("narr", T(f)), [0, -0.2, 0]), pushK(f, F(lc(6)), 0.005), { fov: 46, roll: -0.04 }) }],
  // 9 he bangs on the door
  9: [{ f: F(lc(7)), s: (f) => dolly(FL(-0.1, 1.25, -2.6), FL(0.15, 1.0, -0.45), pushK(f, F(lc(7)), 0.004), { fov: 46, roll: 0.05 }) }],
  // 10 the keyhole (a whisper comes through it)
  10: [{ f: F(lc(8)), s: (f) => dolly(FL(-0.26, 1.0, -0.62), KEYH, pushK(f, F(lc(8)), 0.006), { fov: 40, roll: -0.03 }) }],
  11: [{ f: F(lc(9, 0.9)), s: (f) => dolly(FL(0.3, 1.2, -2.4), off(kE("narr", T(f)), [0, -0.18, 0]), pushK(f, F(lc(9, 0.9)), 0.005), { fov: 42, roll: 0.04 }) }],
  12: [{ f: F(lc(10)), s: (f) => dolly(FL(0.2, 1.2, -2.2), off(kE("narr", T(f)), [0, -0.18, 0]), pushK(f, F(lc(10)), 0.007) * punchAt(f, F(lc(10, 0.34)), 0.02, 12), { fov: 40, roll: -0.05 }) }],
  // 13 two-shot: Maya right beside him
  13: [{ f: F(lc(11)), s: (f) => dolly(FL(0.0, 1.2, -2.6), FL(0.0, 0.98, -0.65), pushK(f, F(lc(11)), 0.004), { fov: 46, roll: 0.03 }) }],
  // 14 the counting stopped: the hall is empty
  14: [{ f: F(lc(12)), s: (f) => dolly(FL(0.0, 1.6, -1.0), FL(0.0, 1.1, -4.9), pushK(f, F(lc(12)), 0.004), { fov: 44, roll: -0.03 }) }],
  // 15-16 Maya slowly turns... smiles / splits open
  15: [{ f: F(lc(14)), s: (f) => dolly(off(kE("maya", T(f)), [-0.1, 0.05, -1.9]), off(kE("maya", T(f)), [0, -0.16, 0]), pushK(f, F(lc(14)), 0.004) * punchAt(f, F(SMILE), 0.015, 12), { fov: 44, roll: 0.04 }) }],
  16: [{ f: F(CRACK - 0.05), s: (f) => dolly(off(kE("maya", T(f)), [0.2, 0.1, -1.6]), off(kE("maya", T(f)), [0, -0.12, 0]), pushK(f, F(CRACK), 0.005) * punchAt(f, F(CRACK), 0.02, 14), { fov: 46, roll: -0.06 }) }],
  17: [{ f: F(lc(15)), s: (f) => dolly(off(kE("narr", T(f)), [0.05, 0.05, -1.9]), off(kE("narr", T(f)), [0, -0.18, 0]), pushK(f, F(lc(15)), 0.005), { fov: 44, roll: 0.05 }) }],
  18: [{ f: F(lc(15, 2.6)), s: (f) => dolly(off(kE("maya", T(f)), [-0.05, 0.15, -2.3]), off(kE("maya", T(f)), [0, -0.12, 0]), pushK(f, F(lc(15, 2.6)), 0.002), { fov: 46, roll: -0.04 }) }],
};
const H8_ = H8; void H8_; void S8; void oEye; void cEye; void sEye; void CLOCK; void NAMEP; void DOOR13; void y12; void y13; void DOOR10;

// impact kicks (seconds, gain)
const KICKS: [number, number][] = [[RUN0, 0.5], [RUN0 + 1.76, 0.7], [lc(3), 0.5], [lc(4, 2.6), 0.5], ...TAPS.map((x, i): [number, number] => [x, i < 3 ? 0.55 : 0.22]), ...BANGS.map((x): [number, number] => [x, 0.9]), [lc(10, 0.34), 0.7], [SMILE, 0.9], [CRACK, 1.6]];
FLICK.push([CRACK, 0.45, 0.5], [lc(10, 0.34), 0.2, 0.3]);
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
  { f: 0, cInf: 5, focus: (f) => kE("narr", T(f)) }, { f: F(lc(1, 2.4)), cInf: 10, focus: (f) => kE("narr", T(f)) },
  { f: F(lc(2)), cInf: 6, focus: (f) => thE(T(f)) }, { f: F(lc(3)), cInf: 11, focus: (f) => thE(T(f)) },
  { f: F(lc(4)), cInf: 6, focus: (f) => kE("jay", T(f)) }, { f: F(lc(4, 1.7)), cInf: 9, focus: () => FL(-0.15, 1.0, 0.03) },
  { f: F(lc(5)), cInf: 12, focus: () => GAP }, { f: F(lc(6)), cInf: 10, focus: (f) => kE("narr", T(f)) },
  { f: F(lc(7)), cInf: 8, focus: (f) => kE("narr", T(f)) }, { f: F(lc(8)), cInf: 13, focus: () => KEYH },
  { f: F(lc(9, 0.9)), cInf: 11, focus: (f) => kE("narr", T(f)) }, { f: F(lc(11)), cInf: 7, focus: (f) => kE("maya", T(f)) },
  { f: F(lc(12)), cInf: 3, focus: () => FL(0, 1.0, -3.0) }, { f: F(lc(14)), cInf: 11, focus: (f) => kE("maya", T(f)) },
  { f: F(lc(15)), cInf: 11, focus: (f) => kE("narr", T(f)) }, { f: F(lc(15, 2.6)), cInf: 11, focus: (f) => kE("maya", T(f)) },
];
export const dofAt = (f: number) => {
  let i = 0; while (i + 1 < DOF.length && f >= DOF[i + 1].f) i++;
  const d = DOF[i], p = DOF[Math.max(0, i - 1)];
  const k = d.dur ? Math.min(1, (f - d.f) / d.dur) : 1;
  return { cInf: p.cInf + (d.cInf - p.cInf) * k, focus: d.focus };
};
export const darkAt = (_t: number) => 0;
export const CHOICE_A = 1e6, CHOICE_B = 1e6, COMMENT = 1e6, TEASER = 1e6;
