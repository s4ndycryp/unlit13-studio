// THE FROZEN ONES (What if you fell into a black hole): an original painted villain on the 600x1000 card canvas, soles at y 975.
// An old, scuffed spacesuit furred with frost, floating limp; behind a cracked, frosted visor a face stretched sideways
// by the hole, red-shifted and smiling far too wide. `you` puts your name tag on its chest.
export type FrozenOpts = { tilt?: number; talk?: boolean; you?: boolean; seed?: number; reach?: boolean };
const INK = "#0a070a";
const rg = (g: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, st: [number, string][]) => { const q = g.createRadialGradient(x, y, r0, x, y, r1); st.forEach(([o, c]) => q.addColorStop(o, c)); return q; };
const ell = (g: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); };
const rr = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
export const frozenFront = (g: CanvasRenderingContext2D, o: FrozenOpts) => {
  const tilt = o.tilt ?? 0, cx = 300, sd = o.seed ?? 1, suit = o.you ? "#e9e7e1" : ["#d8d4c8", "#cfc6b0", "#c9cdd2"][sd % 3];
  g.save(); g.lineJoin = "round"; g.lineCap = "round"; g.strokeStyle = INK;
  // legs: bulky, bent, boots dangling
  for (const s of [-1, 1]) { g.fillStyle = suit; g.lineWidth = 6; rr(g, cx + s * 18 - (s < 0 ? 62 : 0), 600, 62, 290, 26); g.fill(); g.stroke();
    g.strokeStyle = "rgba(0,0,0,.25)"; g.lineWidth = 3; for (const y of [680, 760, 840]) { g.beginPath(); g.moveTo(cx + s * 22, y); g.lineTo(cx + s * 76, y); g.stroke(); } g.strokeStyle = INK;
    g.fillStyle = "#55565e"; g.lineWidth = 6; rr(g, cx + s * 14 - (s < 0 ? 74 : 0), 880, 74, 86, 20); g.fill(); g.stroke(); }
  // torso + life-support pack edges
  g.fillStyle = "#8d8f96"; rr(g, cx - 130, 300, 260, 260, 30); g.fill(); g.lineWidth = 6; g.stroke();
  g.fillStyle = suit; rr(g, cx - 110, 280, 220, 340, 50); g.fill(); g.stroke();
  // chest panel, hoses, name tag
  g.fillStyle = "#3a3c44"; rr(g, cx - 60, 380, 120, 80, 12); g.fill(); g.stroke();
  for (let i = 0; i < 4; i++) { g.fillStyle = ["#d63a2e", "#e8c23a", "#3ab0d6", "#6ad63a"][(i + sd) % 4]; ell(g, cx - 38 + i * 25, 420, 7, 7); g.fill(); }
  g.strokeStyle = "#3a3c44"; g.lineWidth = 12; g.beginPath(); g.moveTo(cx - 60, 450); g.quadraticCurveTo(cx - 120, 520, cx - 70, 580); g.stroke(); g.strokeStyle = INK;
  g.fillStyle = o.you ? "#f2f0ea" : "#bdb6a4"; rr(g, cx + 20, 320, 76, 26, 5); g.fill(); g.lineWidth = 3; g.stroke();
  g.fillStyle = "#1a1a22"; g.font = "bold 16px Arial"; g.fillText(o.you ? "YOU" : ["KOVAC", "LINDQ", "OSEI"][sd % 3], cx + 30, 339);
  if (!o.you) { g.fillStyle = "rgba(150,40,30,.5)"; rr(g, cx - 100, 300, 50, 30, 4); g.fill(); } // a faded mission patch
  // arms: limp, one reaching
  for (const s of [-1, 1]) { const up = o.reach && s > 0; g.fillStyle = suit; g.lineWidth = 6;
    g.save(); g.translate(cx + s * 108, 310); g.rotate(up ? -0.9 : s * 0.12); rr(g, -32, 0, 64, 250, 28); g.fill(); g.stroke();
    g.fillStyle = "#55565e"; ell(g, 0, 268, 34, 38); g.fill(); g.stroke(); g.restore(); }
  // frost: pale streaks and specks over the whole suit
  g.fillStyle = "rgba(220,235,255,.5)"; for (let i = 0; i < 60; i++) { const x = cx - 140 + ((i * 53 + sd * 17) % 280), y = 290 + ((i * 97 + sd * 31) % 680); ell(g, x, y, 3 + (i % 3), 2); g.fill(); }
  // the helmet, tilted about the neck ring
  g.save(); g.translate(cx, 270); g.rotate((tilt * Math.PI) / 180); g.translate(-cx, -270);
  g.fillStyle = "#8d8f96"; g.lineWidth = 6; rr(g, cx - 90, 240, 180, 44, 16); g.fill(); g.stroke(); // neck ring
  const hx = cx, hy = 140, R = 116;
  g.fillStyle = suit; ell(g, hx, hy, R, R); g.fill(); g.lineWidth = 7; g.stroke();
  // visor: dark gold glass, and the face inside, stretched sideways and red
  g.save(); ell(g, hx, hy + 6, R - 22, R - 34); g.clip();
  g.fillStyle = rg(g, hx, hy, 10, R, [[0, "#3a0d08"], [1, "#0a0204"]]); g.fillRect(hx - R, hy - R, 2 * R, 2 * R);
  g.fillStyle = rg(g, hx, hy + 10, 10, 120, [[0, "#d9614a"], [0.6, "#9c2a1e"], [1, "rgba(60,10,8,0)"]]); ell(g, hx, hy + 12, 96, 58); g.fill(); // the stretched face
  for (const s of [-1, 1]) { g.fillStyle = "#050001"; ell(g, hx + s * 40, hy - 4, 25, 13); g.fill(); g.fillStyle = "#fff4e8"; ell(g, hx + s * 40 + s * 4, hy - 2, 2.2, 2.2); g.fill(); } // eyes pulled thin
  const my = hy + 38; g.fillStyle = "#120304"; g.beginPath(); g.moveTo(hx - 96, my - 14); g.quadraticCurveTo(hx, my + (o.talk ? 46 : 30), hx + 96, my - 14); g.quadraticCurveTo(hx, my + (o.talk ? 18 : 6), hx - 96, my - 14); g.fill();
  g.fillStyle = "#eadfcc"; for (let i = -6; i <= 6; i++) { const x = hx + i * 11; g.fillRect(x - 3, my + 2 - Math.abs(i) * 1.6, 6, 8); } // too many teeth
  g.fillStyle = "rgba(255,180,90,.18)"; g.beginPath(); g.moveTo(hx - 70, hy - 70); g.lineTo(hx - 20, hy - 70); g.lineTo(hx - 70, hy + 10); g.fill(); // glass sheen
  g.restore();
  g.strokeStyle = INK; g.lineWidth = 5; ell(g, hx, hy + 6, R - 22, R - 34); g.stroke();
  g.strokeStyle = "rgba(235,245,255,.9)"; g.lineWidth = 3; g.beginPath(); g.moveTo(hx + 20, hy - 60); g.lineTo(hx + 4, hy - 20); g.lineTo(hx + 36, hy + 6); g.lineTo(hx + 18, hy + 50); g.moveTo(hx + 4, hy - 20); g.lineTo(hx - 30, hy - 12); g.stroke(); // the crack
  g.fillStyle = "rgba(225,240,255,.55)"; for (let i = 0; i < 14; i++) { ell(g, hx - 80 + ((i * 37) % 160), hy + 60 + ((i * 13) % 20), 6, 3); g.fill(); } // frost at the visor rim
  g.restore(); g.restore();
};
