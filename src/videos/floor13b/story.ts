// "Floor Thirteen" PART 2 (choice B) timeline: shots timed to the narration (floor13/voice/words.json, 30 fps), story state
// (walker, bus, elevator doors, buttons, floor display, light flicker) and the camera grammar of the bridge short:
// cuts on big jumps, smootherstep glides, every hold creeps in, impact kicks flip sign each frame and decay over 7 f.
import type { LightName } from "./lights";
export const FPS = 30;
export const TOTAL = 1864; // 62.1 s (voice + tail)
/** the 60 s cut: 361 new frames inserted at 1212 (40.4 s); everything after shifts by SH seconds */
export const INS_F = 1212, INS = 361, SH = INS / 30;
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

// ---------------- story state (t = seconds; voice: floor13b/voice/voice.wav) ----------------
/** cab doors: part one ended 72 % shut; they slam on "first mistake", open again on the daylight lobby after the ding */
export const doorOpen = (t: number) =>
  t < 0.2 ? 0.28 : t < 2.35 ? 0.28 * (1 - smooth((t - 0.2) / 2.15)) : t < 19.55 ? 0 : t < 20.45 ? smooth((t - 19.55) / 0.9) : 1;
/** the lobby button cracks on "cracked" */
export const crackL = (t: number) => t >= 5.0;
/** light flicker multiplier (1 = steady) */
const FLICK: [number, number, number][] = [ // [start s, duration s, depth]; negative depth = a bright pulse
  [8.05, 0.3, 0.5], [9.37, 0.3, 0.6], [10.7, 0.45, 0.75], [18.6, 0.14, -0.6], [48.25, 0.35, 0.5], [49.45, 0.3, 0.65], [51.33, 0.14, -0.6],
];
export const flicker = (t: number) => {
  let k = 1;
  for (const [t0, d, a] of FLICK) {
    if (t < t0 || t > t0 + d) continue;
    const n = Math.floor((t - t0) * FPS);
    const on = [0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1][n % 18];
    k *= a < 0 ? 1 - a * (n < 2 ? 1 : 0) : on ? 1 : 1 - a;
  }
  // the silence before the ding: the cab light dies
  if (t > 17.45 && t < 18.6) k *= 0.08 + 0.92 * (1 - smooth((t - 17.45) / 0.35));
  return k;
};
/** display brightness pulse on each spoken "thirteen" and the ding */
export const dispPulse = (t: number) => {
  let p = 1;
  for (const t0 of [8.09, 9.41, 10.75, 16.75, 18.61]) if (t >= t0 && t < t0 + 0.35) p = 1.9 - 0.9 * ((t - t0) / 0.35);
  return p;
};
/** the hand: slams L, then jabs 12, 6, 1 (target = panel pixel, u = 0 away .. 1 pressed) */
export const JABS: { f: number; px: [number, number] }[] = [
  { f: 117, px: [256, 930] }, { f: 400, px: [342, 240] }, { f: 420, px: [342, 585] }, { f: 440, px: [170, 815] },
];
export const handAt = (f: number) => {
  for (let i = JABS.length - 1; i >= 0; i--) {
    const j = JABS[i];
    if (f >= j.f - 7) {
      const into = clamp01((f - (j.f - 7)) / 7), out = i + 1 < JABS.length ? clamp01((f - (JABS[i + 1].f - 12)) / 5) : 0;
      return { px: j.px, u: into * (1 - out) };
    }
  }
  return null;
};

