// "Floor Thirteen" timeline: shots timed to the narration (floor13/voice/words.json, 30 fps), story state
// (walker, bus, elevator doors, buttons, floor display, light flicker) and the camera grammar of the bridge short:
// cuts on big jumps, smootherstep glides, every hold creeps in, impact kicks flip sign each frame and decay over 7 f.
import type { LightName } from "./lights";
export const FPS = 30;
export const TOTAL = 2090; // 69.67 s (voice 69.04 s + tail)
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

// ---------------- story state (t = seconds) ----------------
/** narrator on the street: walks along the right pavement (x = 7.5) toward -z, stops when the bus comes */
export const walkZ = (t: number) => 10 - 1.25 * (Math.min(t, 13.6) - 5.4);
export const walking = (t: number) => t < 13.6;
/** the empty bus (front bumper z), crawling along the right lane x = 2.5 toward -z */
export const BUS_X = 2.5;
export const busFront = (t: number) => 1.9 - 4.5 * (t - 13.95);
/** lobby walk toward the elevator (lobby local z) */
export const lobbyZ = (t: number) => lin([[18.5, 3.6], [20.33, -1.8]], t);
/** cab doors: 0 = shut, 1 = open */
export const doorOpen = (t: number) =>
  t < 24.74 ? 1 : t < 25.5 ? 1 - smooth((t - 24.74) / 0.76) :
  t < 39.1 ? 0 : t < 40.0 ? smooth((t - 39.1) / 0.9) :
  t < 56.6 ? 1 : 1 - 0.72 * smooth((t - 56.6) / 9.0); // "started to close": slow, 72 % shut by the end
/** button 12 lit from "pressed 12" on */
export const lit12 = (t: number) => t >= 22.34 - 0.07 || t < 5.4;
/** the 13 button: 0 = not there, rises to 1 ("slowly lit up"); the hook (flash-forward) has it appear on "13th" */
export const btn13 = (t: number) => (t < 5.4 ? smooth((t - 4.25) / 0.5) : smooth((t - 28.4) / 2.7));
/** floor display inside the cab */
export const floorAt = (t: number): string => {
  if (t < 25.5) return "L";
  if (t < 34.4) return "1";
  if (t < 35.0) return "10";
  if (t < 35.7) return "11";
  if (t < 36.8) return "12";
  return "13";
};
/** light flicker multiplier (1 = steady) for the cab / hall / street lamps */
const FLICK: [number, number, number][] = [ // [start s, duration s, depth]
  [12.95, 0.45, 0.55], [26.25, 0.5, 0.75], [30.4, 0.25, 0.4], [37.92, 0.12, -0.5], [51.0, 0.35, 0.5], [54.0, 0.6, 0.45],
];
export const flicker = (t: number) => {
  let k = 1;
  for (const [t0, d, a] of FLICK) {
    if (t < t0 || t > t0 + d) continue;
    const n = Math.floor((t - t0) * FPS);
    const on = [0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1][n % 18];
    k *= a < 0 ? 1 - a * (n < 2 ? 1 : 0) : on ? 1 : 1 - a; // negative depth = a bright pulse (the ding)
  }
  return k;
};

