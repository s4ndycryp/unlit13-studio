// THE BUILDER (Stairs): an original painted villain on the 600x1000 card canvas, soles at y 975.
// Too tall and thin, wearing a faded floral dressing gown like your mum's, long lank black hair parted down the middle,
// a cracked grey plaster face with a jaw a little too long, two black eye holes with white pinpoints,
// plaster dust on the hem and long grey fingers with dirty nails; one hand holds a trowel.
export type BuildOpts = { tilt?: number; talk?: boolean };
const INK = "#120c10";
const rg = (g: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, st: [number, string][]) => { const q = g.createRadialGradient(x, y, r0, x, y, r1); st.forEach(([o, c]) => q.addColorStop(o, c)); return q; };
const lg = (g: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, st: [number, string][]) => { const q = g.createLinearGradient(x0, y0, x1, y1); st.forEach(([o, c]) => q.addColorStop(o, c)); return q; };
const ell = (g: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); };
const hand = (g: CanvasRenderingContext2D, x: number, y: number) => {
  g.fillStyle = "#9b9c94"; g.strokeStyle = INK; g.lineWidth = 4; ell(g, x, y + 8, 20, 26); g.fill(); g.stroke();
  for (let i = 0; i < 4; i++) { const fx = x - 14 + i * 9.5, L = 70 + (i === 1 || i === 2 ? 16 : 0);
    g.beginPath(); g.moveTo(fx, y + 20); g.quadraticCurveTo(fx - 3, y + 20 + L * 0.6, fx + 2, y + 20 + L); g.lineWidth = 10; g.strokeStyle = INK; g.stroke(); g.lineWidth = 5.5; g.strokeStyle = "#a3a49b"; g.stroke();
    g.fillStyle = "#2e241c"; ell(g, fx + 2, y + 18 + L, 3.5, 5); g.fill(); }
};
export const builderFront = (g: CanvasRenderingContext2D, o: BuildOpts) => {
  const tilt = o.tilt ?? 0, cx = 300; g.save(); g.lineJoin = "round"; g.lineCap = "round";
  // bare grey shins and feet under the gown
  g.strokeStyle = INK; g.lineWidth = 5;
  for (const s of [-1, 1]) { g.fillStyle = "#8e8f87"; g.beginPath(); g.moveTo(cx + s * 16, 860); g.lineTo(cx + s * 34, 860); g.lineTo(cx + s * 32, 955); g.lineTo(cx + s * 18, 955); g.closePath(); g.fill(); g.stroke();
    ell(g, cx + s * 32, 964, 28, 11); g.fill(); g.stroke(); }
  // the dressing gown: faded pink with grey flowers, belted, plaster-dusted hem
  g.fillStyle = lg(g, cx - 120, 0, cx + 120, 0, [[0, "#6e4f55"], [0.45, "#a37f84"], [1, "#5b4146"]]); g.lineWidth = 6;
  g.beginPath(); g.moveTo(cx - 62, 300); g.quadraticCurveTo(cx - 100, 312, cx - 104, 360); g.lineTo(cx - 122, 870); g.lineTo(cx + 122, 870); g.lineTo(cx + 104, 360); g.quadraticCurveTo(cx + 100, 312, cx + 62, 300); g.closePath(); g.fill(); g.stroke();
  g.save(); g.clip();
  for (let i = 0; i < 26; i++) { const x = cx - 110 + ((i * 53) % 220), y = 340 + ((i * 97) % 520); g.fillStyle = "rgba(70,60,66,.45)"; for (let k = 0; k < 5; k++) { ell(g, x + 9 * Math.cos(k * 1.26), y + 9 * Math.sin(k * 1.26), 6, 6); g.fill(); } }
  g.fillStyle = lg(g, 0, 780, 0, 870, [[0, "rgba(220,215,200,0)"], [1, "rgba(220,215,200,.75)"]]); g.fillRect(cx - 130, 780, 260, 90); // plaster dust
  g.restore();
  g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(cx - 40, 302); g.quadraticCurveTo(cx - 4, 420, cx + 18, 870); g.stroke(); // wrap edge
  g.fillStyle = "#7b5a60"; g.fillRect(cx - 104, 520, 208, 22); g.strokeRect(cx - 104, 520, 208, 22); // belt
  g.strokeStyle = "rgba(0,0,0,.35)"; g.lineWidth = 3; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 58, 560); g.quadraticCurveTo(cx + s * 70, 720, cx + s * 64, 860); g.stroke(); }
  // arms: too long, hands below the knees; the right one holds a trowel
  g.lineWidth = 6; g.strokeStyle = INK;
  for (const s of [-1, 1]) { g.fillStyle = lg(g, cx + s * 96, 0, cx + s * 136, 0, [[0, "#8a6b70"], [1, "#5a4247"]]);
    g.beginPath(); g.moveTo(cx + s * 92, 320); g.quadraticCurveTo(cx + s * 146, 430, cx + s * 140, 720); g.lineTo(cx + s * 108, 720); g.quadraticCurveTo(cx + s * 108, 480, cx + s * 80, 360); g.closePath(); g.fill(); g.stroke();
    hand(g, cx + s * 124, 720); }
  g.fillStyle = "#5a3a22"; g.fillRect(cx + 116, 790, 16, 40); g.strokeRect(cx + 116, 790, 16, 40); // trowel handle + blade
  g.fillStyle = lg(g, cx + 90, 830, cx + 160, 930, [[0, "#c9c7bf"], [1, "#77766f"]]); g.beginPath(); g.moveTo(cx + 124, 826); g.lineTo(cx + 168, 912); g.lineTo(cx + 124, 948); g.lineTo(cx + 84, 908); g.closePath(); g.fill(); g.stroke();
  // head, tilted about the neck
  g.save(); g.translate(cx, 300); g.rotate((tilt * Math.PI) / 180); g.translate(-cx, -300);
  g.fillStyle = "#9a9b92"; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(cx - 22, 220); g.lineTo(cx - 26, 312); g.lineTo(cx + 26, 312); g.lineTo(cx + 22, 220); g.closePath(); g.fill(); g.stroke();
  const hx = cx, hy = 165, W = 72, H = 112; // long narrow face
  g.fillStyle = "#0d0a0c"; g.beginPath(); g.moveTo(hx, hy - H - 10); // hair behind: rounded crown, lank strands to the chest
  g.bezierCurveTo(hx + W + 34, hy - H - 6, hx + W + 26, hy + 40, hx + W + 20, hy + 150);
  for (let i = 0; i <= 8; i++) { const x = hx + W + 20 - i * ((2 * W + 40) / 8); g.lineTo(x + (i % 2 ? 6 : -4), hy + 230 + (i % 2 ? -22 : 10) + (i % 3) * 8); }
  g.bezierCurveTo(hx - W - 26, hy + 40, hx - W - 34, hy - H - 6, hx, hy - H - 10); g.closePath(); g.fill(); // hair behind
  g.fillStyle = rg(g, hx - 18, hy - 40, 10, 150, [[0, "#d9d8cf"], [0.5, "#aeaea4"], [1, "#6c6c64"]]); g.lineWidth = 6;
  g.beginPath(); g.moveTo(hx, hy - H); g.bezierCurveTo(hx + W + 6, hy - H, hx + W, hy + 20, hx + W - 12, hy + 60); g.bezierCurveTo(hx + W - 26, hy + 110, hx + 26, hy + H + 26, hx, hy + H + 26);
  g.bezierCurveTo(hx - 26, hy + H + 26, hx - W + 26, hy + 110, hx - W + 12, hy + 60); g.bezierCurveTo(hx - W, hy + 20, hx - W - 6, hy - H, hx, hy - H); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = "rgba(50,45,40,.7)"; g.lineWidth = 2; for (const [x0, y0, x1, y1, x2, y2] of [[-20, -100, -34, -60, -24, -30], [30, -90, 42, -50, 56, -40], [-50, 40, -36, 70, -44, 100], [40, 70, 30, 95, 38, 120]]) { g.beginPath(); g.moveTo(hx + x0, hy + y0); g.lineTo(hx + x1, hy + y1); g.lineTo(hx + x2, hy + y2); g.stroke(); } // cracks
  g.fillStyle = "#0d0a0c"; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(hx, hy - H + 2); g.quadraticCurveTo(hx + s * 70, hy - H + 10, hx + s * (W + 4), hy + 40); g.lineTo(hx + s * (W - 14), hy + 60); g.quadraticCurveTo(hx + s * 52, hy - 40, hx + s * 4, hy - H + 22); g.closePath(); g.fill(); } // hair parted in the middle
  for (const s of [-1, 1]) { const ex = hx + s * 28, ey = hy - 4; g.fillStyle = rg(g, ex, ey, 4, 34, [[0, "#000"], [0.6, "rgba(10,6,8,.95)"], [1, "rgba(60,58,52,0)"]]); ell(g, ex, ey, 30, 26); g.fill();
    g.fillStyle = "#f4f1e6"; ell(g, ex, ey + 2, 3.2, 3.2); g.fill(); }
  g.strokeStyle = INK; g.lineWidth = 3.5; g.beginPath(); g.moveTo(hx, hy + 14); g.quadraticCurveTo(hx + 6, hy + 40, hx - 4, hy + 46); g.stroke(); // nose
  const my = hy + 80, mh = o.talk ? 30 : 12; g.fillStyle = "#1a0e10"; ell(g, hx, my, 26, mh); g.fill(); g.lineWidth = 4; g.stroke(); // a small, too-calm mouth
  g.strokeStyle = "rgba(40,36,32,.6)"; g.lineWidth = 2.5; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(hx + s * 30, my - 4); g.quadraticCurveTo(hx + s * 40, my + 30, hx + s * 26, hy + H + 14); g.stroke(); } // jaw lines
  g.restore(); g.restore();
};
