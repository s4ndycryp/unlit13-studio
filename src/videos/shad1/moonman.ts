// THE MOON WEARER (What if the Moon disappeared): an original painted villain on the 600x1000 card canvas, soles at y 975.
// Impossibly tall and thin, black wet skin hung with kelp, arms past its knees; its head is the Moon itself,
// pale, round and cratered, worn like a mask, with two ragged eye holes punched through and something dark behind them.
export type MoonOpts = { tilt?: number; talk?: boolean };
const INK = "#07060a";
const rg = (g: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, st: [number, string][]) => { const q = g.createRadialGradient(x, y, r0, x, y, r1); st.forEach(([o, c]) => q.addColorStop(o, c)); return q; };
const ell = (g: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); };
const kelp = (g: CanvasRenderingContext2D, x: number, y: number, L: number, s: number) => {
  g.strokeStyle = "rgba(38,58,40,.9)"; g.lineWidth = 7; g.beginPath(); g.moveTo(x, y);
  for (let i = 1; i <= 6; i++) g.lineTo(x + Math.sin(i * 1.7 + s) * 9, y + (L * i) / 6); g.stroke();
};
export const moonFront = (g: CanvasRenderingContext2D, o: MoonOpts) => {
  const tilt = o.tilt ?? 0, cx = 300; g.save(); g.lineJoin = "round"; g.lineCap = "round"; g.strokeStyle = INK;
  // legs: two black stilts, knees too high, long splayed feet
  for (const s of [-1, 1]) { g.fillStyle = "#121117"; g.lineWidth = 5; g.beginPath(); g.moveTo(cx + s * 8, 560); g.lineTo(cx + s * 34, 560); g.lineTo(cx + s * 44, 740); g.lineTo(cx + s * 30, 950); g.lineTo(cx + s * 16, 950); g.lineTo(cx + s * 24, 740); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(cx + s * 14, 950); g.lineTo(cx + s * 70, 968); g.lineTo(cx + s * 66, 976); g.lineTo(cx + s * 12, 972); g.closePath(); g.fill(); g.stroke(); }
  // torso: a narrow rib cage under wet black skin
  g.fillStyle = rg(g, cx - 10, 380, 10, 200, [[0, "#26252e"], [1, "#09080c"]]); g.lineWidth = 6;
  g.beginPath(); g.moveTo(cx - 44, 250); g.lineTo(cx + 44, 250); g.quadraticCurveTo(cx + 58, 420, cx + 36, 570); g.lineTo(cx - 36, 570); g.quadraticCurveTo(cx - 58, 420, cx - 44, 250); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = "rgba(120,130,150,.35)"; g.lineWidth = 3; for (let y = 300; y < 470; y += 28) { g.beginPath(); g.moveTo(cx - 34, y); g.quadraticCurveTo(cx, y + 12, cx + 34, y); g.stroke(); } // ribs, wet highlights
  for (let i = 0; i < 7; i++) kelp(g, cx - 40 + i * 13, 250 + (i % 3) * 30, 140 + (i * 37) % 120, i);
  // arms: hanging to the shins, long thin fingers
  g.strokeStyle = INK; g.lineWidth = 6;
  for (const s of [-1, 1]) { g.fillStyle = "#121117"; g.beginPath(); g.moveTo(cx + s * 42, 256); g.quadraticCurveTo(cx + s * 92, 420, cx + s * 98, 760); g.lineTo(cx + s * 80, 760); g.quadraticCurveTo(cx + s * 72, 430, cx + s * 34, 290); g.closePath(); g.fill(); g.stroke();
    kelp(g, cx + s * 70, 330, 160, s * 3);
    for (let i = 0; i < 4; i++) { const fx = cx + s * (80 + i * 6); g.beginPath(); g.moveTo(fx, 758); g.quadraticCurveTo(fx + s * 4, 820, fx + s * 2, 880 + (i === 1 || i === 2 ? 18 : 0)); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); g.lineWidth = 4; g.strokeStyle = "#24232b"; g.stroke(); }
    g.strokeStyle = INK; }
  // the head: the Moon, worn as a face
  g.save(); g.translate(cx, 250); g.rotate((tilt * Math.PI) / 180); g.translate(-cx, -250);
  g.fillStyle = "#0c0b10"; g.beginPath(); g.moveTo(cx - 20, 150); g.lineTo(cx - 24, 256); g.lineTo(cx + 24, 256); g.lineTo(cx + 20, 150); g.closePath(); g.fill(); g.stroke(); // neck
  const hx = cx, hy = 128, R = 122;
  g.fillStyle = rg(g, hx, hy, R * 0.9, R * 1.5, [[0, "rgba(220,230,255,.35)"], [1, "rgba(220,230,255,0)"]]); ell(g, hx, hy, R * 1.5, R * 1.5); g.fill(); // cold glow
  g.fillStyle = rg(g, hx - 40, hy - 46, 12, R * 1.15, [[0, "#fbfaf2"], [0.55, "#dcdbd0"], [1, "#9c9b92"]]); g.lineWidth = 6; ell(g, hx, hy, R, R); g.fill(); g.stroke();
  g.save(); ell(g, hx, hy, R, R); g.clip();
  // maria (the dark seas) and craters with lit rims
  g.fillStyle = "rgba(120,120,116,.45)"; for (const [x, y, rx, ry] of [[-50, -50, 44, 30], [30, -64, 30, 22], [-20, 40, 50, 22], [60, 20, 26, 36]]) { ell(g, hx + x, hy + y, rx, ry); g.fill(); }
  for (const [x, y, r] of [[-82, -10, 14], [48, -20, 10], [10, -95, 8], [-58, 78, 11], [74, 70, 13], [-6, 92, 7], [88, -50, 7], [-100, 40, 6]]) {
    g.fillStyle = "rgba(90,88,84,.6)"; ell(g, hx + x, hy + y, r, r); g.fill(); g.strokeStyle = "rgba(255,255,250,.6)"; g.lineWidth = 2; g.beginPath(); g.arc(hx + x + 1, hy + y + 1, r, 0.2, 2.6); g.stroke(); }
  g.restore();
  // eye holes punched through the moon: ragged, black, with a wet glint deep inside
  for (const s of [-1, 1]) { const ex = hx + s * 42, ey = hy - 8; g.fillStyle = "#000";
    g.beginPath(); for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2, r = (k % 2 ? 20 : 26) + ((k * 7) % 5); g.lineTo(ex + Math.cos(a) * r, ey + Math.sin(a) * r * 1.15); } g.closePath(); g.fill();
    g.strokeStyle = "rgba(60,55,50,.8)"; g.lineWidth = 3; g.stroke(); g.fillStyle = "#e9eef6"; ell(g, ex + s * 4, ey - 2, 3, 3); g.fill(); }
  // a crack across the lower moon that opens like a mouth
  const my = hy + 62, mh = o.talk ? 26 : 6;
  g.fillStyle = "#000"; g.strokeStyle = "rgba(40,38,34,.9)"; g.lineWidth = 3;
  g.beginPath(); g.moveTo(hx - 62, my - 6); for (let i = 1; i <= 8; i++) g.lineTo(hx - 62 + i * 15.5, my - 6 + (i % 2 ? 7 : -3)); for (let i = 8; i >= 0; i--) g.lineTo(hx - 62 + i * 15.5, my + mh * Math.sin((i / 8) * Math.PI) + (i % 2 ? 4 : -2)); g.closePath(); g.fill(); g.stroke();
  if (o.talk) { g.fillStyle = "#d8d6c8"; for (let i = 1; i < 8; i++) { g.beginPath(); g.moveTo(hx - 62 + i * 15.5 - 4, my - 2); g.lineTo(hx - 62 + i * 15.5, my + 9); g.lineTo(hx - 62 + i * 15.5 + 4, my - 2); g.fill(); } } // needle teeth
  g.restore(); g.restore();
};
