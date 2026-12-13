// "What if everyone couldn't stop farting?": the conference hall, its 416 seats, and who farts / gags / faints when.
// Self-contained (story.ts and world.ts import from here). Times in seconds of the body composition.
export type V3 = [number, number, number];
export const FLS: number[] = [0.25, 5.925, 7.026, 11.572, 14.36, 17.696, 21.744, 26.372, 28.825, 33.49, 37.576, 40.437, 43.291, 44.849, 47.506, 51.474, 55.177, 57.949, 60.13, 66.006]; // fart1/voice/starts.json
export const FLE: number[] = [4.625, 6.426, 11.122, 14.14, 17.496, 21.524, 24.972, 28.125, 33.27, 37.276, 40.217, 42.941, 44.449, 47.286, 49.552, 54.177, 57.349, 59.63, 62.634, 68.053];
export const FX = {"w": 49.672, "wend": 51.024, "m": 62.934, "mend": 64.606};
export const FW = {"him4": 12.76, "row4": 13.64, "speakers": 23.88, "threw": 38.5, "broke": 53.68, "hard": 52.52, "turned": 58.2, "climbed": 47.76, "green": 43.88, "ten": 14.5, "shook": 20.72, "long": 18.86, "thundering": 19.98, "smell": 27.46}; // fart1/voice/timeline.json
export const FVEND = 68.353;
export const FTOTAL = 2168;
const cl = (x: number) => Math.max(0, Math.min(1, x));
const sm = (x: number) => { const u = cl(x); return u * u * (3 - 2 * u); };
export const lc = (i: number, d = 0) => FLS[i - 1] + d;
/** the beats, on the words */
export const FIRST = FLE[0] + 0.08;                  // "...someone farted." [the first one] "Loud."
export const MIC = FLE[6] + 0.05;                    // "...made it louder." [through the speakers]
export const PUKE0 = FW.threw - 0.1;                 // "threw up"
export const LADYFART = FW.hard + 0.3;               // "so hard..." [the big one]
export const BRK = Math.max(FW.broke - 0.05, LADYFART + 0.45); // "...the chair broke."
export const LAST = FX.mend + 0.35;                  // "Same time tomorrow?" [the last one]
const hash = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/** the hall: origin far from the other sets; stage at -z, audience faces -z */
export const CONF: V3 = [100, 0, 0];
export const C = (x: number, y: number, z: number): V3 => [CONF[0] + x, CONF[1] + y, CONF[2] + z];
export const ROWS = 16, COLS = 13, ROW0 = -7.5, ROWD = 1.1, AISLE = 1.0, COLD = 0.72;
export const SEAT_Y = 0.46;
export type Seat = { i: number; row: number; col: number; side: -1 | 1; x: number; z: number; v: number; nose: boolean };
export const SEATS: Seat[] = [];
for (let r = 0; r < ROWS; r++) for (const side of [-1, 1] as const) for (let c = 0; c < COLS; c++) {
  const i = SEATS.length;
  SEATS.push({ i, row: r, col: c, side, x: side * (AISLE + c * COLD), z: ROW0 + r * ROWD, v: Math.floor(hash(i * 3.1) * 12), nose: hash(i * 7.7) < 0.55 });
}
export const seatAt = (row: number, side: -1 | 1, col: number) => SEATS[(row * 2 + (side > 0 ? 1 : 0)) * COLS + col];
/** named people (their seats) */
export const GARY = seatAt(0, -1, 1);          // patient zero, front row, left of the aisle
export const NEXT = seatAt(0, -1, 2);          // the man next to him
export const BEHIND = seatAt(1, -1, 1);        // the woman behind him
export const PUKER = seatAt(0, 1, 2);          // front row, right: the laptop bag
export const LADY = seatAt(2, 1, 4);           // climbs onto her chair
export const seatPos = (s: Seat): V3 => C(s.x, 0, s.z);
export const STAGE_Z = -10.6, STAGE_H = 0.9;
export const LECTERN: V3 = C(3.6, STAGE_H, -12.2);
export const PRESENTER: V3 = C(3.6, STAGE_H, -12.75);
export const SCREEN: V3 = C(-1.2, 4.6, -15.85);
export const DOORS: V3[] = [C(10.9, 0, -2.5), C(10.9, 0, 6.5)];