// ---------------- shots ----------------
export type Place = "cab" | "street" | "lobby" | "hall";
export type ShotDef = { id: number; a: number; b: number; light: LightName; place: Place };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 162, light: "cab", place: "cab" },          // hook: the panel, 13 appears
  { id: 2, a: 162, b: 219, light: "street", place: "street" },  // 2 a.m. city aerial
  { id: 3, a: 219, b: 366, light: "street", place: "street" },  // walking home
  { id: 4, a: 366, b: 412, light: "street", place: "street" },  // street lamp buzzes
  { id: 5, a: 412, b: 555, light: "street", place: "street" },  // the empty bus
  { id: 6, a: 555, b: 610, light: "lobby", place: "lobby" },    // silent lobby
  { id: 7, a: 610, b: 736, light: "cab", place: "cab" },        // steps in, presses 12
  { id: 8, a: 736, b: 800, light: "cab", place: "cab" },        // doors close, lights flicker
  { id: 9, a: 800, b: 990, light: "cab", place: "cab" },        // 13 lights up
  { id: 10, a: 990, b: 1130, light: "cab", place: "cab" },      // "I didn't press it", display climbs
  { id: 11, a: 1130, b: 1269, light: "cab", place: "hall" },    // ding, doors open
  { id: 12, a: 1269, b: 1360, light: "hall", place: "hall" },   // every door open
  { id: 13, a: 1360, b: 1515, light: "hall", place: "hall" },   // someone waving / Mrs. Okafor
  { id: 14, a: 1515, b: 1575, light: "hall", place: "hall" },   // narrator: "she moved out three years ago"
  { id: 15, a: 1575, b: 1650, light: "hall", place: "hall" },   // her smile
  { id: 16, a: 1650, b: 1745, light: "cab", place: "hall" },    // doors begin to close (POV)
  { id: 17, a: 1745, b: TOTAL, light: "hall", place: "hall" },  // the choice
];
export const XFADE: Record<number, number> = { 6: 8, 12: 6 };
/** dip to black after the hook (frames) */
export const DIP_AT = 158, DIP_LEN = 10;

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

// panel on the cab's front wall, right of the door (x .62..1.0, y .9..1.75, z = .02)
export const PANEL: V3 = H(0.8, 1.32, 0.02);
export const BTN12: V3 = H(0.88, 1.52, 0.03);
export const BTN13: V3 = H(0.8, 1.66, 0.03);
export const DISPLAY: V3 = H(0, 2.36, 0.03);