// ---------------- shots ----------------
export type Place = "cab" | "hall" | "day";
export type ShotDef = { id: number; a: number; b: number; light: LightName; place: Place };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 75, light: "cab", place: "hall" },      // hook: the doors slam on her
  { id: 2, a: 75, b: 190, light: "cab", place: "cab" },     // slams L, it cracks
  { id: 3, a: 190, b: 340, light: "cab", place: "cab" },    // display: 13, 13, 13 (punch-in jump cuts)
  { id: 4, a: 340, b: 395, light: "cab", place: "cab" },    // narrator CU, panicking
  { id: 5, a: 395, b: 455, light: "cab", place: "cab" },    // jabs 12, 6, 1
  { id: 6, a: 455, b: 520, light: "cab", place: "cab" },    // only 13 is lit
  { id: 7, a: 520, b: 560, light: "cab", place: "cab" },    // silence, dark ... ding
  { id: 8, a: 560, b: 692, light: "day", place: "day" },    // doors open on daylight, the doorman
  { id: 9, a: 692, b: 800, light: "day", place: "day" },    // the doorman MS
  { id: 10, a: 800, b: 1035, light: "day", place: "day" },  // his stare, his line
  { id: 11, a: 1035, b: 1062, light: "day", place: "day" }, // narrator reaction
  { id: 12, a: 1062, b: 1212, light: "day", place: "day" }, // mailbox insert
  { id: 13, a: 1212, b: 1360, light: "day", place: "day" }, // NEW: the doors behind him, still open, waiting
  { id: 14, a: 1360, b: 1445, light: "day", place: "day" }, // NEW: the screen above them says 13
  { id: 15, a: 1445, b: 1505, light: "day", place: "day" }, // NEW: the empty cab, the lights stutter
  { id: 16, a: 1505, b: 1573, light: "day", place: "day" }, // NEW: his face as she calls his name
  { id: 17, a: 1573, b: TOTAL, light: "day", place: "day" },// the choice
];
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
/** where people stand */
export const NARR_CU: V3 = H(-0.15, 0, 1.45);
export const DOORMAN: V3 = H(0.35, 0, -1.7);
export const DOORMAN_FG: V3 = H(0.5, 0, -1.55);
/** the mailbox wall (z -2.6, 6 x 3.2 m, centre y 1.6); box 1212 */
export const MB1212: V3 = H(0.855, 1.98, -2.58);
/** lobby-side floor display above the doors */
export const LOBDISP: V3 = H(0, 2.38, -0.112);
const dwEye = (): V3 => H(0, 1.58, 0.45);
const nEye = (): V3 => H(-0.15, 1.58, 1.45), dEye = (): V3 => H(0.35, 1.42, -1.7);
const disp = (fov: number) => (f: number) => zoom(H(0, 1.45, 1.75), [DISPLAY[0], DISPLAY[1] - 0.02, 0.03], fov, pushK(f, 190, 0.0025), { roll: -0.03 });

