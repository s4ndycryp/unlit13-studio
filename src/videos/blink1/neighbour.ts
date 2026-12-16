// THE NEIGHBOUR (The Neighbour Who Never Blinks): an original painted villain on the 600x1000 card canvas, soles at y 975.
// v2 (detail pass): a gaunt old man, skull-like head with sunken eye sockets, two-tone cel shading + a cold rim light,
// knitted cardigan buttoned one hole off, bony knuckled hands. Eyes far too big and wide open, the whites going red the
// longer he stares, pinprick pupils. A grin that is too wide (thin cracked lips, gapped teeth) and never reaches his eyes.
export type NbOpts = { tilt?: number; talk?: number; look?: number; red?: number; press?: number };
const INK = "#0b080a";
const SKIN = "#c9c3b6", SKIN_SH = "#8d8679", RIM = "rgba(170,205,255,0.5)";
const rg = (g: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, st: [number, string][]) => { const q = g.createRadialGradient(x, y, r0, x, y, r1); st.forEach(([o, c]) => q.addColorStop(o, c)); return q; };
const ell = (g: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); };
const rnd = (i: number) => { const x = Math.sin(i * 91.7) * 43758.5; return x - Math.floor(x); };

/** fill a path, then paint a shadow band (light from upper left) and a cold rim on the right edge, clipped to it */
const shaded = (g: CanvasRenderingContext2D, path: () => void, base: string, shadow: string, lw: number, shX: number, rim = true) => {
  path(); g.fillStyle = base; g.fill();
  g.save(); path(); g.clip();
  g.fillStyle = shadow; g.beginPath(); g.rect(shX, -2000, 4000, 4000); g.fill();
  if (rim) { path(); g.strokeStyle = RIM; g.lineWidth = lw * 2.2; g.save(); g.translate(-lw * 0.9, 0); g.stroke(); g.restore(); }
  g.restore();
  path(); g.strokeStyle = INK; g.lineWidth = lw; g.stroke();
};

