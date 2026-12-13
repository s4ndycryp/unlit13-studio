// A realistic, human-proportioned creepy figure, painted on the 600x1000 card canvas (soles at y 975).
// It is drawn with plain Canvas2D gradients, not the cartoon Pen shapes, so it reads as a real person
// standing in the cartoon world: that contrast is the scare.
export type CreepExpr = "stare" | "smile" | "grin";
export type CreepOpts = { expr: CreepExpr; tilt?: number; look?: number; seed?: number; twitch?: number; hood?: boolean };

const INK = "#120c12";
const rng = (s: number) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };

const rg = (g: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, stops: [number, string][]) => {
  const q = g.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([o, c]) => q.addColorStop(o, c)); return q;
};
const lg = (g: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, stops: [number, string][]) => {
  const q = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, c]) => q.addColorStop(o, c)); return q;
};
const ell = (g: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); };

export const creepFront = (g: CanvasRenderingContext2D, o: CreepOpts) => {
  const R = rng((o.seed ?? 7) * 9973 + 1), tilt = o.tilt ?? 0, look = o.look ?? 0, tw = o.twitch ?? 0;
  g.save(); g.lineJoin = "round"; g.lineCap = "round";
  const cx = 300, sole = 975;
  { const hx = cx + look * 4, hy = 168, W = 62, sh = 268;
  // hair behind: long, black, stringy, past the shoulders
  g.fillStyle = "#08070a"; g.beginPath(); g.moveTo(hx, hy - 90); g.quadraticCurveTo(hx - W - 16, hy - 88, hx - W - 8, hy - 20);
  g.quadraticCurveTo(hx - W - 26, hy + 90, hx - W - 14, sh + 70);
  for (let i = 0; i <= 10; i++) g.lineTo(hx - W - 14 + i * ((2 * W + 28) / 10), sh + 62 + (i % 2 ? 22 : 0) + R() * 16);
  g.quadraticCurveTo(hx + W + 26, hy + 90, hx + W + 8, hy - 20); g.quadraticCurveTo(hx + W + 16, hy - 88, hx, hy - 90); g.closePath(); g.fill();
  }
  // ---- legs: long, thin, dark trousers, bare grey ankles
  g.fillStyle = "#17151c"; g.strokeStyle = INK; g.lineWidth = 5;
  for (const s of [-1, 1]) {
    g.beginPath(); g.moveTo(cx + s * 8, 560); g.lineTo(cx + s * 44, 560); g.lineTo(cx + s * 40, sole - 34); g.lineTo(cx + s * 18, sole - 34); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#a7a59c"; g.fillRect(cx + s * 29 - 9, sole - 36, 18, 14); g.fillStyle = "#17151c";
    ell(g, cx + s * 32, sole - 12, 30, 13); g.fillStyle = "#0d0c10"; g.fill(); g.stroke(); g.fillStyle = "#17151c";
  }
  // ---- coat: long, narrow, slightly hunched, ragged hem
  const sh = 268, hem = 760;
  g.beginPath(); g.moveTo(cx - 62, sh + 6);
  g.quadraticCurveTo(cx - 80, 420, cx - 74, hem);
  for (let i = 0; i <= 8; i++) g.lineTo(cx - 74 + i * 18.5, hem + (i % 2 ? 18 : 4) + R() * 10);
  g.quadraticCurveTo(cx + 80, 420, cx + 62, sh + 6); g.quadraticCurveTo(cx, sh - 18, cx - 62, sh + 6); g.closePath();
  g.fillStyle = lg(g, cx - 80, 0, cx + 80, 0, [[0, "#1d1b24"], [0.5, "#2b2833"], [1, "#16141b"]]); g.fill(); g.lineWidth = 6; g.stroke();
  g.strokeStyle = "rgba(0,0,0,.55)"; g.lineWidth = 3; g.beginPath(); g.moveTo(cx + 2, sh + 20); g.lineTo(cx - 4, hem); g.stroke();
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 30, sh + 30); g.quadraticCurveTo(cx + s * 40, 420, cx + s * 52, hem - 6); g.stroke(); }
  // ---- arms: far too long, hands hang below the knees, long grey fingers
  for (const s of [-1, 1]) {
    const ax = cx + s * 66, hy = 700 + (s > 0 ? 6 : 0);
    g.strokeStyle = INK; g.lineWidth = 34; g.beginPath(); g.moveTo(ax, sh + 18); g.quadraticCurveTo(ax + s * 14, 470, ax + s * 6, hy - 40); g.stroke();
    g.strokeStyle = "#221f29"; g.lineWidth = 26; g.stroke();
    g.fillStyle = "#b8b6ad"; g.strokeStyle = INK; g.lineWidth = 3.5;
    ell(g, ax + s * 6, hy - 22, 15, 24); g.fill(); g.stroke();
    for (let f = 0; f < 4; f++) {
      const fx = ax + s * 6 + (f - 1.5) * 7, len = 46 + (f === 1 || f === 2 ? 14 : 0) + tw * 4 * Math.sin(f * 2.1);
      g.lineWidth = 9; g.strokeStyle = INK; g.beginPath(); g.moveTo(fx, hy - 6); g.quadraticCurveTo(fx + s * 3, hy + len * 0.6, fx + s * (f - 1.5) * 2, hy + len); g.stroke();
      g.lineWidth = 5.5; g.strokeStyle = "#b8b6ad"; g.stroke();
      g.fillStyle = "#4a4640"; ell(g, fx + s * (f - 1.5) * 2, hy + len - 2, 2.4, 3.2); g.fill();
    }
  }
  // ---- head + neck, tilted about the neck base
  g.save(); g.translate(cx, sh - 6); g.rotate(tilt); g.translate(-cx, -(sh - 6));
  const hx = cx + look * 4, hy = 168, W = 62, H = 84; // head half-width / half-height: a real adult head (~1/8 of the body)
  g.fillStyle = lg(g, cx - 18, 0, cx + 18, 0, [[0, "#7d7b73"], [0.5, "#a9a79e"], [1, "#77756d"]]); g.strokeStyle = INK; g.lineWidth = 5;
  g.beginPath(); g.moveTo(cx - 19, hy + 60); g.lineTo(cx - 21, sh); g.lineTo(cx + 21, sh); g.lineTo(cx + 19, hy + 60); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = "rgba(40,34,40,.5)"; g.lineWidth = 2.5; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 10, hy + 66); g.lineTo(cx + s * 15, sh - 4); g.stroke(); }
  // skull: a long oval, narrow jaw, gaunt
  const face = () => { g.beginPath(); g.moveTo(hx, hy - H); g.bezierCurveTo(hx + W * 1.05, hy - H, hx + W * 1.02, hy + 6, hx + W * 0.78, hy + H * 0.55); g.bezierCurveTo(hx + W * 0.5, hy + H * 0.98, hx - W * 0.5, hy + H * 0.98, hx - W * 0.78, hy + H * 0.55); g.bezierCurveTo(hx - W * 1.02, hy + 6, hx - W * 1.05, hy - H, hx, hy - H); g.closePath(); };
  face(); g.fillStyle = rg(g, hx - 10, hy - 20, 10, H * 1.3, [[0, "#d8d6cc"], [0.55, "#bdbbb1"], [1, "#7f7d75"]]); g.fill();
  g.save(); face(); g.clip();
  // hollow cheeks, temples, under-eye bags, a grey-green tinge at the jaw
  for (const s of [-1, 1]) {
    g.fillStyle = rg(g, hx + s * W * 0.62, hy + 26, 2, 30, [[0, "rgba(70,62,66,.55)"], [1, "rgba(70,62,66,0)"]]); g.fillRect(hx - W * 2, hy - H, W * 4, H * 2);
    g.fillStyle = rg(g, hx + s * W * 0.9, hy - 30, 2, 26, [[0, "rgba(80,74,76,.4)"], [1, "rgba(80,74,76,0)"]]); g.fillRect(hx - W * 2, hy - H, W * 4, H * 2);
  }
  g.fillStyle = lg(g, 0, hy + 30, 0, hy + H, [[0, "rgba(90,104,86,0)"], [1, "rgba(90,104,86,.35)"]]); g.fillRect(hx - W * 2, hy - H, W * 4, H * 2);
  // veins at the temple
  g.strokeStyle = "rgba(78,92,120,.45)"; g.lineWidth = 1.6;
  for (const s of [-1, 1]) { g.beginPath(); let x = hx + s * W * 0.78, y = hy - 52; g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += s * (R() * 4 - 1); y += 7 + R() * 5; g.lineTo(x, y); } g.stroke(); }
  g.restore();
  face(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  // ---- eyes: deep sockets, then real eyes (white all around a small grey iris: the "too awake" stare) or black
  const ey = hy - 12, ex = W * 0.42, black = o.expr === "grin";
  for (const s of [-1, 1]) {
    const x = hx + s * ex;
    g.fillStyle = rg(g, x, ey + 2, 4, 30, [[0, "rgba(20,12,16,.85)"], [0.6, "rgba(40,28,34,.55)"], [1, "rgba(60,50,54,0)"]]); ell(g, x, ey + 2, 30, 24); g.fill();
    ell(g, x, ey, 15, black ? 13 : 10.5); g.fillStyle = black ? "#050304" : "#e9e4d6"; g.fill();
    if (!black) {
      g.save(); ell(g, x, ey, 15, 10.5); g.clip();
      g.strokeStyle = "rgba(170,30,34,.55)"; g.lineWidth = 0.9;
      for (let v = 0; v < 5; v++) { const a = R() * Math.PI * 2; g.beginPath(); g.moveTo(x + Math.cos(a) * 15, ey + Math.sin(a) * 10); g.quadraticCurveTo(x + Math.cos(a + 0.4) * 10, ey + Math.sin(a + 0.4) * 7, x + Math.cos(a) * 7, ey + Math.sin(a) * 5); g.stroke(); }
      const ix = x + look * 4;
      ell(g, ix, ey, 6.2, 6.2); g.fillStyle = rg(g, ix, ey, 1, 6.2, [[0, "#6f746e"], [1, "#9ca39b"]]); g.fill();
      g.strokeStyle = "#2a2a28"; g.lineWidth = 1.2; g.stroke();
      ell(g, ix, ey, 1.8, 1.8); g.fillStyle = "#050304"; g.fill();
      g.restore();
    } else {
      ell(g, x + 2, ey - 3, 1.6, 1.6); g.fillStyle = "#ff2b2b"; g.fill();
    }
    g.strokeStyle = INK; g.lineWidth = 3; ell(g, x, ey, 15, black ? 13 : 10.5); g.stroke();
    // heavy upper lid line + lower lid crease, no lashes: lidless-looking
    g.lineWidth = 2; g.strokeStyle = "rgba(30,20,24,.7)"; g.beginPath(); g.ellipse(x, ey + 5, 17, 12, 0, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
    // brow: thin, high, pinched toward the middle
    g.lineWidth = 3.4; g.strokeStyle = "#2a2226"; g.beginPath(); g.moveTo(x - s * 16, ey - 24 - (o.expr === "stare" ? 3 : 0)); g.quadraticCurveTo(x, ey - 31, x + s * 18, ey - 27); g.stroke();
  }
  // ---- nose: long, thin, shaded, two nostrils
  g.strokeStyle = "rgba(60,52,56,.75)"; g.lineWidth = 2.4;
  g.beginPath(); g.moveTo(hx - 4, ey + 8); g.quadraticCurveTo(hx - 8, ey + 34, hx - 9, ey + 42); g.stroke();
  g.fillStyle = rg(g, hx + 3, ey + 30, 1, 12, [[0, "rgba(70,60,64,.35)"], [1, "rgba(70,60,64,0)"]]); ell(g, hx + 3, ey + 30, 10, 16); g.fill();
  g.fillStyle = "#3a2e32"; ell(g, hx - 6, ey + 45, 3.4, 2); g.fill(); ell(g, hx + 6, ey + 45, 3.4, 2); g.fill();
  // ---- mouth
  const my = hy + 46;
  if (o.expr === "stare") {
    g.strokeStyle = "#3b2a2e"; g.lineWidth = 3; g.beginPath(); g.moveTo(hx - 17, my); g.quadraticCurveTo(hx, my + 2, hx + 17, my); g.stroke();
    g.strokeStyle = "rgba(120,80,84,.5)"; g.lineWidth = 2; g.beginPath(); g.moveTo(hx - 12, my + 6); g.quadraticCurveTo(hx, my + 9, hx + 12, my + 6); g.stroke();
  } else if (o.expr === "smile") {
    // closed lips, stretched far too wide: corners nearly at the ears
    g.strokeStyle = "#3b2a2e"; g.lineWidth = 3.4; g.beginPath(); g.moveTo(hx - W * 0.86, my - 22); g.bezierCurveTo(hx - 30, my + 18, hx + 30, my + 18, hx + W * 0.86, my - 22); g.stroke();
    g.lineWidth = 1.6; g.strokeStyle = "rgba(40,28,32,.6)";
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(hx + s * W * 0.84, my - 20); g.lineTo(hx + s * W * 0.74, my - 6); g.stroke(); g.beginPath(); g.moveTo(hx + s * W * 0.7, my - 30); g.quadraticCurveTo(hx + s * W * 0.62, my - 14, hx + s * W * 0.72, my - 4); g.stroke(); }
  } else {
    // grin: lips peeled back over two rows of long, real teeth and grey gums, wider than the face should allow
    const L = W * 0.9;
    const outer = () => { g.beginPath(); g.moveTo(hx - L, my - 24); g.bezierCurveTo(hx - 40, my - 4, hx + 40, my - 4, hx + L, my - 24); g.bezierCurveTo(hx + 44, my + 36, hx - 44, my + 36, hx - L, my - 24); g.closePath(); };
    outer(); g.fillStyle = "#1a0a0e"; g.fill();
    g.save(); outer(); g.clip();
    g.fillStyle = "#6e5a5c"; g.fillRect(hx - L, my - 30, 2 * L, 14); g.fillRect(hx - L, my + 18, 2 * L, 14);
    for (const row of [-1, 1]) {
      const n = 14;
      for (let i = 0; i < n; i++) {
        const u = i / (n - 1) - 0.5, x = hx + u * 2 * L * 0.92, cy = my + (row < 0 ? -14 : 16) + 26 * u * u * (row < 0 ? -1 : -0.2) * 0.6;
        const w = 9 - Math.abs(u) * 6, h = (row < 0 ? 15 : 13) - Math.abs(u) * 6;
        g.fillStyle = lg(g, 0, cy - h, 0, cy + h, row < 0 ? [[0, "#cfc7b0"], [1, "#f1ead6"]] : [[0, "#f1ead6"], [1, "#bdb49a"]]);
        g.beginPath(); g.moveTo(x - w / 2, cy - row * h * 0.6); g.lineTo(x + w / 2, cy - row * h * 0.6); g.lineTo(x + w * 0.32, cy + row * h * 0.5); g.quadraticCurveTo(x, cy + row * h * 0.62, x - w * 0.32, cy + row * h * 0.5); g.closePath(); g.fill();
        g.strokeStyle = "rgba(40,28,24,.55)"; g.lineWidth = 1; g.stroke();
      }
    }
    g.restore();
    outer(); g.strokeStyle = "#2a1418"; g.lineWidth = 3.5; g.stroke();
    g.strokeStyle = "rgba(40,28,32,.65)"; g.lineWidth = 1.8;
    for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(hx + s * (L - 2), my - 24 + k * 5); g.lineTo(hx + s * (L + 8 + k * 3), my - 30 + k * 9); g.stroke(); }
  }
  // hair in front: a centre part, strands framing the face, two thin wet strands across it
  g.strokeStyle = "#08070a"; g.lineCap = "round";
  for (let i = 0; i < 8; i++) {
    const s = i < 4 ? -1 : 1, k = (i % 4) / 3, w = 7 + R() * 5;
    g.lineWidth = w; g.beginPath(); g.moveTo(hx + s * 3, hy - H + 3);
    g.quadraticCurveTo(hx + s * (W * 0.7 + k * 8), hy - H + 14, hx + s * (W * 0.86 + k * 10), hy + 30 + k * 60 + R() * 20); g.stroke();
  }
  g.lineWidth = 2.6; for (const x0 of [hx - 24, hx + 30]) { g.beginPath(); g.moveTo(hx, hy - H + 4); g.quadraticCurveTo(x0, hy - 50, x0 + (R() - 0.5) * 8, hy + 14 + R() * 20); g.stroke(); }
  g.restore();
  g.restore();
};