// ---------------- the contagion ----------------
/** when seat s starts farting */
export const onset = (s: Seat): number => {
  if (s === GARY) return FIRST;
  if (s === NEXT) return FLE[2] + 0.05;
  if (s === BEHIND) return FW.him4 + 0.05;
  const dx = Math.abs(s.x - GARY.x), dz = Math.abs(s.z - GARY.z);
  if (s.row === 0 && s.side === -1) return FW.row4 + 0.15 + 0.11 * Math.abs(s.col - 1);
  if (s.row === 0) return FW.row4 + 0.7 + 0.09 * s.col;
  return lc(5, 0.2) + 0.08 * Math.hypot(dx, dz) + 0.7 * hash(s.i * 1.9);
};
/** the quiet: nobody farts from the broken chair to Gary's line */
export const QUIET0 = () => lc(17, -0.2), QUIET1 = () => LAST;
/** the gaps between farts get shorter as the morning goes on */
const gap = (s: Seat, n: number) => (s === GARY ? 1.6 : 0.7 + 1.9 * hash(s.i * 13.3 + n * 7.9));
const FT = new Map<number, number[]>();
export const fartTimes = (s: Seat): number[] => {
  let a = FT.get(s.i); if (a) return a; a = [];
  let t = onset(s);
  for (let n = 0; t < FTOTAL / 30 + 1 && n < 200; n++) {
    if (!(t > QUIET0() && t < QUIET1()) && !(outAt(s) < t)) a.push(t);
    t += gap(s, n) * (t > lc(8) ? 0.8 : 1);
  }
  if (s === LADY) a.push(LADYFART); // the big one
  if (s === GARY) a.push(LAST);  // and the last one
  a.sort((x, y) => x - y); FT.set(s.i, a); return a;
};
/** seconds since seat s last farted (99 if never) */
export const sinceFart = (s: Seat, t: number) => { let b = 99; for (const x of fartTimes(s)) { if (x > t) break; b = t - x; } return b; };
/** every fart in the room, for the sound (seconds, seat) */
export const allFarts = () => SEATS.flatMap((s) => fartTimes(s).map((t) => [t, s.i] as [number, number])).sort((a, b) => a[0] - b[0]);

// ---------------- the smell and what it does ----------------
export const gasK = (t: number) => 0.35 * sm((t - lc(8)) / 2.5) + 0.65 * sm((t - lc(12)) / (lc(13, 1.2) - lc(12)));
/** fainting: one by one, from lc(14), rippling out from the front; Gary and the lady never faint */
export const outAt = (s: Seat): number => {
  if (s === GARY || s === LADY || s === PUKER) return 1e9;
  if (s.row === 0 && s === NEXT) return lc(14, 0.6);
  const k = hash(s.i * 5.3);
  if (k > 0.62) return 1e9; // the others hold on (green, gagging)
  return lc(14, 0.5) + 0.25 * s.row + 2.8 * hash(s.i * 2.2);
};
/** 0..1 how far over a fainted person has slumped (drives a roll and a drop) */
export const slump = (s: Seat, t: number) => sm((t - outAt(s)) / 0.45);
/** the door crush: twelve people from the right block run to the doors on line 12 */
export const RUNNERS: Seat[] = SEATS.filter((s) => s.side === 1 && s.col >= 9 && s.row >= 3 && s.row <= 10 && hash(s.i * 9.1) < 0.6).slice(0, 14);
export const runT = (s: Seat) => lc(12, 0.1 + 0.08 * RUNNERS.indexOf(s));
export const runnerPos = (s: Seat, t: number): V3 => {
  const j = RUNNERS.indexOf(s), d = DOORS[j % 2], u = sm((t - runT(s)) / 1.4);
  const tgt: V3 = [d[0] - 0.5 - 0.5 * (Math.floor(j / 2) % 3), 0, d[2] + ((j * 0.37) % 1 - 0.5) * 1.6];
  const p = seatPos(s);
  return [p[0] + (tgt[0] - p[0]) * u, 0, p[2] + (tgt[2] - p[2]) * u];
};
/** the lady: climbs onto her chair on line 15, the chair breaks on the big one */
export const ladyUp = (t: number) => sm((t - FW.climbed) / 0.8);
export const BREAK = () => BRK;
export const ladyDrop = (t: number) => { const a = t - BREAK(); return a < 0 ? 0 : Math.min(1, a / 0.35); };
/** everyone turns to Gary on line 18 */
export const stareK = (t: number) => sm((t - FW.turned + 0.15) / 0.5);
/** the slide on the big screen */
export const slideAt = (t: number) => (t < lc(9, -0.2) ? 0 : t < lc(13) ? 1 : 2);
