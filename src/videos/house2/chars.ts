
export type Pose = { view: "front" | "side"; eye: number; lx: number; ly: number; mouth: "flat" | "o" | "scream" | "wobble"; brow: number; br: number; lift: number; arms: number; iris: number; walk?: boolean; ph?: number; torch?: boolean; tilt?: number };
export type Thing = { grin: number; lid: number; lean: number; reach: number; lx: number };
type G = CanvasRenderingContext2D;
const INK = "#241328", SKIN = "#f2b48c", HOOD = "#ffb21e", HOOD2 = "#e07c12", HAIR = "#4a1f3d", HAIR2 = "#6d2f55", PANT = "#2f5f9e", PANT2 = "#24487a", SHOE = "#e8476a";
const P = (g: G, d: string, fill: string | null, w = 9, stroke = INK) => { const p = new Path2D(d); if (fill) { g.fillStyle = fill; g.fill(p); } if (w) { g.strokeStyle = stroke; g.lineWidth = w; g.lineJoin = g.lineCap = "round"; g.stroke(p); } };
const E = (g: G, x: number, y: number, rx: number, ry: number, fill: string, w = 0) => { g.beginPath(); g.ellipse(x, y, Math.max(rx, 0.1), Math.max(ry, 0.1), 0, 0, 7); g.fillStyle = fill; g.fill(); if (w) { g.strokeStyle = INK; g.lineWidth = w; g.stroke(); } };
const limb = (g: G, pts: number[][], w: number, col: string) => { const d = "M " + pts.map((p) => p.join(" ")).join(" L "); P(g, d, null, w + 16); P(g, d, null, w, col); };
const face = (g: G, cx: number, cy: number, o: Pose, side: boolean) => {
  const xs = side ? [cx + 78] : [cx - 92, cx + 92];
  for (const ex of xs) {
    if (o.eye < 0.12) { P(g, `M ${ex - 52} ${cy} Q ${ex} ${cy + 24} ${ex + 52} ${cy}`, null, 12); continue; }
    const ry = 70 * o.eye, x = ex + o.lx * 22, y = cy + o.ly * 20;
    E(g, ex, cy, side ? 48 : 58, ry, "#fffdf6", 9);
    E(g, x, y, o.iris, Math.min(o.iris * 1.12, ry - 4), "#3b7d6e", 6); E(g, x, y, o.iris * 0.5, Math.min(o.iris * 0.6, ry - 8), "#140a18"); E(g, x - 10, y - 12, 9, 9, "#fff");
    P(g, `M ${ex - 62} ${cy - ry * 0.55} Q ${ex} ${cy - ry - 22} ${ex + 62} ${cy - ry * 0.55}`, null, 13);
  }
  xs.forEach((ex, i) => { const k = i === 0 && !side ? 1 : -1, y = cy - 108 - 35 * (o.eye - 1); P(g, `M ${ex - k * 44} ${y + o.brow * 20} Q ${ex} ${y - 16} ${ex + k * 44} ${y - o.brow * 26}`, null, 14, HAIR); });
  g.globalAlpha = 0.4; for (const ex of xs) E(g, ex, cy + 92, 40, 20, "#ff6f7d"); g.globalAlpha = 1;
  const mx = cx + (side ? 88 : 0), my = cy + 128;
  P(g, `M ${cx + (side ? 150 : -6)} ${cy + 48} q 20 22 -6 30`, null, 8);
  if (o.mouth === "flat") P(g, `M ${mx - 30} ${my + 4} q 30 -10 60 0`, null, 11);
  if (o.mouth === "o") { E(g, mx, my + 10, 25, 32, "#5a1030", 9); E(g, mx, my + 28, 15, 9, "#ff6f8a"); }
  if (o.mouth === "scream") { E(g, mx, my + 26, side ? 34 : 48, 64, "#4a0a24", 10); P(g, `M ${mx - 32} ${my - 18} q 32 16 64 0 l -4 14 q -28 10 -56 0 z`, "#fff", 5); E(g, mx, my + 66, 26, 16, "#ff6f8a"); }
  if (o.mouth === "wobble") P(g, `M ${mx - 42} ${my + 14} q 14 -20 28 -4 t 28 0 t 28 -6`, null, 11);
};
export const girl = (g: G, o: Pose) => {
  const side = o.view === "side", ph = o.ph ?? 0, br = o.br, bob = o.walk ? -30 * Math.abs(Math.sin(ph * 2 * Math.PI)) : 0, cx = 400, hy = 830 + bob;
  if (side) {
    const leg = (p: number, far: boolean) => {
      const a = o.walk ? Math.sin(p * 2 * Math.PI) * 0.48 : far ? 0.06 : -0.05, k = o.walk ? Math.max(0, Math.cos(p * 2 * Math.PI)) * 0.9 : 0;
      const kx = cx + Math.sin(a) * 150, ky = hy + Math.cos(a) * 150, fx = kx + Math.sin(a - k) * 150, fy = ky + Math.cos(a - k) * 150;
      limb(g, [[cx, hy], [kx, ky], [fx, fy]], 62, far ? PANT2 : PANT); P(g, `M ${fx - 34} ${fy - 18} q 70 -20 104 22 q 4 24 -20 24 l -80 0 q -18 -18 -4 -46 z`, SHOE);
    };
    const arm = (p: number, far: boolean) => {
      let a = o.walk ? Math.sin(p * 2 * Math.PI) * 0.5 : 0.05; if (!far && o.torch) a = 1.15;
      const sx = cx + 4, sy = 640 + bob + br, ex = sx + Math.sin(a) * 105, ey = sy + Math.cos(a) * 105, hx = ex + Math.sin(a + 0.35) * 95, hh = ey + Math.cos(a + 0.35) * 95;
      limb(g, [[sx, sy], [ex, ey], [hx, hh]], 56, far ? HOOD2 : HOOD);
      if (!far && o.torch) P(g, `M ${hx - 10} ${hh - 24} l 96 -10 l 26 -14 l 0 66 l -26 -12 l -96 -4 z`, "#d4476e");
      E(g, hx, hh, 30, 30, SKIN, 8);
    };
    leg(ph + 0.5, true); arm(ph, true); leg(ph, false);
    P(g, `M ${cx - 84} ${605 + bob + br} q 80 -55 160 0 q 34 120 40 262 q -120 36 -236 0 q -6 -150 36 -262 z`, HOOD); P(g, `M ${cx - 100} ${610 + bob} q -80 30 -70 110 q 50 10 90 -40 z`, HOOD2); P(g, `M ${cx - 60} ${790 + bob} q 60 -22 130 0`, null, 8);
    arm(ph + 0.5, false);
  } else {
    for (const d of [-62, 62]) { limb(g, [[cx + d * 0.8, 830], [cx + d, 975], [cx + d * 1.05, 1105]], 66, PANT); P(g, `M ${cx + d * 1.05 - 52} 1096 q 52 -30 104 0 q 16 46 -20 48 l -64 0 q -36 -4 -20 -48 z`, SHOE); }
    P(g, `M ${cx - 118} ${610 + br} q 118 -62 236 0 q 44 130 52 268 q -170 46 -340 0 q 8 -150 52 -268 z`, HOOD); P(g, `M ${cx - 82} ${785 + br} q 82 -26 164 0 l 16 66 q -98 22 -196 0 z`, HOOD2);
    P(g, `M ${cx} ${628 + br} l 0 120`, null, 8); limb(g, [[cx - 34, 612 + br], [cx - 42, 700 + br]], 10, "#fff6dc"); limb(g, [[cx + 34, 612 + br], [cx + 44, 712 + br]], 10, "#fff6dc");
    for (const d of [-1, 1]) { const sx = cx + d * 112, sy = 645 + br, ex = sx + d * (48 + 40 * o.arms), ey = sy + 115 - 90 * o.arms, hx = ex + d * (6 - 90 * o.arms), hh = ey + 105 - 190 * o.arms; limb(g, [[sx, sy], [ex, ey], [hx, hh]], 58, HOOD); E(g, hx, hh, 33, 33, SKIN, 8); }
  }
  const hx = cx + (side ? 14 : 0), y = 395 + bob + br * 1.6, L = o.lift;
  g.save(); g.translate(hx, y + 180); g.rotate(((o.tilt ?? 0) * 0.12 * Math.PI) / 180); g.translate(-hx, -(y + 180));
  if (side) { E(g, hx - 170, y - 190 - L, 108, 104, HAIR, 9); E(g, hx + 40, y - 255 - L * 1.4, 72, 70, HAIR, 9); E(g, hx - 48, y - 34, 232, 232, HAIR, 9); }
  else { E(g, hx - 205, y - 150 - L, 112, 108, HAIR, 9); E(g, hx + 196, y - 205 - L * 1.4, 84, 82, HAIR, 9); E(g, hx, y - 30, 248, 236, HAIR, 9); }
  P(g, side ? `M ${hx - 160} ${y - 30} q 0 -180 190 -180 q 170 0 170 180 q 0 195 -170 200 q -190 -5 -190 -200 z` : `M ${hx - 196} ${y - 20} q -6 -190 196 -190 q 208 0 196 190 q -10 196 -196 200 q -186 -4 -196 -200 z`, SKIN);
  if (side) { E(g, hx - 122, y + 44, 26, 36, SKIN, 8); P(g, `M ${hx - 130} ${y + 32} q 20 8 4 28`, null, 6); }
  face(g, hx + (side ? 30 : 0), y + 18, o, side);
  P(g, `M ${hx - 214} ${y + 8} q -30 -250 214 -262 q 240 6 214 262 q -34 -96 -76 -128 q -20 52 -96 62 q 30 -30 34 -70 q -74 82 -196 66 q -58 18 -94 70 z`, HAIR);
  P(g, `M ${hx - 130} ${y - 176} q 80 -44 176 -32`, null, 14, HAIR2);
  P(g, `M ${hx + 128} ${y - 190 - L * 0.5} l 62 -30 l -6 62 z M ${hx + 128} ${y - 190 - L * 0.5} l -34 -50 l -22 52 z`, "#35d0c0", 7);
  g.restore();
};
export const thing = (g: G, o: Thing) => {
  const l = o.lean;
  P(g, `M 250 1190 C 210 900 190 640 ${250 + l} 470 C ${150 + l} 300 ${230 + l} 90 ${400 + l} 80 C ${580 + l} 90 ${650 + l} 300 ${550 + l} 470 C 600 660 590 900 560 1190 z`, "#0b0515", 10, "#46207a");
  if (o.lid > 0.05) for (const [x, y] of [[330, 270], [478, 252]]) { E(g, x + l, y, 56, 42 * o.lid, "#ffe04a"); E(g, x + l + o.lx * 16, y, 9, 34 * o.lid, "#120008"); }
  if (o.grin > 0) {
    const gh = 40 + 80 * o.grin;
    P(g, `M ${282 + l} 360 Q ${405 + l} ${360 + gh * 1.7} ${530 + l} 344 Q ${405 + l} ${360 + gh * 0.5} ${282 + l} 360 z`, "#5c0626", 7, "#c01850");
    for (let i = 0; i < 13; i++) {
      const t = i / 12, x = 288 + l + 236 * t, q = (m: number) => (1 - t) ** 2 * 360 + 2 * t * (1 - t) * (360 + gh * m) + t * t * 344, a = q(0.5), b = q(1.7), h = Math.min(34, (b - a) * 0.6) + 4;
      P(g, `M ${x - 9} ${a} l 9 ${h} l 9 ${-h} z`, "#fff3d8", 3);
      if (i % 2) P(g, `M ${x - 8} ${b} l 8 ${-(b - a) * 0.4} l 8 ${(b - a) * 0.4} z`, "#fff3d8", 3);
    }
  }
  const hx = 240 - 190 * o.reach, hy = 700 - 60 * o.reach;
  limb(g, [[300, 560], [170 - 60 * o.reach, 640], [hx, hy]], 34, "#0b0515");
  for (const a of [-1.1, -0.55, 0, 0.5]) { const ex = hx - Math.cos(a) * 95, ey = hy + Math.sin(a) * 95, fx = ex - Math.cos(a + 0.7) * 80, fy = ey + Math.sin(a + 0.7) * 80, d = `M ${hx} ${hy} Q ${ex} ${ey - 18} ${ex} ${ey} Q ${ex - 30} ${ey} ${fx} ${fy}`; P(g, d, null, 24, "#46207a"); P(g, d, null, 13, "#0b0515"); }
};
