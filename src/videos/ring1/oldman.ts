// The old man of THE 3AM CALL: a semi-realistic painted ghoul (original design) on the 600x1000 card canvas, soles at y 975.
// Bald grey-green head with a few wisps, huge bulging bloodshot eyes with tiny pupils, a grin stretched ear to ear,
// a stitched scar, a gaunt neck, a long dark coat and long bony hands. Painted with Canvas2D gradients for contrast with the cartoon world.
export type OldOpts = { tilt?: number; talk?: boolean; look?: number };
const INK = "#140d10";
const rg = (g: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, st: [number, string][]) => { const q = g.createRadialGradient(x, y, r0, x, y, r1); st.forEach(([o, c]) => q.addColorStop(o, c)); return q; };
const lg = (g: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, st: [number, string][]) => { const q = g.createLinearGradient(x0, y0, x1, y1); st.forEach(([o, c]) => q.addColorStop(o, c)); return q; };
const ell = (g: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); };

const hand = (g: CanvasRenderingContext2D, x: number, y: number, s: number) => { // long bony fingers hanging down
  g.fillStyle = lg(g, x, y - 20, x, y + 90, [[0, "#9aa08c"], [1, "#6c735f"]]); g.strokeStyle = INK; g.lineWidth = 4;
  ell(g, x, y + 10, 22, 30); g.fill(); g.stroke();
  for (let i = 0; i < 4; i++) { const fx = x - 15 + i * 10 * s, L = 62 + (i === 1 || i === 2 ? 14 : 0);
    g.beginPath(); g.moveTo(fx, y + 22); g.quadraticCurveTo(fx - 2 * s, y + 22 + L * 0.6, fx + 3 * s, y + 22 + L); g.lineWidth = 11; g.strokeStyle = INK; g.stroke(); g.lineWidth = 6.5; g.strokeStyle = "#8d937f"; g.stroke();
    g.fillStyle = "#3a2a22"; ell(g, fx + 3 * s, y + 20 + L, 3.5, 4.5); g.fill(); } // dirty nails
};