const CAMS: Record<number, Key[]> = {
  // 1 hook: panel close-up, push toward the (empty) space above 12; punch when 13 lights on "13th" (f 130)
  1: [
    { f: 0, s: (f) => zoom(H(0.5, 1.42, 1.05), [PANEL[0], 1.42, 0.03], 44, pushK(f, 0, 0.003), { roll: 0.03 }) },
    { f: 124, cut: true, s: (f) => zoom(H(0.58, 1.62, 0.5), [BTN13[0], BTN13[1], 0.03], 34, pushK(f, 124, 0.002, 0.007, 30), { roll: -0.04 }) },
  ],
  // 2 aerial: high over the street, craning down toward the walker
  2: [{ f: 158, s: (f) => { const u = glide((f - 158) / 70); return { pos: [3 - 2 * u, 26 - 9 * u, 24 - 4 * u] as V3, look: [6.5, 2 + u, walkZ(T(f)) - 8] as V3, fov: 48, roll: -0.02 }; } }],
  // 3 walking: side tracking shot from the road, then closer on "a city that never really goes dark"
  3: [
    { f: 219, s: (f) => { const z = walkZ(T(f)); return dolly([2.2, 1.5, z - 1.4], [7.5, 1.45, z - 0.6], pushK(f, 219, 0.0015), { fov: 42 }); } },
    { f: 280, dur: 34, s: (f) => { const z = walkZ(T(f)); return { pos: [3.0, 1.2, z - 7.0] as V3, look: [7.2, 3.2, z - 0.5] as V3, fov: 50, roll: 0.03 }; } },
  ],
  // 4 street lamp: low, looking up past the lamp head at the moon side of the sky
  4: [{ f: 366, s: (f) => zoom([4.2, 1.4, -10.5], [6.0, 5.6, -14.2], 40, pushK(f, 366, 0.003, 0.006, 30), { roll: 0.05 }) }],
  // 5 bus: across the road (the bus crawls right-to-left), then riding ahead of it on "no one behind the wheel"
  5: [
    { f: 412, s: (f) => zoom([-8.5, 1.5, -1.0], [BUS_X, 1.85, -1.0], 52, pushK(f, 412, 0.0015)) },
    { f: 498, cut: true, s: (f) => { const z = busFront(T(f)); return dolly([BUS_X - 1.2, 2.0, z - 4.2], [BUS_X + 0.35, 1.95, z + 0.6], pushK(f, 498, 0.002, 0.005, 30), { fov: 38, roll: -0.03 }); } },
  ],
  // 6 lobby: from beside the elevator, the walker comes toward us
  6: [{ f: 551, s: (f) => dolly(Lb(-1.6, 1.75, -4.6), Lb(0.2, 1.1, 2.0), pushK(f, 551, 0.002), { fov: 46 }) }],
  // 7 cab: from the back corner as they step in; insert of the panel on "pressed 12"
  7: [
    { f: 610, s: (f) => dolly(H(-0.55, 1.62, 2.05), H(0.1, 1.25, -0.3), pushK(f, 610, 0.0025), { fov: 52 }) },
    { f: 664, cut: true, s: (f) => zoom(H(0.5, 1.6, 0.62), [BTN12[0] - 0.04, BTN12[1] - 0.05, 0.03], 40, pushK(f, 664, 0.0025), { roll: 0.03 }) },
  ],
  // 8 POV: the doors slide shut on the lobby, then the light flickers
  8: [{ f: 736, s: (f) => dolly(H(0.05, 1.58, 1.7), H(0, 1.3, 0), pushK(f, 736, 0.002), { fov: 50 }) }],
  // 9 panel: slow creep up to the place above 12; punch on "13"
  9: [
    { f: 800, s: (f) => zoom(H(0.45, 1.3, 0.85), [BTN12[0] - 0.04, 1.58, 0.03], 42, pushK(f, 800, 0.002), { roll: -0.02 }) },
    { f: 948, dur: 18, s: (f) => zoom(H(0.6, 1.66, 0.42), [BTN13[0], BTN13[1], 0.03], 32, pushK(f, 948, 0.002, 0.008, 30), { roll: 0.04 }) },
  ],
  // 10 narrator CU ("I didn't press it"), then the floor display climbs (low POV)
  10: [
    { f: 990, s: (f) => dolly(H(0.12, 1.58, 0.35), H(-0.15, 1.58, 1.45), pushK(f, 990, 0.0035), { fov: 40 }) },
    { f: 1032, cut: true, s: (f) => zoom(H(0.0, 1.45, 1.75), [DISPLAY[0], DISPLAY[1] - 0.1, 0.03], 40, pushK(f, 1032, 0.0025), { roll: -0.03 }) },
  ],
  // 11 POV at the doors: ding, they open onto the hallway; drift forward
  11: [{ f: 1130, s: (f) => dolly(H(0.0, 1.6, 1.75), H(0, 1.45, -8), pushK(f, 1170, 0.0012), { fov: 48 }) }],
  // 12 in the hallway, low, gliding past the open doors
  12: [{ f: 1266, s: (f) => { const u = (f - 1266) / 94; return { pos: H(-0.35, 1.1 + 0.05 * u, -2.2 - 2.8 * u), look: H(0.2, 1.3, -16 - 2.8 * u), fov: 50, roll: 0.03 }; } }],
  // 13 long lens down the hallway to the waving figure; cut to her on "Mrs. Okafor"
  13: [
    { f: 1360, s: (f) => zoom(H(0.15, 1.6, -0.6), H(0, 1.35, OKAFOR_Z), 22, pushK(f, 1360, 0.002)) },
    { f: 1445, cut: true, s: (f) => dolly(H(0.35, 1.55, OKAFOR_Z + 3.4), H(0, 1.4, OKAFOR_Z), pushK(f, 1445, 0.002), { fov: 38 }) },
  ],
  // 14 narrator CU in the doorway: slow, steady push (silence)
  14: [{ f: 1515, s: (f) => dolly(H(0.2, 1.58, -1.25), H(0, 1.57, 0.45), pushK(f, 1515, 0.0035), { fov: 38, roll: -0.03 }) }],
  // 15 her smile, very close
  15: [{ f: 1575, s: (f) => dolly(H(0.12, 1.55, OKAFOR_Z + 2.3), H(0, 1.55, OKAFOR_Z), pushK(f, 1575, 0.003, 0.006, 30), { fov: 34, roll: 0.035 }) }],
  // 16 POV from inside the cab looking out: the doors creep in from both sides
  16: [{ f: 1650, s: (f) => dolly(H(0.0, 1.6, 1.6), H(0, 1.4, -10), pushK(f, 1650, 0.0018), { fov: 52 }) }],
  // 17 the choice: from the hallway, the narrator in the half-shut doorway; gentle push
  17: [{ f: 1745, s: (f) => dolly(H(-0.25, 1.35, -4.6), H(0, 1.3, 0.4), pushK(f, 1745, 0.0011), { fov: 46 }) }],
};

