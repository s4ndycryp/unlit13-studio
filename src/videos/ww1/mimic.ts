// THE DRIVER (door1): an original painted villain on the 600x1000 card canvas, soles at y 975.
// Something wearing a parcel courier's uniform. Too tall, too thin, the jacket buttoned one hole off, and each arm bends
// twice (two elbows). Its face is still "loading": a pale blank that tries on features. face: "half" = almost a face,
// "load" = glitching blocks, "me" = the narrator's nose and glasses on it. side = eyelids that close sideways.
export type MimicOpts = { face?: "half" | "load" | "me"; talk?: boolean; side?: boolean; hold?: "parcel" | "screen" | "none"; seed?: number };
const INK = "#120c10";
const ell = (g: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); };
export const mimicFront = (g: CanvasRenderingContext2D, o: MimicOpts) => {
  const cx = 300, UNI = "#6e4b2a", UNI2 = "#4e331c", SK = "#d8d2c4", face = o.face ?? "half", hold = o.hold ?? "parcel";
  let s0 = (o.seed ?? 7) * 9301 + 49297; const rnd = () => ((s0 = (s0 * 9301 + 49297) % 233280) / 233280);
  g.save(); g.lineJoin = "round"; g.lineCap = "round"; g.strokeStyle = INK;
  // legs: long and thin, trousers, black boots
  for (const s of [-1, 1]) { g.fillStyle = UNI2; g.lineWidth = 6; g.beginPath(); g.moveTo(cx + s * 8, 600); g.lineTo(cx + s * 52, 600); g.lineTo(cx + s * 40, 935); g.lineTo(cx + s * 14, 935); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#16120f"; g.beginPath(); g.moveTo(cx + s * 12, 930); g.lineTo(cx + s * 44, 930); g.lineTo(cx + s * 66, 972); g.lineTo(cx + s * 8, 972); g.closePath(); g.fill(); g.stroke(); }
  // jacket: long, narrow, buttoned one hole off so it hangs crooked
  g.fillStyle = UNI; g.lineWidth = 7; g.beginPath(); g.moveTo(cx - 70, 300); g.quadraticCurveTo(cx - 84, 460, cx - 66, 620); g.lineTo(cx + 70, 640); g.quadraticCurveTo(cx + 86, 460, cx + 70, 300);
  g.quadraticCurveTo(cx, 280, cx - 70, 300); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#e0b43a"; g.fillRect(cx - 74, 470, 150, 16); g.strokeRect(cx - 74, 470, 150, 16); // the courier stripe
  g.lineWidth = 4; g.beginPath(); g.moveTo(cx + 4, 300); g.lineTo(cx - 6, 630); g.stroke();
  g.fillStyle = "#c9a256"; for (let i = 0; i < 5; i++) { ell(g, cx - 18 + (i === 0 ? 0 : 6), 340 + i * 58, 7, 7); g.fill(); g.stroke(); }
  g.fillStyle = "#f2efe6"; g.fillRect(cx + 26, 360, 34, 44); g.strokeRect(cx + 26, 360, 34, 44); g.fillStyle = INK; g.fillRect(cx + 32, 368, 22, 4); g.fillRect(cx + 32, 378, 16, 3); // ID badge, no photo
  // arms: each bends twice (two elbows), the forearms meet at the waist to hold the parcel or the scanner
  const arm = (s: number) => { const pts: [number, number][] = [[cx + s * 70, 315], [cx + s * 128, 420], [cx + s * 96, 505], [cx + s * 40, 560]];
    for (const [w, c] of [[30, INK], [20, UNI]] as [number, string][]) { g.lineWidth = w; g.strokeStyle = c; g.beginPath(); g.moveTo(...pts[0]); for (const p of pts.slice(1)) g.lineTo(...p); g.stroke(); }
    g.fillStyle = UNI2; g.strokeStyle = INK; g.lineWidth = 4; for (const p of pts.slice(1, 3)) { ell(g, p[0], p[1], 12, 12); g.fill(); g.stroke(); }
    g.fillStyle = SK; ell(g, pts[3][0], pts[3][1] + 4, 16, 14); g.fill(); g.stroke();
    for (let k = 0; k < 4; k++) { g.lineWidth = 6; g.beginPath(); g.moveTo(pts[3][0] - s * 6, pts[3][1] + 10); g.lineTo(pts[3][0] - s * (14 + k * 7), pts[3][1] + 38 + k * 4); g.stroke(); } };
  arm(-1); arm(1);
  if (hold === "parcel") { g.fillStyle = "#c79a5c"; g.lineWidth = 6; g.fillRect(cx - 70, 530, 140, 96); g.strokeRect(cx - 70, 530, 140, 96); g.fillStyle = "#b08447"; g.fillRect(cx - 8, 530, 16, 96);
    g.fillStyle = "#f6f3ea"; g.fillRect(cx - 56, 548, 44, 30); g.lineWidth = 3; g.strokeRect(cx - 56, 548, 44, 30); g.fillStyle = INK; g.fillRect(cx - 52, 555, 30, 4); g.fillRect(cx - 52, 565, 22, 3); }
  if (hold === "screen") { g.fillStyle = "#1d1f24"; g.lineWidth = 6; g.fillRect(cx - 54, 500, 108, 150); g.strokeRect(cx - 54, 500, 108, 150); g.fillStyle = "#cfe6d8"; g.fillRect(cx - 42, 514, 84, 110);
    g.strokeStyle = "#1b2a6a"; g.lineWidth = 5; g.beginPath(); g.moveTo(cx - 34, 590); g.bezierCurveTo(cx - 20, 556, cx - 8, 610, cx + 2, 580); g.bezierCurveTo(cx + 8, 566, cx + 10, 600, cx + 16, 588); g.stroke(); g.strokeStyle = INK; }
  // neck: too long
  g.fillStyle = SK; g.lineWidth = 6; g.fillRect(cx - 18, 200, 36, 100); g.strokeRect(cx - 18, 200, 36, 100);
  // head: a pale smooth oval under the courier cap
  g.fillStyle = SK; g.lineWidth = 8; ell(g, cx, 150, 74, 96); g.fill(); g.stroke();
  g.fillStyle = UNI; g.beginPath(); g.moveTo(cx - 78, 112); g.quadraticCurveTo(cx, 20, cx + 78, 112); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#e0b43a"; g.fillRect(cx - 78, 100, 156, 14); g.strokeRect(cx - 78, 100, 156, 14);
  g.fillStyle = UNI2; g.beginPath(); g.moveTo(cx - 80, 112); g.quadraticCurveTo(cx - 20, 136, cx + 40, 122); g.lineTo(cx - 80, 118); g.closePath(); g.fill(); g.stroke();
  const eyes = (lx: number, ly: number, rx: number, ry: number, r1: number, r2: number) => {
    for (const [x, y, r] of [[lx, ly, r1], [rx, ry, r2]] as [number, number, number][]) { g.fillStyle = "#f4f1ea"; g.lineWidth = 4; ell(g, x, y, r, r * 0.9); g.fill(); g.stroke(); g.fillStyle = INK; ell(g, x, y, r * 0.42, r * 0.42); g.fill();
      if (o.side) { g.fillStyle = SK; g.beginPath(); g.ellipse(x, y, r + 2, r * 0.9 + 2, 0, 0, Math.PI * 2); g.fill(); g.lineWidth = 5; g.beginPath(); g.moveTo(x, y - r * 0.9); g.lineTo(x, y + r * 0.9); g.stroke(); } } };
  if (face === "half") { // almost a face: eyes not quite level, not quite the same size, a mouth line far too wide
    eyes(cx - 30, 150, cx + 34, 158, 15, 11);
    g.lineWidth = 5; g.beginPath(); g.moveTo(cx - 50, 205); g.quadraticCurveTo(cx, 214, cx + 52, 203); g.stroke();
  } else if (face === "load") { // glitching: blocks of skin tone shuffle, two black holes for eyes
    for (let i = 0; i < 26; i++) { g.fillStyle = ["#cfc8b8", "#e6e0d2", "#b8b0a0", "#9a9284", "#efe9dc"][Math.floor(rnd() * 5)]; g.fillRect(cx - 60 + rnd() * 100, 116 + rnd() * 110, 12 + rnd() * 26, 8 + rnd() * 16); }
    g.fillStyle = INK; ell(g, cx - 28, 152, 14, 18); g.fill(); ell(g, cx + 30, 150, 14, 18); g.fill();
    g.fillStyle = "#d8d2c4"; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(cx + 2, 160 + rnd() * 30); g.lineTo(cx - 14, 200); g.lineTo(cx + 12, 200); g.closePath(); g.fill(); g.stroke(); // the nose, sliding in
  } else { // my face on it: my glasses, my nose, its own grin
    eyes(cx - 30, 152, cx + 30, 152, 14, 14);
    g.lineWidth = 6; g.strokeStyle = "#2a2230"; ell(g, cx - 30, 152, 24, 22); g.stroke(); ell(g, cx + 30, 152, 24, 22); g.stroke(); g.beginPath(); g.moveTo(cx - 6, 150); g.lineTo(cx + 6, 150); g.stroke(); g.strokeStyle = INK;
    g.fillStyle = "#cdb8a0"; g.lineWidth = 4; g.beginPath(); g.moveTo(cx, 166); g.quadraticCurveTo(cx - 14, 196, cx - 6, 202); g.quadraticCurveTo(cx + 8, 204, cx + 10, 196); g.closePath(); g.fill(); g.stroke();
    if (o.talk) { g.fillStyle = "#1a0a0c"; g.lineWidth = 5; g.beginPath(); g.moveTo(cx - 54, 214); g.quadraticCurveTo(cx, 268, cx + 54, 214); g.quadraticCurveTo(cx, 230, cx - 54, 214); g.fill(); g.stroke();
      g.fillStyle = "#efe8d6"; for (let i = 0; i < 9; i++) { const x = cx - 44 + i * 11; g.beginPath(); g.moveTo(x, 220); g.lineTo(x + 5, 236); g.lineTo(x + 10, 221); g.fill(); } }
    else { g.lineWidth = 5; g.beginPath(); g.moveTo(cx - 58, 214); g.quadraticCurveTo(cx, 238, cx + 58, 214); g.stroke(); }
  }
  g.restore();
};
