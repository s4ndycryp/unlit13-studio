// "Floor Thirteen" PART 5 (choice B: I called my own number) timeline: shots timed to the narration (floor13/voice/words.json, 30 fps), story state
// (walker, bus, elevator doors, buttons, floor display, light flicker) and the camera grammar of the bridge short:
// cuts on big jumps, smootherstep glides, every hold creeps in, impact kicks flip sign each frame and decay over 7 f.
import type { LightName } from "./lights";
export const FPS = 30;
export const TOTAL = 1836; // 61.2 s (floor13e/voice/voice.wav)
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
const FLICK: [number, number, number][] = [[21.5, 0.5, 0.5], [31.6, 0.4, 0.6], [46.7, 0.6, 0.7]];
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
/** Danny stands on the pavement, phone to his ear, the whole part */
export const DANNY: V3 = [7.3, PAVE_Y, -2.0];
export const runPos = (_t: number): V3 => DANNY;
export const running = (_t: number) => false;
/** cycle phase locked to the distance actually travelled (one cycle = 2 steps of `step` m), so planted feet never slide */
export const strideLock = (pos: (t: number) => V3, t0: number, t: number, step: number) => {
  let d = 0, prev = pos(t0);
  for (let s = t0 + 1 / 60; s <= t; s += 1 / 60) { const q = pos(s); d += Math.hypot(q[0] - prev[0], q[2] - prev[2]); prev = q; }
  return (d / (2 * step)) % 1;
};
/** the doorman walks out of the doorway toward Danny, slowly (12.6 .. 16.4 s, 1.6 m) */
const DM0: V3 = [9.4, PAVE_Y, 0.3], DM1: V3 = [8.5, PAVE_Y, -1.0];
export const dmPos = (t: number): V3 => { const u = clamp01((t - 12.6) / 3.8); return [DM0[0] + (DM1[0] - DM0[0]) * u, PAVE_Y, DM0[2] + (DM1[2] - DM0[2]) * u]; };
export const dmWalking = (t: number) => t > 12.6 && t < 16.4;
export const DM_STEP = 0.6;
/** his phone: 0 at the chest .. 1 at the ear (answers at 17.5) */
export const dmPhoneK = (t: number) => smooth((t - 17.5) / 0.5);
export const dmRinging = (t: number) => t < 17.4;
/** the cap comes off at 27.5: from then he is old Danny */
export const CAP_OFF = 27.5;
/** the bus (front bumper z) on the near lane x = 2.5: doors shut at 6.66..7.26, it pulls away from 8.0 */
export const BUS_X = 2.5;
export const busFront = (t: number) => (t < 8.0 ? -7.5 : -7.5 - 2.2 * (t - 8.0) * (t - 8.0));
export const busDoor = (t: number) => 1 - smooth((t - 6.5) / 0.7);
/** the building lights: floor r (1..13) switches on at LIGHT_T(r); 13 burns red at 46.7 */
export const LIGHT_T = (r: number) => (r === 13 ? 46.7 : 43.1 + (r - 1) * 0.28);
// ---------------- shots ----------------
export type Place = "cab" | "hall" | "day" | "street" | "lobby";
export type ShotDef = { id: number; a: number; b: number; light: LightName; place: Place; phone?: 1 | 2 | 3 | 4 | 9 };
const st = (id: number, a: number, b: number): ShotDef => ({ id, a, b, light: "street", place: "street" });
export const SHOTS: ShotDef[] = [
  st(1, 0, 63),       // "I called my own number": Danny CU, phone at his ear
  st(2, 63, 147),     // "...the phone in the doorman's pocket started ringing": the doorman in the doorway
  st(3, 147, 228),    // "The bus doors hissed shut.": the bus, 3/4 front
  st(4, 228, 372),    // Mrs. Okafor waving from the window; the bus pulls away, gone
  st(5, 372, 462),    // "The doorman walked toward me. Slowly.": side two-shot
  st(6, 462, 519),    // "His phone still ringing.": the ringing phone in his hand
  st(7, 519, 597),    // "Then he answered.": he lifts it to his ear
  st(8, 597, 675),    // "in my ear, and in the street, at the same time": Danny CU
  st(9, 675, 789),    // "Don't be scared, Danny...": the doorman, phone at his ear
  st(10, 789, 825),   // "He took off his cap.": hand to the cap
  st(11, 825, 930),   // the reveal: his face (old Danny)
  st(12, 930, 1029),  // "...the face was mine. Three years older.": two-shot, both faces
  st(13, 1029, 1209), // "I went up to thirteen too... for you."
  st(14, 1209, 1428), // the building lights switch on floor by floor up to 13
  st(15, 1428, 1476), // his smile
  st(16, 1476, TOTAL), // the choice
];
export const PHONE_T = { buzz1: 0, banner1: 0, open1: 0, msg1: 0, buzz2: 0, msg2: 0, msg3: 0, banner3: 0, knew: 0, me1: 0, me2: 0, me3: 0, typing4: 0, msg4: 0 };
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
/** eyes: Danny, the doorman (where he is at time t) */
const dEye = (): V3 => [DANNY[0], 1.66, DANNY[2]];
const mEye = (t: number): V3 => { const p = dmPos(t); return [p[0], 1.6, p[2]]; };
/** a point `d` m from the doorman toward Danny (and `side` m to Danny's right of that line), at height y */
const fromDanny = (t: number, d: number, y: number, side = 0): V3 => {
  const p = dmPos(t), dx = DANNY[0] - p[0], dz = DANNY[2] - p[2], L = Math.hypot(dx, dz);
  return [p[0] + (dx / L) * d - (dz / L) * side, y, p[2] + (dz / L) * d + (dx / L) * side];
};
const fromDoor = (d: number, y: number, side = 0): V3 => { // a point d m from Danny toward the doorman
  const p = dmPos(99), dx = p[0] - DANNY[0], dz = p[2] - DANNY[2], L = Math.hypot(dx, dz);
  return [DANNY[0] + (dx / L) * d - (dz / L) * side, y, DANNY[2] + (dz / L) * d + (dx / L) * side];
};
const OKA = (t: number): V3 => [BUS_X + 1.3, 2.12, busFront(t) + 9.4];
const mid = (): V3 => { const p = dmPos(99); return [(p[0] + DANNY[0]) / 2, 1.55, (p[2] + DANNY[2]) / 2]; };