// impact kicks (seconds, gain): 13 lights, buzz, "13", ding
const KICKS: [number, number][] = [[4.34, 0.8], [31.78, 1.2], [37.94, 0.9], [39.16, 0.5]];
export const kickAt = (t: number) => {
  let a = 0;
  for (const [t0, g] of KICKS) {
    const n = Math.floor((t - t0) * FPS + 1e-6);
    if (n >= 0 && n < 7) a += g * (n % 2 ? -1 : 1) * (1 - n / 7) ** 1.5;
  }
  return a;
};
/** the cab hums while it climbs: a tiny vertical shiver (cartoon, not hand-held) */
const climb = (t: number) => (t > 33 && t < 37.9 ? 0.0025 * Math.sin(t * 61) : 0);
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
const narrEye = (): V3 => H(-0.15, 1.58, 1.45);
export const DOF: Dof[] = [
  { f: 0, cInf: 14 },                                  // panel CU (focus = look)
  { f: 158, cInf: 0 },                                 // aerial
  { f: 219, cInf: 10, focus: (f) => [7.5, 1.5, walkZ(T(f))] }, // walking MS
  { f: 280, dur: 34, cInf: 0 },
  { f: 366, cInf: 10, focus: () => [6.0, 5.6, -14.2] },// lamp
  { f: 412, cInf: 0 },                                 // bus side
  { f: 498, cInf: 9 },                                 // windshield
  { f: 551, cInf: 0 },                                 // lobby wide
  { f: 610, cInf: 6, focus: (f) => H(0, 1.5, Math.min(1.2, -0.8 + 2.4 * clamp01((T(f) - 20.33) / 1.0))) },
  { f: 664, cInf: 14 },                                // panel insert
  { f: 736, cInf: 4 },                                 // POV doors
  { f: 800, cInf: 14 },                                // panel
  { f: 990, cInf: 12, focus: narrEye },                // narrator CU
  { f: 1032, cInf: 8 },                                // display
  { f: 1130, cInf: 0 },                                // doors open (deep)
  { f: 1360, cInf: 6, focus: () => H(0, 1.4, OKAFOR_Z) },  // long lens to her
  { f: 1445, cInf: 12, focus: () => H(0, 1.6, OKAFOR_Z) }, // her MS
  { f: 1515, cInf: 13, focus: () => H(0, 1.58, 0.45) },    // narrator CU
  { f: 1575, cInf: 14, focus: () => H(0, 1.66, OKAFOR_Z) },// her CU
  { f: 1650, cInf: 0 },                                // POV doors closing
  { f: 1745, cInf: 7, focus: () => H(0, 1.5, 0.4) },   // choice
];
export const dofAt = (f: number) => {
  let i = 0; while (i + 1 < DOF.length && f >= DOF[i + 1].f) i++;
  const d = DOF[i], p = DOF[Math.max(0, i - 1)];
  const k = d.dur ? Math.min(1, (f - d.f) / d.dur) : 1;
  return { cInf: p.cInf + (d.cInf - p.cInf) * k, focus: d.focus };
};

/** end-card choice timing (seconds) */
export const CHOICE_A = 60.3, CHOICE_B = 62.72, COMMENT = 65.8;
