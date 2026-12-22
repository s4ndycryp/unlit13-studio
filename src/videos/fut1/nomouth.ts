// THE MAN WITH NO MOUTH (think1): an original painted villain on the 600x1000 card canvas, soles at y 975.
// Too tall and too thin for the room, a black shirt like a guest's, a paper party hat on a long hairless grey skull,
// small black eyes set too wide, and below the nose just smooth stretched skin with a puckered seam where a mouth should be.
// Long grey fingers hang past his knees; one holds a paper cup he never drinks from.
export type NoMouthOpts = { tilt?: number; think?: number; plain?: boolean };
const INK = "#0e0a0e";
const rg = (g: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, st: [number, string][]) => { const q = g.createRadialGradient(x, y, r0, x, y, r1); st.forEach(([o, c]) => q.addColorStop(o, c)); return q; };
const ell = (g: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); };
export const noMouthFront = (g: CanvasRenderingContext2D, o: NoMouthOpts) => {
  const tilt = o.tilt ?? 0, cx = 300; g.save(); g.translate(300, 975); g.scale(0.84, 0.84); g.translate(-300, -975); g.lineJoin = "round"; g.lineCap = "round"; g.strokeStyle = INK;
  // legs: narrow black trousers, scuffed shoes
  for (const s of [-1, 1]) { g.fillStyle = "#17161c"; g.lineWidth = 5; g.beginPath(); g.moveTo(cx + s * 4, 590); g.lineTo(cx + s * 46, 590); g.lineTo(cx + s * 38, 935); g.lineTo(cx + s * 12, 935); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#0c0b0e"; ell(g, cx + s * 28, 958, 32, 14); g.fill(); g.stroke(); }
  // torso: a black shirt buttoned to the throat, far too long
  g.fillStyle = "#1c1b22"; g.lineWidth = 6; g.beginPath(); g.moveTo(cx - 54, 240); g.lineTo(cx + 54, 240); g.lineTo(cx + 62, 600); g.lineTo(cx - 62, 600); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = "rgba(90,90,110,.5)"; g.lineWidth = 2; g.beginPath(); g.moveTo(cx, 250); g.lineTo(cx, 595); g.stroke(); g.strokeStyle = INK;
  g.fillStyle = "#3a3a46"; for (let y = 275; y < 590; y += 52) { ell(g, cx + 6, y, 4, 4); g.fill(); }
  // arms hanging past the knees, grey wrists, long fingers; the right hand pinches a paper cup
  g.lineWidth = 6;
  for (const s of [-1, 1]) { g.fillStyle = "#1c1b22"; g.beginPath(); g.moveTo(cx + s * 52, 246); g.quadraticCurveTo(cx + s * 96, 420, cx + s * 92, 560); g.lineTo(cx + s * 66, 560); g.quadraticCurveTo(cx + s * 70, 420, cx + s * 40, 300); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#8b8f88"; g.beginPath(); g.moveTo(cx + s * 68, 560); g.lineTo(cx + s * 90, 560); g.lineTo(cx + s * 88, 690); g.lineTo(cx + s * 72, 690); g.closePath(); g.fill(); g.stroke();
    for (let i = 0; i < 4; i++) { const fx = cx + s * (70 + i * 6); g.beginPath(); g.moveTo(fx, 690); g.quadraticCurveTo(fx + s * 4, 760, fx + s * 2, 805 + (i === 1 || i === 2 ? 16 : 0)); g.lineWidth = 7; g.strokeStyle = "#8b8f88"; g.stroke(); g.lineWidth = 2; g.strokeStyle = INK; g.stroke(); }
    g.strokeStyle = INK; }
  if (!o.plain) { g.fillStyle = "#e8e2d4"; g.lineWidth = 4; g.beginPath(); g.moveTo(cx + 64, 742); g.lineTo(cx + 108, 742); g.lineTo(cx + 102, 800); g.lineTo(cx + 70, 800); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#c0392b"; g.fillRect(cx + 68, 752, 38, 8); }
  // long neck, head tilted on it
  g.save(); g.translate(cx, 240); g.rotate((tilt * Math.PI) / 180); g.translate(-cx, -240);
  g.fillStyle = "#8b8f88"; g.lineWidth = 5; g.beginPath(); g.moveTo(cx - 15, 130); g.lineTo(cx - 19, 246); g.lineTo(cx + 19, 246); g.lineTo(cx + 15, 130); g.closePath(); g.fill(); g.stroke();
  const hx = cx, hy = 70, W = 58, H = 112;
  g.fillStyle = rg(g, hx - 16, hy - 40, 10, 150, [[0, "#c6c9c0"], [0.55, "#9a9e94"], [1, "#5a5e56"]]); g.lineWidth = 6;
  g.beginPath(); g.moveTo(hx, hy - H); g.bezierCurveTo(hx + W + 8, hy - H, hx + W, hy + 20, hx + W - 8, hy + 62); g.bezierCurveTo(hx + W - 22, hy + 100, hx + 18, hy + 112, hx, hy + 112);
  g.bezierCurveTo(hx - 18, hy + 112, hx - W + 22, hy + 100, hx - W + 8, hy + 62); g.bezierCurveTo(hx - W, hy + 20, hx - W - 8, hy - H, hx, hy - H); g.closePath(); g.fill(); g.stroke();
  // eyes: small, black, wet, set too wide
  for (const s of [-1, 1]) { const ex = hx + s * 36, ey = hy - 2; g.fillStyle = rg(g, ex, ey, 1, 18, [[0, "#000"], [0.75, "#040203"], [1, "rgba(60,60,55,0)"]]); ell(g, ex, ey, 15, 17); g.fill();
    g.fillStyle = "rgba(255,255,255,.55)"; ell(g, ex - 4, ey - 6, 2.5, 2.5); g.fill(); }
  // the nose, then nothing: stretched skin with a puckered seam and faint stitch creases where the mouth should be
  g.strokeStyle = "rgba(40,40,36,.7)"; g.lineWidth = 3.5; g.beginPath(); g.moveTo(hx - 4, hy + 18); g.quadraticCurveTo(hx + 8, hy + 34, hx - 2, hy + 40); g.stroke();
  g.fillStyle = "rgba(255,255,255,.12)"; ell(g, hx, hy + 70, 34, 16); g.fill();
  g.strokeStyle = "rgba(50,40,40,.55)"; g.lineWidth = 2.5; g.beginPath(); g.moveTo(hx - 30, hy + 70); g.bezierCurveTo(hx - 10, hy + 66, hx + 10, hy + 74, hx + 30, hy + 70); g.stroke();
  for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(hx + i * 9, hy + 62 + Math.abs(i)); g.lineTo(hx + i * 9 + 1, hy + 78 - Math.abs(i)); g.stroke(); }
  // a paper party hat, a little crooked
  if (!o.plain) {
  g.save(); g.translate(hx + 8, hy - H + 6); g.rotate(0.18); g.fillStyle = "#3a8ad8"; g.lineWidth = 4; g.strokeStyle = INK;
  g.beginPath(); g.moveTo(-34, 0); g.lineTo(0, -92); g.lineTo(34, 0); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#f4d03f"; for (const [x, y] of [[-12, -18], [8, -40], [-2, -62], [14, -10]]) { ell(g, x, y, 5, 5); g.fill(); }
  g.fillStyle = "#e74c3c"; ell(g, 0, -94, 9, 9); g.fill(); g.stroke(); g.restore(); }
  g.restore(); g.restore();
};