const CAMS: Record<number, Key[]> = {
  1: [{ f: 0, s: (f) => dolly([6.1, 1.66, -4.0], dEye(), pushK(f, 0, 0.004, 0.012, 16), { fov: 36, roll: -0.05 }) }],
  2: [{ f: 63, s: (f) => dolly(fromDanny(T(f), 1.10, 1.5, -1.87), [9.4, 1.35, 0.3], pushK(f, 63, 0.003) * punchAt(f, 130, 0.012), { fov: 40, roll: 0.04 }) }],
  3: [{ f: 147, s: (f) => zoom([8.6, 1.5, -16.5], [BUS_X + 0.4, 1.8, -3.5], 44, pushK(f, 147, 0.0018) * punchAt(f, 216, 0.008), { roll: 0.02 }) }],
  4: [
    { f: 228, s: (f) => zoom([7.6, 1.8, 0.2], OKA(T(f)), 50, pushK(f, 228, 0.003), { roll: -0.03 }) },
    { f: 300, cut: true, s: (f) => zoom([7.9, 1.75, 0.6], [2.6, 1.9, -34], 30, pushK(f, 300, 0.002), { roll: 0.02 }) },
  ],
  5: [{ f: 372, s: (f) => dolly([3.4, 1.45, -1.5], [8.2, 1.15, -1.2], pushK(f, 372, 0.0015), { fov: 48, roll: -0.02 }) }],
  6: [{ f: 462, s: (f) => { const t = T(f), p = dmPos(t), e = fromDanny(t, 0.8, 1.2, -1.5); return dolly(e, [p[0], 1.12, p[2]], pushK(f, 462, 0.004), { fov: 30, roll: 0.05 }); } }],
  7: [{ f: 519, s: (f) => dolly(fromDanny(T(f), 1.20, 1.5, -2.21), mEye(T(f)), pushK(f, 519, 0.003) * punchAt(f, 545, 0.006), { fov: 38, roll: -0.03 }) }],
  8: [{ f: 597, s: (f) => dolly(fromDoor(0.99, 1.66, 1.87), dEye(), pushK(f, 597, 0.003) * punchAt(f, 652, 0.014, 18), { fov: 38, roll: 0.05 }) }],
  9: [{ f: 675, s: (f) => dolly(fromDanny(99, 1.15, 1.6, -1.95), mEye(99), pushK(f, 675, 0.0025) * punchAt(f, 709, 0.008), { fov: 38, roll: -0.04 }) }],
  10: [{ f: 789, s: (f) => dolly(fromDanny(99, 1.20, 1.5, -2.21), [mEye(99)[0], 1.45, mEye(99)[2]], pushK(f, 789, 0.004), { fov: 40, roll: 0.03 }) }],
  11: [{ f: 825, s: (f) => dolly(fromDanny(99, 1.15, 1.6, -1.95), mEye(99), pushK(f, 825, 0.0035) * punchAt(f, 860, 0.006) * punchAt(f, 900, 0.008), { fov: 36, roll: -0.02 }) }],
  12: [{ f: 930, s: (f) => zoom([3.6, 1.6, -1.5], mid(), 40, pushK(f, 930, 0.0015) * punchAt(f, 947, 0.014, 20), { roll: 0.03 }) }],
  13: [
    { f: 1029, s: (f) => dolly(fromDanny(99, 1.10, 1.6, -1.87), mEye(99), pushK(f, 1029, 0.003), { fov: 36, roll: 0.04 }) },
    { f: 1107, cut: true, s: (f) => dolly(fromDoor(0.99, 1.66, 1.87), dEye(), pushK(f, 1107, 0.004), { fov: 36, roll: -0.05 }) },
    { f: 1146, cut: true, s: (f) => dolly(fromDanny(99, 0.90, 1.6, -1.53), mEye(99), pushK(f, 1146, 0.004) * punchAt(f, 1174, 0.012, 22), { fov: 34, roll: 0.06 }) },
  ],
  14: [
    { f: 1209, s: (f) => zoom([-1.5, 1.0, 11.0], [8.6, 3.2, -0.8], 50, pushK(f, 1209, 0.0008), { roll: 0 }) },
    { f: 1290, dur: 110, s: () => ({ pos: [-1.5, 1.0, 11.0], look: [9.5, 28, -1.5], fov: 64, roll: 0.02 }) },
  ],
  15: [{ f: 1428, s: (f) => dolly(fromDanny(99, 1.00, 1.6, -1.70), mEye(99), pushK(f, 1428, 0.005, 0.01, 14), { fov: 36, roll: -0.06 }) }],
  16: [
    { f: 1476, s: (f) => zoom([3.2, 1.3, 3.8], [8.0, 2.4, -1.2], 50, pushK(f, 1476, 0.0015), { roll: -0.02 }) },
    { f: 1515, cut: true, s: (f) => dolly([6.6, 1.55, -3.4], [9.8, 1.4, 0.0], pushK(f, 1515, 0.003), { fov: 40, roll: 0.03 }) },
    { f: 1590, cut: true, s: (f) => zoom([6.2, 1.7, -3.2], [1.5, 1.6, -60], 34, pushK(f, 1590, 0.0025), { roll: -0.02 }) },
    { f: 1665, cut: true, s: (f) => zoom([4.0, 1.5, -7.0], [9.95, 43.1, -1.0], 26, pushK(f, 1665, 0.0025), { roll: -0.04 }) }, // the red 13
    { f: 1740, cut: true, s: (f) => zoom([-3.5, 1.2, 8.0], [8.6, 6.0, -1.0], 54, pushK(f, 1740, 0.0012), { roll: 0.01 }) },
  ],
};

