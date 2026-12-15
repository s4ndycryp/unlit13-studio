// THE NEIGHBOUR (The Neighbour Who Never Blinks): an original painted villain on the 600x1000 card canvas, soles at y 975.
// A gaunt man in a grey cardigan buttoned wrong, combed-over hair, grey skin. Eyes far too big and wide open, the whites
// going red the longer he stares, pinprick pupils, no lids to speak of. A grin that is too wide and never moves his eyes.
export type NbOpts = { tilt?: number; talk?: number; look?: number; red?: number; press?: number };
const INK = "#0d0a0c";
const rg = (g: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, st: [number, string][]) => { const q = g.createRadialGradient(x, y, r0, x, y, r1); st.forEach(([o, c]) => q.addColorStop(o, c)); return q; };
const ell = (g: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); };
export const neighbourFront = (g: CanvasRenderingContext2D, o: NbOpts) => {
  const tilt = o.tilt ?? 0, talk = o.talk ?? 0, look = o.look ?? 0, red = o.red ?? 0, press = o.press ?? 0, cx = 300;
  g.save(); g.lineJoin = "round"; g.lineCap = "round"; g.strokeStyle = INK;
  // legs: dark trousers, too long, slippers
  for (const s of [-1, 1]) { g.fillStyle = "#2b2a30"; g.lineWidth = 6; g.beginPath(); g.moveTo(cx + s * 6, 600); g.lineTo(cx + s * 52, 600); g.lineTo(cx + s * 46, 945); g.lineTo(cx + s * 16, 945); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#5b4a3c"; ell(g, cx + s * 32, 958, 36, 14); g.fill(); g.stroke(); }
  // cardigan body: narrow shoulders, buttoned one hole off, a white shirt collar
  const cg = g.createLinearGradient(220, 250, 380, 640); cg.addColorStop(0, "#8b8a86"); cg.addColorStop(1, "#4f4e4c");
  g.fillStyle = cg; g.lineWidth = 6; g.beginPath(); g.moveTo(cx - 70, 262); g.quadraticCurveTo(cx, 244, cx + 70, 262); g.lineTo(cx + 66, 640); g.lineTo(cx - 66, 640); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#e9e4da"; g.beginPath(); g.moveTo(cx - 26, 252); g.lineTo(cx, 300); g.lineTo(cx + 26, 252); g.closePath(); g.fill(); g.lineWidth = 4; g.stroke();
  g.lineWidth = 4; g.beginPath(); g.moveTo(cx, 300); g.lineTo(cx + 6, 640); g.stroke();
  g.fillStyle = "#2a2622"; for (let i = 0; i < 5; i++) { ell(g, cx - 8, 340 + i * 62 + (i > 1 ? 31 : 0), 6, 6); g.fill(); } // one hole off
  // arms straight down, hands hanging, long grey fingers
  for (const s of [-1, 1]) { g.fillStyle = cg; g.lineWidth = 6; g.beginPath(); g.moveTo(cx + s * 66, 266); g.quadraticCurveTo(cx + s * 98, 430, cx + s * 92, 640); g.lineTo(cx + s * 66, 640); g.quadraticCurveTo(cx + s * 70, 440, cx + s * 50, 300); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#b9b6ae"; g.beginPath(); g.moveTo(cx + s * 66, 640); g.lineTo(cx + s * 94, 640); g.lineTo(cx + s * 96, 700); g.lineTo(cx + s * 64, 700); g.closePath(); g.fill(); g.stroke();
    for (let i = 0; i < 4; i++) { const fx = cx + s * (68 + i * 8); g.beginPath(); g.moveTo(fx, 698); g.lineTo(fx + s * 1, 760 + (i === 1 || i === 2 ? 14 : 0)); g.lineWidth = 9; g.strokeStyle = INK; g.stroke(); g.lineWidth = 5; g.strokeStyle = "#b9b6ae"; g.stroke(); }
    g.strokeStyle = INK; }
  // neck + head, tilted about the neck; pressed against glass = wider, flattened
  g.save(); g.translate(cx, 256); g.rotate((tilt * Math.PI) / 180); g.translate(-cx, -256);
  g.fillStyle = "#b9b6ae"; g.lineWidth = 5; g.beginPath(); g.moveTo(cx - 16, 160); g.lineTo(cx - 18, 258); g.lineTo(cx + 18, 258); g.lineTo(cx + 16, 160); g.closePath(); g.fill(); g.stroke();
  const hx = cx, hy = 104, W = 70 * (1 + 0.12 * press), H = 104 * (1 - 0.05 * press);
  g.fillStyle = rg(g, hx - 20, hy - 30, 10, 150, [[0, "#e4e1da"], [0.55, "#b8b4ab"], [1, "#7d7870"]]); g.lineWidth = 6;
  g.beginPath(); g.moveTo(hx, hy - H); g.bezierCurveTo(hx + W + 6, hy - H, hx + W, hy + 30, hx + W - 16, hy + 66); g.bezierCurveTo(hx + W - 30, hy + 98, hx + 16, hy + 104, hx, hy + 104);
  g.bezierCurveTo(hx - 16, hy + 104, hx - W + 30, hy + 98, hx - W + 16, hy + 66); g.bezierCurveTo(hx - W, hy + 30, hx - W - 6, hy - H, hx, hy - H); g.closePath(); g.fill(); g.stroke();
  // comb-over: thin dark strands plastered across a bald crown
  g.strokeStyle = "#2b2420"; g.lineWidth = 4; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(hx - W + 14, hy - 40 - i * 5); g.quadraticCurveTo(hx, hy - H + 4 + i * 3, hx + W - 8, hy - 52 - i * 3); g.stroke(); }
  // hollow cheeks, deep lines under the eyes
  g.strokeStyle = "rgba(60,50,45,.55)"; g.lineWidth = 3; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(hx + s * 48, hy + 20); g.quadraticCurveTo(hx + s * 40, hy + 52, hx + s * 50, hy + 74); g.stroke(); g.beginPath(); g.arc(hx + s * 30, hy + 4, 30, 0.2 * Math.PI, 0.8 * Math.PI); g.stroke(); }
  g.strokeStyle = INK;
  // the eyes: huge, perfectly round, wide open; whites turn red (veins + red rims); pinprick pupils
  for (const s of [-1, 1]) { const ex = hx + s * 30, ey = hy - 12, r = 23;
    g.fillStyle = rg(g, ex, ey, 2, r, [[0, "#ffffff"], [0.7, red > 0.5 ? "#f6d6d2" : "#f4efe8"], [1, `rgba(${200 + 40 * red},${120 - 80 * red},${110 - 80 * red},1)`]]); ell(g, ex, ey, r, r); g.fill();
    g.strokeStyle = `rgba(190,20,20,${0.25 + 0.7 * red})`; g.lineWidth = 1.6;
    for (let k = 0; k < 8; k++) { const a = k * 0.8 + s, x0 = ex + Math.cos(a) * r, y0 = ey + Math.sin(a) * r; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(ex + Math.cos(a + 0.3) * r * 0.6, ey + Math.sin(a + 0.3) * r * 0.6, ex + Math.cos(a + 0.1) * r * (0.35 + 0.3 * red), ey + Math.sin(a + 0.1) * r * (0.35 + 0.3 * red)); g.stroke(); }
    g.strokeStyle = `rgba(150,20,25,${0.4 + 0.5 * red})`; g.lineWidth = 5; ell(g, ex, ey, r + 2, r + 2); g.stroke();
    g.strokeStyle = INK; g.lineWidth = 4; ell(g, ex, ey, r + 5, r + 5); g.stroke();
    g.fillStyle = "#050405"; ell(g, ex + look * 10, ey, 3.4, 3.4); g.fill();
    if (red > 0.6) { g.fillStyle = "rgba(220,235,255,.7)"; ell(g, ex - s * 4, ey + r - 2, 3, 5); g.fill(); } } // wet
  // the grin: too wide, upturned, gums and small teeth; opens to talk
  const my = hy + 62, mw = 50 + 6 * press, op = 4 + 52 * talk;
  g.fillStyle = "#1a0b0e"; g.beginPath(); g.moveTo(hx - mw, my - 16); g.quadraticCurveTo(hx, my + 16 + op, hx + mw, my - 16); g.quadraticCurveTo(hx, my + 2, hx - mw, my - 16); g.fill(); g.lineWidth = 4; g.stroke();
  g.fillStyle = "#e8e0cc"; for (let i = -5; i <= 5; i++) { const x = hx + i * 8.5; g.fillRect(x - 3, my - 4 - Math.abs(i) * 1.8, 6, 7 + talk * 3); }
  // pressed nose: a flattened smudge on the glass
  g.fillStyle = "rgba(120,100,95,.5)"; ell(g, hx, hy + 32, 8 + 6 * press, 5 + 2 * press); g.fill();
  g.restore(); g.restore();
};