export const oldFront = (g: CanvasRenderingContext2D, o: OldOpts) => {
  const tilt = o.tilt ?? 0, cx = 300; g.save(); g.lineJoin = "round"; g.lineCap = "round";
  // ---- legs + shoes under the coat
  g.fillStyle = "#121117"; g.strokeStyle = INK; g.lineWidth = 5;
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 18, 800); g.lineTo(cx + s * 44, 800); g.lineTo(cx + s * 40, 958); g.lineTo(cx + s * 20, 958); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#1c1612"; ell(g, cx + s * 38, 962, 30, 13); g.fill(); g.stroke(); g.fillStyle = "#121117"; }
  // ---- the long coat: narrow shoulders, hangs to the shins, open at the front over a stained shirt
  g.fillStyle = lg(g, cx - 120, 0, cx + 120, 0, [[0, "#1a1714"], [0.45, "#3b322a"], [1, "#16130f"]]); g.lineWidth = 6;
  g.beginPath(); g.moveTo(cx - 70, 300); g.quadraticCurveTo(cx - 108, 312, cx - 112, 360); g.lineTo(cx - 128, 840); g.lineTo(cx + 128, 840); g.lineTo(cx + 112, 360); g.quadraticCurveTo(cx + 108, 312, cx + 70, 300); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = lg(g, cx, 300, cx, 820, [[0, "#5e5a4c"], [1, "#2e2c26"]]); g.beginPath(); g.moveTo(cx - 34, 302); g.lineTo(cx + 34, 302); g.lineTo(cx + 16, 820); g.lineTo(cx - 16, 820); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#3e3a30"; for (const sx of [-1, 1]) { g.beginPath(); g.moveTo(cx, 312); g.lineTo(cx + sx * 40, 300); g.lineTo(cx + sx * 26, 346); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); }
  g.fillStyle = "rgba(90,60,30,.45)"; for (const [x, y, r] of [[cx - 8, 420, 14], [cx + 6, 560, 10], [cx - 4, 690, 16]]) { ell(g, x, y, r, r * 1.4); g.fill(); }
  g.strokeStyle = "rgba(0,0,0,.45)"; g.lineWidth = 3; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 60, 380); g.quadraticCurveTo(cx + s * 70, 600, cx + s * 66, 830); g.stroke(); } // folds
  // ---- arms: too long, hands hanging below the knees
  g.lineWidth = 6; g.strokeStyle = INK;
  for (const s of [-1, 1]) { g.fillStyle = lg(g, cx + s * 100, 0, cx + s * 140, 0, [[0, "#2c2620"], [1, "#15120f"]]);
    g.beginPath(); g.moveTo(cx + s * 98, 320); g.quadraticCurveTo(cx + s * 150, 420, cx + s * 146, 700); g.lineTo(cx + s * 112, 700); g.quadraticCurveTo(cx + s * 112, 470, cx + s * 86, 360); g.closePath(); g.fill(); g.stroke();
    hand(g, cx + s * 129, 700, s); }
  // ---- the head (tilted about the neck)
  g.save(); g.translate(cx, 300); g.rotate((tilt * Math.PI) / 180); g.translate(-cx, -300);
  g.fillStyle = lg(g, cx - 30, 0, cx + 30, 0, [[0, "#6c735f"], [0.5, "#8d947e"], [1, "#5f6654"]]); g.strokeStyle = INK; g.lineWidth = 5; // gaunt neck, tendons
  g.beginPath(); g.moveTo(cx - 26, 230); g.lineTo(cx - 30, 312); g.lineTo(cx + 30, 312); g.lineTo(cx + 26, 230); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = "rgba(40,45,30,.6)"; g.lineWidth = 3; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 8, 240); g.lineTo(cx + s * 18, 305); g.stroke(); }
  const hx = cx, hy = 172, W = 82, H = 104; // long skull
  for (const s of [-1, 1]) { g.fillStyle = "#7d846f"; ell(g, hx + s * (W + 6), hy + 8, 12, 24); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); } // ears
  g.fillStyle = rg(g, hx - 22, hy - 44, 10, 150, [[0, "#b7bea6"], [0.45, "#949b84"], [1, "#5c6352"]]); g.lineWidth = 6; g.strokeStyle = INK;
  g.beginPath(); g.moveTo(hx, hy - H); g.bezierCurveTo(hx + W + 8, hy - H, hx + W + 4, hy + 10, hx + W - 6, hy + 40); g.bezierCurveTo(hx + W - 18, hy + 88, hx + 34, hy + H, hx, hy + H);
  g.bezierCurveTo(hx - 34, hy + H, hx - W + 18, hy + 88, hx - W + 6, hy + 40); g.bezierCurveTo(hx - W - 4, hy + 10, hx - W - 8, hy - H, hx, hy - H); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = "rgba(60,66,48,.55)"; g.lineWidth = 2.5; for (const y of [hy - 72, hy - 62, hy - 52]) { g.beginPath(); g.moveTo(hx - 40, y); g.quadraticCurveTo(hx, y - 7, hx + 40, y); g.stroke(); } // forehead wrinkles
  g.strokeStyle = "#d4d2c6"; g.lineWidth = 2; for (const [x0, y0, x1, y1] of [[-60, -60, -84, -10], [-64, -50, -90, 10], [62, -58, 86, -6], [58, -66, 80, -30]]) { g.beginPath(); g.moveTo(hx + x0, hy + y0); g.quadraticCurveTo(hx + x0 * 1.3, hy + (y0 + y1) / 2, hx + x1, hy + y1); g.stroke(); } // wisps
  g.strokeStyle = "#3a1e1e"; g.lineWidth = 3; g.beginPath(); g.moveTo(hx + 18, hy - 96); g.quadraticCurveTo(hx + 44, hy - 60, hx + 40, hy - 28); g.stroke(); // stitched scar
  for (let i = 0; i < 6; i++) { const u = i / 5, x = hx + 18 + 26 * u - 4 * u * u * 6, y = hy - 96 + 68 * u; g.beginPath(); g.moveTo(x - 7, y - 3); g.lineTo(x + 7, y + 3); g.stroke(); }
  // sockets: deep, dark
  for (const s of [-1, 1]) { g.fillStyle = rg(g, hx + s * 30, hy - 8, 6, 46, [[0, "rgba(20,10,12,.95)"], [0.7, "rgba(40,30,30,.6)"], [1, "rgba(60,60,50,0)"]]); ell(g, hx + s * 30, hy - 8, 44, 40); g.fill(); }
  // eyes: huge bulging bloodshot balls, tiny pupils, staring at you
  for (const s of [-1, 1]) { const ex = hx + s * 32, ey = hy - 8, R = 32;
    g.fillStyle = rg(g, ex - 8, ey - 10, 3, R, [[0, "#fffdf2"], [0.72, "#efe4d6"], [0.92, "#d8a49a"], [1, "#a8463e"]]); ell(g, ex, ey, R, R); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
    g.strokeStyle = "rgba(190,30,30,.75)"; g.lineWidth = 1.6; for (let k = 0; k < 9; k++) { const a = k * 0.7 + s, r0 = R - 1; g.beginPath(); g.moveTo(ex + r0 * Math.cos(a), ey + r0 * Math.sin(a)); g.quadraticCurveTo(ex + 0.7 * r0 * Math.cos(a + 0.3), ey + 0.7 * r0 * Math.sin(a + 0.3), ex + 0.45 * r0 * Math.cos(a - 0.1), ey + 0.45 * r0 * Math.sin(a - 0.1)); g.stroke(); }
    const px = ex + (o.look ?? 0) * 3; g.fillStyle = "#4e5a3c"; ell(g, px, ey + 1, 8, 8); g.fill(); g.fillStyle = "#050404"; ell(g, px, ey + 1, 4.5, 4.5); g.fill(); g.fillStyle = "#fff"; ell(g, px - 3, ey - 3, 2, 2); g.fill(); }
  g.strokeStyle = "rgba(30,20,20,.7)"; g.lineWidth = 3; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(hx + s * 6, hy - 40); g.quadraticCurveTo(hx + s * 30, hy - 48, hx + s * 58, hy - 34); g.stroke(); } // brows pulled up
  // nose: thin, hooked; cheek hollows
  g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(hx + 2, hy + 6); g.quadraticCurveTo(hx + 12, hy + 30, hx + 2, hy + 38); g.quadraticCurveTo(hx - 6, hy + 40, hx - 10, hy + 34); g.stroke();
  for (const s of [-1, 1]) { g.fillStyle = "rgba(40,48,32,.35)"; ell(g, hx + s * 52, hy + 44, 16, 26); g.fill(); }
  // the grin: stretched ear to ear, gums and too many teeth
  const my = hy + 60, mw = 74, mh = o.talk ? 32 : 24;
  g.fillStyle = "#2a0608"; g.beginPath(); g.moveTo(hx - mw, my - 10); g.quadraticCurveTo(hx, my + mh * 1.9, hx + mw, my - 10); g.quadraticCurveTo(hx, my + 4, hx - mw, my - 10); g.closePath(); g.fill();
  g.save(); g.clip();
  g.fillStyle = "#a8444a"; g.fillRect(hx - mw, my - 14, 2 * mw, 9);
  for (let i = -6; i <= 6; i++) { const x = hx + i * 11, yTop = my - 8 + Math.abs(i) * 0.3 - 4 * (1 - (i / 8) ** 2) * 0 , yb = my + mh * 1.5 * (1 - (i / 7) ** 2) * 0.85;
    g.fillStyle = i % 3 === 0 ? "#d9cfa6" : "#ece6c8"; g.strokeStyle = "#3a2a1a"; g.lineWidth = 1.5;
    g.beginPath(); g.moveTo(x - 5.2, yTop - 2); g.lineTo(x + 5.2, yTop - 2); g.lineTo(x + 2, yTop + 22); g.lineTo(x - 2, yTop + 22); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(x - 5, yb + 6); g.lineTo(x + 5, yb + 6); g.lineTo(x + 1.6, yb - 16); g.lineTo(x - 1.6, yb - 16); g.closePath(); g.fill(); g.stroke(); }
  g.restore();
  g.strokeStyle = INK; g.lineWidth = 4.5; g.beginPath(); g.moveTo(hx - mw, my - 10); g.quadraticCurveTo(hx, my + mh * 1.9, hx + mw, my - 10); g.quadraticCurveTo(hx, my + 4, hx - mw, my - 10); g.stroke();
  g.lineWidth = 2.5; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(hx + s * (mw - 2), my - 10); g.quadraticCurveTo(hx + s * (mw + 12), my - 22, hx + s * (mw + 8), my - 36); g.stroke(); } // cheek creases
  g.restore(); g.restore();
};
