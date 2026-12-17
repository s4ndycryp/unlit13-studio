// THE TALL ONE (Every Room): an original painted villain on the 600x1000 card canvas, soles at y 975.
// Far too tall and thin, hairless grey skin, a long skull bent sideways (it can't stand straight under a ceiling),
// black eyes set too far apart, a lipless mouth that runs almost ear to ear, and striped pyjamas like yours.
export type TallOpts = { tilt?: number; talk?: boolean };
const INK = "#100b10";
const rg = (g: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, st: [number, string][]) => { const q = g.createRadialGradient(x, y, r0, x, y, r1); st.forEach(([o, c]) => q.addColorStop(o, c)); return q; };
const ell = (g: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); };
const stripes = (g: CanvasRenderingContext2D, x0: number, x1: number, y0: number, y1: number) => { for (let x = x0; x < x1; x += 22) { g.fillStyle = "rgba(40,60,110,.55)"; g.fillRect(x, y0, 9, y1 - y0); } };
export const tallFront = (g: CanvasRenderingContext2D, o: TallOpts) => {
  const tilt = o.tilt ?? 0, cx = 300; g.save(); g.lineJoin = "round"; g.lineCap = "round"; g.strokeStyle = INK;
  // legs: pyjama trousers, bare grey feet
  for (const s of [-1, 1]) { g.fillStyle = "#b9c3d6"; g.lineWidth = 5; g.beginPath(); g.moveTo(cx + s * 6, 600); g.lineTo(cx + s * 48, 600); g.lineTo(cx + s * 40, 930); g.lineTo(cx + s * 14, 930); g.closePath(); g.fill();
    g.save(); g.clip(); stripes(g, cx - 60, cx + 60, 600, 930); g.restore(); g.stroke();
    g.fillStyle = "#8f938c"; ell(g, cx + s * 30, 958, 30, 13); g.fill(); g.stroke(); g.fillRect(cx + s * 27 - 9, 928, 18, 30); }
  // torso: narrow pyjama top, buttons, too long
  g.fillStyle = "#c4cddd"; g.lineWidth = 6; g.beginPath(); g.moveTo(cx - 58, 250); g.lineTo(cx + 58, 250); g.lineTo(cx + 66, 610); g.lineTo(cx - 66, 610); g.closePath(); g.fill();
  g.save(); g.clip(); stripes(g, cx - 80, cx + 80, 250, 610); g.restore(); g.stroke();
  g.fillStyle = "#e8ecf2"; for (let y = 300; y < 600; y += 60) { ell(g, cx, y, 6, 6); g.fill(); g.lineWidth = 2; g.stroke(); }
  // arms: hanging past the knees, long grey fingers
  g.lineWidth = 6;
  for (const s of [-1, 1]) { g.fillStyle = "#c4cddd"; g.beginPath(); g.moveTo(cx + s * 56, 255); g.quadraticCurveTo(cx + s * 100, 420, cx + s * 96, 560); g.lineTo(cx + s * 70, 560); g.quadraticCurveTo(cx + s * 72, 430, cx + s * 44, 290); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#8f938c"; g.beginPath(); g.moveTo(cx + s * 72, 560); g.lineTo(cx + s * 94, 560); g.lineTo(cx + s * 92, 700); g.lineTo(cx + s * 76, 700); g.closePath(); g.fill(); g.stroke(); // forearm
    for (let i = 0; i < 4; i++) { const fx = cx + s * (72 + i * 7); g.beginPath(); g.moveTo(fx, 700); g.quadraticCurveTo(fx + s * 3, 760, fx + s * 1, 800 + (i === 1 || i === 2 ? 14 : 0)); g.lineWidth = 9; g.strokeStyle = INK; g.stroke(); g.lineWidth = 5; g.strokeStyle = "#9a9e96"; g.stroke(); }
    g.strokeStyle = INK; }
  // long neck + head bent sideways
  g.save(); g.translate(cx, 250); g.rotate((tilt * Math.PI) / 180); g.translate(-cx, -250);
  g.fillStyle = "#8f938c"; g.lineWidth = 5; g.beginPath(); g.moveTo(cx - 16, 140); g.lineTo(cx - 20, 256); g.lineTo(cx + 20, 256); g.lineTo(cx + 16, 140); g.closePath(); g.fill(); g.stroke();
  const hx = cx, hy = 70, W = 62, H = 118;
  g.fillStyle = rg(g, hx - 16, hy - 40, 10, 150, [[0, "#c9ccc4"], [0.55, "#9da197"], [1, "#5d6159"]]); g.lineWidth = 6;
  g.beginPath(); g.moveTo(hx, hy - H); g.bezierCurveTo(hx + W + 10, hy - H, hx + W, hy + 20, hx + W - 8, hy + 60); g.bezierCurveTo(hx + W - 20, hy + 96, hx + 20, hy + 104, hx, hy + 104);
  g.bezierCurveTo(hx - 20, hy + 104, hx - W + 20, hy + 96, hx - W + 8, hy + 60); g.bezierCurveTo(hx - W, hy + 20, hx - W - 10, hy - H, hx, hy - H); g.closePath(); g.fill(); g.stroke();
  for (const s of [-1, 1]) { const ex = hx + s * 34, ey = hy + 6; g.fillStyle = rg(g, ex, ey, 2, 26, [[0, "#000"], [0.7, "#050304"], [1, "rgba(60,60,55,0)"]]); ell(g, ex, ey, 22, 26); g.fill(); g.fillStyle = "#e9e6dc"; ell(g, ex + s * 3, ey - 4, 2.6, 2.6); g.fill(); }
  const my = hy + 62, mw = 52; g.lineWidth = 4; g.beginPath(); g.moveTo(hx - mw, my - 6); g.quadraticCurveTo(hx, my + (o.talk ? 30 : 12), hx + mw, my - 6); g.stroke(); // lipless mouth, nearly ear to ear
  if (o.talk) { g.fillStyle = "#150a0c"; g.beginPath(); g.moveTo(hx - mw + 8, my - 3); g.quadraticCurveTo(hx, my + 28, hx + mw - 8, my - 3); g.quadraticCurveTo(hx, my + 6, hx - mw + 8, my - 3); g.fill(); }
  g.strokeStyle = "rgba(40,40,36,.5)"; g.lineWidth = 2.5; for (const y of [hy - 80, hy - 66]) { g.beginPath(); g.moveTo(hx - 30, y); g.quadraticCurveTo(hx, y - 6, hx + 30, y); g.stroke(); }
  g.restore(); g.restore();
};