const CAMS: Record<number, Key[]> = {
  // 1 hook POV from inside the cab: the gap closes on her; punch as they slam on "mistake"
  1: [{ f: 0, s: (f) => zoom(H(0.0, 1.6, 2.1), H(0, 1.4, -10), 52, pushK(f, 0, 0.002, 0.006, 40)) }],
  // 2 the L button; cut tight on "cracked"
  2: [
    { f: 75, s: (f) => zoom(H(0.5, 1.2, 0.85), [BTNL[0], BTNL[1] + 0.05, 0.03], 40, pushK(f, 75, 0.003), { roll: 0.03 }) },
    { f: 150, cut: true, s: (f) => zoom(H(0.68, 1.12, 0.36), [BTNL[0], BTNL[1], 0.03], 28, pushK(f, 150, 0.002, 0.008, 25), { roll: -0.04 }) },
  ],
  // 3 the display, closer on every "thirteen" (punch-in jump cuts)
  3: [
    { f: 190, s: disp(38) }, { f: 241, cut: true, s: disp(28) }, { f: 281, cut: true, s: disp(19) }, { f: 321, cut: true, s: disp(12) },
  ],
  // 4 narrator CU, fast creep
  4: [{ f: 340, s: (f) => dolly(H(0.12, 1.58, 0.35), nEye(), pushK(f, 340, 0.004), { fov: 40, roll: 0.04 }) }],
  // 5 the panel while the hand jabs
  5: [{ f: 395, s: (f) => zoom(H(0.52, 1.3, 0.95), [PANEL[0], 1.3, 0.03], 40, pushK(f, 395, 0.0025), { roll: -0.02 }) }],
  // 6 only 13 glows: creep in, punch on "thirteen"
  6: [{ f: 455, s: (f) => zoom(H(0.62, 1.62, 0.45), [BTN13[0], BTN13[1], 0.03], 32, pushK(f, 455, 0.003, 0.009, 25) * (f >= 500 ? pushK(f, 500, 0, 0.01, 18) : 1), { roll: 0.04 }) }],
  // 7 silence in the dark: a very slow push on his face
  7: [{ f: 520, s: (f) => dolly(H(0.1, 1.6, 0.45), nEye(), pushK(f, 520, 0.0025), { fov: 36 }) }],
  // 8 POV from the back of the cab: the doors open on daylight and a stranger
  8: [{ f: 560, s: (f) => zoom(H(0.0, 1.6, 2.12), H(0.1, 1.45, -2.5), 60, pushK(f, 560, 0.0012) * (f >= 655 ? pushK(f, 655, 0, 0.004, 25) : 1)) }],
  // 9 the doorman MS from the doorway
  9: [{ f: 692, s: (f) => dolly(H(-0.15, 1.55, -0.15), H(0.35, 1.4, -1.7), pushK(f, 692, 0.002), { fov: 40, roll: -0.02 }) }],
  // 10 his stare, then his line (punch on "Sir")
  10: [{ f: 800, s: (f) => dolly(H(0.22, 1.5, 0.05), dEye(), pushK(f, 800, 0.0015) * (f >= 880 ? pushK(f, 880, 0, 0.004, 30) : 1), { fov: 40, roll: 0.03 }) }],
  // 11 narrator reaction
  11: [{ f: 1035, s: (f) => dolly(H(0.12, 1.58, 0.4), nEye(), pushK(f, 1035, 0.005), { fov: 36, roll: -0.04 }) }],
  // 12 mailbox insert: glide onto 1212 on "my name", push on "painted", punch on "Okafor's"
  12: [
    { f: 1062, s: (f) => zoom(H(-0.2, 1.7, -0.9), [MB1212[0] - 0.9, 1.75, -2.58], 42, pushK(f, 1062, 0.0015), { roll: 0.02 }) },
    { f: 1080, dur: 30, s: (f) => zoom(H(0.78, 1.95, -0.95), MB1212, 36, pushK(f, 1080, 0.0012) * (f >= 1137 ? pushK(f, 1137, 0, 0.003, 30) : 1) * (f >= 1178 ? pushK(f, 1178, 0, 0.006, 18) : 1), { roll: -0.02 }) },
  ],
  // 13 the choice: from the lobby, the doorman's shoulder in the foreground, the narrator in the doorway
  // 13 NEW: low from the lobby, him in the open doorway, the lit cab behind; punch on "Waiting"
  13: [{ f: 1212, s: (f) => dolly(H(-0.3, 1.15, -2.7), H(0, 1.4, 0.6), pushK(f, 1212, 0.0016) * (f >= 1329 ? pushK(f, 1329, 0, 0.006, 25) : 1), { fov: 60, roll: 0.035 }) }],
  // 14 NEW: tilt up from his head to the display above the doors; punch on "thirteen"
  14: [
    { f: 1360, s: (f) => zoom(H(0.2, 1.5, -1.6), H(0, 2.0, -0.1), 40, pushK(f, 1360, 0.0015), { roll: -0.03 }) },
    { f: 1380, dur: 28, s: (f) => zoom(H(0.2, 1.5, -1.6), LOBDISP, 20, pushK(f, 1380, 0.0015) * (f >= 1414 ? pushK(f, 1414, 0, 0.01, 18) : 1), { roll: -0.03 }) },
  ],
  // 15 NEW: his POV back into the empty cab, slow push while the light stutters
  15: [{ f: 1445, s: (f) => dolly(H(0.3, 1.45, -0.15), H(-0.45, 1.25, 2.0), pushK(f, 1445, 0.003) * (f >= 1484 ? pushK(f, 1484, 0, 0.008, 20) : 1), { fov: 50, roll: -0.05 }) }],
  // 16 NEW: his face from the lobby, punch on "name"
  16: [{ f: 1505, s: (f) => dolly(H(0.12, 1.56, -1.35), dwEye(), pushK(f, 1505, 0.004) * (f >= 1540 ? pushK(f, 1540, 0, 0.009, 20) : 1), { fov: 36, roll: 0.04 }) }],
  // 17 the choice: from the lobby, the doorman's shoulder in the foreground, the narrator in the doorway
  17: [{ f: 1573, s: (f) => dolly(H(0.3, 1.38, -2.35), H(-0.05, 1.3, 0.5), pushK(f, 1573, 0.0011), { fov: 44 }) }],
};

