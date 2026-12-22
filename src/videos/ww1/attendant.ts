// THE ATTENDANT (lift1): an original painted villain on the 600x1000 card canvas, soles at y 975.
// Far too tall for the basement, so he stands hunched: shoulders up by his ears, neck bent, his cap pressed flat on the ceiling.
// A faded red lift attendant's uniform with brass buttons and gold braid, white gloves over fingers that are too long.
// His eyes are two round glowing orange discs like lit call buttons, and his grin runs right round his face to the ears, full of small teeth.
export type AttendantOpts = { tilt?: number; talk?: boolean };
const INK = "#0e0a0e";
const rg = (g: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, st: [number, string][]) => { const q = g.createRadialGradient(x, y, r0, x, y, r1); st.forEach(([o, c]) => q.addColorStop(o, c)); return q; };
const ell = (g: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); };
export const attendantFront = (g: CanvasRenderingContext2D, o: AttendantOpts) => {
  const tilt = o.tilt ?? 0, cx = 300; g.save(); g.lineJoin = "round"; g.lineCap = "round"; g.strokeStyle = INK;
  const RED = "#8e1f24", RED2 = "#6a1519", GOLD = "#d4a640";
  // legs: red trousers with a gold stripe, knees slightly bent, black shoes
  for (const s of [-1, 1]) { g.fillStyle = RED2; g.lineWidth = 5; g.beginPath(); g.moveTo(cx + s * 6, 610); g.lineTo(cx + s * 60, 610); g.quadraticCurveTo(cx + s * 66, 780, cx + s * 48, 935); g.lineTo(cx + s * 16, 935); g.quadraticCurveTo(cx + s * 22, 780, cx + s * 6, 610); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = GOLD; g.lineWidth = 5; g.beginPath(); g.moveTo(cx + s * 56, 620); g.quadraticCurveTo(cx + s * 60, 780, cx + s * 46, 928); g.stroke(); g.strokeStyle = INK;
    g.fillStyle = "#0c0b0e"; g.lineWidth = 5; ell(g, cx + s * 34, 957, 36, 15); g.fill(); g.stroke(); }
  // torso: a hunched jacket, shoulders hiked up high, double row of brass buttons, braid at the hem
  g.fillStyle = RED; g.lineWidth = 6; g.beginPath(); g.moveTo(cx - 92, 300); g.quadraticCurveTo(cx - 70, 268, cx - 30, 290); g.lineTo(cx + 30, 290); g.quadraticCurveTo(cx + 70, 268, cx + 92, 300);
  g.lineTo(cx + 76, 625); g.lineTo(cx - 76, 625); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "rgba(0,0,0,.18)"; g.beginPath(); g.moveTo(cx + 20, 300); g.lineTo(cx + 88, 305); g.lineTo(cx + 76, 625); g.lineTo(cx + 22, 625); g.closePath(); g.fill();
  g.strokeStyle = GOLD; g.lineWidth = 7; g.beginPath(); g.moveTo(cx - 74, 610); g.lineTo(cx + 74, 610); g.stroke(); g.strokeStyle = INK;
  for (const s of [-1, 1]) for (let y = 340; y < 600; y += 52) { g.fillStyle = rg(g, cx + s * 26 - 2, y - 2, 1, 9, [[0, "#fff2b0"], [0.5, GOLD], [1, "#7a5a18"]]); ell(g, cx + s * 26, y, 8, 8); g.fill(); g.lineWidth = 2; g.stroke(); }
  // epaulettes on the hiked shoulders
  for (const s of [-1, 1]) { g.fillStyle = GOLD; g.lineWidth = 3; g.beginPath(); g.moveTo(cx + s * 40, 282); g.quadraticCurveTo(cx + s * 70, 262, cx + s * 96, 294); g.lineTo(cx + s * 88, 306); g.quadraticCurveTo(cx + s * 66, 284, cx + s * 42, 296); g.closePath(); g.fill(); g.stroke(); }
  // arms hanging long, white gloves, fingers that reach past the knees
  for (const s of [-1, 1]) { g.fillStyle = RED; g.lineWidth = 6; g.beginPath(); g.moveTo(cx + s * 90, 300); g.quadraticCurveTo(cx + s * 128, 470, cx + s * 118, 620); g.lineTo(cx + s * 88, 620); g.quadraticCurveTo(cx + s * 92, 470, cx + s * 66, 330); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = GOLD; g.lineWidth = 6; g.beginPath(); g.moveTo(cx + s * 90, 604); g.lineTo(cx + s * 118, 604); g.stroke(); g.strokeStyle = INK;
    g.fillStyle = "#ecebe6"; g.lineWidth = 4; g.beginPath(); g.moveTo(cx + s * 88, 620); g.lineTo(cx + s * 120, 620); g.lineTo(cx + s * 118, 680); g.lineTo(cx + s * 90, 680); g.closePath(); g.fill(); g.stroke();
    for (let i = 0; i < 4; i++) { const fx = cx + s * (92 + i * 8); g.lineWidth = 9; g.strokeStyle = "#ecebe6"; g.beginPath(); g.moveTo(fx, 678); g.quadraticCurveTo(fx + s * 6, 760, fx + s * 2, 812 + (i === 1 || i === 2 ? 18 : 0)); g.stroke(); g.lineWidth = 2; g.strokeStyle = INK; g.stroke(); } }
  // neck bent forward: the head hangs low between the shoulders
  g.save(); g.translate(cx, 300); g.rotate((tilt * Math.PI) / 180); g.translate(-cx, -300);
  g.fillStyle = "#b8a898"; g.lineWidth = 5; g.beginPath(); g.moveTo(cx - 18, 200); g.lineTo(cx - 22, 300); g.lineTo(cx + 22, 300); g.lineTo(cx + 18, 200); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = RED; g.beginPath(); g.moveTo(cx - 34, 262); g.lineTo(cx + 34, 262); g.lineTo(cx + 30, 300); g.lineTo(cx - 30, 300); g.closePath(); g.fill(); g.stroke(); // the high collar
  const hx = cx, hy = 170, W = 74, H = 92;
  // head: wide, pale, waxy
  g.fillStyle = rg(g, hx - 20, hy - 30, 10, 140, [[0, "#e6dccb"], [0.6, "#c4b6a2"], [1, "#857664"]]); g.lineWidth = 6;
  g.beginPath(); g.moveTo(hx, hy - H); g.bezierCurveTo(hx + W + 12, hy - H, hx + W + 6, hy + 10, hx + W - 6, hy + 44); g.bezierCurveTo(hx + W - 20, hy + 84, hx + 26, hy + 96, hx, hy + 96);
  g.bezierCurveTo(hx - 26, hy + 96, hx - W + 20, hy + 84, hx - W + 6, hy + 44); g.bezierCurveTo(hx - W - 6, hy + 10, hx - W - 12, hy - H, hx, hy - H); g.closePath(); g.fill(); g.stroke();
  // ears, low and small
  for (const s of [-1, 1]) { g.fillStyle = "#c4b6a2"; g.lineWidth = 4; ell(g, hx + s * (W + 2), hy + 14, 10, 18); g.fill(); g.stroke(); }
  // eyes: round glowing orange discs with a dark ring, like lit lift call buttons
  for (const s of [-1, 1]) { const ex = hx + s * 32, ey = hy - 14;
    g.fillStyle = rg(g, ex, ey, 6, 46, [[0, "rgba(255,150,40,.55)"], [1, "rgba(255,120,30,0)"]]); ell(g, ex, ey, 46, 46); g.fill();
    g.fillStyle = "#2b2f3a"; ell(g, ex, ey, 22, 22); g.fill();
    g.fillStyle = rg(g, ex - 3, ey - 3, 1, 17, [[0, "#fff6d8"], [0.35, "#ffc040"], [1, "#ff6a10"]]); ell(g, ex, ey, 17, 17); g.fill(); }
  // the grin: one long crescent from ear to ear, packed with small teeth
  const gy = hy + 42, gw = W + 2;
  g.fillStyle = "#1a0608"; g.lineWidth = 5; g.beginPath(); g.moveTo(hx - gw, gy - 26); g.quadraticCurveTo(hx, gy + (o.talk ? 74 : 58), hx + gw, gy - 26); g.quadraticCurveTo(hx, gy + (o.talk ? 34 : 18), hx - gw, gy - 26); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#efe8d2"; g.strokeStyle = "rgba(40,20,20,.8)"; g.lineWidth = 1.5;
  for (let i = 0; i <= 22; i++) { const u = i / 22, x = hx - gw + 2 * gw * u, yTop = gy - 26 + (o.talk ? 60 : 44) * (1 - (2 * u - 1) ** 2) * 0.5, h = 6 + 8 * (1 - Math.abs(2 * u - 1));
    g.beginPath(); g.moveTo(x - 3.5, yTop); g.lineTo(x + 3.5, yTop); g.lineTo(x, yTop + h); g.closePath(); g.fill(); g.stroke(); }
  g.strokeStyle = INK;
  // cap: a flat red pillbox with a gold band, crushed and tipped by the ceiling
  g.save(); g.translate(hx + 6, hy - H + 8); g.rotate(-0.12); g.fillStyle = RED; g.lineWidth = 5;
  g.beginPath(); g.moveTo(-46, 0); g.lineTo(-40, -40); g.quadraticCurveTo(0, -50, 40, -40); g.lineTo(46, 0); g.quadraticCurveTo(0, 10, -46, 0); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = GOLD; g.fillRect(-44, -14, 88, 10); g.strokeRect(-44, -14, 88, 10); g.restore();
  g.restore(); g.restore();
};