// impact kicks (seconds, gain)
const KICKS: [number, number][] = [[4.4, 0.6], [7.26, 0.5], [21.8, 0.8], [31.64, 1.0], [39.22, 0.8], [46.7, 1.2], [50.68, 0.4], [53.08, 0.4]];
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
const dmF = (f: number) => mEye(T(f));
export const DOF: Dof[] = [
  { f: 0, cInf: 13, focus: dEye }, { f: 63, cInf: 11, focus: () => [9.4, 1.5, 0.3] as V3 }, { f: 147, cInf: 4 }, { f: 228, cInf: 9, focus: (f) => OKA(T(f)) },
  { f: 300, cInf: 3 }, { f: 372, cInf: 5, focus: () => [8.4, 1.3, -1.0] as V3 }, { f: 462, cInf: 14, focus: (f) => { const p = dmPos(T(f)); return [p[0], 1.1, p[2]] as V3; } },
  { f: 519, cInf: 11, focus: dmF }, { f: 597, cInf: 13, focus: dEye }, { f: 675, cInf: 12, focus: dmF }, { f: 789, cInf: 11, focus: dmF },
  { f: 825, cInf: 14, focus: dmF }, { f: 930, cInf: 7, focus: mid }, { f: 1029, cInf: 13, focus: dmF }, { f: 1107, cInf: 13, focus: dEye }, { f: 1146, cInf: 15, focus: dmF },
  { f: 1209, cInf: 0 }, { f: 1428, cInf: 14, focus: dmF }, { f: 1476, cInf: 0 }, { f: 1515, cInf: 8, focus: () => [9.5, 1.4, 0] as V3 }, { f: 1590, cInf: 0 },
  { f: 1665, cInf: 0 }, { f: 1740, cInf: 0 },
];
export const dofAt = (f: number) => {
  let i = 0; while (i + 1 < DOF.length && f >= DOF[i + 1].f) i++;
  const d = DOF[i], p = DOF[Math.max(0, i - 1)];
  const k = d.dur ? Math.min(1, (f - d.f) / d.dur) : 1;
  return { cInf: p.cInf + (d.cInf - p.cInf) * k, focus: d.focus };
};
/** the blackout before the red 13 */
export const darkAt = (t: number) => (t > 46.55 && t < 46.7 ? 0.7 : 0);
/** end-card choice timing (seconds) */
export const CHOICE_A = 50.68, CHOICE_B = 53.08, COMMENT = 56.24;