export const neighbourFront = (g: CanvasRenderingContext2D, o: NbOpts) => {
  const tilt = o.tilt ?? 0, talk = o.talk ?? 0, look = o.look ?? 0, red = o.red ?? 0, press = o.press ?? 0, cx = 300;
  g.save(); g.lineJoin = "round"; g.lineCap = "round";
  // ---- legs: dark creased trousers, worn slippers
  for (const s of [-1, 1]) {
    shaded(g, () => { g.beginPath(); g.moveTo(cx + s * 4, 600); g.lineTo(cx + s * 54, 600); g.lineTo(cx + s * 46, 948); g.lineTo(cx + s * 14, 948); g.closePath(); }, "#33323a", "#1f1e25", 6, cx + s * 30);
    g.strokeStyle = "rgba(0,0,0,.45)"; g.lineWidth = 2.5; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(cx + s * 20, 700 + k * 80); g.quadraticCurveTo(cx + s * 32, 712 + k * 80, cx + s * 44, 702 + k * 80); g.stroke(); }
    shaded(g, () => ell(g, cx + s * 32, 958, 38, 15), "#6b5644", "#45382c", 5, cx + s * 32);
  }
  // ---- cardigan: narrow sloped shoulders, knit ribbing, pockets, shirt collar, buttons one hole off
  const body = () => { g.beginPath(); g.moveTo(cx - 74, 268); g.quadraticCurveTo(cx - 40, 246, cx, 250); g.quadraticCurveTo(cx + 40, 246, cx + 74, 268); g.quadraticCurveTo(cx + 80, 460, cx + 70, 646); g.lineTo(cx - 70, 646); g.quadraticCurveTo(cx - 80, 460, cx - 74, 268); g.closePath(); };
  shaded(g, body, "#7d7b77", "#55534f", 6, cx + 22);
  g.save(); body(); g.clip();
  g.strokeStyle = "rgba(30,28,26,.22)"; g.lineWidth = 2; for (let x = cx - 80; x < cx + 84; x += 9) { g.beginPath(); g.moveTo(x, 250); g.lineTo(x + 3, 650); g.stroke(); } // knit ribs
  g.fillStyle = "rgba(20,18,16,.25)"; g.fillRect(cx - 80, 612, 160, 34); // hem band
  g.restore();
  g.fillStyle = "#6a6864"; g.strokeStyle = INK; g.lineWidth = 4;
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 30, 252); g.lineTo(cx + s * 6, 330); g.lineTo(cx + s * 10, 646); g.lineTo(cx + s * 2, 646); g.lineTo(cx + s * 2, 330); g.closePath(); g.fill(); g.stroke(); }
  g.fillStyle = "#e2dccf"; g.beginPath(); g.moveTo(cx - 30, 254); g.lineTo(cx, 310); g.lineTo(cx + 30, 254); g.lineTo(cx + 16, 248); g.lineTo(cx, 280); g.lineTo(cx - 16, 248); g.closePath(); g.fill(); g.lineWidth = 3.5; g.stroke();
  g.fillStyle = "rgba(120,95,60,.35)"; ell(g, cx - 4, 300, 7, 5); g.fill();
  for (const s of [-1, 1]) { g.strokeStyle = "rgba(15,12,10,.75)"; g.lineWidth = 3.5; g.beginPath(); g.moveTo(cx + s * 22, 500); g.lineTo(cx + s * 62, 500); g.lineTo(cx + s * 60, 570); g.lineTo(cx + s * 24, 570); g.closePath(); g.stroke(); }
  for (let i = 0; i < 5; i++) { const y = 352 + i * 58 + (i > 1 ? 29 : 0); g.fillStyle = "#2a2420"; ell(g, cx - 10, y, 6.5, 6.5); g.fill(); g.fillStyle = "rgba(255,255,255,.25)"; ell(g, cx - 12, y - 2, 2, 2); g.fill(); }
  g.strokeStyle = "rgba(0,0,0,.4)"; g.lineWidth = 2.5; g.beginPath(); g.moveTo(cx - 10, 420); g.quadraticCurveTo(cx + 18, 440, cx + 10, 470); g.stroke();
  // ---- arms + bony hands
  for (const s of [-1, 1]) {
    shaded(g, () => { g.beginPath(); g.moveTo(cx + s * 70, 272); g.quadraticCurveTo(cx + s * 104, 440, cx + s * 96, 640); g.lineTo(cx + s * 68, 640); g.quadraticCurveTo(cx + s * 74, 440, cx + s * 52, 304); g.closePath(); }, "#7a7874", "#52504c", 6, s > 0 ? cx + s * 82 : cx + 9999, s > 0);
    g.fillStyle = "rgba(20,18,16,.3)"; g.fillRect(Math.min(cx + s * 68, cx + s * 96), 624, 28, 16);
    const hx0 = cx + s * 82;
    shaded(g, () => { g.beginPath(); g.moveTo(hx0 - 15, 640); g.lineTo(hx0 + 15, 640); g.lineTo(hx0 + 14, 700); g.lineTo(hx0 - 14, 700); g.closePath(); }, SKIN, SKIN_SH, 5, hx0 + s * 4);
    for (let i = 0; i < 4; i++) {
      const fx = hx0 - 12 + i * 8, L = 62 + (i === 1 || i === 2 ? 14 : 0);
      g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(fx, 698); g.lineTo(fx + s * 2, 698 + L); g.stroke();
      g.strokeStyle = SKIN; g.lineWidth = 6; g.stroke();
      g.fillStyle = SKIN_SH; ell(g, fx + s * 1, 698 + L * 0.45, 4.2, 3); g.fill();
      g.fillStyle = "#d9d2b8"; ell(g, fx + s * 2, 698 + L + 1, 3, 4); g.fill();
    }
  }
  // ---- neck (tendons) + head, tilted about the neck; pressed against glass = wider, flattened
  g.save(); g.translate(cx, 256); g.rotate((tilt * Math.PI) / 180); g.translate(-cx, -256);
  shaded(g, () => { g.beginPath(); g.moveTo(cx - 17, 168); g.lineTo(cx - 21, 262); g.lineTo(cx + 21, 262); g.lineTo(cx + 17, 168); g.closePath(); }, SKIN, SKIN_SH, 5, cx + 6);
  g.strokeStyle = "rgba(70,60,52,.6)"; g.lineWidth = 2.5; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 4, 190); g.lineTo(cx + s * 13, 258); g.stroke(); }
  g.beginPath(); g.moveTo(cx - 4, 214); g.quadraticCurveTo(cx, 222, cx + 4, 214); g.stroke();
  const hx = cx, hy = 104, W = 66 * (1 + 0.12 * press), H = 108 * (1 - 0.05 * press);
  for (const s of [-1, 1]) { shaded(g, () => ell(g, hx + s * (W - 2), hy + 8, 13, 22), SKIN, SKIN_SH, 4.5, s > 0 ? hx : hx + 9999, false); g.strokeStyle = "rgba(90,60,55,.6)"; g.lineWidth = 2; g.beginPath(); g.arc(hx + s * (W - 2), hy + 8, 8, -1.2, 1.2); g.stroke(); }
  const head = () => { g.beginPath(); g.moveTo(hx, hy - H);
    g.bezierCurveTo(hx + W + 4, hy - H, hx + W - 4, hy - 30, hx + W - 8, hy - 6);
    g.quadraticCurveTo(hx + W + 4, hy + 18, hx + W - 6, hy + 40);
    g.bezierCurveTo(hx + W - 20, hy + 84, hx + 20, hy + 112, hx, hy + 112);
    g.bezierCurveTo(hx - 20, hy + 112, hx - W + 20, hy + 84, hx - W + 6, hy + 40);
    g.quadraticCurveTo(hx - W - 4, hy + 18, hx - W + 8, hy - 6);
    g.bezierCurveTo(hx - W + 4, hy - 30, hx - W - 4, hy - H, hx, hy - H); g.closePath(); };
  head(); g.fillStyle = rg(g, hx - 22, hy - 40, 10, 170, [[0, "#ddd8cc"], [0.5, SKIN], [1, "#9f988b"]]); g.fill();
  g.save(); head(); g.clip();
  g.fillStyle = "rgba(70,62,55,.38)"; g.beginPath(); g.moveTo(hx + 18, hy - H); g.bezierCurveTo(hx + 30, hy - 30, hx + 8, hy + 40, hx + 26, hy + 120); g.lineTo(hx + 200, hy + 200); g.lineTo(hx + 200, hy - 200); g.closePath(); g.fill();
  g.fillStyle = "rgba(60,52,46,.35)"; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(hx + s * (W - 6), hy + 34); g.quadraticCurveTo(hx + s * 30, hy + 52, hx + s * 26, hy + 86); g.quadraticCurveTo(hx + s * 48, hy + 70, hx + s * (W - 4), hy + 44); g.closePath(); g.fill();
    ell(g, hx + s * (W - 10), hy - 26, 14, 24, s * 0.2); g.fill(); }
  g.fillStyle = "rgba(120,96,70,.35)"; for (let i = 0; i < 9; i++) { ell(g, hx - 40 + rnd(i) * 80, hy - H + 22 + rnd(i + 30) * 60, 2 + rnd(i + 9) * 4, 2 + rnd(i + 19) * 3); g.fill(); }
  g.strokeStyle = "rgba(70,60,52,.55)"; g.lineWidth = 2.2; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(hx - 38 + i * 3, hy - 58 + i * 9); g.quadraticCurveTo(hx, hy - 66 + i * 9, hx + 38 - i * 3, hy - 58 + i * 9); g.stroke(); }
  g.restore();
  g.save(); head(); g.clip(); head(); g.strokeStyle = RIM; g.lineWidth = 9; g.translate(-3, 0); g.stroke(); g.restore();
  head(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  // comb-over
  g.strokeStyle = "#3a332c"; g.lineWidth = 2.6; for (let i = 0; i < 13; i++) { g.beginPath(); g.moveTo(hx - W + 8, hy - 28 - i * 4.5); g.quadraticCurveTo(hx - 4, hy - H + 2 + i * 3.4, hx + W - 6, hy - 46 - i * 3); g.stroke(); }
  g.strokeStyle = "rgba(200,200,205,.5)"; g.lineWidth = 1.2; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(hx - 20 + i * 12, hy - H + 8); g.quadraticCurveTo(hx - 10 + i * 12, hy - H - 14, hx + i * 14, hy - H - 6); g.stroke(); }
  // brow ridge
  g.strokeStyle = "rgba(60,50,44,.7)"; g.lineWidth = 3.5; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(hx + s * 8, hy - 38); g.quadraticCurveTo(hx + s * 30, hy - 50, hx + s * 54, hy - 36); g.stroke(); }
  // eyes
  for (const s of [-1, 1]) {
    const ex = hx + s * 29, ey = hy - 10, r = 22;
    g.fillStyle = rg(g, ex, ey, r * 0.9, r * 1.75, [[0, "rgba(30,20,22,.9)"], [0.6, "rgba(50,35,35,.45)"], [1, "rgba(60,50,45,0)"]]); ell(g, ex, ey + 2, r * 1.75, r * 1.6); g.fill();
    g.fillStyle = rg(g, ex - s * 4, ey - 6, 2, r, [[0, "#ffffff"], [0.65, red > 0.5 ? "#f4d2cc" : "#f1ece3"], [1, `rgba(${190 + 50 * red},${120 - 80 * red},${110 - 80 * red},1)`]]); ell(g, ex, ey, r, r); g.fill();
    g.strokeStyle = `rgba(185,18,22,${0.3 + 0.65 * red})`; g.lineWidth = 1.5;
    for (let k = 0; k < 11; k++) { const a = k * 0.57 + s, x0 = ex + Math.cos(a) * r, y0 = ey + Math.sin(a) * r, d = 0.3 + 0.3 * red + 0.1 * rnd(k);
      g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(ex + Math.cos(a + 0.35) * r * 0.65, ey + Math.sin(a + 0.35) * r * 0.65, ex + Math.cos(a + 0.12) * r * d, ey + Math.sin(a + 0.12) * r * d); g.stroke(); }
    g.strokeStyle = `rgba(140,18,24,${0.45 + 0.5 * red})`; g.lineWidth = 4.5; ell(g, ex, ey, r + 1.5, r + 1.5); g.stroke();
    g.strokeStyle = INK; g.lineWidth = 4; ell(g, ex, ey, r + 4.5, r + 4.5); g.stroke();
    const px = ex + look * 9;
    g.fillStyle = "#6f7a74"; ell(g, px, ey, 6, 6); g.fill(); g.fillStyle = "#050405"; ell(g, px, ey, 2.8, 2.8); g.fill();
    g.fillStyle = "rgba(255,255,255,.95)"; ell(g, px - 5, ey - 6, 3.2, 3.2); g.fill();
    if (red > 0.6) { g.fillStyle = "rgba(220,235,255,.75)"; ell(g, ex - s * 5, ey + r - 1, 3, 5.5); g.fill(); }
    g.strokeStyle = "rgba(70,55,55,.75)"; g.lineWidth = 2.6; for (let k = 0; k < 2; k++) { g.beginPath(); g.arc(ex, ey + 4 + k * 7, r + 7 + k * 3, 0.22 * Math.PI, 0.78 * Math.PI); g.stroke(); }
  }
  // nose
  const nw = 1 + 0.5 * press;
  g.fillStyle = "rgba(80,68,60,.45)"; g.beginPath(); g.moveTo(hx + 3, hy - 22); g.quadraticCurveTo(hx + 10 * nw, hy + 16, hx + 12 * nw, hy + 34); g.lineTo(hx + 3, hy + 34); g.closePath(); g.fill();
  g.strokeStyle = INK; g.lineWidth = 3.5; g.beginPath(); g.moveTo(hx - 2, hy - 20); g.quadraticCurveTo(hx - 9 * nw, hy + 22, hx - 13 * nw, hy + 32); g.quadraticCurveTo(hx, hy + 42, hx + 13 * nw, hy + 32); g.stroke();
  g.fillStyle = "#3a2a28"; for (const s of [-1, 1]) { ell(g, hx + s * 6 * nw, hy + 34, 3.6 * nw, 2.4); g.fill(); }
  if (press > 0.3) { g.fillStyle = `rgba(235,225,215,${0.35 * press})`; ell(g, hx, hy + 30, 16 * nw, 9); g.fill(); }
  g.strokeStyle = "rgba(60,50,44,.65)"; g.lineWidth = 3; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(hx + s * 18, hy + 34); g.quadraticCurveTo(hx + s * 50, hy + 58, hx + s * 52, hy + 80); g.stroke(); }
  // the grin
  const my = hy + 66, mw = 50 + 7 * press, op = 5 + 48 * talk;
  const mouth = () => { g.beginPath(); g.moveTo(hx - mw, my - 18); g.quadraticCurveTo(hx, my + 18 + op, hx + mw, my - 18); g.quadraticCurveTo(hx, my + 3, hx - mw, my - 18); g.closePath(); };
  mouth(); g.fillStyle = "#1c0a0d"; g.fill();
  g.save(); mouth(); g.clip();
  g.fillStyle = "#6e2a30"; g.fillRect(hx - mw, my - 20, mw * 2, 12);
  for (let i = -6; i <= 6; i++) { if (i === -3 || i === 4) continue; const x = hx + i * 7.6, y = my - 6 - Math.abs(i) * 1.6; g.fillStyle = i % 2 ? "#ddd2b4" : "#e9e0c6"; g.beginPath(); g.rect(x - 3.2, y, 6.4, 9 + talk * 3); g.fill(); g.strokeStyle = "rgba(60,40,30,.6)"; g.lineWidth = 1; g.stroke(); }
  if (talk > 0.2) for (let i = -4; i <= 4; i++) { if (i === 1) continue; g.fillStyle = "#d8ccae"; g.fillRect(hx + i * 7.6 - 3, my + op * 0.75 - 2, 6, 7); }
  g.restore();
  mouth(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
  g.strokeStyle = "#9e8079"; g.lineWidth = 3; g.beginPath(); g.moveTo(hx - mw + 4, my - 17); g.quadraticCurveTo(hx, my + 1, hx + mw - 4, my - 17); g.stroke();
  g.strokeStyle = "rgba(60,30,30,.7)"; g.lineWidth = 1.4; for (let i = -3; i <= 3; i++) { const x = hx + i * 12; g.beginPath(); g.moveTo(x, my + 12 + op * 0.9); g.lineTo(x + 2, my + 6 + op * 0.9); g.stroke(); }
  g.strokeStyle = INK; g.lineWidth = 3; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(hx + s * mw, my - 18); g.quadraticCurveTo(hx + s * (mw + 8), my - 24, hx + s * (mw + 6), my - 30); g.stroke(); }
  g.strokeStyle = "rgba(60,50,44,.5)"; g.lineWidth = 2.5; g.beginPath(); g.arc(hx, my + 44 + op * 0.4, 9, 1.15 * Math.PI, 1.85 * Math.PI); g.stroke();
  g.fillStyle = "rgba(60,55,50,.35)"; for (let i = 0; i < 40; i++) { const a = rnd(i + 50) * Math.PI, rr = 40 + rnd(i + 70) * 14; ell(g, hx + Math.cos(a) * rr * 0.9, my + 4 + Math.sin(a) * rr * 0.55, 1.1, 1.1); g.fill(); }
  if (press > 0.3) { g.fillStyle = rg(g, hx, my + 6, 4, 70, [[0, `rgba(230,238,250,${0.45 * press})`], [1, "rgba(230,238,250,0)"]]); ell(g, hx, my + 6, 70, 46); g.fill(); }
  g.restore(); g.restore();
};
