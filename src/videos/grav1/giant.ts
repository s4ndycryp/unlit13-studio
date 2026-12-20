// THE HOLDER (What if Earth stopped spinning): an original villain. A face the size of a district rising over the end of the
// street: grey and cracked like old concrete, no nose, two small black pits set too far apart with a pinprick of light in each,
// and a lipless mouth far too wide. Talking, it opens on rows of small flat teeth, like gravestones. Drawn on a 1024 canvas.
const INK = "#0b090e";
export const giantFace = (g: CanvasRenderingContext2D, talk: boolean) => {
  const W = 1024, cx = 512, cy = 520, rx = 400, ry = 470; let s = 7; const r = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  g.clearRect(0, 0, W, W); g.save(); g.lineJoin = "round"; g.lineCap = "round";
  // the head: a cold grey dome, darker toward the edges, fading out at the bottom (it's still rising behind the city)
  const sk = g.createRadialGradient(cx - 90, cy - 170, 40, cx, cy, rx * 1.15); sk.addColorStop(0, "#c9c6cc"); sk.addColorStop(0.55, "#9b98a2"); sk.addColorStop(1, "#56535e");
  g.fillStyle = sk; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); g.fill(); g.strokeStyle = INK; g.lineWidth = 12; g.stroke();
  g.save(); g.beginPath(); g.ellipse(cx, cy, rx - 6, ry - 6, 0, 0, Math.PI * 2); g.clip();
  // cracks like a pavement, and pale blotches
  g.strokeStyle = "rgba(40,36,46,.55)"; for (let i = 0; i < 26; i++) { let x = cx + (r() - 0.5) * 700, y = cy + (r() - 0.5) * 820; g.lineWidth = 2 + r() * 3; g.beginPath(); g.moveTo(x, y);
    for (let k = 0; k < 5; k++) { x += (r() - 0.5) * 90; y += (r() - 0.5) * 90; g.lineTo(x, y); } g.stroke(); }
  g.fillStyle = "rgba(230,228,236,.12)"; for (let i = 0; i < 14; i++) { g.beginPath(); g.ellipse(cx + (r() - 0.5) * 600, cy + (r() - 0.5) * 700, 30 + r() * 60, 20 + r() * 40, r() * 3, 0, 7); g.fill(); }
  // brow ridge shadow
  g.fillStyle = "rgba(30,26,36,.35)"; g.beginPath(); g.ellipse(cx, cy - 120, 330, 70, 0, Math.PI, 0); g.fill();
  g.restore();
  // eyes: small black pits too far apart, each with a pinprick of cold light, looking down at the street
  for (const sx of [-1, 1]) { const ex = cx + sx * 205, ey = cy - 70;
    g.fillStyle = "rgba(20,16,24,.5)"; g.beginPath(); g.ellipse(ex, ey, 92, 66, sx * 0.12, 0, 7); g.fill();
    g.fillStyle = "#000"; g.beginPath(); g.ellipse(ex, ey, 56, 44, sx * 0.12, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.stroke();
    const gl = g.createRadialGradient(ex - sx * 8, ey + 14, 0, ex - sx * 8, ey + 14, 26); gl.addColorStop(0, "#ffffff"); gl.addColorStop(0.35, "rgba(200,225,255,.8)"); gl.addColorStop(1, "rgba(200,225,255,0)"); g.fillStyle = gl; g.beginPath(); g.arc(ex - sx * 8, ey + 14, 26, 0, 7); g.fill(); }
  // no nose: two slits
  g.strokeStyle = INK; g.lineWidth = 7; for (const sx of [-1, 1]) { g.beginPath(); g.moveTo(cx + sx * 16, cy + 60); g.lineTo(cx + sx * 26, cy + 92); g.stroke(); }
  // the mouth: lipless, far too wide, corners pulled down
  const my = cy + 200, mw = 320, open = talk ? 96 : 10;
  g.fillStyle = "#07050a"; g.beginPath(); g.moveTo(cx - mw, my - 10); g.quadraticCurveTo(cx, my - 26, cx + mw, my - 10); g.lineTo(cx + mw + 14, my + 22);
  g.quadraticCurveTo(cx, my + 10 + open * 1.6, cx - mw - 14, my + 22); g.closePath(); g.fill(); g.lineWidth = 9; g.stroke();
  if (talk) { g.fillStyle = "#cfcabb"; g.strokeStyle = "#2a2630"; g.lineWidth = 3;
    for (let i = 0; i < 22; i++) { const x = cx - mw + 30 + i * ((2 * mw - 60) / 21); g.beginPath(); g.moveTo(x - 11, my - 12); g.lineTo(x + 11, my - 12); g.lineTo(x + 10, my + 8); g.quadraticCurveTo(x, my + 14, x - 10, my + 8); g.closePath(); g.fill(); g.stroke(); }
    for (let i = 0; i < 20; i++) { const x = cx - mw + 50 + i * ((2 * mw - 100) / 19), yb = my + 12 + open * 1.35; g.beginPath(); g.moveTo(x - 10, yb); g.lineTo(x + 10, yb); g.lineTo(x + 9, yb - 18); g.quadraticCurveTo(x, yb - 24, x - 9, yb - 18); g.closePath(); g.fill(); g.stroke(); } }
  // deep lines from the mouth corners
  g.strokeStyle = "rgba(25,20,30,.7)"; g.lineWidth = 6; for (const sx of [-1, 1]) { g.beginPath(); g.moveTo(cx + sx * (mw + 6), my + 16); g.quadraticCurveTo(cx + sx * (mw + 30), my + 80, cx + sx * (mw - 10), my + 150); g.stroke(); }
  g.restore();
  // fade the bottom away (rising behind the skyline)
  g.globalCompositeOperation = "destination-out"; const fd = g.createLinearGradient(0, 860, 0, 1024); fd.addColorStop(0, "rgba(0,0,0,0)"); fd.addColorStop(1, "rgba(0,0,0,1)"); g.fillStyle = fd; g.fillRect(0, 860, W, 164);
  g.globalCompositeOperation = "source-over";
};
/** the insert: my ankle in the tunnel light, five grey-purple finger marks round it */
export const bruiseInsert = (g: CanvasRenderingContext2D) => {
  const W = 1024; g.fillStyle = "#2a2430"; g.fillRect(0, 0, W, W);
  g.fillStyle = "#3a3340"; for (let i = 0; i < 260; i++) { g.beginPath(); g.arc((i * 397) % W, (i * 613) % W, 6 + (i % 7) * 3, 0, 7); g.fill(); } // ballast
  g.fillStyle = "#4a3a2c"; g.fillRect(0, 700, W, 110); g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(-10, 700, W + 20, 110); // a sleeper
  g.lineJoin = "round"; g.strokeStyle = "#2a1c2c"; g.lineWidth = 12;
  // the shin + ankle (skin), jeans rolled up above, a trainer below
  g.fillStyle = "#e9b892"; g.beginPath(); g.moveTo(380, 150); g.lineTo(640, 150); g.quadraticCurveTo(650, 420, 610, 600); g.lineTo(420, 600); g.quadraticCurveTo(370, 400, 380, 150); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#2f4f7a"; g.beginPath(); g.moveTo(340, 0); g.lineTo(690, 0); g.lineTo(680, 190); g.quadraticCurveTo(510, 215, 345, 190); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = "rgba(20,30,50,.6)"; g.lineWidth = 5; g.beginPath(); g.moveTo(350, 150); g.quadraticCurveTo(510, 175, 678, 150); g.stroke(); g.strokeStyle = "#2a1c2c"; g.lineWidth = 12;
  g.fillStyle = "#f2f0ea"; g.beginPath(); g.moveTo(400, 590); g.lineTo(630, 590); g.quadraticCurveTo(760, 640, 790, 760); g.lineTo(380, 770); g.quadraticCurveTo(370, 650, 400, 590); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#c4302b"; g.fillRect(420, 730, 360, 30); g.strokeRect(420, 730, 360, 30);
  // five finger marks wrapped round the ankle (four across the front, the thumb lower on the side)
  const mark = (x: number, y: number, w: number, h: number, a: number) => { g.save(); g.translate(x, y); g.rotate(a);
    const q = g.createRadialGradient(0, 0, 4, 0, 0, w); q.addColorStop(0, "rgba(92,48,104,.92)"); q.addColorStop(0.7, "rgba(110,70,118,.75)"); q.addColorStop(1, "rgba(150,110,140,0)");
    g.fillStyle = q; g.beginPath(); g.ellipse(0, 0, w, h, 0, 0, 7); g.fill(); g.restore(); };
  for (let i = 0; i < 4; i++) mark(512 + i * 4, 388 + i * 44, 112 - i * 4, 15, 0.07);
  mark(598, 568, 46, 16, -0.45);
};
