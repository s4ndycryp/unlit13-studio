// THE NEIGHBOUR (The Neighbour Who Never Blinks): an original painted villain on the 600x1000 card canvas, soles at y 975.
// v3: an ordinary wrinkled old man (glasses, side parting, polite smile) whose stare never blinks. v2 (detail pass): a gaunt old man, skull-like head with sunken eye sockets, two-tone cel shading + a cold rim light,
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
  shaded(g, () => { g.beginPath(); g.moveTo(cx - 27, 168); g.lineTo(cx - 30, 262); g.lineTo(cx + 30, 262); g.lineTo(cx + 27, 168); g.closePath(); }, SKIN, SKIN_SH, 5, cx + 6);
  g.strokeStyle = "rgba(70,60,52,.6)"; g.lineWidth = 2.5; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 4, 190); g.lineTo(cx + s * 13, 258); g.stroke(); }
  g.beginPath(); g.moveTo(cx - 4, 214); g.quadraticCurveTo(cx, 222, cx + 4, 214); g.stroke();
  const hx = cx, hy = 104, W = 62 * (1 + 0.12 * press), H = 100 * (1 - 0.05 * press);
  // (v3) an ordinary old man: realistic proportions, wrinkles, glasses, neat grey hair. The creep is in the details:
  // the eyes never blink and show white all round, the polite smile is a little too wide and never reaches the eyes.
  const SK = "#cdbfae", SKS = "#8f8072", WR = "rgba(92,70,58,.55)";
  // turkey neck folds
  g.strokeStyle = WR; g.lineWidth = 2; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(cx - 14, 196 + k * 16); g.quadraticCurveTo(cx, 206 + k * 16, cx + 14, 196 + k * 16); g.stroke(); }
  for (const s of [-1, 1]) { shaded(g, () => ell(g, hx + s * (W - 1), hy + 6, 12, 21), SK, SKS, 4.5, s > 0 ? hx : hx + 9999, false); g.strokeStyle = "rgba(90,60,55,.6)"; g.lineWidth = 2; g.beginPath(); g.arc(hx + s * (W - 1), hy + 6, 7, -1.2, 1.2); g.stroke();
    g.fillStyle = "rgba(150,90,80,.35)"; ell(g, hx + s * (W + 1), hy + 20, 5, 8); g.fill(); } // long old-man earlobes
  // head: broad crown, soft temples, jowls that hang a little past the jaw
  const head = () => { g.beginPath(); g.moveTo(hx, hy - H);
    g.bezierCurveTo(hx + W + 2, hy - H, hx + W + 2, hy - 40, hx + W - 2, hy - 4);
    g.bezierCurveTo(hx + W + 2, hy + 30, hx + W + 4, hy + 60, hx + W - 10, hy + 80);
    g.bezierCurveTo(hx + W - 26, hy + 104, hx + 20, hy + 114, hx, hy + 114);
    g.bezierCurveTo(hx - 20, hy + 114, hx - W + 26, hy + 104, hx - W + 10, hy + 80);
    g.bezierCurveTo(hx - W - 4, hy + 60, hx - W - 2, hy + 30, hx - W + 2, hy - 4);
    g.bezierCurveTo(hx - W - 2, hy - 40, hx - W - 2, hy - H, hx, hy - H); g.closePath(); };
  head(); g.fillStyle = rg(g, hx - 20, hy - 30, 10, 165, [[0, "#e2d6c6"], [0.5, SK], [1, "#a39280"]]); g.fill();
  g.save(); head(); g.clip();
  g.fillStyle = "rgba(70,55,48,.3)"; g.beginPath(); g.moveTo(hx + 20, hy - H); g.bezierCurveTo(hx + 34, hy - 30, hx + 12, hy + 40, hx + 30, hy + 120); g.lineTo(hx + 200, hy + 200); g.lineTo(hx + 200, hy - 200); g.closePath(); g.fill();
  // under-cheekbone hollows + jowl shadow
  for (const s of [-1, 1]) { g.fillStyle = rg(g, hx + s * 44, hy + 44, 2, 26, [[0, "rgba(80,60,52,.2)"], [1, "rgba(80,60,52,0)"]]); ell(g, hx + s * 44, hy + 44, 26, 30); g.fill(); }
  // age spots + sallow blotches
  for (let i = 0; i < 14; i++) { g.fillStyle = i % 3 ? "rgba(130,98,70,.32)" : "rgba(150,110,120,.18)"; ell(g, hx - 46 + rnd(i) * 92, hy - H + 30 + rnd(i + 30) * 120, 2 + rnd(i + 9) * 5, 2 + rnd(i + 19) * 4); g.fill(); }
  // forehead: five deep wavy lines + the "11" frown lines
  g.strokeStyle = WR; g.lineWidth = 2.4; for (let i = 0; i < 5; i++) { const y = hy - 70 + i * 8; g.beginPath(); g.moveTo(hx - 36 + i * 2, y + 2); g.bezierCurveTo(hx - 14, y - 4, hx + 4, y + 4, hx + 36 - i * 2, y - 1); g.stroke(); }
  g.lineWidth = 2; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(hx + s * 5, hy - 34); g.lineTo(hx + s * 4, hy - 22); g.stroke(); }
  // stubble shadow round the jaw
  g.fillStyle = "rgba(70,66,62,.16)"; g.beginPath(); g.moveTo(hx - W, hy + 50); g.quadraticCurveTo(hx, hy + 70, hx + W, hy + 50); g.lineTo(hx + W, hy + 130); g.lineTo(hx - W, hy + 130); g.closePath(); g.fill();
  g.fillStyle = "rgba(55,50,48,.4)"; for (let i = 0; i < 70; i++) { const a = rnd(i + 50) * Math.PI, rr = 38 + rnd(i + 70) * 22; ell(g, hx + Math.cos(a) * rr * 1.05, hy + 64 + Math.sin(a) * rr * 0.75, 0.9, 0.9); g.fill(); }
  // neat grey hair, side parting, thin at the temples
  const hair = () => { g.beginPath(); g.moveTo(hx - W - 2, hy - 18); g.bezierCurveTo(hx - W - 6, hy - H - 6, hx + W + 6, hy - H - 10, hx + W + 2, hy - 22);
    g.quadraticCurveTo(hx + W - 8, hy - 52, hx + 34, hy - 74); g.quadraticCurveTo(hx - 4, hy - 86, hx - 30, hy - 74); g.quadraticCurveTo(hx - W + 6, hy - 56, hx - W - 2, hy - 18); g.closePath(); };
  hair(); g.fillStyle = rg(g, hx - 16, hy - H, 4, 110, [[0, "#c9c8c4"], [0.6, "#9d9b96"], [1, "#6f6d69"]]); g.fill();
  g.strokeStyle = "rgba(60,58,55,.55)"; g.lineWidth = 1.6; for (let i = 0; i < 16; i++) { const x0 = hx - 18 + (i - 4) * 1.5; g.beginPath(); g.moveTo(x0, hy - H + 4); g.quadraticCurveTo(hx + 10 + i * 3, hy - H - 2 + i * 2, hx + W - 4 - (15 - i) * 0.6, hy - 30 - i * 2.4); g.stroke(); }
  for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(hx - 22, hy - H + 6 + i * 2); g.quadraticCurveTo(hx - W + 4, hy - H + 18 + i * 6, hx - W, hy - 26 + i * 2); g.stroke(); }
  g.strokeStyle = "rgba(225,205,190,.8)"; g.lineWidth = 2; g.beginPath(); g.moveTo(hx - 20, hy - H + 2); g.quadraticCurveTo(hx - 23, hy - H + 20, hx - 26, hy - 72); g.stroke(); // the parting
  g.restore();
  g.save(); head(); g.clip(); head(); g.strokeStyle = RIM; g.lineWidth = 9; g.translate(-3, 0); g.stroke(); g.restore();
  head(); g.strokeStyle = INK; g.lineWidth = 5.5; g.stroke();
  // brows: thin, wiry, grey, raised a little too high (interested in you)
  for (const s of [-1, 1]) for (let k = 0; k < 9; k++) { const t = k / 8; g.strokeStyle = k % 2 ? "#8a8783" : "#5d5a56"; g.lineWidth = 2;
    const x = hx + s * (10 + t * 34), y = hy - 34 - Math.sin(t * Math.PI) * 6 + t * 3 - 2 * red; g.beginPath(); g.moveTo(x, y + 3); g.lineTo(x + s * 7, y - 2 - (k === 7 ? 4 : 0)); g.stroke(); }
  // eyes: normal size, almond, white showing all round the small iris, they get wider + redder as the story goes on
  const open = 1 + 0.35 * red;
  for (const s of [-1, 1]) {
    const ex = hx + s * 26, ey = hy - 9, L = 15;
    const eye = () => { g.beginPath(); g.moveTo(ex - L, ey + 1); g.quadraticCurveTo(ex - s * 2, ey - 15 * open, ex + L, ey + (s > 0 ? -1 : 1)); g.quadraticCurveTo(ex + s * 2, ey + 11 * open, ex - L, ey + 1); g.closePath(); };
    g.fillStyle = "rgba(60,40,40,.28)"; ell(g, ex, ey, 22, 17); g.fill(); // sunken socket shade
    eye(); g.fillStyle = rg(g, ex, ey, 2, L, [[0, "#f6f0e6"], [0.7, `rgb(${238},${222 - 60 * red},${210 - 70 * red})`], [1, `rgb(${210 + 30 * red},${150 - 70 * red},${140 - 70 * red})`]]); g.fill();
    g.save(); eye(); g.clip();
    g.strokeStyle = `rgba(185,25,30,${0.25 + 0.6 * red})`; g.lineWidth = 1; for (let k = 0; k < 8; k++) { const a = k * 0.8 + s, x0 = ex + Math.cos(a) * L, y0 = ey + Math.sin(a) * 9; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(ex + Math.cos(a + 0.3) * 9, ey + Math.sin(a + 0.3) * 6, ex + Math.cos(a) * 6, ey + Math.sin(a) * 4); g.stroke(); }
    const px = ex + look * 6;
    g.fillStyle = "#6f7f86"; ell(g, px, ey - 1, 5.6, 5.6); g.fill(); g.strokeStyle = "#3c464a"; g.lineWidth = 1.2; g.stroke();
    g.fillStyle = "#050405"; ell(g, px, ey - 1, 1.9, 1.9); g.fill(); g.fillStyle = "rgba(255,255,255,.95)"; ell(g, px - 2.5, ey - 3.5, 1.6, 1.6); g.fill();
    g.restore();
    eye(); g.strokeStyle = INK; g.lineWidth = 2; g.stroke();
    g.lineWidth = 3.4; g.beginPath(); g.moveTo(ex - L, ey + 1); g.quadraticCurveTo(ex - s * 2, ey - 15 * open, ex + L, ey + (s > 0 ? -1 : 1)); g.stroke(); // upper lid line
    g.strokeStyle = WR; g.lineWidth = 2.2; g.beginPath(); g.moveTo(ex - L - 2, ey - 4); g.quadraticCurveTo(ex, ey - 22 * open, ex + L + 3, ey - 5); g.stroke(); // hooded lid fold
    for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(ex - 13 + k, ey + 9 + k * 5); g.quadraticCurveTo(ex, ey + 15 + k * 6, ex + 13 - k, ey + 9 + k * 5); g.stroke(); } // bags
    for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(ex + s * (L + 3), ey - 2 + k * 5); g.lineTo(ex + s * (L + 13), ey - 7 + k * 8); g.stroke(); } // crow's feet
    if (red > 0.6) { g.fillStyle = "rgba(220,235,255,.75)"; ell(g, ex - s * 4, ey + 10, 2.2, 4.5); g.fill(); }
  }
  // glasses: thin wire frames; a cold glare across the top of each lens, never over the pupils
  g.strokeStyle = "#5b4a32"; g.lineWidth = 2.6;
  for (const s of [-1, 1]) { const ex = hx + s * 26, ey = hy - 8;
    g.beginPath(); g.roundRect(ex - 22, ey - 17, 44, 32, 12); g.stroke();
    g.save(); g.beginPath(); g.roundRect(ex - 22, ey - 17, 44, 32, 12); g.clip();
    g.fillStyle = "rgba(200,220,255,.08)"; g.fillRect(ex - 24, ey - 20, 48, 40);
    g.fillStyle = "rgba(225,238,255,.4)"; g.beginPath(); g.moveTo(ex - 22, ey - 10); g.lineTo(ex - 6, ey - 18); g.lineTo(ex + 2, ey - 18); g.lineTo(ex - 22, ey - 2); g.closePath(); g.fill();
    g.restore();
    g.beginPath(); g.moveTo(ex + s * 22, ey - 6); g.lineTo(hx + s * (W - 4), hy - 2); g.stroke(); }
  g.beginPath(); g.moveTo(hx - 4, hy - 14); g.quadraticCurveTo(hx, hy - 19, hx + 4, hy - 14); g.stroke();
  // nose: a bigger, fleshy old man's nose
  const nw = 1 + 0.5 * press;
  g.fillStyle = "rgba(85,66,56,.35)"; g.beginPath(); g.moveTo(hx + 4, hy - 14); g.quadraticCurveTo(hx + 10 * nw, hy + 14, hx + 15 * nw, hy + 32); g.lineTo(hx + 3, hy + 36); g.closePath(); g.fill();
  g.fillStyle = "rgba(190,120,110,.25)"; ell(g, hx, hy + 30, 12 * nw, 9); g.fill();
  g.strokeStyle = INK; g.lineWidth = 3.2; g.beginPath(); g.moveTo(hx - 4, hy - 12); g.quadraticCurveTo(hx - 8 * nw, hy + 16, hx - 16 * nw, hy + 30); g.quadraticCurveTo(hx - 20 * nw, hy + 38, hx - 10 * nw, hy + 40); g.quadraticCurveTo(hx, hy + 44, hx + 10 * nw, hy + 40); g.quadraticCurveTo(hx + 20 * nw, hy + 38, hx + 16 * nw, hy + 30); g.stroke();
  g.fillStyle = "#3a2a28"; for (const s of [-1, 1]) { ell(g, hx + s * 7 * nw, hy + 37, 3.8 * nw, 2.2, s * 0.3); g.fill(); }
  if (press > 0.3) { g.fillStyle = `rgba(235,225,215,${0.35 * press})`; ell(g, hx, hy + 32, 16 * nw, 9); g.fill(); }
  // deep nose-to-mouth folds + marionette lines
  g.strokeStyle = "rgba(75,55,46,.7)"; g.lineWidth = 3; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(hx + s * 20, hy + 32); g.bezierCurveTo(hx + s * 40, hy + 46, hx + s * 50, hy + 60, hx + s * 52, hy + 74); g.stroke();
    g.lineWidth = 2.2; g.beginPath(); g.moveTo(hx + s * 49, hy + 76); g.quadraticCurveTo(hx + s * 46, hy + 92, hx + s * 40, hy + 104); g.stroke(); g.lineWidth = 3; }
  // the smile: thin pale lips pressed together and stretched a little too wide; when he talks, small yellow teeth
  const my = hy + 64, mw = 44 + 6 * press + 4 * red, op = 2 + 24 * talk;
  const mouth = () => { g.beginPath(); g.moveTo(hx - mw, my - 8); g.quadraticCurveTo(hx, my + 10 + op, hx + mw, my - 8); g.quadraticCurveTo(hx, my + 4, hx - mw, my - 8); g.closePath(); };
  g.fillStyle = "#a6857c"; g.beginPath(); g.moveTo(hx - mw + 2, my - 8); g.quadraticCurveTo(hx - 10, my - 4, hx, my - 1); g.quadraticCurveTo(hx + 10, my - 4, hx + mw - 2, my - 8); g.quadraticCurveTo(hx, my + 4, hx - mw + 2, my - 8); g.fill(); // upper lip
  mouth(); g.fillStyle = "#1c0a0d"; g.fill();
  g.save(); mouth(); g.clip();
  for (let i = -5; i <= 5; i++) { const x = hx + i * 7.2, y = my - 2 - Math.abs(i) * 1; g.fillStyle = i % 2 ? "#cfc092" : "#ddd0a6"; g.beginPath(); g.rect(x - 3.3, y, 6.6, 7 + talk * 4); g.fill(); g.strokeStyle = "rgba(70,50,30,.6)"; g.lineWidth = 1; g.stroke(); }
  g.restore();
  mouth(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke();
  g.fillStyle = "#9c7b72"; g.beginPath(); g.moveTo(hx - mw + 6, my - 5); g.quadraticCurveTo(hx, my + 14 + op, hx + mw - 6, my - 5); g.quadraticCurveTo(hx, my + 20 + op, hx - mw + 6, my - 5); g.fill(); // lower lip
  g.strokeStyle = INK; g.lineWidth = 2.6; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(hx + s * (mw - 1), my - 9); g.quadraticCurveTo(hx + s * (mw + 7), my - 12, hx + s * (mw + 6), my - 18); g.stroke(); } // dimpled corners
  g.strokeStyle = "rgba(75,55,46,.55)"; g.lineWidth = 2.2; g.globalAlpha = 0.5; g.beginPath(); g.moveTo(hx - 7, my + 30 + op * 0.4); g.quadraticCurveTo(hx, my + 27 + op * 0.4, hx + 7, my + 30 + op * 0.4); g.stroke(); g.globalAlpha = 1; // chin crease
  if (press > 0.3) { g.fillStyle = rg(g, hx, my + 6, 4, 70, [[0, `rgba(230,238,250,${0.45 * press})`], [1, "rgba(230,238,250,0)"]]); ell(g, hx, my + 6, 70, 46); g.fill(); }
  g.restore(); g.restore();
};
