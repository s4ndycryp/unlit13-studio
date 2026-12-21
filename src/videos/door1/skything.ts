// THE CATCHER (grav1): an original painted villain on the 600x1000 card canvas, soles at y 975.
// It lives on top of the clouds. Pale grey-white skin like wet dough, a thin body, and two arms jointed like a crane's jib,
// far too long, folded at the elbow with three-fingered hooks. No face at all: just a smooth egg of a head split by one long wet slit
// running from chin to crown, which opens a little when it speaks. reach > 0 lowers one arm to grip an ankle.
export type CatcherOpts = { open?: number; reach?: number };
const INK = "#120c10";
const ell = (g: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); };
export const catcherFront = (g: CanvasRenderingContext2D, o: CatcherOpts) => {
  const cx = 300, op = o.open ?? 0, rc = o.reach ?? 0, SK = "#b8b3a6", SK2 = "#857f72"; g.save(); g.lineJoin = "round"; g.lineCap = "round"; g.strokeStyle = INK;
  // legs: thin, digitigrade, knees bent backwards
  for (const s of [-1, 1]) { g.lineWidth = 22; g.strokeStyle = INK; g.beginPath(); g.moveTo(cx + s * 26, 560); g.lineTo(cx + s * 60, 760); g.lineTo(cx + s * 34, 960); g.stroke(); g.lineWidth = 15; g.strokeStyle = SK2; g.stroke();
    g.fillStyle = SK2; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(cx + s * 34, 950); g.lineTo(cx + s * 80, 972); g.lineTo(cx + s * 10, 972); g.closePath(); g.fill(); g.stroke(); }
  // torso: a narrow ribbed body
  g.fillStyle = SK; g.lineWidth = 6; g.beginPath(); g.moveTo(cx - 40, 270); g.quadraticCurveTo(cx - 62, 420, cx - 34, 580); g.lineTo(cx + 34, 580); g.quadraticCurveTo(cx + 62, 420, cx + 40, 270); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = "rgba(80,70,70,.45)"; g.lineWidth = 3; for (let y = 320; y < 520; y += 28) { g.beginPath(); g.moveTo(cx - 34, y); g.quadraticCurveTo(cx, y + 10, cx + 34, y); g.stroke(); } g.strokeStyle = INK;
  // arms: crane jibs. Upper arm rises high above the shoulder, forearm hangs down past the knees, hooked fingers
  const arm = (s: number, down: number) => { const sh: [number, number] = [cx + s * 40, 290], el: [number, number] = [cx + s * 150, 120 + down * 260], wr: [number, number] = [cx + s * (160 - down * 40), 760 + down * 160];
    for (const [w, c] of [[20, INK], [13, SK]] as [number, string][]) { g.lineWidth = w; g.strokeStyle = c; g.beginPath(); g.moveTo(...sh); g.lineTo(...el); g.lineTo(...wr); g.stroke(); }
    g.fillStyle = SK2; g.strokeStyle = INK; g.lineWidth = 4; ell(g, el[0], el[1], 13, 13); g.fill(); g.stroke();
    for (const k of [-1, 0, 1]) { g.lineWidth = 9; g.strokeStyle = INK; g.beginPath(); g.moveTo(...wr); g.quadraticCurveTo(wr[0] + k * 22, wr[1] + 50, wr[0] + k * 10 - s * 14, wr[1] + 78); g.stroke(); g.lineWidth = 5; g.strokeStyle = SK; g.stroke(); } };
  arm(-1, 0); arm(1, rc);
  // neck + head: a smooth pale egg, no eyes, no nose; one long wet slit from chin to crown
  g.strokeStyle = INK; g.fillStyle = SK; g.lineWidth = 5; g.beginPath(); g.moveTo(cx - 14, 190); g.lineTo(cx - 18, 280); g.lineTo(cx + 18, 280); g.lineTo(cx + 14, 190); g.closePath(); g.fill(); g.stroke();
  const hx = cx, hy = 110, W = 62, H = 104; const q = g.createRadialGradient(hx - 18, hy - 36, 8, hx, hy, 130); q.addColorStop(0, "#f2f0e8"); q.addColorStop(0.6, SK); q.addColorStop(1, "#8f8a80"); g.fillStyle = q; g.lineWidth = 6;
  ell(g, hx, hy, W, H); g.fill(); g.stroke();
  const sw = 7 + 22 * op; g.fillStyle = "#2a0a12"; g.beginPath(); g.moveTo(hx, hy - H + 6); g.bezierCurveTo(hx + sw, hy - 40, hx + sw, hy + 40, hx, hy + H - 6); g.bezierCurveTo(hx - sw, hy + 40, hx - sw, hy - 40, hx, hy - H + 6); g.closePath(); g.fill();
  g.strokeStyle = "#5a1a24"; g.lineWidth = 3; g.stroke();
  if (op > 0.2) { g.fillStyle = "#efe6d0"; for (let i = 0; i < 9; i++) { const y = hy - 70 + i * 17; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(hx + s * sw * 0.9, y); g.lineTo(hx + s * sw * 0.9, y + 10); g.lineTo(hx + s * (sw * 0.9 - 9), y + 5); g.closePath(); g.fill(); } } }
  g.fillStyle = "rgba(255,255,255,.55)"; for (const [x, y] of [[hx + 4, hy - 50], [hx - 3, hy + 20], [hx + 2, hy + 62]]) { ell(g, x, y, 2.5, 6); g.fill(); } // wet glints
  g.restore();
};
