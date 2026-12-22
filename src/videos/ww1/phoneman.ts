// THE CALLER (What if everyone vanished?): an original painted villain on the 600x1000 card canvas, soles at y 975.
// Far too tall and thin, a long grey head, black eyes with pinprick pupils and a grin far too wide. Its whole body is
// crusted with the phones of everyone it took, every screen lit and calling. One long hand holds a phone out to you.
export type CallerOpts = { tilt?: number; ring?: number; look?: number; talk?: number };
const INK = "#07080c";
const ell = (g: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); };
const rg = (g: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, st: [number, string][]) => { const q = g.createRadialGradient(x, y, r0, x, y, r1); st.forEach(([o, c]) => q.addColorStop(o, c)); return q; };
const R = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
/** one phone: dark case, lit screen, a green call dot and a name bar; bright = 0..1 */
const phone = (g: CanvasRenderingContext2D, x: number, y: number, w: number, a: number, bright: number) => {
  const h = w * 1.9; g.save(); g.translate(x, y); g.rotate(a);
  g.fillStyle = "#15161c"; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, w * 0.18); g.fill(); g.stroke();
  const sw = w * 0.82, sh = h * 0.86, b = 0.35 + 0.65 * bright;
  const q = g.createLinearGradient(0, -sh / 2, 0, sh / 2); q.addColorStop(0, `rgba(${150 + 90 * b | 0},${190 + 60 * b | 0},255,1)`); q.addColorStop(1, `rgba(${40 + 60 * b | 0},${70 + 90 * b | 0},${140 + 100 * b | 0},1)`);
  g.fillStyle = q; g.fillRect(-sw / 2, -sh / 2, sw, sh);
  g.fillStyle = `rgba(255,255,255,${0.55 * b})`; g.fillRect(-sw * 0.32, -sh * 0.3, sw * 0.64, sh * 0.07); // caller name
  g.fillStyle = `rgba(255,255,255,${0.35 * b})`; ell(g, 0, -sh * 0.08, sw * 0.18, sw * 0.18); g.fill();   // contact photo
  g.fillStyle = bright > 0.5 ? "#3ddc6a" : "#1f7a3a"; ell(g, sw * 0.2, sh * 0.3, sw * 0.12, sw * 0.12); g.fill(); // answer
  g.fillStyle = "#e0453a"; ell(g, -sw * 0.2, sh * 0.3, sw * 0.12, sw * 0.12); g.fill();                    // decline
  g.restore();
};
export const callerFront = (g: CanvasRenderingContext2D, o: CallerOpts) => {
  const tilt = o.tilt ?? 0, ring = o.ring ?? 0, look = o.look ?? 0, talk = o.talk ?? 0, cx = 300;
  g.save(); g.lineJoin = "round"; g.lineCap = "round"; g.strokeStyle = INK;
  // the cold screen-glow around it
  g.fillStyle = rg(g, cx, 470, 40, 430, [[0, "rgba(150,200,255,.30)"], [1, "rgba(150,200,255,0)"]]); g.fillRect(0, 0, 600, 1000);
  const body = "#2a2c33", skin = (y0: number, y1: number) => { const q = g.createLinearGradient(220, y0, 380, y1); q.addColorStop(0, "#c2c3bc"); q.addColorStop(0.55, "#8e918a"); q.addColorStop(1, "#55584f"); return q; };
  // legs: long, thin, bare grey feet
  for (const s of [-1, 1]) { g.fillStyle = body; g.lineWidth = 6; g.beginPath(); g.moveTo(cx + s * 6, 560); g.lineTo(cx + s * 50, 560); g.lineTo(cx + s * 40, 945); g.lineTo(cx + s * 16, 945); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = skin(930, 975); ell(g, cx + s * 30, 960, 32, 12); g.fill(); g.stroke(); }
  // torso: narrow, too long, sagging shoulders
  g.fillStyle = body; g.lineWidth = 6; g.beginPath(); g.moveTo(cx - 70, 236); g.quadraticCurveTo(cx, 222, cx + 70, 236); g.lineTo(cx + 58, 580); g.lineTo(cx - 58, 580); g.closePath(); g.fill(); g.stroke();
  // arms: hanging past the knees; the right hand holds a phone out
  for (const s of [-1, 1]) { g.fillStyle = body; g.lineWidth = 6; g.beginPath(); g.moveTo(cx + s * 64, 244); g.quadraticCurveTo(cx + s * 118, 420, cx + s * 112, 640); g.lineTo(cx + s * 86, 640); g.quadraticCurveTo(cx + s * 88, 440, cx + s * 52, 290); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = skin(640, 760); g.beginPath(); g.moveTo(cx + s * 88, 636); g.lineTo(cx + s * 112, 636); g.lineTo(cx + s * 110, 700); g.lineTo(cx + s * 90, 700); g.closePath(); g.fill(); g.stroke();
    if (s < 0) for (let i = 0; i < 4; i++) { const fx = cx + s * (90 + i * 6); g.beginPath(); g.moveTo(fx, 698); g.quadraticCurveTo(fx + s * 4, 770, fx + s * 1, 830 + (i === 1 || i === 2 ? 16 : 0)); g.lineWidth = 9; g.strokeStyle = INK; g.stroke(); g.lineWidth = 5; g.strokeStyle = "#9a9d95"; g.stroke(); g.strokeStyle = INK; } }
  // the phones of everyone it took: torso, arms, legs (deterministic layout, screens pulse while they ring)
  const spots: [number, number, number][] = [];
  for (let i = 0; i < 26; i++) spots.push([cx - 52 + R(i) * 104, 250 + R(i + 40) * 320, 26 + R(i + 80) * 10]);
  for (let i = 0; i < 16; i++) { const s = i % 2 ? 1 : -1, v = R(i + 120); spots.push([cx + s * (62 + 46 * v + 6 * R(i + 9)), 270 + v * 350, 22 + R(i + 150) * 6]); }
  for (let i = 0; i < 14; i++) { const s = i % 2 ? 1 : -1; spots.push([cx + s * (14 + R(i + 200) * 30), 590 + R(i + 230) * 330, 24 + R(i + 260) * 6]); }
  spots.forEach(([x, y, w], i) => { const on = ring > 0 ? (Math.floor(ring * 3 + R(i + 300) * 3) % 3 === 0 ? 1 : 0.45) : 0.6; phone(g, x, y, w, (R(i + 400) - 0.5) * 1.1, on); });
  phone(g, cx + 96, 720, 40, -0.25, ring > 0 ? 1 : 0.8); // held out in the right hand
  g.fillStyle = skin(700, 760); for (let i = 0; i < 4; i++) { ell(g, cx + 80 + i * 10, 708 + (i % 2) * 6, 7, 11); g.fill(); g.lineWidth = 3; g.stroke(); }
  // long neck + head, bent sideways
  g.save(); g.translate(cx, 236); g.rotate((tilt * Math.PI) / 180); g.translate(-cx, -236);
  g.fillStyle = skin(130, 240); g.lineWidth = 5; g.beginPath(); g.moveTo(cx - 15, 130); g.lineTo(cx - 20, 240); g.lineTo(cx + 20, 240); g.lineTo(cx + 15, 130); g.closePath(); g.fill(); g.stroke();
  phone(g, cx + 10, 190, 22, 0.5, ring > 0 ? 0.9 : 0.6); // one stuck in its throat
  const hx = cx + look * 6, hy = 62, W = 64, H = 120;
  g.fillStyle = rg(g, hx - 18, hy - 40, 10, 150, [[0, "#d3d4cc"], [0.55, "#9c9f97"], [1, "#565950"]]); g.lineWidth = 6;
  g.beginPath(); g.moveTo(hx, hy - H); g.bezierCurveTo(hx + W + 12, hy - H, hx + W, hy + 20, hx + W - 8, hy + 62); g.bezierCurveTo(hx + W - 20, hy + 98, hx + 20, hy + 106, hx, hy + 106);
  g.bezierCurveTo(hx - 20, hy + 106, hx - W + 20, hy + 98, hx - W + 8, hy + 62); g.bezierCurveTo(hx - W, hy + 20, hx - W - 12, hy - H, hx, hy - H); g.closePath(); g.fill(); g.stroke();
  // eyes: black pits, pinprick pupils lit blue by the screens
  for (const s of [-1, 1]) { const ex = hx + s * 30, ey = hy + 4; g.fillStyle = rg(g, ex, ey, 2, 26, [[0, "#000"], [0.72, "#040405"], [1, "rgba(60,60,55,0)"]]); ell(g, ex, ey, 21, 25); g.fill();
    g.fillStyle = "#e8f2ff"; ell(g, ex + s * 2 + look * 4, ey - 2, 2.4, 2.4); g.fill(); }
  // the grin: almost ear to ear, too many small teeth
  const my = hy + 58, mw = 58, open = 14 + 16 * talk;
  g.fillStyle = "#120708"; g.beginPath(); g.moveTo(hx - mw, my - 10); g.quadraticCurveTo(hx, my + open + 22, hx + mw, my - 10); g.quadraticCurveTo(hx, my + 4, hx - mw, my - 10); g.fill(); g.lineWidth = 4; g.stroke();
  g.fillStyle = "#e7e2cf"; for (let i = -6; i <= 6; i++) { const x = hx + i * 8.2, y = my - 2 + Math.abs(i) * -0.9; g.beginPath(); g.moveTo(x - 3.6, y); g.lineTo(x + 3.6, y); g.lineTo(x, y + 9); g.closePath(); g.fill(); }
  g.strokeStyle = "rgba(40,40,36,.5)"; g.lineWidth = 2.5; for (const y of [hy - 82, hy - 68]) { g.beginPath(); g.moveTo(hx - 30, y); g.quadraticCurveTo(hx, y - 6, hx + 30, y); g.stroke(); }
  g.restore(); g.restore();
};