// impact kicks (seconds, gain)
const KICKS: [number, number][] = [
  [2.35, 1.0], [3.9, 1.1], [8.09, 0.6], [9.41, 0.8], [10.75, 1.0], [13.33, 0.5], [14.01, 0.5], [14.65, 0.5], [16.75, 0.9], [18.61, 1.1], [39.35, 0.8], [44.38, 0.5], [47.2, 0.6], [51.35, 1.0],
];
export const kickAt = (t: number) => {
  let a = 0;
  for (const [t0, g] of KICKS) {
    const n = Math.floor((t - t0) * FPS + 1e-6);
    if (n >= 0 && n < 7) a += g * (n % 2 ? -1 : 1) * (1 - n / 7) ** 1.5;
  }
  return a;
};
/** the cab shudders on the way "down" (stronger than part one's climb) */
const climb = (t: number) => (t > 6.2 && t < 17.4 ? 0.004 * Math.sin(t * 57) + 0.002 * Math.sin(t * 131) : 0);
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
  { f: 0, cInf: 0 },                                   // POV doors (deep)
  { f: 75, cInf: 14 }, { f: 190, cInf: 10 },           // panel, display
  { f: 340, cInf: 13, focus: nEye },                   // narrator CU
  { f: 395, cInf: 12 }, { f: 455, cInf: 15 },          // panel, 13
  { f: 520, cInf: 13, focus: nEye },                   // dark CU
  { f: 560, cInf: 4, focus: dEye },                    // POV doors open
  { f: 692, cInf: 10, focus: dEye }, { f: 800, cInf: 13, focus: dEye },
  { f: 1035, cInf: 13, focus: nEye },
  { f: 1062, cInf: 12 },                               // mailboxes (focus = look)
  { f: 1212, cInf: 9, focus: dwEye }, { f: 1360, cInf: 12 },  // doorway, display (focus = look)
  { f: 1445, cInf: 6 }, { f: 1505, cInf: 13, focus: dwEye },  // empty cab, his CU
  { f: 1573, cInf: 8, focus: () => H(-0.05, 1.55, 0.45) },
];
export const dofAt = (f: number) => {
  let i = 0; while (i + 1 < DOF.length && f >= DOF[i + 1].f) i++;
  const d = DOF[i], p = DOF[Math.max(0, i - 1)];
  const k = d.dur ? Math.min(1, (f - d.f) / d.dur) : 1;
  return { cInf: p.cInf + (d.cInf - p.cInf) * k, focus: d.focus };
};
/** end-card choice timing (seconds) */
/** the silence before the ding: screen darkness 0..1 */
export const darkAt = (t: number) => (t > 17.4 && t < 18.62 ? 0.82 * smooth((t - 17.4) / 0.3) : t > 48.15 && t < 50.17 ? 0.5 * smooth((t - 48.15) / 0.6) : 0);
export const CHOICE_A = 41.83 + SH, CHOICE_B = 44.29 + SH, COMMENT = 46.81 + SH;
