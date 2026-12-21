// THE FROST ONE (What if the sun went out?): an original painted villain on the 600x1000 card canvas, soles at y 975.
// Far too tall and thin, skin the blue-white of old ice, crusted with frost spikes and icicles, arms hanging past
// its knees, black eyes with pinprick pupils and a grin that runs almost ear to ear. It hid from the light.
export type FrostOpts = { tilt?: number; talk?: number; look?: number };
const INK = "#0a0c14";
const rg = (g: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, st: [number, string][]) => { const q = g.createRadialGradient(x, y, r0, x, y, r1); st.forEach(([o, c]) => q.addColorStop(o, c)); return q; };
const ell = (g: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); };
const spikes = (g: CanvasRenderingContext2D, pts: [number, number, number, number][]) => { // [x, y, len, angle]
  for (const [x, y, l, a] of pts) { g.beginPath(); g.moveTo(x - 7 * Math.cos(a + 1.57), y - 7 * Math.sin(a + 1.57)); g.lineTo(x + l * Math.cos(a), y + l * Math.sin(a)); g.lineTo(x + 7 * Math.cos(a + 1.57), y + 7 * Math.sin(a + 1.57)); g.closePath(); g.fill(); g.stroke(); } };
const SKIN = (g: CanvasRenderingContext2D, y0: number, y1: number) => { const q = g.createLinearGradient(220, y0, 380, y1); q.addColorStop(0, "#f2f7fc"); q.addColorStop(0.5, "#c9d7e6"); q.addColorStop(1, "#8fa3bc"); return q; };
export const frostFront = (g: CanvasRenderingContext2D, o: FrostOpts) => {
  const tilt = o.tilt ?? 0, talk = o.talk ?? 0, look = o.look ?? 0, cx = 300;
  g.save(); g.lineJoin = "round"; g.lineCap = "round"; g.strokeStyle = INK;
  // a cold glow around it
  g.fillStyle = rg(g, cx, 420, 40, 420, [[0, "rgba(190,220,255,.28)"], [1, "rgba(190,220,255,0)"]]); g.fillRect(0, 0, 600, 1000);
  // legs: long, thin, knees too high
  for (const s of [-1, 1]) { g.fillStyle = SKIN(g, 560, 960); g.lineWidth = 6; g.beginPath(); g.moveTo(cx + s * 8, 560); g.lineTo(cx + s * 44, 560); g.lineTo(cx + s * 50, 700); g.lineTo(cx + s * 36, 945); g.lineTo(cx + s * 18, 945); g.lineTo(cx + s * 22, 700); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#a9bbd0"; ell(g, cx + s * 34, 960, 34, 12); g.fill(); g.stroke(); }
  // torso: narrow, ribs showing through ice
  g.fillStyle = SKIN(g, 230, 580); g.lineWidth = 6; g.beginPath(); g.moveTo(cx - 62, 240); g.quadraticCurveTo(cx, 226, cx + 62, 240); g.lineTo(cx + 46, 580); g.lineTo(cx - 46, 580); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = "rgba(60,80,110,.45)"; g.lineWidth = 3; for (let i = 0; i < 5; i++) { const y = 300 + i * 34; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 8, y); g.quadraticCurveTo(cx + s * 40, y - 8, cx + s * 50, y + 10); g.stroke(); } } g.strokeStyle = INK;
  // arms: hanging past the knees, long fingers tipped with icicles
  for (const s of [-1, 1]) { g.fillStyle = SKIN(g, 240, 760); g.lineWidth = 6; g.beginPath(); g.moveTo(cx + s * 58, 244); g.quadraticCurveTo(cx + s * 108, 450, cx + s * 100, 720); g.lineTo(cx + s * 82, 720); g.quadraticCurveTo(cx + s * 84, 460, cx + s * 44, 280); g.closePath(); g.fill(); g.stroke();
    for (let i = 0; i < 4; i++) { const fx = cx + s * (80 + i * 7); g.beginPath(); g.moveTo(fx, 716); g.quadraticCurveTo(fx + s * 4, 790, fx + s * 2, 830 + (i === 1 || i === 2 ? 18 : 0)); g.lineWidth = 9; g.strokeStyle = INK; g.stroke(); g.lineWidth = 5; g.strokeStyle = "#c9d7e6"; g.stroke(); }
    g.strokeStyle = INK; }
  // frost crust: white spikes on shoulders, hips and forearms, specks everywhere
  g.fillStyle = "#f4faff"; g.lineWidth = 3;
  spikes(g, [[cx - 60, 244, 46, -2.2], [cx - 40, 236, 38, -1.9], [cx + 60, 244, 46, -0.95], [cx + 40, 236, 38, -1.25], [cx - 100, 520, 30, 3.0], [cx + 100, 520, 30, 0.1], [cx - 46, 570, 26, 2.6], [cx + 46, 570, 26, 0.5], [cx - 48, 760, 24, 3.1], [cx + 48, 760, 24, 0]]);
  g.fillStyle = "rgba(245,252,255,.85)"; for (let i = 0; i < 90; i++) { const x = cx - 110 + ((i * 53) % 220), y = 240 + ((i * 97) % 720); ell(g, x, y, 2 + (i % 3), 1.6); g.fill(); }
  // neck + head, tilted about the neck
  g.save(); g.translate(cx, 240); g.rotate((tilt * Math.PI) / 180); g.translate(-cx, -240);
  g.fillStyle = SKIN(g, 150, 250); g.lineWidth = 5; g.beginPath(); g.moveTo(cx - 14, 150); g.lineTo(cx - 18, 244); g.lineTo(cx + 18, 244); g.lineTo(cx + 14, 150); g.closePath(); g.fill(); g.stroke();
  const hx = cx, hy = 84, W = 64, H = 112;
  g.fillStyle = rg(g, hx - 18, hy - 40, 10, 150, [[0, "#ffffff"], [0.5, "#d3e0ee"], [1, "#7f95b2"]]); g.lineWidth = 6;
  g.beginPath(); g.moveTo(hx, hy - H); g.bezierCurveTo(hx + W + 8, hy - H, hx + W, hy + 20, hx + W - 10, hy + 58); g.bezierCurveTo(hx + W - 22, hy + 92, hx + 18, hy + 100, hx, hy + 100);
  g.bezierCurveTo(hx - 18, hy + 100, hx - W + 22, hy + 92, hx - W + 10, hy + 58); g.bezierCurveTo(hx - W, hy + 20, hx - W - 8, hy - H, hx, hy - H); g.closePath(); g.fill(); g.stroke();
  // frost crown: spikes growing out of the skull
  g.fillStyle = "#f4faff"; g.lineWidth = 3; spikes(g, [[hx - 40, hy - 80, 40, -2.0], [hx - 14, hy - 104, 50, -1.7], [hx + 16, hy - 104, 46, -1.4], [hx + 42, hy - 78, 38, -1.1]]);
  // cracks in the ice skin
  g.strokeStyle = "rgba(50,70,100,.55)"; g.lineWidth = 2.5; g.beginPath(); g.moveTo(hx + 30, hy - 70); g.lineTo(hx + 18, hy - 38); g.lineTo(hx + 34, hy - 20); g.moveTo(hx - 36, hy + 40); g.lineTo(hx - 22, hy + 52); g.stroke(); g.strokeStyle = INK;
  // eyes: black, too far apart, pinprick pupils
  for (const s of [-1, 1]) { const ex = hx + s * 32, ey = hy + 2; g.fillStyle = rg(g, ex, ey, 2, 26, [[0, "#000"], [0.75, "#03040a"], [1, "rgba(40,60,90,0)"]]); ell(g, ex, ey, 22, 24); g.fill();
    g.fillStyle = "#f2f8ff"; ell(g, ex + look * 9, ey - 3, 2.6, 2.6); g.fill(); }
  // the grin: lipless, nearly ear to ear, thin teeth; opens to talk
  const my = hy + 60, mw = 54, op = 6 + 70 * talk;
  g.fillStyle = "#0b0d16"; g.beginPath(); g.moveTo(hx - mw, my - 12); g.quadraticCurveTo(hx, my + 14 + op, hx + mw, my - 12); g.quadraticCurveTo(hx, my + 4, hx - mw, my - 12); g.fill(); g.lineWidth = 4; g.stroke();
  g.fillStyle = "#eef4fa"; for (let i = -5; i <= 5; i++) { const x = hx + i * 9; g.fillRect(x - 2.5, my - 2 - Math.abs(i) * 1.6, 5, 7 + talk * 3); }
  // icicles hanging from the jaw
  g.fillStyle = "#e8f3ff"; g.lineWidth = 2.5; for (const [x, l] of [[-34, 22], [-12, 30], [14, 26], [36, 18]] as const) { g.beginPath(); g.moveTo(hx + x - 5, hy + 94); g.lineTo(hx + x, hy + 94 + l); g.lineTo(hx + x + 5, hy + 94); g.closePath(); g.fill(); g.stroke(); }
  g.restore(); g.restore();
};
