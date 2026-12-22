// "Floor Thirteen" world: one three.js scene holding four sets far apart (night street, lobby, elevator cab +
// floor-13 hallway), posed per frame from story.ts. Look pipeline is the bridge short's: two-tone world shading
// (shade.ts), painted Canvas2D textures, ink pass on layer 0, flat lit character cards (cardshade.ts) on NOINK.
import * as THREE from "three";
import { ctex, rng } from "./paint";
import { TONE, CHAR, twoTone, untone } from "./shade";
import { NOINK } from "./ink";
import { oldFront } from "./oldman";
import { tallFront } from "./tall";
import { noMouthFront } from "./nomouth";
import { attendantFront } from "./attendant";
import { catcherFront } from "./skything";
import { mimicFront } from "./mimic";
import { frozenFront } from "./frozen";
import { frostFront } from "./frost";
import { callerFront } from "./phoneman";
import { giantFace, bruiseInsert } from "./giant";
import { cardShade, blobMaterial, CARD_K } from "./cardshade";
import { Pen, bodyFront, bodySide, fxContact, Outfit, Expr, FrontOpts, SideOpts, INK } from "./toon";
import { LIGHTS, LightName } from "./lights";
import { creepFront, CreepExpr } from "./creep";
import {
  FPS, SHOTS, HALL, LOB, HALL_LEN, OKAFOR_Z, V3, camAt, doorOpen, crackL, flicker, dispPulse, handAt, btnAt,
  clamp01, smooth, strideLock, NARR_CU, DOORMAN, DOORMAN_FG, runPos, running, busFront, busDoor, DOORWAY, PAVE_Y,
  SH, DANNY, dmPos, dmWalking, DM_STEP, dmPhoneK, dmRinging, CAP_OFF, winLight, okaforWin13, posterDanny, TOP_COL, STAIRS_Z,
  danPos, danPhase, danSpeed, segAt, doormanAt, doorGlow, setWinZ, OKAFOR_Z as OKZ,
  STAIR, stairY, stairLit, stairK, climbPos, climbing, danHall, hallStairDoor, okaReal, copyAt, copyMoving, door1211, OKA_H,
  FLAT, phoneState, PHONE_ST, PHONE_FL, setWin3, kidPos, kidWalking, kidHidden, thingTilt, thingExpr, thingScale, thingShown, winState, thingPos, mayaShown, kidExpr, mayaTilt, lanternK, doorShake, sinceTap, TAPS, torchK, houseK, LINE, Kid, LS as LSH, copyPos, copyExpr, copyTilt, realPos, realShown, realExpr, realWalking, bedOpen, PEEP, kidPhone, T_INSIDE,
  ROOM, youPos, youExpr, youPhone, roomDoor, otherPos, otherShown, otherWalking, otherExpr, clockStr, tentOn, STEPS,
  youWalking, otherScale, otherTilt, STATION, snapT, slippersHome, ringBeyond, PHONE_IN, CROWD, crowdShown,
  TB, RAIL_Y, tubeYou, tubeK, cupPos, grabK, youS, starsK, slideZ, HANDS, FACE, FACE_S, faceTalk, faceK, BRUISE,
  W as SW, frostTalk, darkOn, lampK, winK, pramPos, ringK, sunYou, sunYouRun, frostPos, frostShown, frostTilt, frostLook,
  TT, TW, DOORS_Z, S_STOP, trainS, doorK, SLEEPERS, sleeperPos, sleeperWalking, youT, guardPos, guardWalking, ticketK, TICKET, DRIVER, REFL,
  PARTY, YOU_P, JAY_P, TALL_P, GUESTS, thoughtsOn, THOUGHTS, jayThought, countOn, countStr, tallShown, cornerLamp, bulbsLive, youExprP, jayExprP, guestEmpty,
  LS, SWAP, GONE, p14, danS, okaS, runningS, copyS, copyMovingS, dmS, dmWalkingS, doorGlowS, okaHall, hallRun, COPY_H, danDay, okaDay, dayOpen,
  PARK, CLOUD, GW, RISERS, narrGPos, riserPos, narrCPos, ONCLOUD, cloudFall, catPos, catShown, catOpen, CAT_S, youExprG, riseY,
  SARA, WW, car1, car2, THROWER, NERVOUS, PRINCIP, bombP, cabP, DOMS, DOM_X, domAng, soldierP,
  BATH, BW, NARR_B, shadZ, shadS, shadA, shadWave, underZ, youExprB,
  FUT, FW, STATUE_S, STATUE_P, PLINTH_H, POD_P, NARR_F, narrWalkF, podLid, FCROWD, fcrowdPos, fcrowdWalk, statueLook, youExprF,
  CLIFF, MW, MOON_D, EYE_D, seaZ, eyeLid, eyeIris, eyePupil, NARR_C, narrWalkC, WALKERS, walkerPos, youExprM,
  DSTR, DW, MIM_S, NARR_D, NB1, NB2, mimPos, mimFace, mimHold, mimSide, mimTalk, twoShown, penOut, flapOpen, youExprD,
  LIFT, TOWER, LYOU, ATT_P, ATT_S, NEIGH, liftDoor, liftDisp, zeroGlow, lit12, cabFlick, attShown, attTalk, youExprL,
} from "./story";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
type Mat = THREE.MeshLambertMaterial;
const matCache = new Map<string, Mat>();
const lam = (key: string, p: THREE.MeshLambertMaterialParameters, liftK = 1): Mat => {
  let m = matCache.get(key);
  if (!m) { m = twoTone(new THREE.MeshLambertMaterial(p), liftK); matCache.set(key, m); }
  return m;
};
const basic = (col: THREE.ColorRepresentation, extra: THREE.MeshBasicMaterialParameters = {}) => new THREE.MeshBasicMaterial({ color: col, ...extra });
/** emissive colour in HDR (bloom threshold is 1.0): an sRGB hex times an intensity */
const hdr = (hex: string, k: number) => new THREE.Color(hex).multiplyScalar(k);

/** axis-aligned box mesh from min/max corners; uv tiles in metres when `tile` > 0 */
const boxMesh = (parent: THREE.Object3D, a: V3, b: V3, m: THREE.Material, tile = 0) => {
  const g = new THREE.BoxGeometry(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
  if (tile > 0) {
    const pos = g.attributes.position as THREE.BufferAttribute, nor = g.attributes.normal as THREE.BufferAttribute, uv = g.attributes.uv as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i) + (a[0] + b[0]) / 2, y = pos.getY(i) + (a[1] + b[1]) / 2, z = pos.getZ(i) + (a[2] + b[2]) / 2;
      const nx = Math.abs(nor.getX(i)), ny = Math.abs(nor.getY(i));
      if (ny > 0.5) uv.setXY(i, x / tile, z / tile); else if (nx > 0.5) uv.setXY(i, z / tile, y / tile); else uv.setXY(i, x / tile, y / tile);
    }
  }
  const mesh = new THREE.Mesh(g, m);
  mesh.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
  mesh.castShadow = true; mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
};
/** a flat rectangle facing +normal axis: "x+" / "x-" / "z+" / "z-" / "y+" */
const plane = (parent: THREE.Object3D, c: V3, w: number, h: number, face: "x+" | "x-" | "z+" | "z-" | "y+" | "y-", m: THREE.Material) => {
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
  mesh.position.set(...c);
  const r = { "z+": [0, 0], "z-": [0, Math.PI], "x+": [0, Math.PI / 2], "x-": [0, -Math.PI / 2], "y+": [-Math.PI / 2, 0], "y-": [Math.PI / 2, 0] }[face];
  mesh.rotation.set(r[0], r[1], 0, "YXZ");
  if (face === "y+" || face === "y-") mesh.rotation.set(r[0], 0, 0);
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
};
const cyl = (parent: THREE.Object3D, c: V3, r: number, h: number, m: THREE.Material, seg = 16, axis: "y" | "x" | "z" = "y") => {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), m);
  mesh.position.set(...c);
  if (axis === "x") mesh.rotation.z = Math.PI / 2; if (axis === "z") mesh.rotation.x = Math.PI / 2;
  mesh.castShadow = true; mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
};

// ---------------- painted textures ----------------
const asphalt = () => ctex("f13asphalt", 1024, 1024, (g, r) => {
  g.fillStyle = "#4a4d63"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 900; i++) { g.fillStyle = r() < 0.5 ? "rgba(30,32,48,.35)" : "rgba(110,112,140,.22)"; g.beginPath(); g.arc(r() * 1024, r() * 1024, 2 + r() * 9, 0, 7); g.fill(); }
  g.strokeStyle = "rgba(25,25,38,.6)"; g.lineWidth = 3;
  for (let i = 0; i < 6; i++) { g.beginPath(); let x = r() * 1024, y = r() * 1024; g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (r() - 0.5) * 120; y += (r() - 0.5) * 120; g.lineTo(x, y); } g.stroke(); }
});
const paving = () => ctex("f13paving", 1024, 1024, (g, r) => {
  g.fillStyle = "#585a72"; g.fillRect(0, 0, 1024, 1024);
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
    const c = ["#8d8ea6", "#8487a0", "#9596ad", "#7f8199"][Math.floor(r() * 4)];
    g.fillStyle = c; g.fillRect(x * 128 + 4, y * 128 + 4, 120, 120);
    g.fillStyle = "rgba(255,255,255,.06)"; g.fillRect(x * 128 + 10, y * 128 + 10, 50, 20);
  }
});
const roadMarks = () => ctex("f13marks", 128, 1024, (g) => {
  g.clearRect(0, 0, 128, 1024); g.fillStyle = "#e9dfa8"; g.fillRect(44, 0, 40, 560);
});
/** facade of one building: albedo + emissive (lit windows), cols x rows of 3 m x 3.2 m cells; row 0 = shops */
const facade = (seed: number, cols: number, rows: number, wall: string, shop: boolean, dark = false, shopName?: string) => {
  const C = 96, W = cols * C, Hh = rows * C;
  const lit: boolean[] = [], tv: boolean[] = [];
  const r0 = rng(seed * 7 + 3);
  const hsh = (i: number, k: number) => { const v = Math.sin(seed * 91.3 + i * 13.7 + k * 7.13) * 43758.5453; return v - Math.floor(v); }; // same per window in both passes
  for (let i = 0; i < cols * rows; i++) { lit.push(r0() < 0.28 && !dark); tv.push(r0() < 0.12); }
  const paintW = (g: CanvasRenderingContext2D, em: boolean, r: () => number) => {
    g.fillStyle = em ? "#000" : wall; g.fillRect(0, 0, W, Hh);
    if (!em) for (let i = 0; i < 260; i++) { g.fillStyle = r() < 0.5 ? "rgba(0,0,0,.05)" : "rgba(255,255,255,.04)"; g.fillRect(r() * W, r() * Hh, 6 + r() * 30, 3 + r() * 8); }
    for (let row = 0; row < rows; row++) for (let col = 0; col < cols; col++) {
      const x = col * C, y = Hh - (row + 1) * C, i = row * cols + col;
      if (row === 0 && shop) {
        if (col > 0) continue; // one shop spans the whole ground floor
        const on = seed % 3 !== 0, sw = W - 16, name = shopName ?? SHOPS[seed % SHOPS.length], sc = ["#a8423f", "#2f6f73", "#7a4a8c", "#3d5a96", "#8c6a2a"][seed % 5];
        if (on) {
          g.fillStyle = em ? "#ffe9b8" : "#ffe2a0"; g.fillRect(x + 8, y + 30, sw, C - 34);
          g.fillStyle = em ? "#6a5a40" : "#8a6a48"; for (let k = 0; k < 3; k++) g.fillRect(x + 8, y + 46 + k * 16, sw, 3); // shelves
          g.fillStyle = em ? "#3a3026" : "#5a4636"; for (let k = 0; k < sw / 9; k++) if (hsh(k, 5) < 0.6) g.fillRect(x + 12 + k * 9, y + 38 + Math.floor(hsh(k, 6) * 3) * 16, 6, 8); // goods
          g.fillStyle = em ? "#000" : "#2a2436"; g.fillRect(x + 8 + sw * 0.72, y + 30, 22, C - 34); // door
        } else if (!em) {
          g.fillStyle = "#5c6072"; g.fillRect(x + 8, y + 30, sw, C - 34); g.fillStyle = "rgba(20,20,30,.35)"; for (let yy = y + 32; yy < y + C - 4; yy += 6) g.fillRect(x + 8, yy, sw, 2); // shutter
          g.fillStyle = "rgba(230,230,240,.55)"; g.font = "bold 14px Inter, sans-serif"; g.fillText(["CLOSED", "TO LET", "SORRY"][seed % 3], x + 20 + r() * (sw - 90), y + 62); // tag
        } else { g.fillStyle = "#000"; g.fillRect(x + 8, y + 30, sw, C - 34); }
        g.fillStyle = em ? (on ? sc : "#000") : sc; g.fillRect(x + 2, y + 8, W - 4, 22); // sign board, lit when open
        g.fillStyle = em ? (on ? "#fff4d0" : "#000") : "#fff4d0"; g.font = "900 16px Inter, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(name, x + W / 2, y + 19); g.textAlign = "left";
        if (!em && on) { for (let k = 0; k < sw; k += 24) { g.fillStyle = k / 24 % 2 ? sc : "#efe6d2"; g.fillRect(x + 8 + k, y + 30, 24, 7); } } // striped awning edge
        if (!em) { g.strokeStyle = "rgba(20,15,30,.85)"; g.lineWidth = 3; g.strokeRect(x + 8, y + 30, sw, C - 34); g.strokeRect(x + 2, y + 8, W - 4, 22); }
        continue;
      }
      const wx = x + 22, wy = y + 20, ww = C - 44, wh = C - 36;
      const on = lit[i], blue = tv[i];
      const who = on && hsh(i, 1) < 0.22, curt = hsh(i, 2) < 0.5;
      const figure = (col: string) => { g.fillStyle = col; g.beginPath(); g.ellipse(wx + ww * 0.3, wy + wh * 0.42, 6, 7, 0, 0, 7); g.fill(); g.beginPath(); g.roundRect(wx + ww * 0.3 - 9, wy + wh * 0.55, 18, wh * 0.45, 6); g.fill(); }; // someone standing at the window
      if (em) {
        g.fillStyle = on ? (blue ? "#9fc4ff" : "#ffd88a") : "#000"; g.fillRect(wx, wy, ww, wh);
        if (on) { g.fillStyle = "rgba(0,0,0,.55)"; g.fillRect(wx + ww * 0.48, wy, 3, wh); if (curt) { g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(wx, wy, ww * 0.22, wh); g.fillRect(wx + ww * 0.78, wy, ww * 0.22, wh); } if (who) figure("rgba(0,0,0,.85)"); }
        continue;
      }
      g.fillStyle = on ? (blue ? "#bcd4ff" : "#ffe1a0") : "#252845"; g.fillRect(wx, wy, ww, wh);
      if (!on) { g.fillStyle = "rgba(120,130,200,.25)"; g.beginPath(); g.moveTo(wx, wy + wh); g.lineTo(wx + ww * 0.5, wy); g.lineTo(wx + ww * 0.7, wy); g.lineTo(wx + ww * 0.2, wy + wh); g.fill(); }
      g.fillStyle = "rgba(20,16,34,.85)"; g.fillRect(wx + ww * 0.48, wy, 3, wh);
      g.strokeStyle = "rgba(20,16,34,.9)"; g.lineWidth = 3; g.strokeRect(wx, wy, ww, wh);
      if (on && curt) { g.fillStyle = blue ? "rgba(70,90,160,.6)" : "rgba(170,90,60,.55)"; g.fillRect(wx, wy, ww * 0.22, wh); g.fillRect(wx + ww * 0.78, wy, ww * 0.22, wh); }
      if (who) figure("#1a1426");
      g.fillStyle = "rgba(255,255,255,.18)"; g.fillRect(wx - 5, wy + wh, ww + 10, 6);
      if (hsh(i, 3) < 0.12) { g.fillStyle = "#c9ccd6"; g.fillRect(wx + ww - 22, wy + wh + 8, 26, 16); g.strokeStyle = "#2a2838"; g.lineWidth = 2; g.strokeRect(wx + ww - 22, wy + wh + 8, 26, 16); } // AC unit
      else if (hsh(i, 4) < 0.15) { g.fillStyle = "#3d6a3c"; for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(wx + 8 + k * 10, wy + wh - 2, 7, Math.PI, 0); g.fill(); } } // window plants
    }
    if (!em && seed % 3 === 1) { // fire escape down one side
      g.strokeStyle = "#22202e"; g.lineWidth = 3;
      for (let row = 1; row < rows; row++) { const y = Hh - row * C; g.strokeRect(W * 0.62, y - 6, W * 0.3, 6); for (let k = 0; k < 8; k++) g.fillRect(W * 0.62 + k * W * 0.3 / 8, y - 22, 2, 16); g.beginPath(); g.moveTo(W * 0.62, y); g.lineTo(W * 0.92, y - C + 6); g.stroke(); }
    }
    if (!em && seed % 2 === 0) { g.fillStyle = "rgba(0,0,0,.07)"; for (let yy = 0; yy < Hh; yy += 8) for (let xx = (yy / 8) % 2 ? 0 : 12; xx < W; xx += 24) g.fillRect(xx, yy, 22, 1.5), g.fillRect(xx, yy, 1.5, 8); } // brick courses
  };
  const alb = ctex(`f13fac${seed}${dark ? "d" : ""}${shopName ?? ""}`, W, Hh, (g, r) => paintW(g, false, r));
  const emi = ctex(`f13facE${seed}${dark ? "d" : ""}${shopName ?? ""}`, W, Hh, (g, r) => paintW(g, true, r));
  for (const t of [alb, emi]) { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; }
  return { alb, emi };
};
const SHOPS = ["CHIPPY", "NEWSAGENT", "LAUNDERETTE", "BOOKIES", "CORNER SHOP", "BARBERS", "OFF LICENCE", "CAFE", "PHONE REPAIR", "BAKERY"];
const skyline = () => ctex("f13skyline", 2048, 512, (g, r) => {
  g.clearRect(0, 0, 2048, 512);
  let x = 0;
  while (x < 2048) {
    const w = 60 + r() * 140, h = 120 + r() * 360;
    g.fillStyle = ["#1d1f44", "#232552", "#1a1b3c"][Math.floor(r() * 3)]; g.fillRect(x, 512 - h, w, h);
    for (let yy = 512 - h + 14; yy < 500; yy += 18) for (let xx = x + 8; xx < x + w - 8; xx += 14) if (r() < 0.2) { g.fillStyle = r() < 0.8 ? "#ffd27a" : "#a9c8ff"; g.fillRect(xx, yy, 6, 8); }
    if (r() < 0.3) { g.fillStyle = "#ff4a4a"; g.beginPath(); g.arc(x + w / 2, 512 - h - 8, 5, 0, 7); g.fill(); }
    x += w + r() * 10;
  }
});
const tiles = (key: string, a: string, b: string, n = 8) => ctex(key, 1024, 1024, (g, r) => {
  const s = 1024 / n;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { g.fillStyle = (x + y) % 2 ? a : b; g.fillRect(x * s, y * s, s, s); g.fillStyle = r() < 0.5 ? "rgba(255,255,255,.04)" : "rgba(0,0,0,.04)"; g.fillRect(x * s, y * s, s, s); }
  g.strokeStyle = "rgba(30,25,40,.5)"; g.lineWidth = 3;
  for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, 1024); g.moveTo(0, i * s); g.lineTo(1024, i * s); g.stroke(); }
});
const plaster = (key: string, col: string) => ctex(key, 512, 512, (g, r) => {
  g.fillStyle = col; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 300; i++) { g.fillStyle = r() < 0.5 ? "rgba(0,0,0,.035)" : "rgba(255,255,255,.04)"; g.beginPath(); g.ellipse(r() * 512, r() * 512, 10 + r() * 40, 6 + r() * 20, r() * 3, 0, 7); g.fill(); }
});
const steel = () => ctex("f13steel", 512, 1024, (g, r) => {
  g.fillStyle = "#9aa3ad"; g.fillRect(0, 0, 512, 1024);
  for (let i = 0; i < 1400; i++) { g.fillStyle = r() < 0.5 ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.06)"; g.fillRect(r() * 512, r() * 1024, 1 + r() * 2, 40 + r() * 160); }
  g.strokeStyle = "rgba(40,44,56,.7)"; g.lineWidth = 4; g.strokeRect(6, 6, 500, 1012);
});
const mailboxes = () => ctex("f13mail", 1024, 512, (g) => {
  g.fillStyle = "#6f5a3e"; g.fillRect(0, 0, 1024, 512);
  for (let y = 0; y < 4; y++) for (let x = 0; x < 10; x++) {
    const X = 20 + x * 99, Y = 30 + y * 115;
    g.fillStyle = "#c2a46a"; g.fillRect(X, Y, 88, 100); g.strokeStyle = "#2a1f14"; g.lineWidth = 3; g.strokeRect(X, Y, 88, 100);
    g.fillStyle = "#2a1f14"; g.fillRect(X + 30, Y + 16, 28, 6); g.beginPath(); g.arc(X + 70, Y + 60, 5, 0, 7); g.fill();
  }
});
const NAMES = ["PARK", "SILVA", "NOVAK", "HALE", "IBRAHIM", "CHEN", "MORENO", "BRANDT", "LYONS", "OKAFOR", "DUBOIS", "KOWAL", "REYES", "FINCH", "ADEYEMI", "ROSS", "MAREK", "TAN", "VOSS", "QUINN"];
const mailboxesNamed = (fixed = false) => ctex(fixed ? "f13mailN8" : "f13mailN", 2048, 1024, (g, r) => {
  g.fillStyle = "#6f5a3e"; g.fillRect(0, 0, 2048, 1024);
  for (let i = 0; i < 260; i++) { g.fillStyle = "rgba(0,0,0,.05)"; g.fillRect(r() * 2048, r() * 1024, 3, 40 + r() * 120); }
  for (let y = 0; y < 4; y++) for (let x = 0; x < 10; x++) {
    const X = 40 + x * 198, Y = 60 + y * 230, n = 1196 + y * 10 + x, hit = n === 1212;
    g.fillStyle = "#c2a46a"; g.fillRect(X, Y, 176, 200); g.strokeStyle = "#2a1f14"; g.lineWidth = 6; g.strokeRect(X, Y, 176, 200);
    g.fillStyle = "#2a1f14"; g.beginPath(); g.arc(X + 140, Y + 120, 9, 0, 7); g.fill(); g.fillRect(X + 60, Y + 150, 56, 10);
    g.fillStyle = "#3a2a16"; g.font = "bold 34px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(String(n), X + 88, Y + 26);
    g.fillStyle = "#efe6d0"; g.fillRect(X + 14, Y + 50, 148, 44); g.strokeStyle = "#5a4630"; g.lineWidth = 3; g.strokeRect(X + 14, Y + 50, 148, 44);
    if (!hit) { g.fillStyle = "#2a2a30"; g.font = "bold 28px sans-serif"; g.fillText(NAMES[(x * 7 + y * 3) % NAMES.length] === "OKAFOR" ? "WEBB" : NAMES[(x * 7 + y * 3) % NAMES.length], X + 88, Y + 73); continue; }
    if (fixed) { g.fillStyle = "#2a2a30"; g.font = "bold 28px sans-serif"; g.fillText("D. HAYES", X + 88, Y + 73); continue; } // part 8: his name is back
    // the narrator's own label, gouged out until nothing is readable
    g.fillStyle = "#2a2a30"; g.font = "bold 28px sans-serif"; g.fillText("R. HAYES", X + 88, Y + 73);
    for (let k = 0; k < 18; k++) { const a = X + 14 + r() * 148, b = Y + 52 + r() * 40; g.strokeStyle = k % 3 ? "rgba(235,228,214,.7)" : "#6b6258"; g.lineWidth = 1.5 + r() * 2; g.beginPath(); g.moveTo(a, b); g.lineTo(a + 30 + r() * 50, b + (r() - 0.5) * 30); g.stroke(); }
    // ... and her name, freshly painted across the door in red, with drips
    g.save(); g.translate(X + 88, Y + 112); g.rotate(-0.08);
    g.fillStyle = "#c81e1e"; g.font = "900 40px sans-serif"; g.fillText("OKAFOR", 0, 0); g.restore();
    g.fillStyle = "#c81e1e";
    for (const [dx, len] of [[34, 46], [70, 70], [108, 30], [140, 58]] as [number, number][]) { g.fillRect(X + dx, Y + 118, 5, len); g.beginPath(); g.arc(X + dx + 2.5, Y + 118 + len, 5, 0, 7); g.fill(); }
  }
});
const wallpaper = () => ctex("f13paper", 512, 1024, (g, r) => {
  g.fillStyle = "#8a9a62"; g.fillRect(0, 0, 512, 1024);
  for (let x = 0; x < 512; x += 64) { g.fillStyle = "#77874f"; g.fillRect(x, 0, 22, 1024); g.fillStyle = "rgba(240,235,170,.25)"; g.fillRect(x + 30, 0, 4, 1024); }
  for (let i = 0; i < 40; i++) { g.fillStyle = "rgba(60,50,20,.08)"; g.beginPath(); g.ellipse(r() * 512, r() * 760, 20 + r() * 60, 30 + r() * 90, 0, 0, 7); g.fill(); }
  g.fillStyle = "#4b2f2a"; g.fillRect(0, 760, 512, 264); // wainscot
  g.fillStyle = "#3a231f"; g.fillRect(0, 760, 512, 14);
  for (let x = 0; x < 512; x += 128) { g.strokeStyle = "rgba(20,10,10,.6)"; g.lineWidth = 4; g.strokeRect(x + 14, 800, 100, 190); }
});
const carpet = () => ctex("f13carpet", 512, 512, (g, r) => {
  g.fillStyle = "#6e2633"; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = "#8f3a45"; g.lineWidth = 6;
  for (let y = 0; y < 512; y += 128) for (let x = 0; x < 512; x += 128) { g.beginPath(); g.moveTo(x + 64, y + 14); g.lineTo(x + 114, y + 64); g.lineTo(x + 64, y + 114); g.lineTo(x + 14, y + 64); g.closePath(); g.stroke(); g.fillStyle = "#c89a4a"; g.beginPath(); g.arc(x + 64, y + 64, 6, 0, 7); g.fill(); }
  for (let i = 0; i < 400; i++) { g.fillStyle = "rgba(0,0,0,.08)"; g.fillRect(r() * 512, r() * 512, 3, 3); }
});
const doorWood = () => ctex("f13door", 256, 512, (g) => {
  g.fillStyle = "#5b3b2c"; g.fillRect(0, 0, 256, 512);
  g.strokeStyle = "#3a2418"; g.lineWidth = 6; g.strokeRect(30, 30, 196, 200); g.strokeRect(30, 270, 196, 210);
  g.fillStyle = "#d9b45a"; g.beginPath(); g.arc(212, 270, 10, 0, 7); g.fill();
});
const plaque = (n: number) => ctex("f13plq" + n, 256, 128, (g) => {
  g.fillStyle = "#c9a85a"; g.fillRect(0, 0, 256, 128); g.strokeStyle = "#5a4320"; g.lineWidth = 8; g.strokeRect(4, 4, 248, 120);
  g.fillStyle = "#3a2810"; g.font = "bold 80px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(String(n), 128, 68);
});
/** the cab's button panel: 1..12 in two columns, "13" above 12 fading in (k 0..1), 12 lit or not */
const panelTex = (k13: number, on12: boolean, crack = false) => ctex(`f13panel_${k13.toFixed(2)}_${on12 ? 1 : 0}_${crack ? 1 : 0}`, 512, 1024, (g, r) => {
  g.fillStyle = "#b3bbc4"; g.fillRect(0, 0, 512, 1024);
  for (let i = 0; i < 500; i++) { g.fillStyle = r() < 0.5 ? "rgba(255,255,255,.08)" : "rgba(0,0,0,.05)"; g.fillRect(r() * 512, r() * 1024, 2, 60 + r() * 120); }
  g.strokeStyle = "#3a3f4c"; g.lineWidth = 8; g.strokeRect(8, 8, 496, 1008);
  const btn = (cx: number, cy: number, label: string, lit: number, ghost = 1) => {
    g.globalAlpha = ghost;
    g.fillStyle = "#2b2f3a"; g.beginPath(); g.arc(cx, cy, 52, 0, 7); g.fill();
    g.fillStyle = lit > 0 ? `rgb(${Math.round(200 + 55 * lit)},${Math.round(200 - 40 * lit)},${Math.round(200 - 150 * lit)})` : "#d8dde3";
    g.beginPath(); g.arc(cx, cy, 42, 0, 7); g.fill();
    g.fillStyle = lit > 0 ? "#2a1000" : "#2b2f3a"; g.font = "bold 50px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText(label, cx, cy + 2);
    g.globalAlpha = 1;
  };
  // rows from the bottom: L, (1, 2) ... (11, 12); 13 above 12
  btn(256, 930, "L", 0);
  for (let i = 0; i < 6; i++) { const y = 815 - i * 115; btn(170, y, String(2 * i + 1), 0); btn(342, y, String(2 * i + 2), i === 5 && on12 ? 1 : 0); }
  if (k13 > 0) btn(342, 815 - 6 * 115, "13", k13, Math.min(1, k13 * 1.6));
  if (crack) { // the cracked lobby button: dark fracture lines from the impact point + a chip of missing face
    g.strokeStyle = "#1c1f28"; g.lineWidth = 5; g.lineCap = "round";
    const cx = 248, cy = 922, arms: [number, number][] = [[-50, -30], [44, -46], [52, 22], [-12, 50], [-48, 30], [18, -54]];
    for (const [dx, dy] of arms) { g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + dx * 0.5 + (dy > 0 ? 6 : -6), cy + dy * 0.5); g.lineTo(cx + dx, cy + dy); g.stroke(); }
    g.fillStyle = "#4a505e"; g.beginPath(); g.moveTo(cx + 18, cy - 20); g.lineTo(cx + 40, cy - 8); g.lineTo(cx + 26, cy + 6); g.fill();
  }
});
const exitTex = () => ctex("f13exit", 256, 96, (g) => {
  g.fillStyle = "#0d3a1e"; g.fillRect(0, 0, 256, 96); g.fillStyle = "#c9ffd9"; g.font = "900 62px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("EXIT", 128, 50);
});
/** part 8: the same panel, 13 gone; a 14 above 12 glows in (k 0..1) */
const panel8 = (k14: number, emi: boolean) => ctex(`f13p8_${k14.toFixed(2)}_${emi ? 1 : 0}`, 512, 1024, (g, r) => {
  g.fillStyle = emi ? "#000" : "#b3bbc4"; g.fillRect(0, 0, 512, 1024);
  if (!emi) { for (let i = 0; i < 500; i++) { g.fillStyle = r() < 0.5 ? "rgba(255,255,255,.08)" : "rgba(0,0,0,.05)"; g.fillRect(r() * 512, r() * 1024, 2, 60 + r() * 120); } g.strokeStyle = "#3a3f4c"; g.lineWidth = 8; g.strokeRect(8, 8, 496, 1008); }
  const btn = (cx: number, cy: number, label: string, lit: number) => {
    if (emi) { if (lit > 0) { g.fillStyle = `rgba(255,${Math.round(90 + 60 * (1 - lit))},40,${lit})`; g.beginPath(); g.arc(cx, cy, 44, 0, 7); g.fill(); g.fillStyle = "#000"; g.font = "bold 50px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(label, cx, cy + 2); } return; }
    g.fillStyle = "#2b2f3a"; g.beginPath(); g.arc(cx, cy, 52, 0, 7); g.fill();
    g.fillStyle = lit > 0 ? `rgb(255,${Math.round(220 - 120 * lit)},${Math.round(200 - 170 * lit)})` : "#d8dde3"; g.beginPath(); g.arc(cx, cy, 42, 0, 7); g.fill();
    g.fillStyle = lit > 0 ? "#2a0800" : "#2b2f3a"; g.font = "bold 50px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(label, cx, cy + 2);
  };
  btn(256, 930, "L", 0);
  for (let i = 0; i < 6; i++) { const y = 815 - i * 115; btn(170, y, String(2 * i + 1), 0); btn(342, y, String(2 * i + 2), 0); }
  if (!emi) { g.fillStyle = "#9aa2ab"; g.beginPath(); g.arc(342, 815 - 6 * 115, 46, 0, 7); g.fill(); g.strokeStyle = "rgba(0,0,0,.25)"; g.lineWidth = 3; g.stroke(); } // a blank plate where 13 was
  if (k14 > 0) btn(170, 815 - 6 * 115, "14", k14);
});
const panelEmi = (k13: number, on12: boolean) => ctex(`f13panelE_${k13.toFixed(2)}_${on12 ? 1 : 0}`, 512, 1024, (g) => {
  g.fillStyle = "#000"; g.fillRect(0, 0, 512, 1024);
  const glow = (cx: number, cy: number, a: number, label: string) => {
    g.fillStyle = `rgba(255,170,60,${a})`; g.beginPath(); g.arc(cx, cy, 42, 0, 7); g.fill();
    g.fillStyle = "#000"; g.font = "bold 44px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(label, cx, cy + 2); // keep the number dark inside the glow
  };
  if (on12) glow(342, 815 - 5 * 115, 1, "12");
  if (k13 > 0) glow(342, 815 - 6 * 115, k13, "13");
});
const displayTex = (v: string) => ctex("f13disp" + v, 256, 128, (g) => {
  g.fillStyle = "#14060a"; g.fillRect(0, 0, 256, 128);
  g.fillStyle = v === "13" ? "#ff3b2a" : "#ff8a2a"; g.font = "bold 92px monospace"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(v, 128, 70);
});
/** bus side windows: lit interior with rows of EMPTY seats (no one aboard) */
const busWin = () => ctex("f13buswin", 1024, 256, (g) => {
  g.fillStyle = "#cfe8d8"; g.fillRect(0, 0, 1024, 256);
  for (let x = 30; x < 1024; x += 128) {
    g.fillStyle = "#3f7d8a"; g.beginPath(); g.roundRect(x, 120, 70, 120, 14); g.fill();
    g.fillStyle = "#2c5c66"; g.fillRect(x, 200, 90, 40);
    g.strokeStyle = "#20323a"; g.lineWidth = 4; g.beginPath(); g.roundRect(x, 120, 70, 120, 14); g.stroke();
  }
  g.strokeStyle = "#b8c9c0"; g.lineWidth = 8; g.beginPath(); g.moveTo(0, 40); g.lineTo(1024, 40); g.stroke(); // grab rail
  for (let x = 0; x < 1024; x += 256) { g.fillStyle = "#2a3238"; g.fillRect(x, 0, 14, 256); }
});
const busWinE = () => ctex("f13buswinE", 1024, 256, (g) => {
  g.fillStyle = "#b9e0c8"; g.fillRect(0, 0, 1024, 256);
  for (let x = 30; x < 1024; x += 128) { g.fillStyle = "#2c4f56"; g.beginPath(); g.roundRect(x, 120, 70, 120, 14); g.fill(); g.fillRect(x, 200, 90, 40); }
  for (let x = 0; x < 1024; x += 256) { g.fillStyle = "#000"; g.fillRect(x, 0, 14, 256); }
});
/** windshield: the driver's seat and wheel, nobody there */
const windshield = (em: boolean) => ctex("f13wind" + (em ? "E" : ""), 512, 384, (g) => {
  g.fillStyle = em ? "#9fd0b4" : "#c4e4d2"; g.fillRect(0, 0, 512, 384);
  g.fillStyle = em ? "#24464c" : "#3f7d8a"; g.beginPath(); g.roundRect(70, 150, 150, 220, 20); g.fill(); // empty seat
  if (!em) { g.strokeStyle = "#1c2a30"; g.lineWidth = 5; g.beginPath(); g.roundRect(70, 150, 150, 220, 20); g.stroke(); }
  g.strokeStyle = em ? "#0c1416" : "#1c2a30"; g.lineWidth = 16; g.beginPath(); g.ellipse(250, 300, 80, 40, -0.2, 0, 7); g.stroke(); // wheel
  g.fillStyle = em ? "#000" : "#2a3238"; g.fillRect(0, 0, 512, 34); g.fillRect(250, 0, 12, 384);
});
/** Mrs. Okafor seen through the bus's back window (k = 0 / 1: the waving hand down / up) */
const okaforWin = (k: number) => ctex("f13okawin" + k, 256, 320, (g) => {
  g.clearRect(0, 0, 256, 320); g.lineWidth = 9; g.strokeStyle = "#241726"; g.lineJoin = "round";
  g.fillStyle = "#6b3f86"; g.beginPath(); g.ellipse(128, 330, 92, 120, 0, 0, Math.PI * 2); g.fill(); g.stroke();          // dress
  g.fillStyle = "#e0b43a"; g.beginPath(); g.ellipse(128, 222, 60, 20, 0, 0, Math.PI * 2); g.fill(); g.stroke();           // collar
  g.fillStyle = "#8a5a3c"; g.beginPath(); g.ellipse(128, 150, 58, 62, 0, 0, Math.PI * 2); g.fill(); g.stroke();           // face
  g.fillStyle = "#9a9aa6"; g.beginPath(); g.ellipse(128, 104, 62, 34, 0, Math.PI, 0); g.fill(); g.stroke();                 // headwrap
  g.lineWidth = 6; g.beginPath(); g.arc(106, 146, 9, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); g.beginPath(); g.arc(150, 146, 9, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); // happy eyes
  g.beginPath(); g.arc(128, 168, 20, 0.2, Math.PI - 0.2); g.stroke();                                                       // smile
  const hx = 214, hy = k ? 92 : 128; g.lineWidth = 9; g.fillStyle = "#8a5a3c";
  g.beginPath(); g.moveTo(186, 250); g.lineTo(hx - 6, hy + 30); g.stroke(); g.beginPath(); g.arc(hx, hy, 17, 0, Math.PI * 2); g.fill(); g.stroke(); // arm + hand
  g.globalCompositeOperation = "source-atop"; g.fillStyle = "rgba(255,236,190,0.22)"; g.fillRect(0, 0, 256, 320);        // lit by the bus lights
});
/** bus body: panel seams, rivet rows, grime toward the bottom (repeats every 2 m along the side) */
const busBody = () => { const t = ctex("f13busbody", 512, 512, (g, r) => {
  g.fillStyle = "#e4ddc4"; g.fillRect(0, 0, 512, 512);
  const gr = g.createLinearGradient(0, 300, 0, 512); gr.addColorStop(0, "rgba(90,80,60,0)"); gr.addColorStop(1, "rgba(90,80,60,.35)"); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "rgba(40,36,30,.55)"; g.fillRect(0, 0, 4, 512); g.fillRect(0, 200, 512, 3);
  g.fillStyle = "rgba(40,36,30,.35)"; for (let x = 14; x < 512; x += 22) { g.beginPath(); g.arc(x, 210, 2.5, 0, 7); g.fill(); g.beginPath(); g.arc(x, 12, 2.5, 0, 7); g.fill(); }
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(80,70,50,${0.05 + r() * 0.08})`; g.fillRect(r() * 512, 380 + r() * 130, 20 + r() * 80, 3 + r() * 6); }
}); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
/** what you see through the open folding door: lit steps, a yellow grab pole, the first seat */
const busDoorTex = () => ctex("f13busdoor", 256, 512, (g) => {
  g.fillStyle = "#e9dcb8"; g.fillRect(0, 0, 256, 512);
  g.fillStyle = "#3f7d8a"; g.beginPath(); g.roundRect(150, 170, 120, 170, 16); g.fill(); g.fillStyle = "#2c5c66"; g.fillRect(150, 300, 120, 60); // seat
  g.fillStyle = "#c9b98e"; g.fillRect(0, 380, 256, 132); g.fillStyle = "#4a4436"; for (const y of [380, 440]) g.fillRect(0, y, 256, 10); // steps
  g.fillStyle = "#f2c232"; g.fillRect(70, 0, 16, 512); g.fillStyle = "rgba(0,0,0,.25)"; g.fillRect(82, 0, 4, 512); // grab pole
  g.fillStyle = "#cfe8d8"; g.fillRect(0, 0, 256, 30); // ceiling light strip
});
const signTex = () => ctex("f13bussign", 512, 96, (g) => {
  g.fillStyle = "#120a0a"; g.fillRect(0, 0, 512, 96);
  g.fillStyle = "#ff9a2e"; g.font = "900 64px Inter, sans-serif"; g.textBaseline = "middle"; g.fillText("13", 24, 50);
  g.font = "800 40px Inter, sans-serif"; g.fillText("ONE STOP", 140, 50);
  g.fillStyle = "rgba(0,0,0,.45)"; for (let x = 0; x < 512; x += 6) g.fillRect(x, 0, 2, 96); for (let y = 0; y < 96; y += 6) g.fillRect(0, y, 512, 2); // LED dot grid
});
const textTex = (key: string, w: number, h: number, bg: string, fg: string, lines: [string, number][]) => ctex(key, w, h, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle";
  let y = 0; const tot = lines.reduce((a, l) => a + l[1] * 1.15, 0); y = (h - tot) / 2;
  for (const [s, px] of lines) { g.font = `900 ${px}px Inter, sans-serif`; g.fillText(s, w / 2, y + px * 0.6); y += px * 1.15; }
});
/** part 6: the same poster, now with Danny's face */
const missingDanny = () => ctex("f13missingD", 256, 384, (g) => {
  g.fillStyle = "#f1ecdf"; g.fillRect(0, 0, 256, 384); g.fillStyle = "#b22a2a"; g.font = "900 44px Inter, sans-serif"; g.textAlign = "center"; g.fillText("MISSING", 128, 52);
  g.fillStyle = "#cfc6b4"; g.fillRect(48, 72, 160, 170); g.lineWidth = 7; g.strokeStyle = "#241726";
  g.fillStyle = "#2f8f8a"; g.beginPath(); g.ellipse(128, 250, 70, 40, 0, Math.PI, 0); g.fill(); g.stroke();                      // teal hoodie
  g.fillStyle = "#f5c9a0"; g.beginPath(); g.ellipse(128, 160, 50, 56, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = "#2a1f1c"; g.beginPath(); g.ellipse(128, 124, 56, 34, 0, Math.PI, 0); g.fill(); g.stroke();                      // messy dark hair
  for (const x of [92, 112, 136, 158]) { g.beginPath(); g.moveTo(x, 122); g.lineTo(x + 10, 140); g.lineTo(x + 18, 122); g.fill(); }
  g.fillStyle = "#241726"; g.beginPath(); g.arc(110, 162, 6, 0, 7); g.arc(146, 162, 6, 0, 7); g.fill(); g.lineWidth = 5; g.beginPath(); g.moveTo(114, 186); g.lineTo(142, 186); g.stroke();
  g.fillStyle = "#241726"; g.font = "900 26px Inter, sans-serif"; g.fillText("DANNY HAYES", 128, 280); g.font = "700 17px Inter, sans-serif"; g.fillText("Last seen: Floor 12", 128, 310); g.fillText("3 years ago, 2:00 A.M.", 128, 334);
  g.fillStyle = "rgba(0,0,0,.08)"; for (let i = 0; i < 40; i++) g.fillRect((i * 97) % 256, (i * 53) % 384, 30, 2);
});
/** part 6: the REAL Mrs. Okafor in the floor-13 window: thin, grey, not smiling, hand on the glass; k = 1 mouths "help" */
const realOkaforWin = (k: number) => ctex("f13realoka" + k, 256, 320, (g) => {
  const gr = g.createRadialGradient(128, 140, 10, 128, 160, 190); gr.addColorStop(0, "#c9b27a"); gr.addColorStop(1, "#2a2416");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 320);                                                                                       // a dim bulb behind her
  g.lineWidth = 8; g.strokeStyle = "#241726"; g.lineJoin = "round";
  g.fillStyle = "#5a4a66"; g.beginPath(); g.ellipse(128, 340, 78, 115, 0, 0, Math.PI * 2); g.fill(); g.stroke();                    // faded cardigan
  g.fillStyle = "#7a5038"; g.beginPath(); g.ellipse(128, 150, 44, 60, 0, 0, Math.PI * 2); g.fill(); g.stroke();                    // thin face
  g.fillStyle = "#c9c7cc"; g.beginPath(); g.ellipse(128, 104, 52, 30, 0, Math.PI, 0); g.fill(); g.stroke();                        // grey hair, loose
  g.lineWidth = 5; for (const [x, d] of [[80, -1], [176, 1]]) { g.beginPath(); g.moveTo(x, 104); g.quadraticCurveTo(x + d * 10, 150, x + d * 4, 190); g.stroke(); }
  g.fillStyle = "rgba(40,20,30,.45)"; g.beginPath(); g.ellipse(110, 156, 13, 9, 0, 0, 7); g.ellipse(146, 156, 13, 9, 0, 0, 7); g.fill(); // dark circles
  g.fillStyle = "#f4f0e6"; g.beginPath(); g.ellipse(110, 146, 9, 8, 0, 0, 7); g.ellipse(146, 146, 9, 8, 0, 0, 7); g.fill(); g.lineWidth = 4; g.stroke();
  g.fillStyle = "#241726"; g.beginPath(); g.arc(110, 147, 4, 0, 7); g.arc(146, 147, 4, 0, 7); g.fill();                          // wide, scared eyes
  g.lineWidth = 5; g.beginPath(); g.moveTo(96, 128); g.lineTo(122, 134); g.moveTo(160, 128); g.lineTo(134, 134); g.stroke();       // worried brows
  if (k === 1) { g.fillStyle = "#241726"; g.beginPath(); g.ellipse(128, 184, 9, 13, 0, 0, 7); g.fill(); }                                 // "help"
  else { g.beginPath(); g.moveTo(116, 184); g.lineTo(140, 184); g.stroke(); }
  if (k === 2) return;
  g.fillStyle = "#8a5a40"; g.lineWidth = 7; g.beginPath(); g.ellipse(206, 132, 30, 38, 0, 0, 7); g.fill(); g.stroke();             // palm flat on the glass
  for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(184 + i * 15, 86 - (i % 3 ? 6 : 0), 7, 18, 0, 0, 7); g.fill(); g.stroke(); }
  g.fillStyle = "rgba(255,255,255,.12)"; g.beginPath(); g.ellipse(206, 132, 40, 48, 0, 0, 7); g.fill();                             // breath fog on the glass
});
/** a glass shard: a pale jagged sliver with a bright edge */
const shardTex = (i: number) => ctex(`h3shard${i % 4}`, 64, 64, (g, r) => {
  g.fillStyle = "rgba(200,220,255,.75)"; g.strokeStyle = "rgba(255,255,255,.95)"; g.lineWidth = 2.5; g.beginPath();
  g.moveTo(32 + (r() - 0.5) * 10, 4); g.lineTo(46 + r() * 12, 30 + r() * 10); g.lineTo(30 + r() * 6, 60); g.lineTo(14 + r() * 8, 34); g.closePath(); g.fill(); g.stroke();
});
/** part 3: the kitchen window at night (1.4 m x 0.9 m). face = her, pressed against the glass from outside; broken = jagged glass left in the frame */
const winTex = (face: boolean, broken: boolean) => ctex(`h3win${+face}${+broken}`, 1024, 658, (g, r) => {
  const sky = g.createLinearGradient(0, 0, 0, 658); sky.addColorStop(0, "#0b1430"); sky.addColorStop(0.7, "#2a4170"); sky.addColorStop(1, "#3b5583"); g.fillStyle = sky; g.fillRect(0, 0, 1024, 658);
  const mg = g.createRadialGradient(780, 130, 10, 780, 130, 220); mg.addColorStop(0, "rgba(220,232,255,.95)"); mg.addColorStop(0.18, "rgba(200,216,255,.5)"); mg.addColorStop(1, "rgba(120,150,220,0)"); g.fillStyle = mg; g.fillRect(0, 0, 1024, 658);
  g.fillStyle = "#e6eeff"; g.beginPath(); g.arc(780, 130, 38, 0, 7); g.fill();
  g.fillStyle = "#060a16"; // trees + fence
  for (let i = 0; i < 9; i++) { const x = i * 125 + r() * 60, h = 260 + r() * 200; g.beginPath(); g.moveTo(x - 70, 658); g.lineTo(x, 658 - h); g.lineTo(x + 70, 658); g.fill(); }
  for (let x = 0; x < 1024; x += 46) g.fillRect(x, 470, 26, 200); g.fillRect(0, 500, 1024, 14);
  if (face) {
    g.save(); g.translate(512, 360); g.scale(2.7, 2.7); g.translate(-300, -168); creepFront(g, { expr: "grin", tilt: 0.12, seed: 3 }); g.restore();
    g.fillStyle = "rgba(40,70,140,.28)"; g.fillRect(0, 0, 1024, 658); // moonlit from behind
    g.fillStyle = "rgba(220,230,255,.16)"; g.beginPath(); g.ellipse(512, 560, 150, 46, 0, 0, 7); g.fill(); // breath fog on the glass
    for (const sx of [-1, 1]) { g.fillStyle = "#a9a79f"; g.strokeStyle = "#120c12"; g.lineWidth = 6; g.beginPath(); g.ellipse(512 + sx * 330, 430, 46, 62, sx * 0.2, 0, 7); g.fill(); g.stroke(); // palms flat on the glass
      for (let k = 0; k < 4; k++) { g.lineWidth = 22; g.beginPath(); g.moveTo(512 + sx * (300 + k * 20), 390); g.lineTo(512 + sx * (290 + k * 30), 250 - (k === 1 || k === 2 ? 40 : 0)); g.stroke(); g.strokeStyle = "#a9a79f"; g.lineWidth = 14; g.stroke(); g.strokeStyle = "#120c12"; } }
  }
  if (broken) { // jagged glass teeth left in the frame
    g.fillStyle = "rgba(190,210,240,.55)"; g.strokeStyle = "rgba(235,242,255,.9)"; g.lineWidth = 3;
    const edge = (pts: number[][]) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); g.stroke(); };
    edge([[0, 0], [260, 0], [170, 70], [90, 40], [40, 180], [0, 230]]); edge([[1024, 0], [820, 0], [900, 90], [960, 60], [1024, 260]]);
    edge([[0, 658], [0, 470], [60, 520], [130, 430], [210, 600], [300, 658]]); edge([[1024, 658], [1024, 420], [930, 560], [880, 500], [760, 658]]);
  }
});
const stairsDoor = () => ctex("f13stairs", 256, 512, (g) => {
  g.fillStyle = "#2c4a3a"; g.fillRect(0, 0, 256, 512); g.strokeStyle = "#16241c"; g.lineWidth = 10; g.strokeRect(14, 70, 228, 430);
  g.fillStyle = "#cfd6cc"; g.fillRect(40, 250, 40, 14);                                                                             // push bar
  g.fillStyle = "#1a7a3a"; g.fillRect(28, 8, 200, 52); g.fillStyle = "#eafff0"; g.font = "900 34px Inter, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("STAIRS ↑", 128, 35);
  g.fillStyle = "rgba(0,0,0,.15)"; for (let i = 0; i < 30; i++) g.fillRect((i * 71) % 256, 70 + (i * 37) % 430, 24, 2);
});
/** missing-person poster in the bus shelter: Mrs. Okafor's face */
const missingTex = () => ctex("f13missing", 256, 384, (g) => {
  g.fillStyle = "#f1ecdf"; g.fillRect(0, 0, 256, 384); g.fillStyle = "#b22a2a"; g.font = "900 44px Inter, sans-serif"; g.textAlign = "center"; g.fillText("MISSING", 128, 52);
  g.fillStyle = "#cfc6b4"; g.fillRect(48, 72, 160, 170); g.lineWidth = 7; g.strokeStyle = "#241726";
  g.fillStyle = "#8a5a3c"; g.beginPath(); g.ellipse(128, 160, 50, 56, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#9a9aa6"; g.beginPath(); g.ellipse(128, 118, 54, 28, 0, Math.PI, 0); g.fill(); g.stroke();
  g.fillStyle = "#241726"; g.beginPath(); g.arc(110, 158, 6, 0, 7); g.arc(146, 158, 6, 0, 7); g.fill(); g.lineWidth = 5; g.beginPath(); g.arc(128, 178, 15, 0.2, Math.PI - 0.2); g.stroke();
  g.fillStyle = "#241726"; g.font = "900 26px Inter, sans-serif"; g.fillText("A. OKAFOR", 128, 280); g.font = "700 17px Inter, sans-serif"; g.fillText("Last seen: Floor 12", 128, 310); g.fillText("3 years ago, 2:00 A.M.", 128, 334);
  g.fillStyle = "rgba(0,0,0,.08)"; for (let i = 0; i < 40; i++) g.fillRect(Math.random() * 256, Math.random() * 384, 30, 2);
});

const discTex = () => ctex("f13moon", 256, 256, (g) => {
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.42, "rgba(255,250,230,1)"); gr.addColorStop(0.46, "rgba(255,240,200,.35)"); gr.addColorStop(1, "rgba(255,240,200,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "rgba(200,190,170,.5)"; g.beginPath(); g.arc(105, 110, 12, 0, 7); g.arc(150, 145, 9, 0, 7); g.arc(140, 95, 6, 0, 7); g.fill();
});
const sunTex = () => ctex("s1sun", 256, 256, (g) => {
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.3, "rgba(255,252,236,1)"); gr.addColorStop(0.34, "rgba(255,236,170,.55)"); gr.addColorStop(0.6, "rgba(255,220,150,.12)"); gr.addColorStop(1, "rgba(255,220,150,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
});
const birdTex = () => ctex("s1bird", 128, 128, (g) => { g.fillStyle = "#15131a"; g.beginPath(); g.ellipse(64, 84, 22, 14, 0, 0, 7); g.fill(); g.beginPath(); g.arc(82, 66, 10, 0, 7); g.fill();
  g.beginPath(); g.moveTo(90, 64); g.lineTo(102, 68); g.lineTo(90, 70); g.fill(); g.beginPath(); g.moveTo(44, 84); g.lineTo(20, 96); g.lineTo(46, 92); g.fill(); g.fillRect(60, 96, 3, 14); g.fillRect(68, 96, 3, 14); });
const poolTex = () => ctex("f13pool", 256, 256, (g) => {
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, "rgba(255,190,110,.55)"); gr.addColorStop(0.5, "rgba(255,170,90,.22)"); gr.addColorStop(1, "rgba(255,160,80,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
});

// ---------------- part 7 textures ----------------
/** stairwell paint: green dado to 0.9 m, cream above (texture spans 1.6 m, canvas top = higher) */
const stairWall = () => ctex("f13stairwall", 512, 512, (g, r) => {
  g.fillStyle = "#bdb79c"; g.fillRect(0, 0, 512, 512); g.fillStyle = "#43604f"; g.fillRect(0, 224, 512, 288);
  g.fillStyle = "#2a3a30"; g.fillRect(0, 216, 512, 10);
  for (let i = 0; i < 260; i++) { g.fillStyle = r() < 0.5 ? "rgba(0,0,0,.05)" : "rgba(255,255,255,.04)"; g.beginPath(); g.ellipse(r() * 512, r() * 512, 6 + r() * 30, 4 + r() * 16, r() * 3, 0, 7); g.fill(); }
  g.strokeStyle = "rgba(40,30,20,.18)"; g.lineWidth = 2; for (let i = 0; i < 6; i++) { g.beginPath(); const x = r() * 512; g.moveTo(x, r() * 200); g.lineTo(x + 6, 200 + r() * 300); g.stroke(); }
});
/** stencilled floor number on the landing wall */
const floorNum = (n: number) => ctex("f13flr" + n, 512, 512, (g) => {
  g.fillStyle = "#bdb79c"; g.fillRect(0, 0, 512, 512); g.fillStyle = "#1f2a24"; g.fillRect(36, 36, 440, 440);
  g.fillStyle = "#f2eedf"; g.font = "900 300px Inter, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(String(n), 256, 236);
  g.font = "900 64px Inter, sans-serif"; g.fillText("FLOOR", 256, 420);
});
/** a plain grey fire door on each landing */
const floorDoor = () => ctex("f13flrdoor", 256, 512, (g, r) => {
  g.fillStyle = "#5c6168"; g.fillRect(0, 0, 256, 512); g.strokeStyle = "#2c3036"; g.lineWidth = 8; g.strokeRect(12, 12, 232, 488);
  g.fillStyle = "#9aa6b0"; g.fillRect(70, 60, 116, 130); g.strokeRect(70, 60, 116, 130); g.fillStyle = "#c9ced4"; g.fillRect(30, 270, 196, 16);
  g.fillStyle = "rgba(0,0,0,.12)"; for (let i = 0; i < 30; i++) g.fillRect(r() * 256, r() * 512, 20, 2);
});
/** the grey stair door above 12, "13" daubed on it in red paint, drips running down */
const door13 = () => ctex("f13door13", 256, 512, (g, r) => {
  g.fillStyle = "#5c6168"; g.fillRect(0, 0, 256, 512); g.strokeStyle = "#2c3036"; g.lineWidth = 8; g.strokeRect(12, 12, 232, 488);
  g.fillStyle = "#c9ced4"; g.fillRect(30, 270, 196, 16);
  g.fillStyle = "#b3121a"; g.font = "900 190px Inter, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("13", 128, 150);
  for (let i = 0; i < 9; i++) { const x = 40 + r() * 176, y = 170 + r() * 50, l = 40 + r() * 170; g.fillRect(x, y, 5 + r() * 4, l); g.beginPath(); g.arc(x + 4, y + l, 5, 0, 7); g.fill(); }
});
/** wall clock, stopped at 2:00 */
const clockTex = () => ctex("f13clock", 256, 256, (g) => {
  g.fillStyle = "rgba(0,0,0,0)"; g.clearRect(0, 0, 256, 256);
  g.fillStyle = "#f3eedf"; g.strokeStyle = "#241726"; g.lineWidth = 14; g.beginPath(); g.arc(128, 128, 112, 0, 7); g.fill(); g.stroke();
  g.lineWidth = 6; for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; g.beginPath(); g.moveTo(128 + 86 * Math.sin(a), 128 - 86 * Math.cos(a)); g.lineTo(128 + 100 * Math.sin(a), 128 - 100 * Math.cos(a)); g.stroke(); }
  g.lineCap = "round"; g.lineWidth = 12; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + 58 * Math.sin(Math.PI / 3), 128 - 58 * Math.cos(Math.PI / 3)); g.stroke(); // hour: 2
  g.lineWidth = 8; g.beginPath(); g.moveTo(128, 128); g.lineTo(128, 40); g.stroke();                                                                     // minute: 12
  g.fillStyle = "#241726"; g.beginPath(); g.arc(128, 128, 10, 0, 7); g.fill();
});
const roomPaper = () => ctex("f13roompaper", 512, 512, (g, r) => {
  g.fillStyle = "#b89a74"; g.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 48) { g.fillStyle = "#a6865e"; g.fillRect(x, 0, 16, 512); }
  for (let i = 0; i < 30; i++) { g.fillStyle = "rgba(60,40,20,.1)"; g.beginPath(); g.ellipse(r() * 512, r() * 512, 20 + r() * 50, 30 + r() * 70, 0, 0, 7); g.fill(); }
});
const nameplate = () => ctex("f13nameplate", 512, 128, (g) => {
  g.fillStyle = "#c9a85a"; g.fillRect(0, 0, 512, 128); g.strokeStyle = "#5a4320"; g.lineWidth = 8; g.strokeRect(4, 4, 504, 120);
  g.fillStyle = "#2a1c0c"; g.font = "900 66px Inter, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("DANNY HAYES", 256, 68);
});
/** a missing poster for one of the people in the rooms */
const posterOf = (name: string, o: Outfit) => ctex("f13post" + name, 256, 384, (g) => {
  g.fillStyle = "#f1ecdf"; g.fillRect(0, 0, 256, 384); g.fillStyle = "#b22a2a"; g.font = "900 44px Inter, sans-serif"; g.textAlign = "center"; g.fillText("MISSING", 128, 52);
  g.fillStyle = "#cfc6b4"; g.fillRect(48, 72, 160, 170); g.lineWidth = 7; g.strokeStyle = "#241726";
  g.fillStyle = o.hood ?? o.jacket; g.beginPath(); g.ellipse(128, 250, 70, 40, 0, Math.PI, 0); g.fill(); g.stroke();
  g.fillStyle = o.skin ?? "#f5c9a0"; g.beginPath(); g.ellipse(128, 160, 48, 56, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = o.hat === "cap" ? o.cap ?? "#333" : o.hair ?? "#333"; g.beginPath(); g.ellipse(128, 122, 54, 30, 0, Math.PI, 0); g.fill(); g.stroke();
  g.fillStyle = "#241726"; g.beginPath(); g.arc(110, 162, 6, 0, 7); g.arc(146, 162, 6, 0, 7); g.fill(); g.lineWidth = 5; g.beginPath(); g.moveTo(116, 188); g.lineTo(140, 188); g.stroke();
  g.font = "900 28px Inter, sans-serif"; g.fillText(name, 128, 282); g.font = "700 17px Inter, sans-serif"; g.fillText("Last seen: Floor 12", 128, 312); g.fillText("2:00 A.M.", 128, 336);
  g.fillStyle = "rgba(0,0,0,.08)"; for (let i = 0; i < 40; i++) g.fillRect((i * 97) % 256, (i * 53) % 384, 30, 2);
});
/** the grab: a thin grey-brown hand closing round his wrist (teal hoodie cuff), drawn on a 1000x1000 card */
const drawGrab = (p: Pen) => {
  const g = p.g; g.lineJoin = "round"; g.lineCap = "round"; g.strokeStyle = INK;
  g.lineWidth = 22; g.fillStyle = "#2f8f8a"; g.beginPath(); g.moveTo(-40, 250); g.lineTo(380, 420); g.lineTo(300, 640); g.lineTo(-40, 520); g.closePath(); g.fill(); g.stroke(); // his sleeve
  g.fillStyle = "#f2efe6"; g.beginPath(); g.moveTo(380, 420); g.lineTo(420, 436); g.lineTo(340, 656); g.lineTo(300, 640); g.closePath(); g.fill(); g.stroke(); // cuff
  g.fillStyle = "#f5c9a0"; g.beginPath(); g.moveTo(420, 436); g.lineTo(820, 560); g.quadraticCurveTo(900, 640, 820, 720); g.lineTo(340, 656); g.closePath(); g.fill(); g.stroke(); // his wrist + hand
  g.fillStyle = "#7a5038"; g.beginPath(); g.moveTo(560, 1040); g.lineTo(600, 760); g.quadraticCurveTo(470, 720, 440, 600); g.quadraticCurveTo(450, 470, 520, 470); g.quadraticCurveTo(600, 520, 690, 590); g.lineTo(760, 1040); g.closePath(); g.fill(); g.stroke(); // her hand from below
  for (let i = 0; i < 4; i++) { const x = 470 + i * 62, y = 470 + i * 26; g.beginPath(); g.moveTo(x + 30, y + 140); g.quadraticCurveTo(x - 10, y - 40, x + 40, y - 70); g.quadraticCurveTo(x + 70, y - 60, x + 64, y - 20); g.lineWidth = 20; g.stroke(); g.lineWidth = 40; g.strokeStyle = "#7a5038"; g.stroke(); g.strokeStyle = INK; g.lineWidth = 22; }
  g.fillStyle = "#5a4a66"; g.beginPath(); g.moveTo(520, 1040); g.lineTo(560, 900); g.lineTo(800, 900); g.lineTo(820, 1040); g.closePath(); g.fill(); g.stroke(); // her cardigan cuff
  g.strokeStyle = "rgba(36,23,38,.5)"; g.lineWidth = 6; for (const [x, y] of [[520, 640], [600, 660], [560, 720]]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 40, y + 10); g.stroke(); } // knuckle creases
};


// ---------------- THE CALL: phone screens + flat textures ----------------
const phoneTex = (st: string, k: number) => ctex(`callph_${st}_${k}`, 512, 1024, (g) => {
  const bg = g.createLinearGradient(0, 0, 0, 1024); bg.addColorStop(0, "#1b2236"); bg.addColorStop(1, "#06080f");
  g.fillStyle = st === "off" ? "#020203" : bg; g.fillRect(0, 0, 512, 1024); if (st === "off") return;
  g.textAlign = "center"; g.textBaseline = "middle";
  g.fillStyle = "#e9ecf5"; g.font = "600 30px sans-serif"; g.fillText(st === "ring" || (st === "vm" && k > 200) ? "03:04" : "23:58", 256, 46);
  const head = (sub: string, subCol = "#9aa3bd") => {
    g.fillStyle = "#3a4466"; g.beginPath(); g.arc(256, 300, 92, 0, 7); g.fill();
    g.fillStyle = "#f4f6fb"; g.font = "bold 76px sans-serif"; g.fillText("D", 256, 304);
    g.font = "bold 92px sans-serif"; g.fillText("Me", 256, 470);
    g.fillStyle = subCol; g.font = "600 36px sans-serif"; g.fillText(sub, 256, 540);
  };
  if (st === "vmnew") { head("1 new voicemail", "#ffcf5a"); g.fillStyle = "#9aa3bd"; g.font = "600 30px sans-serif"; g.fillText("from: my number", 256, 600);
    g.fillStyle = "#2f7cf6"; g.beginPath(); g.roundRect(136, 820, 240, 80, 40); g.fill(); g.fillStyle = "#fff"; g.font = "bold 36px sans-serif"; g.fillText("▶  Play", 256, 861); }
  else if (st === "vmdate") { head("Voicemail", "#ffcf5a"); g.fillStyle = "#ff5a52"; g.font = "bold 40px sans-serif"; g.fillText("Received:", 256, 640); g.font = "bold 50px sans-serif"; g.fillText("TOMORROW 03:04", 256, 700); }
  else if (st === "ring") {
    for (let i = 0; i < 3; i++) { g.strokeStyle = `rgba(120,200,255,${0.5 - 0.15 * ((i + k) % 3)})`; g.lineWidth = 6; g.beginPath(); g.arc(256, 300, 110 + 26 * ((i + k) % 3), 0, 7); g.stroke(); }
    head("incoming call · mobile");
    for (const [x, c] of [[140, "#e5413c"], [372, "#34c759"]] as [number, string][]) { g.fillStyle = c; g.beginPath(); g.arc(x, 850, 62, 0, 7); g.fill(); }
    g.fillStyle = "#fff"; g.font = "600 28px sans-serif"; g.fillText("Decline", 140, 950); g.fillText("Accept", 372, 950);
  } else if (st === "live") { head(`0:0${Math.min(9, k)}`, "#d7dbe8"); g.fillStyle = "#e5413c"; g.beginPath(); g.arc(256, 870, 62, 0, 7); g.fill(); }
  else if (st === "ended") { head("Call ended  0:07", "#ff5a52"); }
  else if (st === "calling") { head("calling" + ".".repeat(k + 1)); g.fillStyle = "#e5413c"; g.beginPath(); g.arc(256, 870, 62, 0, 7); g.fill(); }
  else if (st === "vm") {
    head("Voicemail", "#ffcf5a");
    for (let i = 0; i < 26; i++) { const h = 14 + 70 * Math.abs(Math.sin(i * 1.7 + k * 0.9) * Math.sin(i * 0.43 + k)); g.fillStyle = "#ffcf5a"; g.fillRect(70 + i * 14.5, 700 - h / 2, 9, h); }
    g.fillStyle = "#9aa3bd"; g.font = "600 30px sans-serif"; g.fillText("0:0" + (2 + (k % 5)) + " / 0:05", 256, 790);
  } else { // messages: type / sent
    g.fillStyle = "#121827"; g.fillRect(0, 80, 512, 120); g.fillStyle = "#e9ecf5"; g.font = "bold 46px sans-serif"; g.fillText("Me", 256, 140);
    const msg = "Who are you?";
    if (st === "type") {
      g.fillStyle = "#1e2638"; g.fillRect(24, 860, 464, 84); g.fillStyle = "#f4f6fb"; g.font = "40px sans-serif"; g.textAlign = "left";
      g.fillText(msg.slice(0, k) + (k % 2 ? "|" : ""), 48, 903);
    } else {
      g.fillStyle = "#2f7cf6"; const w = 330; g.beginPath(); g.roundRect(488 - w, 600, w, 92, 36); g.fill();
      g.fillStyle = "#fff"; g.font = "42px sans-serif"; g.fillText(msg, 488 - w / 2, 647);
      g.fillStyle = k ? "#7fb3ff" : "#9aa3bd"; g.font = "600 28px sans-serif"; g.textAlign = "right"; g.fillText(k ? "Read 21:51" : "Delivered", 484, 724);
    }
  }
});
// ---------------- 3AM CALL bedroom textures ----------------
const roomWall = () => ctex("rwall", 512, 512, (g, r) => { // deep teal-blue paint, soft roller texture
  g.fillStyle = "#3f5a7a"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,255,255" : "0,0,20"},${0.02 + 0.03 * r()})`; g.fillRect(r() * 512, r() * 512, 2 + r() * 6, 2 + r() * 6); }
});
const duvetTex = () => ctex("rduvet", 512, 512, (g) => { // navy duvet with mustard stars + stripes
  g.fillStyle = "#2c3a72"; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "#3a4a8c"; for (let y = 0; y < 512; y += 128) g.fillRect(0, y, 512, 40);
  g.fillStyle = "#f2c14e"; for (let y = 84; y < 512; y += 128) for (let x = (y / 128) % 2 ? 64 : 0; x < 512; x += 128) { g.beginPath(); for (let k = 0; k < 10; k++) { const a = (k * Math.PI) / 5 - Math.PI / 2, rr = k % 2 ? 9 : 22; g.lineTo(x + 32 + rr * Math.cos(a), y + rr * Math.sin(a)); } g.fill(); }
});
const rClockTex = (s: string) => ctex("rclock" + s, 256, 100, (g) => {
  g.fillStyle = "#050405"; g.fillRect(0, 0, 256, 100); g.fillStyle = "#ff2a2a"; g.shadowColor = "#ff2a2a"; g.shadowBlur = 14;
  g.font = "bold 84px monospace"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, 128, 54);
});
const blindTex = () => ctex("rblind", 512, 470, (g, r) => { // night sky, full moon, a bare tree, then the blind slats
  const sk = g.createLinearGradient(0, 0, 0, 470); sk.addColorStop(0, "#0b1440"); sk.addColorStop(1, "#2c3d7c"); g.fillStyle = sk; g.fillRect(0, 0, 512, 470);
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(255,255,255,${0.3 + 0.6 * r()})`; g.fillRect(r() * 512, r() * 300, 2, 2); }
  const mg = g.createRadialGradient(340, 130, 10, 340, 130, 140); mg.addColorStop(0, "rgba(220,235,255,.9)"); mg.addColorStop(1, "rgba(120,150,255,0)"); g.fillStyle = mg; g.fillRect(0, 0, 512, 470);
  g.fillStyle = "#eef4ff"; g.beginPath(); g.arc(340, 130, 52, 0, 7); g.fill(); g.fillStyle = "rgba(160,175,210,.5)"; for (const [x, y, rr] of [[325, 115, 10], [360, 145, 8], [335, 155, 6]]) { g.beginPath(); g.arc(x, y, rr, 0, 7); g.fill(); }
  g.strokeStyle = "#05060f"; g.lineCap = "round"; const br = (x: number, y: number, a: number, l: number, w: number) => { if (w < 1.2) return; const x2 = x + Math.cos(a) * l, y2 = y + Math.sin(a) * l; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke(); br(x2, y2, a - 0.45, l * 0.72, w * 0.68); br(x2, y2, a + 0.4, l * 0.7, w * 0.66); };
  br(90, 470, -1.45, 150, 22); g.fillStyle = "#05060f"; g.fillRect(0, 440, 512, 30);
  for (let y = 0; y < 470; y += 38) { g.fillStyle = "#cfd6e6"; g.fillRect(0, y, 512, 14); g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(0, y + 12, 512, 3); } // slats, half open
  g.fillStyle = "#e8e4ee"; g.fillRect(0, 0, 512, 10); g.fillRect(0, 460, 512, 10); g.fillRect(0, 0, 10, 470); g.fillRect(502, 0, 10, 470); g.fillRect(251, 0, 10, 470);
});
const stripeTex = () => ctex("rstripe", 256, 256, (g) => {
  const v = g.createRadialGradient(128, 128, 20, 128, 128, 128); v.addColorStop(0, "rgba(255,255,255,1)"); v.addColorStop(1, "rgba(255,255,255,0)");
  for (let y = 10; y < 256; y += 26) { g.fillStyle = v; g.fillRect(0, y, 256, 14); }
});
const screenTex = () => ctex("rscreen", 256, 180, (g) => { // standby: a slow purple screensaver
  const s = g.createLinearGradient(0, 0, 256, 180); s.addColorStop(0, "#1a0b3a"); s.addColorStop(1, "#05122e"); g.fillStyle = s; g.fillRect(0, 0, 256, 180);
  g.fillStyle = "rgba(190,110,255,.7)"; g.font = "bold 22px sans-serif"; g.textAlign = "center"; g.fillText("NO SIGNAL", 128, 96);
});
const kbTex = () => ctex("rkb", 128, 360, (g) => { const k = g.createLinearGradient(0, 0, 0, 360); k.addColorStop(0, "#ff3cac"); k.addColorStop(0.5, "#784ba0"); k.addColorStop(1, "#2b86c5"); g.fillStyle = "#08080c"; g.fillRect(0, 0, 128, 360); g.fillStyle = k; for (let y = 8; y < 352; y += 22) for (let x = 8; x < 120; x += 22) g.fillRect(x, y, 16, 16); });
const posterTex = (n: number) => ctex("rposter" + n, 300, 420, (g) => {
  if (n === 0) { const s = g.createLinearGradient(0, 0, 0, 420); s.addColorStop(0, "#1b0f3b"); s.addColorStop(1, "#ff6a3d"); g.fillStyle = s; g.fillRect(0, 0, 300, 420); g.fillStyle = "#ffd27a"; g.beginPath(); g.arc(150, 250, 90, 0, 7); g.fill(); g.strokeStyle = "#f2e6ff"; g.lineWidth = 8; g.beginPath(); g.ellipse(150, 250, 140, 30, -0.3, 0, 7); g.stroke(); g.fillStyle = "#fff"; g.font = "bold 44px sans-serif"; g.textAlign = "center"; g.fillText("ORBIT", 150, 70); }
  else if (n === 1) { g.fillStyle = "#101014"; g.fillRect(0, 0, 300, 420); g.fillStyle = "#39ff88"; g.font = "bold 70px sans-serif"; g.textAlign = "center"; g.fillText("LOUD", 150, 130); g.fillText("NOISE", 150, 210); g.fillStyle = "#ff3cac"; g.fillRect(40, 260, 220, 14); g.fillRect(70, 300, 160, 14); g.fillStyle = "#cfcfd8"; g.font = "28px sans-serif"; g.fillText("LIVE · TOUR", 150, 380); }
  else { g.fillStyle = "#f2e6c8"; g.fillRect(0, 0, 300, 420); g.fillStyle = "#2a6fdb"; g.beginPath(); g.moveTo(40, 360); g.lineTo(150, 90); g.lineTo(260, 360); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.moveTo(112, 185); g.lineTo(150, 90); g.lineTo(188, 185); g.fill(); g.fillStyle = "#c0392b"; g.font = "bold 40px sans-serif"; g.textAlign = "center"; g.fillText("CLIMB", 150, 400); }
});
const rugTex = () => ctex("rrug", 512, 512, (g) => { for (let i = 8; i > 0; i--) { g.fillStyle = i % 2 ? "#6a4c8c" : "#e8b44e"; g.beginPath(); g.arc(256, 256, i * 31, 0, 7); g.fill(); } });
const rainTex = () => ctex("vrain", 256, 512, (g) => { g.clearRect(0, 0, 256, 512);
  for (let i = 0; i < 70; i++) { const x = (Math.sin(i * 12.9) * 0.5 + 0.5) * 256, y = (Math.sin(i * 78.2) * 0.5 + 0.5) * 512, l = 20 + 60 * (Math.sin(i * 37.7) * 0.5 + 0.5);
    g.strokeStyle = `rgba(220,235,255,${0.25 + 0.4 * (Math.sin(i * 5.1) * 0.5 + 0.5)})`; g.lineWidth = 1.5 + (i % 3); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 2, y + l); g.stroke();
    g.fillStyle = "rgba(230,240,255,.5)"; g.beginPath(); g.arc(x + 2, y + l, 2.5, 0, 7); g.fill(); } });
const starTex = () => ctex("rstar", 64, 64, (g) => { g.fillStyle = "#fff"; g.beginPath(); for (let k = 0; k < 10; k++) { const a = (k * Math.PI) / 5 - Math.PI / 2, rr = k % 2 ? 12 : 30; g.lineTo(32 + rr * Math.cos(a), 32 + rr * Math.sin(a)); } g.fill(); });
const sandTex = () => ctex("csand", 512, 512, (g, r) => { g.fillStyle = "#8a7a62"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 4000; i++) { g.fillStyle = r() < 0.5 ? "rgba(60,50,40,.25)" : "rgba(200,185,150,.18)"; g.fillRect(r() * 512, r() * 512, 2, 2); }
  g.strokeStyle = "rgba(70,60,50,.35)"; g.lineWidth = 3; for (let y = 20; y < 512; y += 46) { g.beginPath(); for (let x = 0; x <= 512; x += 16) g.lineTo(x, y + 6 * Math.sin(x / 40 + y)); g.stroke(); } });
const stoneTex = () => ctex("cstone", 512, 512, (g, r) => { g.fillStyle = "#6e6a66"; g.fillRect(0, 0, 512, 512); g.strokeStyle = "#2c2a2a"; g.lineWidth = 5;
  for (let y = 0; y < 512; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); for (let x = (y / 64) % 2 ? 0 : 64; x < 512; x += 128) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 64); g.stroke(); } }
  for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "30,30,30" : "170,170,160"},.15)`; g.fillRect(r() * 512, r() * 512, 3, 3); }
  g.fillStyle = "rgba(40,70,45,.35)"; g.fillRect(0, 400, 512, 112); });
const seaTex = () => ctex("csea", 512, 512, (g, r) => { g.fillStyle = "#0b1a30"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 140; i++) { g.strokeStyle = `rgba(120,160,220,${0.08 + r() * 0.18})`; g.lineWidth = 2 + r() * 3; const x = r() * 512, y = r() * 512, L = 30 + r() * 90; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + L / 2, y - 4, x + L, y); g.stroke(); } });
const lighthouseTex = () => ctex("clight", 128, 512, (g) => { for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? "#b8332e" : "#ece6da"; g.fillRect(0, i * 512 / 6, 128, 512 / 6); } });
const holeTex = () => ctex("chole", 256, 256, (g) => { const q = g.createRadialGradient(128, 128, 40, 128, 128, 128);
  q.addColorStop(0, "rgba(0,0,0,1)"); q.addColorStop(0.36, "rgba(0,0,2,1)"); q.addColorStop(0.42, "rgba(120,140,200,.35)"); q.addColorStop(0.5, "rgba(60,70,120,.12)"); q.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = q; g.fillRect(0, 0, 256, 256); });
const nk2 = <T extends THREE.Object3D>(m: T) => { m.layers.set(NOINK); return m; };
const sinceStep = (t: number) => { let d = 99; for (const x of STEPS) if (t >= x) d = t - x; return d; };
const callWall = () => ctex("momwall", 512, 512, (g) => { // warm cream wallpaper, thin stripes
  g.fillStyle = "#c9b99a"; g.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 64) { g.fillStyle = "#bba98a"; g.fillRect(x, 0, 22, 512); g.fillStyle = "rgba(255,245,220,.25)"; g.fillRect(x + 36, 0, 3, 512); }
});
const oldWall = () => ctex("hidewall", 512, 512, (g, r) => { // peeling striped wallpaper, damp stains, bare plaster
  g.fillStyle = "#7a8270"; g.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 48) { g.fillStyle = "#66705e"; g.fillRect(x, 0, 16, 512); g.fillStyle = "rgba(200,190,150,.18)"; g.fillRect(x + 26, 0, 3, 512); }
  for (let i = 0; i < 9; i++) { g.fillStyle = "#b4a88e"; const x = r() * 512, y = r() * 512, w = 30 + r() * 90, h = 40 + r() * 140; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 9; k++) g.lineTo(x + w * (k / 8) + (r() - 0.5) * 14, y + (k % 2 ? 6 : -4)); g.lineTo(x + w, y + h); for (let k = 8; k >= 0; k--) g.lineTo(x + w * (k / 8) + (r() - 0.5) * 14, y + h + (k % 2 ? 8 : -6)); g.closePath(); g.fill(); g.strokeStyle = "rgba(40,30,20,.5)"; g.lineWidth = 3; g.stroke(); }
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(30,26,14,${0.05 + 0.08 * r()})`; g.beginPath(); g.ellipse(r() * 512, r() * 512, 20 + r() * 80, 30 + r() * 120, 0, 0, 7); g.fill(); }
});
const callFloor = () => ctex("momfloor", 512, 512, (g, r) => { // honey wood planks
  for (let y = 0; y < 512; y += 64) for (let x = (y / 64) % 2 ? -128 : 0; x < 512; x += 256) { g.fillStyle = `hsl(30,${38 + 8 * r()}%,${34 + 7 * r()}%)`; g.fillRect(x, y, 256, 64); g.strokeStyle = "rgba(30,18,8,.55)"; g.lineWidth = 3; g.strokeRect(x, y, 256, 64); }
});
const oldFloor = () => ctex("hidefloor", 512, 512, (g, r) => { // dusty grey boards, leaves, debris
  for (let y = 0; y < 512; y += 64) for (let x = (y / 64) % 2 ? -128 : 0; x < 512; x += 256) { g.fillStyle = `hsl(30,${12 + 8 * r()}%,${28 + 9 * r()}%)`; g.fillRect(x, y, 256, 64); g.strokeStyle = "rgba(10,8,5,.6)"; g.lineWidth = 4; g.strokeRect(x, y, 256, 64); }
  for (let i = 0; i < 26; i++) { g.fillStyle = r() < 0.5 ? "#6a4a2a" : "#4a3a26"; g.beginPath(); g.ellipse(r() * 512, r() * 512, 6 + r() * 8, 3 + r() * 4, r() * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 500; i++) { g.fillStyle = "rgba(200,200,190,.06)"; g.fillRect(r() * 512, r() * 512, 3, 3); }
});
const callDoor = (bed: boolean) => ctex("momdoor" + (bed ? "B" : ""), 256, 512, (g) => {
  g.fillStyle = bed ? "#e6ddcc" : "#7a3a30"; g.fillRect(0, 0, 256, 512);
  g.strokeStyle = bed ? "#c8bca8" : "#5e2a22"; g.lineWidth = 6; for (const [y, h] of [[30, 200], [270, 210]]) g.strokeRect(32, y, 192, h);
  g.fillStyle = "#c9b37a"; g.beginPath(); g.arc(bed ? 222 : 34, 268, 11, 0, 7); g.fill();
  if (!bed) { g.fillStyle = "#c9b37a"; g.beginPath(); g.arc(128, 114, 9, 0, 7); g.fill(); g.fillStyle = "#050505"; g.beginPath(); g.arc(128, 114, 4.5, 0, 7); g.fill(); } // the peephole
});
const photoTex = (n: number) => ctex("callphoto" + n, 256, 320, (g) => {
  g.fillStyle = "#2a1e16"; g.fillRect(0, 0, 256, 320); g.fillStyle = n ? "#8a8070" : "#7a7060"; g.fillRect(18, 18, 220, 284);
  g.fillStyle = "#6c9a5a"; g.fillRect(18, 220, 220, 82);
  const fig = (x: number, h: number, c: string, skin: string) => { g.fillStyle = c; g.fillRect(x - 22, 300 - h * 0.55, 44, h * 0.55); g.fillStyle = skin; g.beginPath(); g.arc(x, 300 - h * 0.7, 22, 0, 7); g.fill(); };
  if (n) { fig(70, 150, "#4a4a52", "#c8c0b4"); fig(128, 150, "#4a4a52", "#c8c0b4"); fig(186, 150, "#4a4a52", "#c8c0b4"); g.fillStyle = "#e8e4dc"; g.beginPath(); g.arc(128, 195, 22, 0, 7); g.fill(); } else fig(128, 160, "#4a4a52", "#d8d2cc"); // an old class photo: one face blank
  g.fillStyle = "rgba(60,50,30,.35)"; g.fillRect(18, 18, 220, 284);
});
// ---------------- the cast ----------------
const NARR: Outfit = { hood: "#f2efe6", jacket: "#2f8f8a", pants: "#2e3350", boots: "#ece8e0", hat: "hair", hair: "#2a1f1c", skin: "#f5c9a0" };
const DOORMAN_O: Outfit = { jacket: "#7a2a36", pants: "#23283a", boots: "#17161c", hat: "cap", cap: "#23283a", buttons: "#e8c45a", epaulettes: "#e8c45a", moustache: "#d6d2ca", skin: "#f5c9a0", build: "stout" }; // part 5: he is Danny, three years older (same skin + head seed)
const OKAFOR: Outfit = { jacket: "#d39b2e", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#8e8c99", skin: "#8a5a3c", dress: "#6a4c8c", build: "stout" };
const PED1: Outfit = { jacket: "#4a5a7a", pants: "#2a2a33", boots: "#3a2a22", hat: "hair", hair: "#6a3b2a", skin: "#e8b48c", dress: "#3c4a6a" };
const PED2: Outfit = { jacket: "#6a5a3a", pants: "#2c3040", boots: "#1c1c22", hat: "cap", cap: "#8c2f39", skin: "#c99067" };
const PED3: Outfit = { hood: "#9a9aa6", jacket: "#3a3a44", pants: "#22222a", boots: "#1c1c22", hat: "hair", hair: "#15131a", skin: "#d6b08e" };
const DOORMAN_OLD: Outfit = { ...DOORMAN_O, hat: "hair", hair: "#4a4448", moustache: "#9a9496", wrinkles: true, cap: "#23283a" };
// part 7: the REAL Mrs. Okafor (thin, grey, faded cardigan) and the missing people sitting in the rooms
const OKA_REAL: Outfit = { jacket: "#5a4a66", pants: "#3b3f52", boots: "#3a2e28", hat: "hair", hair: "#c9c7cc", skin: "#7a5038", dress: "#8a8590", build: "adult", wrinkles: true };
const MISS1: Outfit = { jacket: "#7a3b2e", pants: "#2a2a33", boots: "#2a1e18", hat: "hair", hair: "#c8a060", skin: "#f0c8a0" };
const MISS2: Outfit = { jacket: "#3e6a4a", pants: "#30303a", boots: "#1c1c22", hat: "hair", hair: "#1a1418", skin: "#5a3a28" };
const MISS3: Outfit = { jacket: "#8c7aa0", pants: "#3a3040", boots: "#2a2228", hat: "hair", hair: "#7a4a2a", skin: "#e8b48c", dress: "#6a5a7a" };
const KIDN: Outfit = { ...NARR, jacket: "#e8e6e0", hood: "#d8d4cc", pants: "#cfcac0", boots: "#5a5a62", build: "kid" };
const MAYA: Outfit = { jacket: "#c9503c", pants: "#2c2f45", boots: "#e8e2d6", hat: "hair", hair: "#2a1a14", skin: "#a8704c", dress: "#5a3a6a", build: "kid" };
const LEO: Outfit = { hood: "#d8c86a", jacket: "#3e6fa8", pants: "#3a3a44", boots: "#22222a", hat: "hair", hair: "#c89a4a", skin: "#f2c8a4", build: "kid" };
const JAY: Outfit = { jacket: "#2e7a4a", pants: "#26262e", boots: "#d8d4cc", hat: "cap", cap: "#d24a3a", skin: "#6a4430", build: "kid" };
const SAM: Outfit = { jacket: "#7a5aa8", pants: "#323850", boots: "#2a2228", hat: "hair", hair: "#7a3a22", skin: "#f5cfae", build: "kid" };
const THING: Outfit = { hood: "#34343c", jacket: "#26262e", pants: "#1e1e24", boots: "#141418", skin: "#b7b9ae", build: "kid" };
const MUM: Outfit = { long: true, jacket: "#b8566a", pants: "#2f3446", boots: "#3a2a26", hat: "hair", hair: "#5a3626", skin: "#f2c6a2", dress: "#3f4f74", build: "adult" };
const MUMR: Outfit = { long: true, jacket: "#8f86a8", pants: "#5c5470", boots: "#d8cfc4", hat: "hair", hair: "#5a3626", skin: "#f2c6a2", dress: "#9a90b4", build: "adult" }; // same hair, a dressing gown
// ww1: Sarajevo 1914
const FF: Outfit = { jacket: "#a9c2dc", pants: "#1d1d26", boots: "#141414", hat: "shako", cap: "#2f5a3a", epaulettes: "#e0b84a", buttons: "#e0b84a", belt: "#e0b84a", moustache: "#3a2a1e", skin: "#f0c8a4", build: "adult" };
const SOPHIE: Outfit = { jacket: "#f4f1ea", pants: "#f4f1ea", boots: "#e8e4dc", dress: "#f4f1ea", hat: "hair", hair: "#3a2a22", skin: "#f2cdb0" };
const LOJKA: Outfit = { jacket: "#2e3a2e", pants: "#22262a", boots: "#141414", hat: "cap", cap: "#2a2f2a", moustache: "#5a4030", skin: "#e8bf98", build: "adult" };
const PRINC: Outfit = { jacket: "#3c3a40", pants: "#2a2a30", boots: "#1a1a1a", hat: "hair", hair: "#1e1612", skin: "#e9c2a0" };
const CABR: Outfit = { jacket: "#5a4a3c", pants: "#2e2a28", boots: "#1a1a1a", hat: "cap", cap: "#2a2622", skin: "#e8bf98" };
const MEHM: Outfit = { jacket: "#3a4652", pants: "#26282c", boots: "#1a1a1a", hat: "cap", cap: "#3a3530", moustache: "#2a1e16", skin: "#e2b892", build: "adult" };
const SOLD: Outfit = { jacket: "#6f6f52", pants: "#55553f", boots: "#2a2418", hat: "cap", cap: "#5a5a44", belt: "#3a2a1a", rifle: true, skin: "#e8bf98", build: "adult" };
const W1: Outfit = { jacket: "#4a3a30", pants: "#2a2622", boots: "#1e1a16", hat: "cap", cap: "#3a3028", skin: "#e8bf98", build: "adult" };
const W2: Outfit = { jacket: "#7a2e2e", pants: "#3a2a2a", boots: "#2a1e1a", dress: "#6a3a5a", hat: "hair", hair: "#4a3020", skin: "#f0c8a4" };
const W3: Outfit = { jacket: "#2e3e5a", pants: "#24262e", boots: "#1a1a1a", hat: "cap", cap: "#202020", moustache: "#5a4a3a", skin: "#d8a888", build: "adult", wrinkles: true };
const W4: Outfit = { jacket: "#d8c8a0", pants: "#6a5a40", boots: "#3a2a1e", dress: "#c8b080", hat: "hair", hair: "#2a1a12", skin: "#e8bf98" };
const CAST: Record<Who, [Outfit, number]> = { ff: [FF, 7], sophie: [SOPHIE, 9], driver: [LOJKA, 13], princip: [PRINC, 19], cab: [CABR, 23], meh: [MEHM, 29], sold: [SOLD, 31], w1: [W1, 37], w2: [W2, 39], w3: [W3, 41], w4: [W4, 43], mumr: [MUMR, 33], kidn: [KIDN, 3], maya: [MAYA, 41], leo: [LEO, 43], jay: [JAY, 45], sam: [SAM, 47], thing: [THING, 49], mum: [{ jacket: "#3a3028", pants: "#1e1c22", boots: "#2a2420", hat: null, moustache: "#9c9a92", skin: "#8e9284", dress: "#2e2a2c", build: "adult", wrinkles: true }, 27], narr: [NARR, 3], doorman: [DOORMAN_O, 3], doormanOld: [DOORMAN_OLD, 3], okafor: [OKAFOR, 6], ped1: [PED1, 11], ped2: [PED2, 14], ped3: [PED3, 17],
  okaReal: [OKA_REAL, 21], miss1: [MISS1, 23], miss2: [MISS2, 26], miss3: [MISS3, 29], froz0: [THING, 51], froz1: [THING, 53], froz2: [THING, 55],
  jayA: [{ jacket: "#c8a03a", pants: "#2a2a33", boots: "#e8e4dc", hat: "hair", hair: "#1a1412", skin: "#c68a5e" }, 61], g1: [{ jacket: "#2e8a6a", pants: "#33303a", boots: "#2a1e18", hat: "hair", hair: "#e0c070", skin: "#f2cfa8" }, 63],
  g2: [{ jacket: "#b03a5a", pants: "#2a2630", boots: "#1c1c22", hat: "hair", hair: "#3a2418", skin: "#8a5a3a" }, 65], g3: [{ jacket: "#e8e2d4", pants: "#3a4a6a", boots: "#e8e4dc", hat: "hair", hair: "#b84a2a", skin: "#f0c8a8" }, 67], nomouth: [THING, 69], attendant: [THING, 71], catcher: [THING, 73], mimic: [THING, 79], grey: [THING, 81] };
/** who sits in which floor-13 room (side:n) */
export const ROOMS: Record<string, Who> = { "-1:0": "miss1", "1:0": "ped3", "-1:1": "miss2", "1:1": "ped1", "-1:2": "miss3", "1:2": "ped2", "-1:3": "ped1", "1:3": "miss1" };
const POSTERS: [string, Who][] = [["J. PARK", "miss1"], ["M. SILVA", "miss2"], ["R. NOVAK", "miss3"], ["T. HALE", "ped3"]];
const tier = (d: number): [number, number, number] => d < 2.2 ? [1800, 3000, 3.0] : d < 5 ? [1080, 1800, 1.8] : d < 14 ? [600, 1000, 1.0] : [300, 500, 0.5];
const LID = [0.5, 1, 1, 0.5];
const lidAt = (f: number, seed: number) => {
  let s = (seed * 37) % 50;
  for (let n = 0; s <= f && n < 400; n++) { const k = f - s; if (k >= 0 && k < 4) return LID[k]; s += 18 + ((n * 53 + seed * 17) % 50); }
  return 0;
};
const q = (v: number) => Math.round(v * 60) / 60;
const fkey = (o: object) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? q(v) : v));
type Req = { key: string; w: number; h: number; k: number; draw: (p: Pen) => void; tex?: THREE.CanvasTexture };
class Pool {
  private live = new Map<string, { cv: HTMLCanvasElement; tex: THREE.CanvasTexture; w: number; h: number }>();
  private reqs: Req[] = [];
  req(key: string, w: number, h: number, k: number, draw: (p: Pen) => void) { const r = { key: `${w}x${h}|${key}`, w, h, k, draw }; this.reqs.push(r); return r as Req; }
  flush() {
    const want = new Set(this.reqs.map((r) => r.key));
    for (const k of [...this.live.keys()]) if (!want.has(k)) { this.live.get(k)!.tex.dispose(); this.live.delete(k); }
    for (const r of this.reqs) {
      let e = this.live.get(r.key);
      if (!e) {
        const cv = document.createElement("canvas"); cv.width = r.w; cv.height = r.h;
        const g = cv.getContext("2d")!; g.setTransform(r.k, 0, 0, r.k, 0, 0); r.draw(new Pen(g));
        const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
        e = { cv, tex, w: r.w, h: r.h }; this.live.set(r.key, e);
      }
      r.tex = e.tex;
    }
    this.reqs = [];
  }
}
const SU = 0.00216; // metres per design unit (1000 units = 2.16 m)
const BODY = (() => { const g = new THREE.PlaneGeometry(600 * SU, 1000 * SU); g.translate(0, (975 - 500) * SU, 0); return g; })();
const blank = (() => { const c = document.createElement("canvas"); c.width = c.height = 2; return new THREE.CanvasTexture(c); })();
class Card {
  mesh: THREE.Mesh; mat: THREE.MeshLambertMaterial; r: Req | null = null;
  constructor(parent: THREE.Object3D) {
    this.mat = cardShade(new THREE.MeshLambertMaterial({ map: blank, alphaTest: 0.5, side: THREE.DoubleSide }));
    this.mesh = new THREE.Mesh(BODY, this.mat);
    this.mesh.onBeforeRender = (r) => { const rt = r.getRenderTarget(); CARD_K.uPx.value = (rt ? rt.height : r.domElement.height) / 1920; };
    this.mesh.receiveShadow = true; this.mesh.visible = false; this.mesh.renderOrder = 1; this.mesh.layers.set(NOINK);
    parent.add(this.mesh);
  }
}
class Flat { // unlit cut-out card (the pressing hand) or a multiply contact blob
  mesh: THREE.Mesh; r: Req | null = null; cut: THREE.MeshBasicMaterial; blob: THREE.MeshBasicMaterial;
  constructor(parent: THREE.Object3D) {
    this.cut = new THREE.MeshBasicMaterial({ map: blank, alphaTest: 0.5, side: THREE.DoubleSide });
    this.blob = blobMaterial(blank);
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.cut);
    this.mesh.visible = false; this.mesh.layers.set(NOINK); parent.add(this.mesh);
  }
}

type Who = "mumr" | "kidn" | "maya" | "leo" | "jay" | "sam" | "thing" | "mum" | "narr" | "okafor" | "doorman" | "doormanOld" | "ped1" | "ped2" | "ped3" | "okaReal" | "miss1" | "miss2" | "miss3" | "froz0" | "froz1" | "froz2" | "jayA" | "g1" | "g2" | "g3" | "nomouth" | "attendant" | "catcher" | "mimic" | "grey" | "ff" | "sophie" | "driver" | "princip" | "cab" | "meh" | "sold" | "w1" | "w2" | "w3" | "w4";
const BUS_X = 2.5;
/** turn a painted card to weathered stone: grey-beige, keep the ink and alpha */
const stoneify = (g: CanvasRenderingContext2D) => { const c = g.canvas, d = g.getImageData(0, 0, c.width, c.height), p = d.data;
  for (let i = 0; i < p.length; i += 4) { if (!p[i + 3]) continue; const l = 0.3 * p[i] + 0.59 * p[i + 1] + 0.11 * p[i + 2], v = 40 + l * 0.72, n = ((i * 2654435761) >>> 24) / 255 * 14 - 7;
    p[i] = v + 10 + n; p[i + 1] = v + 6 + n; p[i + 2] = v - 4 + n; } g.putImageData(d, 0, 0); };
/** a cast shadow: the card filled flat black at alpha a, soft edges kept */
const silify = (g: CanvasRenderingContext2D, a: number) => { g.save(); g.globalCompositeOperation = "source-in"; g.fillStyle = `rgba(6,4,8,${a})`; g.fillRect(0, 0, g.canvas.width, g.canvas.height); g.restore(); };
type Stand = { who: Who; pos: V3; side?: { mirror: boolean; phase: number; run?: boolean; dir?: 1 | -1 }; fo?: FrontOpts; scale?: number; stone?: boolean; sil?: number; rot?: [number, number] };

const drawHand = (p: Pen) => {
  p.stroke([[40, 980], [330, 560], [470, 330]], 26, INK);
  p.dot(482, 312, 44, INK);
};

export class World {
  root = new THREE.Group();
  private key: THREE.DirectionalLight; private hemi: THREE.HemisphereLight;
  private fog = new THREE.Fog("#2c2d5c", 30, 240);
  private flakes: { s: THREE.Sprite; k: number }[] | null = null;
  private sky: THREE.Mesh; private skyMat: THREE.ShaderMaterial; private moon: THREE.Sprite;
  private pool = new Pool(); private cards: Card[] = []; private flats: Flat[] = [];
  private bus = new THREE.Group(); private busDoorM!: THREE.MeshBasicMaterial; private okaMats: THREE.MeshBasicMaterial[] = []; private okaPlane!: THREE.Mesh; private floorWins: { row: number; col: number; mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial }[] = []; private poster!: THREE.MeshBasicMaterial; private dwy!: THREE.MeshBasicMaterial; private realOka!: THREE.Mesh; private realOkaM: THREE.MeshBasicMaterial[] = [];
  private facM: THREE.MeshLambertMaterial[] = []; private headL: THREE.MeshBasicMaterial[] = []; private pram = new THREE.Group();
  private amber!: THREE.MeshBasicMaterial; private lampMats: THREE.MeshLambertMaterial[] = []; private lampBulbs: THREE.MeshBasicMaterial[] = [];
  private cabLight!: THREE.MeshBasicMaterial; private hallLights: THREE.MeshBasicMaterial[] = []; private herLight!: THREE.MeshBasicMaterial;
  private doorL!: THREE.Mesh; private doorR!: THREE.Mesh; private lobDoorL!: THREE.Mesh; private lobDoorR!: THREE.Mesh;
  private panel!: THREE.MeshLambertMaterial; private disp!: THREE.MeshBasicMaterial;
  private stair = new THREE.Group(); private stairLights: { n: number; mid: boolean; m: THREE.MeshBasicMaterial; pool: THREE.MeshBasicMaterial }[] = [];
  private glow10!: THREE.MeshBasicMaterial; private glowPool10!: THREE.MeshBasicMaterial; private d1211!: THREE.Mesh; private pool1211!: THREE.MeshBasicMaterial; private hallStair!: THREE.Mesh;
  private lobbyBack = new THREE.Group(); private hall = new THREE.Group(); private street = new THREE.Group(); private lobby = new THREE.Group();
  private v = new THREE.Vector3();
  private dust: THREE.Sprite[] = []; private boards: THREE.Group[] = []; private shards: THREE.Sprite[] = []; private keyM!: THREE.MeshBasicMaterial; private underM!: THREE.MeshBasicMaterial; private slitM!: THREE.MeshBasicMaterial;
  private sunS!: THREE.Sprite; private pools: THREE.MeshBasicMaterial[] = [];
  private torches: THREE.Sprite[] = []; private moonWin!: THREE.MeshBasicMaterial;
  private shoes!: THREE.InstancedMesh; private sole!: THREE.InstancedMesh; private shoeBase: [number, number, number, number][] = []; private hands = new THREE.Group(); private face!: THREE.Mesh; private faceM: THREE.MeshBasicMaterial[] = [];
  private trainG = new THREE.Group(); private trainOut = new THREE.Group(); private trainL: THREE.MeshBasicMaterial[] = []; private trainDoors: [THREE.Mesh, number, number][] = []; private ticket!: THREE.Mesh; private reflGlass!: THREE.Mesh;
  private tube = new THREE.Group(); private tubeL: THREE.MeshBasicMaterial[] = []; private tubePools: THREE.MeshBasicMaterial[] = []; private cup = new THREE.Group(); private grab = new THREE.Group();
  private flatG = new THREE.Group(); private phone = new THREE.Group(); private phoneScr!: THREE.MeshBasicMaterial; private frontD!: THREE.Group; private bedD!: THREE.Group;
  private gapM!: THREE.MeshBasicMaterial; private gapPool!: THREE.MeshBasicMaterial; private tvM!: THREE.MeshBasicMaterial; private winBlue!: THREE.MeshBasicMaterial; private flatLamp!: THREE.MeshBasicMaterial;

  constructor() {
    const R = this.root;
    this.hemi = new THREE.HemisphereLight("#8090ff", "#302040", 0.4); R.add(this.hemi);
    this.key = new THREE.DirectionalLight("#ffc890", 2.6);
    this.key.castShadow = true; this.key.shadow.mapSize.set(2048, 2048);
    R.add(this.key); R.add(this.key.target);
    // ---- sky dome: night gradient, city glow at the horizon, stars ----
    this.skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: { cTop: { value: new THREE.Color() }, cMid: { value: new THREE.Color() }, cHor: { value: new THREE.Color() }, uStars: { value: 1 } },
      vertexShader: "varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
      fragmentShader: `varying vec3 vD; uniform vec3 cTop, cMid, cHor; uniform float uStars;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        void main(){ float e = abs(vD.y) * 0.85 + 0.15;
          vec3 c = mix(cHor, cMid, smoothstep(0.0, 0.18, e)); c = mix(c, cTop, smoothstep(0.15, 0.7, e));
          vec2 g = vec2(atan(vD.z, vD.x) * 140.0, e * 260.0); vec2 id = floor(g); vec2 fr = fract(g) - 0.5;
          float s = step(0.985, h(id)) * smoothstep(0.12, 0.0, length(fr)) * smoothstep(0.08, 0.3, e);
          c += vec3(0.9, 0.9, 1.0) * s * 1.2 * uStars;
          gl_FragColor = vec4(c, 1.0); }`,
    });
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(900, 48, 24), this.skyMat);
    this.sky.layers.set(NOINK); this.sky.renderOrder = -10; R.add(this.sky);
    this.moon = new THREE.Sprite(new THREE.SpriteMaterial({ map: discTex(), color: new THREE.Color(2.4, 2.3, 2.0), fog: false, depthWrite: false }));
    this.moon.layers.set(NOINK); R.add(this.moon);
    this.sunS = new THREE.Sprite(new THREE.SpriteMaterial({ map: sunTex(), color: new THREE.Color(3.2, 3.0, 2.6), fog: false, depthWrite: false })); this.sunS.layers.set(NOINK); R.add(this.sunS);
    this.buildStreet(); this.buildLobby(); this.buildCabHall(); this.buildStair(); this.buildFlat(); this.buildRoom(); this.buildParty(); this.buildLift(); this.buildPark(); this.buildDoor(); this.buildCliff(); this.buildFut(); this.buildBath(); this.buildSara(); this.buildPhone(); this.buildTube(); this.buildTrain();
    R.add(this.trainG, this.tube, this.street, this.lobby, this.hall, this.lobbyBack, this.stair, this.flatG, this.phone);
  }

  // ---------------- street ----------------
  private buildStreet() {
    const S = this.street;
    const road = lam("road", { map: (() => { const t = asphalt().clone(); t.repeat.set(1, 1); return t; })() });
    boxMesh(S, [-6, -0.2, -220], [6, 0, 80], road, 8);
    const pave = lam("pave", { map: paving() });
    boxMesh(S, [6, -0.2, -220], [10, 0.15, 80], pave, 4);
    boxMesh(S, [-10, -0.2, -220], [-6, 0.15, 80], pave, 4);
    const curb = lam("curb", { color: "#9a9cb2" });
    boxMesh(S, [5.85, -0.1, -220], [6.05, 0.17, 80], curb); boxMesh(S, [-6.05, -0.1, -220], [-5.85, 0.17, 80], curb);
    // centre dashes
    const mk = new THREE.MeshLambertMaterial({ map: roadMarks(), transparent: true, depthWrite: false });
    twoTone(mk);
    for (let z = -220; z < 80; z += 7) { const m = plane(S, [0, 0.012, z], 0.22, 3.8, "y+", mk); m.layers.set(NOINK); }
    // buildings both sides
    const walls = ["#8e4c3c", "#7a4436", "#9a5a42", "#70403a", "#8c5e48", "#a0664a", "#6c4a44"]; // Manchester red brick
    for (const side of [1, -1]) {
      let z = 70, i = side > 0 ? 0 : 50, prevHis = false;
      while (z > -210) {
        const r = rng(i * 13 + 7), cols = 3 + Math.floor(r() * 3), w = cols * 3, rows0 = 5 + Math.floor(r() * 9), his = side > 0 && z >= 0 && z - w <= 0, rows = his ? 14 : rows0, h = rows * 3.2, d = 14, afterHis = side > 0 && prevHis; prevHis = his;
        const x0 = side > 0 ? 10 : -10 - d, x1 = side > 0 ? 10 + d : -10;
        const wall = walls[i % walls.length];
        const body = lam("bw" + wall, { color: new THREE.Color(wall).multiplyScalar(0.85) });
        boxMesh(S, [x0, 0, z - w], [x1, h, z], body);
        const { alb, emi } = facade(i + 1, cols, rows, wall, true, his, afterHis ? "24H LAUNDRY" : undefined);
        if (his) for (let row = 1; row < rows; row++) for (let c = 0; c < cols; c++) { // his building's windows, switched on floor by floor
          const m = basic(hdr("#ffd88a", 0)); const pl = plane(S, [9.95, row * 3.2 + 1.53, z - w + c * 3 + 1.5], 1.62, 2.0, "x-", m); pl.layers.set(NOINK); pl.visible = false; this.floorWins.push({ row, col: c, mesh: pl, mat: m });
          if (row === 3 && c === 1) { setWin3(z - w + c * 3 + 1.5); this.winBlue = basic(hdr("#7fa8ff", 1.6)); const wb = plane(S, [9.94, row * 3.2 + 1.53, z - w + c * 3 + 1.5], 1.62, 2.0, "x-", this.winBlue); wb.layers.set(NOINK); }
          if (row === 13 && c === TOP_COL) { setWinZ(z - w + c * 3 + 1.5); this.realOkaM = [0, 1, 2].map((k) => new THREE.MeshBasicMaterial({ map: realOkaforWin(k), color: hdr("#ffffff", 1.1) })); this.realOka = plane(S, [9.93, row * 3.2 + 1.53, z - w + c * 3 + 1.5], 1.62, 2.0, "x-", this.realOkaM[0]); this.realOka.layers.set(NOINK); }
        }
        const fm = new THREE.MeshLambertMaterial({ map: alb, emissiveMap: emi, emissive: hdr("#ffffff", 1.25) });
        twoTone(fm); this.facM.push(fm);
        plane(S, [side > 0 ? 10 - 0.02 : -10 + 0.02, h / 2, z - w / 2], w, h, side > 0 ? "x-" : "x+", fm);
        // cornice
        boxMesh(S, [side > 0 ? 9.6 : -10 - d, h, z - w], [side > 0 ? 10 + d : -9.6, h + 0.5, z], lam("cor", { color: "#4a4466" }));
        z -= w + 0.2 + r() * 0.4; i++;
      }
    }
    // far skyline card at the end of the street
    const sk = new THREE.Mesh(new THREE.PlaneGeometry(520, 130), new THREE.MeshBasicMaterial({ map: skyline(), transparent: true, depthWrite: false, fog: false, color: new THREE.Color(1.1, 1.1, 1.2) }));
    sk.position.set(0, 55, -330); sk.layers.set(NOINK); S.add(sk);
    const sk2 = sk.clone(); sk2.position.set(0, 55, 260); sk2.rotation.y = Math.PI; S.add(sk2);
    // street lamps (right pavement), arm over the road, warm pools
    const pole = lam("pole", { color: "#2c2e44" });
    const head = new THREE.MeshLambertMaterial({ color: "#3a3c56", emissive: hdr("#ffb860", 0.0) }); twoTone(head);
    this.lampMats.push(head);
    for (const z of [22, 4, -14.2, -32, -50, -68, -86, -104]) {
      cyl(S, [6.4, 2.9, z], 0.09, 5.8, pole, 10);
      boxMesh(S, [5.3, 5.65, z - 0.05], [6.45, 5.75, z + 0.05], pole);
      boxMesh(S, [5.05, 5.5, z - 0.22], [5.6, 5.72, z + 0.22], head);
      const bulb = basic(hdr("#ffcf8a", 3.2), { fog: false }); this.lampBulbs.push(bulb);
      const b = plane(S, [5.32, 5.49, z], 0.5, 0.4, "y-", bulb); b.layers.set(NOINK);
      const pm = new THREE.MeshBasicMaterial({ map: poolTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }); this.pools.push(pm);
      const pool = plane(S, [5.6, 0.17, z], 7, 7, "y+", pm); pool.layers.set(NOINK); pool.renderOrder = 2;
      const pool2 = plane(S, [3.5, 0.02, z], 6, 6, "y+", pm); pool2.layers.set(NOINK); pool2.renderOrder = 2;
    }
    // pavement props: bins + a hydrant + a bus stop sign
    const bin = lam("bin", { color: "#3d6a4c" });
    for (const z of [12, -22, -58]) cyl(S, [9.2, 0.6, z], 0.34, 0.9, bin, 14);
    cyl(S, [6.6, 0.45, -3], 0.16, 0.6, lam("hyd", { color: "#c4403c" }), 12);
    // parked cars on the far kerb (x = -4.6) and one beyond the stop on the near side
    const carCols = ["#8c2f39", "#2f5f8c", "#d8d4c8", "#3a3a44", "#6a8c4a", "#c98a2e"];
    const glass = lam("carGlass", { color: "#1c2236" }), tyre = lam("tyre", { color: "#15151a" }), hub = lam("hub", { color: "#b8bcc6" });
    const car = (x: number, z: number, k: number, ry = 0, door = 0) => {
      const G = new THREE.Group(); G.position.set(x, 0, z); G.rotation.y = ry; S.add(G);
      const body = lam("car" + k, { color: carCols[k % carCols.length] }), inside = lam("carIn", { color: "#1a1a20" });
      boxMesh(G, [-0.9, 0.32, -2.1], [0.9, 0.9, 2.1], body); boxMesh(G, [-0.8, 0.9, -1.0], [0.8, 1.42, 1.1], body);
      for (const sx of [-1, 1]) { if (!(door && sx < 0)) plane(G, [sx * 0.805, 1.16, 0.05], 1.9, 0.42, sx > 0 ? "x+" : "x-", glass); for (const wz of [-1.35, 1.35]) { cyl(G, [sx * 0.82, 0.34, wz], 0.34, 0.24, tyre, 14, "x"); cyl(G, [sx * 0.95, 0.34, wz], 0.16, 0.02, hub, 10, "x"); } }
      plane(G, [0, 1.16, -1.06], 1.5, 0.48, "z-", glass); plane(G, [0, 1.16, 1.16], 1.5, 0.46, "z+", glass);
      for (const sx of [-0.62, 0.62]) { const hl = basic(hdr("#fff4d8", 2.4)); if (door) this.headL.push(hl); const hm = plane(G, [sx, 0.72, -2.11], 0.34, 0.14, "z-", door ? hl : basic("#f3ead0")); hm.layers.set(NOINK); plane(G, [sx, 0.72, 2.11], 0.3, 0.14, "z+", basic(hdr("#d0302c", 1.2))); }
      plane(G, [0, 0.5, 2.11], 0.52, 0.12, "z+", basic("#e9e4d2")); // plate
      if (door) { // driver's door hanging open (hinge at the front edge), the dark cabin showing through the gap
        boxMesh(G, [-0.86, 0.36, -0.95], [-0.62, 0.9, 0.95], inside);
        const D = new THREE.Group(); D.position.set(-0.9, 0, -0.95); D.rotation.y = -door; G.add(D);
        boxMesh(D, [-0.06, 0.34, 0], [0, 0.92, 1.25], body); plane(D, [-0.07, 1.16, 0.62], 1.15, 0.42, "x-", glass); boxMesh(D, [-0.06, 0.92, 0], [0, 1.4, 0.04], body);
      }
    };
    // parked along the far kerb, and the ones people left in the road with the doors open and the engines running
    // spin1: every car slid east at a thousand km/h: jammed nose-first against the right kerb, some on their roofs
    for (let i = 0, z = 18; z > -70; i++, z -= 4.6 + ((i * 7) % 3) * 0.25) { const ry = 0.9 + ((i * 37) % 13) / 10, flip = i % 3 === 1;
      const n = S.children.length; car(3.5 + ((i * 5) % 3) * 0.08, z, i, ry, 0); const G = S.children[n] as THREE.Group; if (flip) { G.rotation.z = Math.PI; G.position.y = 1.43; } }
    // the empty pram (moved every frame by pramPos): navy body, black hood, four wheels, a chrome handle, a blanket thrown back
    { const P = this.pram; const nav = lam("pramB", { color: "#1f2a48" }), blk = lam("pramH", { color: "#121218" }), chrome = lam("pramC", { color: "#c4c8d2" }), bl = lam("pramBl", { color: "#e8c8d0" });
      const bas = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), nav); bas.scale.set(0.3, 0.2, 0.46); bas.position.set(0, 0.62, 0); bas.castShadow = true; P.add(bas); // the bassinet
      const hood = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), blk); hood.scale.set(1, 1.05, 0.95); hood.position.set(0, 0.66, -0.2); P.add(hood);
      const blank = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), bl); blank.scale.set(0.25, 0.06, 0.3); blank.position.set(0, 0.74, 0.12); P.add(blank); // blanket thrown back: nobody in it
      for (const [x, z] of [[-0.26, -0.32], [0.26, -0.32], [-0.26, 0.32], [0.26, 0.32]]) { const w = cyl(P, [x, 0.15, z], 0.15, 0.04, blk, 16, "x"); w.userData.wheel = true; }
      for (const x of [-0.26, 0.26]) { boxMesh(P, [x - 0.012, 0.3, -0.33], [x + 0.012, 0.325, 0.33], chrome); boxMesh(P, [x - 0.012, 0.15, -0.012], [x + 0.012, 0.46, 0.012], chrome); }
      for (const x of [-0.22, 0.22]) { const hb = cyl(P, [x, 0.86, 0.52], 0.016, 0.5, chrome, 8); hb.rotation.x = 0.6; }
      cyl(P, [0, 1.07, 0.66], 0.022, 0.5, chrome, 8, "x"); }
    // street trees in pits between the lamps
    const bark = lam("bark", { color: "#3a2c2a" }), leaf = lam("leaf", { color: "#2f5a46" }), leaf2 = lam("leaf2", { color: "#3d6e52" });
    for (const z of [16, -24, -44, -80]) {
      cyl(S, [7.2, 1.6, z], 0.13, 3.2, bark, 8);
      for (const [dx, dy, dz, rr, m] of [[0, 3.6, 0, 1.3, leaf], [0.5, 4.3, 0.4, 0.9, leaf2], [-0.5, 4.1, -0.5, 1.0, leaf2], [0.2, 4.9, -0.1, 0.8, leaf]] as const) {
        const b = new THREE.Mesh(new THREE.IcosahedronGeometry(rr, 1), m); b.position.set(7.2 + dx, dy, z + dz); b.castShadow = true; S.add(b);
      }
      boxMesh(S, [6.6, 0.15, z - 0.6], [7.8, 0.18, z + 0.6], lam("pit", { color: "#2a2620" }));
    }
    // bus shelter just past where he waits, with the MISSING poster and a "13" stop flag
    const frame = lam("shelterF", { color: "#2c3040" }), shGlass = new THREE.MeshLambertMaterial({ color: "#9fb4d0", transparent: true, opacity: 0.25 });
    for (const [x, z] of [[8.4, -17.8], [9.7, -17.8], [8.4, -14.2], [9.7, -14.2]]) boxMesh(S, [x - 0.04, 0.15, z - 0.04], [x + 0.04, 2.6, z + 0.04], frame);
    boxMesh(S, [8.2, 2.6, -18.0], [9.9, 2.72, -14.0], frame);
    plane(S, [9.68, 1.4, -16.0], 3.6, 2.2, "x-", shGlass);
    const post = new THREE.MeshBasicMaterial({ map: missingTex(), color: hdr("#ffffff", 1.15) }); this.poster = post; const pm2 = plane(S, [9.64, 1.45, -16.9], 0.9, 1.35, "x-", post); pm2.layers.set(NOINK);
    const adv = new THREE.MeshBasicMaterial({ map: textTex("f13adv", 256, 384, "#20304a", "#ffd88a", [["NIGHT", 54], ["LINE", 54], ["WE NEVER", 30], ["STOP", 30]]), color: hdr("#ffffff", 1.3) });
    const pa = plane(S, [9.64, 1.45, -15.1], 0.9, 1.35, "x-", adv); pa.layers.set(NOINK);
    boxMesh(S, [8.6, 0.15, -17.4], [9.4, 0.6, -14.6], lam("bench", { color: "#5a4636" }));
    cyl(S, [6.5, 1.4, -18.6], 0.05, 2.5, frame, 8);
    const flag = new THREE.MeshBasicMaterial({ map: textTex("f13stopflag", 256, 256, "#c9302c", "#ffffff", [["BUS", 44], ["13", 110]]) });
    const fl = plane(S, [6.5, 2.85, -18.6], 0.55, 0.55, "x-", flag); fl.layers.set(NOINK); const fl2 = plane(S, [6.5, 2.85, -18.6], 0.55, 0.55, "x+", flag); fl2.layers.set(NOINK);
    // overhead wires, a blinking amber signal at the far junction, puddles reflecting the lamps
    const wire = lam("wire", { color: "#16161e" });
    for (const [z, y] of [[10, 7.2], [-20, 7.6], [-55, 7.0]]) { const c = cyl(S, [0, y, z], 0.015, 20, wire, 4, "x"); c.castShadow = false; }
    cyl(S, [-6.4, 2.6, -62], 0.1, 5.2, frame, 8); boxMesh(S, [-6.6, 4.4, -62.3], [-6.2, 5.6, -61.9], frame);
    this.amber = basic(hdr("#ffb030", 3)); const am = plane(S, [-6.4, 5.2, -61.88], 0.24, 0.24, "z+", this.amber); am.layers.set(NOINK);
    const pud = new THREE.MeshBasicMaterial({ color: hdr("#8aa0d8", 0.35), transparent: true, opacity: 0.55, depthWrite: false });
    for (const [x, z, s] of [[3.8, -4, 1.6], [-2.5, -16, 2.2], [4.4, 7, 1.2], [-1, -34, 1.8]]) { const p2 = new THREE.Mesh(new THREE.CircleGeometry(s, 24), pud); p2.rotation.x = -Math.PI / 2; p2.scale.set(1, 0.55, 1); p2.position.set(x, 0.015, z); p2.layers.set(NOINK); S.add(p2); }
    // the bus
    const B = this.bus, L = 11.5, W = 2.55;
    const bodyM = lam("bus", { map: busBody() }), stripe = lam("busS", { color: "#2f7d80" }), dark = lam("busD", { color: "#23262e" });
    boxMesh(B, [-W / 2, 0.45, 0], [W / 2, 3.25, L], bodyM, 2.8);
    boxMesh(B, [-W / 2 - 0.01, 0.75, 0.05], [W / 2 + 0.01, 1.05, L - 0.05], stripe);
    boxMesh(B, [-W / 2 + 0.05, 3.25, 0.4], [W / 2 - 0.05, 3.45, L - 1], bodyM);
    const winM = new THREE.MeshLambertMaterial({ map: busWin(), emissiveMap: busWinE(), emissive: hdr("#ffffff", 1.2) }); twoTone(winM);
    const winM2 = winM.clone(); twoTone(winM2); winM2.map = busWin(); winM2.emissiveMap = busWinE();
    plane(B, [-W / 2 - 0.02, 2.2, L / 2 + 0.6], L - 2.4, 1.5, "x-", winM);
    plane(B, [W / 2 + 0.02, 2.2, L / 2 + 0.6], L - 2.4, 1.5, "x+", winM2);
    const ws = new THREE.MeshLambertMaterial({ map: windshield(false), emissiveMap: windshield(true), emissive: hdr("#ffffff", 1.15) }); twoTone(ws);
    plane(B, [0, 2.05, -0.02], W - 0.25, 1.85, "z-", ws);
    const sg = new THREE.MeshBasicMaterial({ map: signTex(), color: hdr("#ffffff", 1.8) }); const sgm = plane(B, [0, 3.05, -0.03], 1.9, 0.34, "z-", sg); sgm.layers.set(NOINK);
    const sgs = plane(B, [W / 2 + 0.02, 2.98, 3.4], 1.6, 0.28, "x+", sg); sgs.layers.set(NOINK); // side route sign
    const chrome = lam("busChrome", { color: "#b8bcc6" }), rubber = lam("busRub", { color: "#16171c" });
    boxMesh(B, [-W / 2 - 0.02, 0.18, -0.16], [W / 2 + 0.02, 0.62, 0.12], rubber); // bumper
    plane(B, [0, 0.62, -0.04], 1.2, 0.3, "z-", lam("grille", { color: "#2a2d36" }));
    const plate = new THREE.MeshBasicMaterial({ map: textTex("f13plate", 256, 64, "#f2ecd2", "#1a1a22", [["N13 GHT", 40]]) }); plane(B, [0, 0.4, -0.17], 0.62, 0.16, "z-", plate);
    for (const x of [-0.9, 0.9]) cyl(B, [x, 0.85, -0.02], 0.2, 0.06, chrome, 16, "z"); // headlight rims
    for (const sx of [-1, 1]) { // windscreen pillars + mirrors on stalks
      boxMesh(B, [sx * (W / 2) - 0.06, 1.1, -0.07], [sx * (W / 2) + 0.06, 3.0, 0.01], rubber);
      boxMesh(B, [sx > 0 ? W / 2 : -W / 2 - 0.42, 2.55, 0.05], [sx > 0 ? W / 2 + 0.42 : -W / 2, 2.6, 0.12], rubber);
      boxMesh(B, [sx > 0 ? W / 2 + 0.34 : -W / 2 - 0.46, 1.95, 0.0], [sx > 0 ? W / 2 + 0.46 : -W / 2 - 0.34, 2.55, 0.18], rubber);
    }
    for (const x of [-0.5, 0.45]) boxMesh(B, [x - 0.4, 1.17, -0.06], [x + 0.4, 1.21, -0.04], rubber); // wipers
    boxMesh(B, [-0.7, 3.45, 3.0], [0.7, 3.75, 6.0], lam("busAC", { color: "#cfc9b6" })); // roof unit
    boxMesh(B, [-W / 2 - 0.012, 0.45, 0.05], [W / 2 + 0.012, 0.72, L - 0.05], lam("busSkirt", { color: "#2a5f62" })); // lower skirt
    const ad = new THREE.MeshLambertMaterial({ map: textTex("f13busad", 1024, 160, "#1f2c44", "#ffd88a", [["NIGHT LINE  ·  WE NEVER STOP", 64]]) }); twoTone(ad);
    plane(B, [-W / 2 - 0.02, 1.08, 6.4], 5.2, 0.5, "x-", ad); plane(B, [W / 2 + 0.02, 1.08, 6.8], 4.4, 0.5, "x+", ad);
    for (const z of [1.8, L - 2.2]) for (const sx of [-1, 1]) {
      plane(B, [sx * (W / 2 + 0.013), 0.72, z], 1.3, 0.62, sx > 0 ? "x+" : "x-", rubber); // wheel arch
      cyl(B, [sx * (W / 2 + 0.03), 0.48, z], 0.24, 0.04, chrome, 14, "x"); // hub
    }
    plane(B, [0, 2.1, L + 0.02], W - 0.5, 1.2, "z+", ws); // rear window
    void signTex;
    const hl = basic(hdr("#fff2d0", 3.5), { fog: false });
    for (const x of [-0.9, 0.9]) { const m = plane(B, [x, 0.85, -0.03], 0.32, 0.2, "z-", hl); m.layers.set(NOINK); }
    const tail = basic(hdr("#ff3030", 2.0)); for (const x of [-1.0, 1.0]) plane(B, [x, 0.9, L + 0.03], 0.25, 0.3, "z+", tail);
    for (const z of [1.8, L - 2.2]) for (const x of [-W / 2 + 0.15, W / 2 - 0.15]) cyl(B, [x, 0.48, z], 0.48, 0.32, dark, 18, "x");
    boxMesh(B, [-W / 2 + 0.02, 0.2, 0.2], [W / 2 - 0.02, 0.5, L - 0.2], dark);
    // part 4: the bus door (right side near the front) and Mrs. Okafor in the back window
    this.busDoorM = new THREE.MeshBasicMaterial({ map: busDoorTex(), color: new THREE.Color("#1b1e26") });
    const dp = plane(B, [W / 2 + 0.03, 1.75, 1.1], 1.0, 2.3, "x+", this.busDoorM); dp.layers.set(NOINK);
    boxMesh(B, [W / 2, 0.45, 0.55], [W / 2 + 0.05, 2.95, 0.6], dark); boxMesh(B, [W / 2, 0.45, 1.6], [W / 2 + 0.05, 2.95, 1.65], dark);
    boxMesh(B, [W / 2, 0.6, 1.07], [W / 2 + 0.05, 2.9, 1.11], dark); boxMesh(B, [W / 2, 2.9, 0.55], [W / 2 + 0.05, 2.95, 1.65], dark); // folding-door split + header
    this.okaMats = [0, 1].map((k) => { const m = new THREE.MeshBasicMaterial({ map: okaforWin(k), transparent: true, fog: true }); return m; });
    this.okaPlane = plane(B, [W / 2 + 0.035, 2.12, 9.4], 1.0, 1.25, "x+", this.okaMats[0]); this.okaPlane.layers.set(NOINK);
    S.add(B);
    { const sd = new THREE.MeshBasicMaterial({ map: stairsDoor(), color: hdr("#ffffff", 0.9) }); const p2 = plane(S, [9.95, 1.25, STAIRS_Z], 1.0, 2.0, "x-", sd); p2.layers.set(NOINK); }
    // his building's doorway on the right facade (z = 0): warm light, a frame, a step
    const dwy = basic(hdr("#ffd9a0", 1.6)); this.dwy = dwy; const dwp = plane(S, [DOORWAY[0], DOORWAY[1] + 0.05, DOORWAY[2]], 1.5, 2.7, "x-", dwy); dwp.layers.set(NOINK);
    const fr = lam("dwFrame", { color: "#2a2430" });
    boxMesh(S, [9.85, 0.15, -0.85], [10.02, 2.85, -0.75], fr); boxMesh(S, [9.85, 0.15, 0.75], [10.02, 2.85, 0.85], fr); boxMesh(S, [9.85, 2.75, -0.85], [10.02, 2.9, 0.85], fr);
    // ---- sun1: London. A red phone box, a Tube roundel, birds on the wire ----
    const red = lam("s1red", { color: "#c4302b" }), pane = lam("s1pane", { color: "#cfe0ec" });
    boxMesh(S, [8.5, 0.15, -7.6], [9.5, 2.55, -6.6], red); boxMesh(S, [8.45, 2.55, -7.65], [9.55, 2.75, -6.55], red);
    for (const [ax, x] of [["x-", 8.49], ["x+", 9.51]] as const) for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) plane(S, [x, 0.95 + r * 0.36, -7.33 + c * 0.46], 0.36, 0.28, ax, pane);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) plane(S, [9.0 - 0.22 + c * 0.44, 0.95 + r * 0.36, -6.59], 0.36, 0.28, "z+", pane);
    const tel = new THREE.MeshBasicMaterial({ map: textTex("s1tel", 256, 48, "#1a1a1e", "#f4efe0", [["TELEPHONE", 34]]), color: hdr("#ffffff", 1.1) });
    for (const [ax, x, z] of [["x-", 8.44, -7.1], ["z+", 9.0, -6.54]] as const) { const t2 = plane(S, [x, 2.42, z], 0.8, 0.15, ax, tel); t2.layers.set(NOINK); }
    const rnd = ctex("s1roundel", 256, 256, (g) => { g.lineWidth = 34; g.strokeStyle = "#d6232b"; g.beginPath(); g.arc(128, 128, 92, 0, 7); g.stroke(); g.fillStyle = "#1d3a8a"; g.fillRect(14, 104, 228, 48);
      g.fillStyle = "#fff"; g.font = "bold 30px Arial"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("STATION", 128, 129); });
    cyl(S, [-6.5, 1.5, -6.5], 0.06, 3.0, pole, 8); const rm = new THREE.MeshBasicMaterial({ map: rnd, transparent: true, color: hdr("#ffffff", 1.1) });
    for (const ax of ["z+", "z-"] as const) { const r2 = plane(S, [-6.5, 3.2, -6.5 + (ax === "z+" ? 0.03 : -0.03)], 1.0, 1.0, ax, rm); r2.layers.set(NOINK); }
    const bm = new THREE.MeshBasicMaterial({ map: birdTex(), transparent: true, alphaTest: 0.4, side: THREE.DoubleSide });
    for (let i = 0; i < 0; i++) { const b2 = plane(S, [-4.2 + i * 0.85 + (i % 3) * 0.12, 7.6 + 0.08, -20], 0.42, 0.42, "z+", bm); b2.layers.set(NOINK); }
    // ---- spin1: the shoes. Thousands of pairs, standing neatly where people were (left pavement + the clear half of the road) ----
    { const cols = ["#f2f0ea", "#1c1c22", "#8a5a3a", "#c4302b", "#2f4f7a", "#d8b84a", "#5a5a64", "#e8a0b0"], m = lam("shoe", { color: "#ffffff" }), N = 760;
      const geo = new THREE.CapsuleGeometry(0.045, 0.15, 4, 10); geo.rotateX(Math.PI / 2); geo.scale(1, 0.75, 1); geo.translate(0, 0.062, 0.01);
      const solG = new THREE.BoxGeometry(0.1, 0.03, 0.27); solG.translate(0, 0.015, 0); const SOL = new THREE.InstancedMesh(solG, lam("sole", { color: "#e8e4da" }), N * 2); this.sole = SOL;
      const L = new THREE.InstancedMesh(geo, m, N * 2); L.castShadow = true; const r = rng(913), M4 = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color();
      this.shoeBase = []; let k = 0;
      for (let tries = 0; k < N && tries < 20000; tries++) { const road = r() < 0.55, x = road ? -5.5 + r() * 6.2 : -9.6 + r() * 3.2, z = -70 + r() * 88, y = road ? 0 : 0.15;
        if (Math.hypot(x - youS[0], z - youS[2]) < 0.9 || Math.hypot(x + 6.5, z + 6.5) < 0.5 || Math.hypot(x + 6.4, z + 62) < 0.5) continue;
        if (this.shoeBase.some(([a, , b]) => Math.abs(a - x) < 0.55 && Math.abs(b - z) < 0.55)) continue;
        const yaw = (r() - 0.5) * 1.2 + (r() < 0.5 ? 0 : Math.PI), col = cols[Math.floor(r() * cols.length)];
        for (const sd of [-1, 1]) { const ox = Math.cos(yaw) * 0.1 * sd, oz = -Math.sin(yaw) * 0.1 * sd; this.shoeBase.push([x + ox, y, z + oz, yaw]);
          q.setFromAxisAngle(V(0, 1, 0), yaw); M4.compose(V(x + ox, y, z + oz), q, V(1, 1, 1)); L.setMatrixAt(k * 2 + (sd > 0 ? 1 : 0), M4); L.setColorAt(k * 2 + (sd > 0 ? 1 : 0), c.set(col)); }
        k++; }
      L.count = k * 2; this.shoes = L; S.add(L); for (let i = 0; i < k * 2; i++) { L.getMatrixAt(i, M4); SOL.setMatrixAt(i, M4); } SOL.count = k * 2; S.add(SOL); }
    // ---- spin1: its hands. Four grey fingers over the widest roof on each side, the palm behind it ----
    { const skin = lam("giantSkin", { color: "#97949e" }), nail = lam("giantNail", { color: "#c9c3b4" });
      const seg = (a: V3, b: V3, rad: number) => { const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length();
        const m = new THREE.Mesh(new THREE.CapsuleGeometry(rad, len, 8, 18), skin); m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
        m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); m.castShadow = true; this.hands.add(m); };
      for (const H of HANDS) { const sx = H.side, h = H.h, X = (ax: number) => sx * ax;
        const palm = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), skin); palm.scale.set(4.2, 3.0, 6.2); palm.position.set(X(28), h + 5.0, H.zc); this.hands.add(palm);
        H.zs.forEach((zf, fi) => { const dz = (fi - 1.5) * 0.25, P0: V3 = [X(25), h + 4.6, zf + dz], P1: V3 = [X(12), h + 2.15, zf], P2: V3 = [X(7.4), h + 2.2, zf], P3: V3 = [X(7.8), h - 2.4 + (fi === 0 || fi === 3 ? 1.0 : 0), zf];
          seg(P0, P1, 1.45); seg(P1, P2, 1.3); seg(P2, P3, 1.15);
          const nl = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), nail); nl.scale.set(0.12, 0.7, 0.6); nl.position.set(X(7.8 - 1.08), P3[1] + 0.2, zf); this.hands.add(nl); }); }
      S.add(this.hands); }
    // ---- spin1: its face, rising over the end of the street ----
    { this.faceM = [false, true].map((tk) => new THREE.MeshBasicMaterial({ map: ctex("giantface" + +tk, 1024, 1024, (g) => giantFace(g, tk)), alphaTest: 0.5, fog: false, color: new THREE.Color(0.66, 0.66, 0.74) }));
      this.face = new THREE.Mesh(new THREE.PlaneGeometry(FACE_S, FACE_S), this.faceM[0]); this.face.position.set(...FACE); this.face.layers.set(NOINK); S.add(this.face); }
  }

  // ---------------- train1: the last Piccadilly line train and Brompton Road (TRN origin; carriage along z, platform on +x) ----------------
  private buildTrain() {
    const G = this.trainG, O = this.trainOut, P = (x: number, y: number, z: number): V3 => TT(x, y, z); G.add(O);
    const wallM = lam("trWall", { color: "#d9dade" }), floorT = ctex("trFloor", 512, 512, (g, r) => { g.fillStyle = "#5a5d66"; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(${150 + r() * 90},${150 + r() * 90},${150 + r() * 90},.35)`; g.fillRect(r() * 512, r() * 512, 2, 2); } });
    floorT.wrapS = floorT.wrapT = THREE.RepeatWrapping; floorT.repeat.set(2, 10);
    const moq = ctex("trMoq", 256, 256, (g) => { g.fillStyle = "#1d2a6a"; g.fillRect(0, 0, 256, 256); for (let y = 0; y < 256; y += 32) for (let x = 0; x < 256; x += 32) { g.fillStyle = (x + y) % 64 ? "#c8343c" : "#e8b830"; g.fillRect(x + 10, y + 10, 12, 12); g.fillStyle = "#4a8ad0"; g.fillRect(x + 2, y + 24, 6, 6); } });
    moq.wrapS = moq.wrapT = THREE.RepeatWrapping; moq.repeat.set(1, 6);
    const seatM = lam("trSeat", { map: moq }), yel = lam("trPole", { color: "#e8c018" }), red = lam("trDoor", { color: "#c42430" }), dark = lam("trDark", { color: "#1a1b22" });
    boxMesh(G, P(-1.33, -0.12, -8), P(1.33, 0, 8), lam("trFloorM", { map: floorT }));
    boxMesh(G, P(-1.33, 2.32, -8), P(1.33, 2.42, 8), wallM);
    for (const x of [-0.55, 0.55]) { const m = basic(hdr("#f4f6ff", 2.6), { fog: false }); this.trainL.push(m); const b = boxMesh(G, P(x - 0.09, 2.27, -7.7), P(x + 0.09, 2.32, 7.7), m); b.layers.set(NOINK); }
    const glass = new THREE.MeshBasicMaterial({ color: new THREE.Color("#5a6a88"), transparent: true, opacity: 0.18, depthWrite: false });
    const adT = ctex("trAds", 1024, 128, (g, r) => { const cs = ["#f0e6c8", "#2e6a9a", "#e86a3a", "#f2f0ea", "#3a8a5a", "#e8c830"]; for (let i = 0; i < 6; i++) { g.fillStyle = cs[i]; g.fillRect(i * 170 + 4, 6, 162, 116); g.fillStyle = i % 2 ? "#f2f0ea" : "#1a1a22"; g.fillRect(i * 170 + 18, 30, 60 + r() * 70, 14); g.fillRect(i * 170 + 18, 60, 100 + r() * 30, 10); g.fillRect(i * 170 + 18, 82, 40 + r() * 80, 10); } });
    const adM = lam("trAdM", { map: adT });
    for (const sx of [-1, 1]) {
      const gaps: [number, number][] = sx > 0 ? DOORS_Z.map((z) => [z - 0.78, z + 0.78] as [number, number]) : [];
      let segs: [number, number][] = [[-8, 8]]; for (const [a, b] of gaps) segs = segs.flatMap(([c, d]) => (b <= c || a >= d ? [[c, d]] : [[c, a], [b, d]].filter(([u, v]) => v - u > 0.01)) as [number, number][]);
      const X0 = sx * 1.33, X1 = sx * 1.39;
      for (const [z0, z1] of segs) {
        boxMesh(G, P(Math.min(X0, X1), 0, z0), P(Math.max(X0, X1), 0.95, z1), wallM); boxMesh(G, P(Math.min(X0, X1), 1.95, z0), P(Math.max(X0, X1), 2.32, z1), wallM);
        plane(G, P(X0, 1.45, (z0 + z1) / 2), z1 - z0, 1.0, sx > 0 ? "x+" : "x-", glass).renderOrder = 3;
        for (let z = z0; z <= z1 + 1e-3; z += Math.max(0.5, (z1 - z0) / Math.max(1, Math.round((z1 - z0) / 1.6)))) boxMesh(G, P(Math.min(X0, X1), 0.95, z - 0.04), P(Math.max(X0, X1), 1.95, z + 0.04), wallM);
        plane(G, P(sx * 1.32, 2.12, (z0 + z1) / 2), z1 - z0 - 0.1, 0.3, sx > 0 ? "x-" : "x+", adM);
        const sxx = sx * 1.08; boxMesh(G, P(Math.min(sxx, sx * 1.33), 0.4, z0 + 0.1), P(Math.max(sxx, sx * 1.33), 0.5, z1 - 0.1), seatM);
        boxMesh(G, P(Math.min(sx * 1.26, sx * 1.33), 0.5, z0 + 0.1), P(Math.max(sx * 1.26, sx * 1.33), 0.95, z1 - 0.1), seatM);
      }
      for (const z of [-7, -5.2, -3.4, -1.0, 1.0, 4.4, 6.2]) cyl(G, P(sx * 0.82, 1.16, z), 0.022, 2.32, yel, 10);
      cyl(G, P(sx * 0.82, 2.0, 0), 0.02, 16, yel, 8, "z");
    }
    // door leaves (red), sliding along z
    for (const zc of DOORS_Z) for (const side of [-1, 1]) { const d = boxMesh(G, P(1.33, 0, zc + side * 0.78 - 0.01), P(1.39, 2.02, zc + 0.01), red); d.geometry.translate(0, 0, 0); this.trainDoors.push([d, zc, side]);
      const w = plane(d, [0, 0, 0], 0.4, 0.75, "x+", glass); w.position.set(0, 0, 0); void w; }
    // end walls: the back with a door window, the cab partition at the front with a window into the cab
    for (const ez of [-8, 8]) { boxMesh(G, P(-1.33, 0, ez - 0.05), P(-0.4, 2.32, ez + 0.05), wallM); boxMesh(G, P(0.4, 0, ez - 0.05), P(1.33, 2.32, ez + 0.05), wallM);
      boxMesh(G, P(-0.4, 0, ez - 0.05), P(0.4, 1.0, ez + 0.05), ez < 0 ? wallM : red); boxMesh(G, P(-0.4, 1.9, ez - 0.05), P(0.4, 2.32, ez + 0.05), ez < 0 ? wallM : red);
      plane(G, P(0, 1.45, ez + (ez < 0 ? 0.06 : -0.06)), 0.8, 0.9, ez < 0 ? "z+" : "z-", glass).renderOrder = 3; }
    // the cab: a dim little box, the console, a dead-man's handle
    boxMesh(G, P(-1.33, -0.12, -10.2), P(1.33, 0, -8), dark); boxMesh(G, P(-1.33, 2.32, -10.2), P(1.33, 2.42, -8), dark);
    boxMesh(G, P(-1.39, 0, -10.2), P(-1.33, 2.32, -8), dark); boxMesh(G, P(1.33, 0, -10.2), P(1.39, 2.32, -8), dark); boxMesh(G, P(-1.33, 0, -10.3), P(1.33, 2.32, -10.2), dark);
    boxMesh(G, P(-0.9, 0.0, -10.2), P(0.9, 1.05, -9.75), lam("trConsole", { color: "#3a3c46" }));
    const cabL = basic(hdr("#9fb0ff", 0.9), { fog: false }); const cl = plane(G, P(0.5, 0.95, -9.74), 0.3, 0.12, "z+", cabL); cl.layers.set(NOINK);
    // ---- the outside, sliding past (TRN + trainS along z): tunnel liners, then Brompton Road ----
    const linT = ctex("trLiner", 512, 256, (g, r) => { g.fillStyle = "#4a4652"; g.fillRect(0, 0, 512, 256); g.fillStyle = "#1c1a22"; for (let x = 0; x < 512; x += 64) g.fillRect(x, 0, 12, 256);
      g.strokeStyle = "#0c0b0e"; g.lineWidth = 6; for (const y of [70, 92, 110]) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y + 4 * Math.sin(y)); g.stroke(); }
      for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(80,70,60,${r() * 0.3})`; g.fillRect(r() * 512, r() * 256, 4, 4); } });
    linT.wrapS = linT.wrapT = THREE.RepeatWrapping;
    const S = -S_STOP, liner = (x: number, face: "x+" | "x-", z0: number, z1: number) => { const t = linT.clone(); t.needsUpdate = true; t.repeat.set((z1 - z0) / 6, 1); const m = plane(O, [x, 1.6, (z0 + z1) / 2], z1 - z0, 4.2, face, lam("trLin" + x + z0, { map: t })); return m; };
    liner(-2.0, "x+", S - 400, 60); liner(2.0, "x-", S + 40, 60); liner(2.0, "x-", S - 400, S - 40);
    // tunnel lamps flicking past on the right: little warm bulbs every 25 m
    for (let z = 50; z > S - 400; z -= 9) { if (Math.abs(z - S) < 45) continue; const m = basic(hdr("#ffd890", 2.2), { fog: false }); const b = plane(O, [1.98, 2.3, z], 0.25, 0.14, "x-", m); b.layers.set(NOINK); }
    // the platform: cream edge, a yellow line, old tiles (oxblood band, cream field), roundels, posters, hanging globes
    boxMesh(O, [1.42, -1, S - 42], [6.2, 0, S + 42], lam("trPlat", { color: "#7a7468" }));
    const yl = lam("trYel", { color: "#e8c018" }); boxMesh(O, [1.45, 0, S - 42], [1.6, 0.01, S + 42], yl);
    const tileT = ctex("trTiles", 1024, 512, (g, r) => { g.fillStyle = "#e8e0c8"; g.fillRect(0, 0, 1024, 512); g.fillStyle = "#6e1e22"; g.fillRect(0, 380, 1024, 132); g.fillRect(0, 70, 1024, 26);
      g.strokeStyle = "rgba(120,110,90,.55)"; g.lineWidth = 2; for (let x = 0; x <= 1024; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke(); } for (let y = 0; y <= 512; y += 16) { g.beginPath(); g.moveTo(0, y); g.lineTo(1024, y); g.stroke(); }
      for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(60,50,40,${r() * 0.12})`; g.fillRect(r() * 1024, r() * 512, 30, 14); } });
    tileT.wrapS = THREE.RepeatWrapping; tileT.repeat.set(84 / 8, 1);
    plane(O, [6.2, 2.1, S], 84, 4.2, "x-", lam("trTileM", { map: tileT }));
    boxMesh(O, [1.42, 4.2, S - 42], [6.2, 4.4, S + 42], lam("trVault", { color: "#cfc6ae" }));
    for (const z of [S - 42, S + 42]) boxMesh(O, [1.42, 0, z - 0.2], [6.2, 4.2, z + 0.2], lam("trEnd", { color: "#2a2620" }));
    const rT = ctex("trRound", 512, 512, (g) => { g.clearRect(0, 0, 512, 512); g.strokeStyle = "#c42430"; g.lineWidth = 70; g.beginPath(); g.arc(256, 256, 190, 0, 7); g.stroke();
      g.fillStyle = "#1d3a8a"; g.fillRect(10, 205, 492, 102); g.fillStyle = "#f2f0ea"; g.font = "bold 58px Arial"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("BROMPTON ROAD", 256, 258); });
    const rM = new THREE.MeshBasicMaterial({ map: rT, transparent: true, alphaTest: 0.5, color: hdr("#ffffff", 0.85) });
    for (const dz of [-0.6, -14, 13]) { const rp = plane(O, [6.15, 2.35, S + dz], 1.7, 1.7, "x-", rM); rp.layers.set(NOINK); }
    const post = (i: number) => ctex("trPost" + i, 256, 384, (g) => { const bg = ["#e8d6a8", "#2e5a7a", "#c86a3a", "#3a6a4a"][i % 4]; g.fillStyle = bg; g.fillRect(0, 0, 256, 384); g.fillStyle = "#f2ecd8"; g.fillRect(14, 14, 228, 230);
      g.fillStyle = ["#2e5a7a", "#c86a3a", "#2a2a30", "#c42430"][i % 4]; g.beginPath(); if (i % 2) g.arc(128, 130, 70, 0, 7); else { g.moveTo(40, 230); g.lineTo(128, 50); g.lineTo(216, 230); } g.fill();
      g.fillStyle = i % 4 === 0 ? "#2a2a30" : "#f2ecd8"; g.font = "bold 30px Georgia"; g.textAlign = "center"; g.fillText(["SUMMER", "BY TRAM", "THE ZOO", "HAMPSTEAD"][i % 4], 128, 292); g.font = "bold 40px Georgia"; g.fillText("1934", 128, 345); });
    for (let i = 0; i < 8; i++) { const z = S + 2.2 + i * 1.15 - (i > 3 ? 18 : 0); const pm = new THREE.MeshBasicMaterial({ map: post(i), color: hdr("#ffffff", 0.8) }); const pp = plane(O, [6.15, 1.65, z], 0.8, 1.2, "x-", pm); pp.layers.set(NOINK); }
    for (let z = S - 36; z <= S + 36; z += 6) { const m = basic(hdr("#ffe6b0", 2.4), { fog: false }); const gl = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), m); gl.position.set(3.9, 3.55, z); gl.layers.set(NOINK); O.add(gl);
      cyl(O, [3.9, 3.9, z], 0.01, 0.6, dark, 4); const pm = new THREE.MeshBasicMaterial({ map: poolTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, color: new THREE.Color("#ffd9a0"), opacity: 0.55 });
      const pl = plane(O, [3.9, 0.02, z], 5, 5, "y+", pm); pl.layers.set(NOINK); pl.renderOrder = 2; }
    for (const z of [S - 20, S + 18]) { boxMesh(O, [5.4, 0.42, z - 1], [5.9, 0.5, z + 1], lam("trBench", { color: "#6a4a2a" })); boxMesh(O, [5.85, 0.5, z - 1], [5.95, 0.95, z + 1], lam("trBench", { color: "#6a4a2a" })); }
    // the ticket he holds to my window, and my reflection's dark glass
    const tk = ctex("trTicket", 512, 256, (g) => { g.fillStyle = "#e8dcb8"; g.fillRect(0, 0, 512, 256); g.strokeStyle = "#6a5a3a"; g.lineWidth = 6; g.strokeRect(10, 10, 492, 236);
      g.fillStyle = "#2a2420"; g.textAlign = "center"; g.font = "bold 30px Georgia"; g.fillText("LONDON TRANSPORT", 256, 54); g.font = "bold 46px Georgia"; g.fillText("BROMPTON ROAD", 256, 112);
      g.font = "bold 30px Georgia"; g.fillStyle = "#8a1e22"; g.fillText("SINGLE · NO RETURN", 256, 160); g.fillStyle = "#2a2420"; g.font = "28px Georgia"; g.fillText("PASSENGER:  YOU", 256, 212); });
    this.reflGlass = plane(this.root, TT(2.45, 1.4, -0.45), 4, 3.2, "x-", basic("#05060a")); this.reflGlass.layers.set(NOINK);
    this.ticket = plane(this.root, TICKET, 0.32, 0.16, "x-", new THREE.MeshBasicMaterial({ map: tk, color: hdr("#ffffff", 0.9) })); this.ticket.layers.set(NOINK);
  }
  // ---------------- spin1: a Tube tunnel near Bank, 3:33 AM (TUBE origin; along z, axis y 1.9, r 2.7) ----------------
  private buildTube() {
    const G = this.tube, P = (x: number, y: number, z: number): V3 => TB(x, y, z);
    const ringT = ctex("tubering", 512, 512, (g, r) => { g.fillStyle = "#3c3a42"; g.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${20 + r() * 40},${20 + r() * 30},${30 + r() * 30},.25)`; g.fillRect(r() * 512, r() * 512, 3 + r() * 10, 2 + r() * 6); }
      g.fillStyle = "#24222a"; for (const y of [0, 256]) g.fillRect(0, y, 512, 26); // the iron ring flanges
      g.fillStyle = "#1a181e"; for (let x = 0; x < 512; x += 128) g.fillRect(x, 0, 14, 512);
      g.fillStyle = "#8a8490"; for (const y of [13, 269]) for (let x = 16; x < 512; x += 32) { g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); }
      g.fillStyle = "rgba(120,90,60,.35)"; for (let i = 0; i < 18; i++) g.fillRect(r() * 512, r() * 512, 2 + r() * 4, 30 + r() * 90); }); // rust drips
    ringT.wrapS = ringT.wrapT = THREE.RepeatWrapping; ringT.repeat.set(8, 150);
    const wallM = lam("tubeWall", { map: ringT, side: THREE.BackSide });
    const cy = new THREE.Mesh(new THREE.CylinderGeometry(2.7, 2.7, 180, 40, 1, true), wallM); cy.rotation.x = Math.PI / 2; cy.position.set(...P(0, 1.9, -60)); cy.receiveShadow = true; G.add(cy);
    boxMesh(G, P(-2.2, -0.6, -150), P(2.2, 0.0, 30), lam("ballast", { color: "#3a3430" }));
    const slp = lam("sleeper", { color: "#4a3a2c" }), sg = new THREE.BoxGeometry(2.5, 0.12, 0.25); sg.translate(0, 0.06, 0);
    const SL = new THREE.InstancedMesh(sg, slp, 280), M4 = new THREE.Matrix4(); for (let i = 0; i < 280; i++) { M4.makeTranslation(TB(0, 0, 28 - i * 0.64)[0], 0, 28 - i * 0.64); SL.setMatrixAt(i, M4); } SL.receiveShadow = true; G.add(SL);
    const steel = lam("rail", { color: "#9a9ca6" }), dull = lam("railD", { color: "#5a5860" }), ins = lam("insul", { color: "#d8d2c0" });
    for (const x of [-0.72, 0.72]) { boxMesh(G, P(x - 0.035, 0.12, -150), P(x + 0.035, RAIL_Y, 30), steel); }
    boxMesh(G, P(-0.04, 0.14, -150), P(0.04, 0.2, 30), dull); boxMesh(G, P(1.02, 0.16, -150), P(1.1, 0.24, 30), dull); // the 4th + 3rd rails
    for (let z = 28; z > -150; z -= 3.2) { boxMesh(G, P(1.0, 0.12, z - 0.08), P(1.12, 0.16, z + 0.08), ins); }
    const cab = lam("cable", { color: "#16151a" }); for (const [x, y] of [[-2.38, 1.35], [-2.46, 1.6], [-2.52, 1.85]]) cyl(G, P(x, y, -60), 0.04, 180, cab, 6, "z");
    for (let z = 26; z > -150; z -= 2.6) boxMesh(G, P(-2.6, 1.3, z - 0.04), P(-2.3, 1.92, z + 0.04), dull); // cable brackets
    // bulkhead lights along the right wall, warm pools on the ballast
    for (let z = 22, i = 0; z > -150; z -= 8, i++) { const m = basic(hdr("#fff1c8", 3.0), { fog: false }); this.tubeL.push(m);
      boxMesh(G, P(2.18, 2.75, z - 0.25), P(2.42, 3.05, z + 0.25), dull); const b = plane(G, P(2.17, 2.9, z), 0.42, 0.22, "x-", m); b.layers.set(NOINK);
      const pm = new THREE.MeshBasicMaterial({ map: poolTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, color: new THREE.Color("#ffe2b0") }); this.tubePools.push(pm);
      const pl = plane(G, P(0.6, 0.13, z), 5, 5, "y+", pm); pl.layers.set(NOINK); pl.renderOrder = 2; }
    // a red emergency lamp low on the left wall: the only light when everything dies
    const red = basic(hdr("#ff3020", 2.4), { fog: false }); const rl = plane(G, P(-2.38, 0.9, -3.2), 0.16, 0.16, "x+", red); rl.layers.set(NOINK);
    const rp = new THREE.MeshBasicMaterial({ map: poolTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, color: new THREE.Color("#ff4030"), opacity: 0.5 });
    const rpl = plane(G, P(-0.9, 0.13, -3.0), 3.4, 3.4, "y+", rp); rpl.layers.set(NOINK); rpl.renderOrder = 2;
    // the BANK plate on the left wall
    const bank = ctex("tubebank", 512, 256, (g) => { g.fillStyle = "#1d3a8a"; g.fillRect(0, 0, 512, 256); g.strokeStyle = "#f2f0ea"; g.lineWidth = 10; g.strokeRect(12, 12, 488, 232);
      g.fillStyle = "#f2f0ea"; g.font = "bold 120px Arial"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("BANK", 256, 116); g.font = "bold 34px Arial"; g.fillText("NORTHERN LINE  ·  NB", 256, 200); });
    const bm = new THREE.MeshBasicMaterial({ map: bank, color: hdr("#ffffff", 0.9) }); const bp = plane(G, P(-2.42, 2.05, -7.0), 1.6, 0.8, "x+", bm); bp.layers.set(NOINK);
    // the cup of tea (moved by cupPos), and the hand that comes up through the sleepers
    { const C = this.cup, w = lam("cupW", { color: "#f2f0ea" }); cyl(C, [0, 0.05, 0], 0.045, 0.1, w, 16); const tea = basic("#6a3e22"); const tp = new THREE.Mesh(new THREE.CircleGeometry(0.04, 16), tea); tp.rotation.x = -Math.PI / 2; tp.position.y = 0.092; C.add(tp);
      const hd = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.008, 6, 12), w); hd.position.set(0.05, 0.05, 0); C.add(hd); G.add(C); }
    { const H = this.grab, sk = lam("grabSkin", { color: "#8e8b96" }), nl = lam("grabNail", { color: "#c9c3b4" });
      const palm = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 10), sk); palm.scale.set(0.07, 0.11, 0.05); palm.position.set(0.11, 0.02, 0.0); H.add(palm); // rising from the ballast, right of the ankle
      const wrist = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.12, 4, 10), sk); wrist.position.set(0.13, -0.07, -0.02); H.add(wrist);
      for (let i = 0; i < 4; i++) { const y = 0.07 + i * 0.045, L1 = 0.09, L2 = 0.08; // two segments each: across the front of the ankle, the tip curling round behind
        const a = new THREE.Mesh(new THREE.CapsuleGeometry(0.018, L1, 4, 8), sk); a.rotation.z = Math.PI / 2; a.position.set(0.06, y, 0.035); H.add(a);
        const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.016, L2, 4, 8), sk); b.rotation.set(0, -0.9, Math.PI / 2); b.position.set(-0.03, y, 0.0); H.add(b);
        const k = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 8), sk); k.position.set(0.015, y, 0.03); H.add(k);
        const n = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), nl); n.scale.set(0.012, 0.009, 0.004); n.position.set(-0.06, y, -0.03); H.add(n); }
      const th = new THREE.Mesh(new THREE.CapsuleGeometry(0.02, 0.08, 4, 8), sk); th.rotation.z = 0.5; th.position.set(0.12, 0.13, 0.04); H.add(th);
      H.scale.setScalar(1.35); G.add(H); }
    // the bruise insert (shot alone: a painted card in front of the lens)
    { const m = new THREE.MeshBasicMaterial({ map: ctex("bruiseins", 1024, 1024, (g) => bruiseInsert(g)), color: hdr("#ffffff", 0.95) }); const p = plane(G, BRUISE, 1.3, 1.3, "z+", m); p.layers.set(NOINK); }
  }

  // ---------------- lobby ----------------
  private buildLobby() {
    const G = this.lobby, o = LOB;
    const P = (x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
    const floor = lam("lobF", { map: tiles("f13lobtile", "#d8ccb4", "#5d4c5c") });
    boxMesh(G, P(-5, -0.2, -6), P(5, 0, 6), floor, 2.4);
    const wall = lam("lobW", { map: plaster("f13lobwall", "#c7a98a") });
    boxMesh(G, P(-5.2, 0, -6.2), P(-5, 4, 6.2), wall, 3); boxMesh(G, P(5, 0, -6.2), P(5.2, 4, 6.2), wall, 3);
    boxMesh(G, P(-5, 0, -6.2), P(5, 4, -6), wall, 3);
    boxMesh(G, P(-5, 4, -6.2), P(5, 4.2, 6.2), lam("lobC", { color: "#a89480" }));
    // front wall with glass doors onto the night street
    boxMesh(G, P(-5, 0, 6), P(-1.6, 4, 6.2), wall, 3); boxMesh(G, P(1.6, 0, 6), P(5, 4, 6.2), wall, 3); boxMesh(G, P(-1.6, 2.7, 6), P(1.6, 4, 6.2), wall, 3);
    const glass = basic(new THREE.Color("#1d2350").multiplyScalar(1.0)); plane(G, P(0, 1.35, 6.05), 3.2, 2.7, "z-", glass);
    const frame = lam("lobFr", { color: "#2a2430" });
    boxMesh(G, P(-1.65, 0, 5.95), P(-1.55, 2.75, 6.1), frame); boxMesh(G, P(1.55, 0, 5.95), P(1.65, 2.75, 6.1), frame); boxMesh(G, P(-0.05, 0, 5.95), P(0.05, 2.7, 6.1), frame);
    const lampGlow = basic(hdr("#ffcf8a", 2.6)); const m = plane(G, P(0.8, 2.2, 6.3), 0.5, 0.5, "z-", lampGlow); m.layers.set(NOINK); // street lamp seen through the glass
    // mailboxes on the right-hand wall (x = -5 seen from the elevator), bench + plant
    const mail = lam("mail", { map: mailboxes() });
    plane(G, P(-4.98, 1.6, 1.5), 4.0, 2.0, "x+", mail);
    boxMesh(G, P(3.6, 0, 1.0), P(4.6, 0.48, 3.6), lam("bench", { color: "#5a3e2e" }));
    cyl(G, P(4.1, 0.35, 4.6), 0.35, 0.7, lam("pot", { color: "#9a4a3a" }), 14);
    const leaf = lam("leaf", { color: "#3c7a4a" });
    for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.42 - i * 0.03, 12, 10), leaf); s.position.set(...P(4.1 + Math.sin(i * 2.1) * 0.22, 0.95 + i * 0.22, 4.6 + Math.cos(i * 2.1) * 0.22)); s.castShadow = true; G.add(s); }
    // ceiling light panels
    const cl = basic(hdr("#fff0d0", 2.2));
    for (const z of [-3, 1, 5]) { const p = plane(G, P(0, 3.98, z), 1.4, 0.6, "y-", cl); p.layers.set(NOINK); }
    // elevator in the back wall: frame + open doors + lit cab beyond (behind the camera in shot 6, kept for safety)
    const st = lam("steelL", { map: steel() });
    boxMesh(G, P(-0.8, 0, -6.05), P(-0.6, 2.4, -5.9), st); boxMesh(G, P(0.6, 0, -6.05), P(0.8, 2.4, -5.9), st); boxMesh(G, P(-0.8, 2.3, -6.05), P(0.8, 2.5, -5.9), st);
    this.lobDoorL = boxMesh(G, P(-1.15, 0, -6.15), P(-0.6, 2.3, -6.1), st); this.lobDoorR = boxMesh(G, P(0.6, 0, -6.15), P(1.15, 2.3, -6.1), st);
  }

  // ---------------- elevator cab + floor 13 ----------------
  private buildCabHall() {
    const G = this.root, o = HALL;
    const P = (x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
    const st = lam("steel", { map: steel() });
    // cab: floor, walls, ceiling, handrail, light
    boxMesh(G, P(-1.1, -0.2, 0), P(1.1, 0, 2.3), lam("cabF", { map: tiles("f13cabtile", "#6a6e78", "#7a7e88", 6) }), 1.1);
    boxMesh(G, P(-1.2, 0, 0), P(-1.1, 2.6, 2.3), st, 1.2); boxMesh(G, P(1.1, 0, 0), P(1.2, 2.6, 2.3), st, 1.2);
    boxMesh(G, P(-1.1, 0, 2.2), P(1.1, 2.6, 2.3), st, 1.2);
    boxMesh(G, P(-1.2, 2.6, -0.1), P(1.2, 2.75, 2.3), lam("cabC", { color: "#5c606c" }));
    boxMesh(G, P(-0.9, 0.95, 2.12), P(0.9, 1.0, 2.17), lam("rail", { color: "#d9dde3" }));
    this.cabLight = basic(hdr("#eef6ff", 2.4));
    const cl = plane(G, P(0, 2.59, 1.15), 1.5, 1.4, "y-", this.cabLight); cl.layers.set(NOINK);
    // front wall around the door opening (x -0.55..0.55, y 0..2.15)
    boxMesh(G, P(-1.2, 0, -0.1), P(-0.55, 2.6, 0), st, 1.2); boxMesh(G, P(0.55, 0, -0.1), P(1.2, 2.6, 0), st, 1.2); boxMesh(G, P(-0.55, 2.15, -0.1), P(0.55, 2.6, 0), st, 1.2);
    this.doorL = boxMesh(G, P(-0.56, 0, -0.07), P(0.005, 2.15, -0.03), st, 1.2);
    this.doorR = boxMesh(G, P(-0.005, 0, -0.07), P(0.56, 2.15, -0.03), st, 1.2);
    // button panel + floor display (inside face)
    this.panel = new THREE.MeshLambertMaterial({ map: panelTex(0, false), emissiveMap: panelEmi(0, false), emissive: hdr("#ffffff", 2.0) }); twoTone(this.panel);
    plane(G, P(0.8, 1.32, 0.012), 0.34, 0.68, "z+", this.panel);
    this.disp = basic(new THREE.Color(1, 1, 1)); this.disp.map = displayTex("L");
    const dm = plane(G, P(0, 2.36, 0.012), 0.32, 0.16, "z+", this.disp); dm.layers.set(NOINK);
    // part 2 (60 s cut): the same display on the lobby side, above the doors
    boxMesh(G, P(-0.22, 2.27, -0.13), P(0.22, 2.49, -0.1), lam("dispBezel", { color: "#2a2430" }));
    const dl = plane(G, P(0, 2.38, -0.132), 0.36, 0.18, "z-", this.disp); dl.layers.set(NOINK);
    // outside the door before floor 13: a sliver of the lobby (shots 7-8)
    const LB = this.lobbyBack;
    boxMesh(LB, P(-3, -0.2, -3), P(3, 0, -0.1), lam("lobF2", { map: tiles("f13lobtile", "#d8ccb4", "#5d4c5c") }), 2.4);
    plane(LB, P(0, 1.6, -2.6), 6, 3.2, "z+", lam("mail2", { map: mailboxesNamed(true) }));
    // part 2: the lobby by day. Side walls, a tall window pouring cold daylight in on the left, a plant, a desk
    const lw = lam("lobW2", { map: plaster("f13lobwall", "#c7a98a") });
    boxMesh(LB, P(-3.2, 0, -3), P(-3, 3.1, 0), lw, 3); boxMesh(LB, P(3, 0, -3), P(3.2, 3.1, 0), lw, 3);
    boxMesh(LB, P(-3, 0, -0.12), P(-0.75, 3.1, -0.05), lw, 3); boxMesh(LB, P(0.75, 0, -0.12), P(3, 3.1, -0.05), lw, 3);
    const day = basic(hdr("#eef5ff", 2.3), { fog: false });
    const win = plane(LB, P(-2.98, 1.55, -1.5), 2.0, 2.3, "x+", day); win.layers.set(NOINK);
    const mull = lam("mull", { color: "#2a2430" });
    boxMesh(LB, P(-3.0, 0.38, -2.55), P(-2.94, 2.74, -2.45), mull); boxMesh(LB, P(-3.0, 0.38, -0.55), P(-2.94, 2.74, -0.45), mull);
    boxMesh(LB, P(-3.0, 1.5, -2.5), P(-2.94, 1.6, -0.5), mull);
    boxMesh(LB, P(1.6, 0, -2.4), P(2.9, 1.05, -1.7), lam("desk", { color: "#5a3e2e" })); // doorman's desk
    cyl(LB, P(-2.4, 0.3, -2.2), 0.3, 0.6, lam("pot2", { color: "#9a4a3a" }), 14);
    const leaf2 = lam("leaf2", { color: "#3c7a4a" });
    for (let i = 0; i < 5; i++) { const sp = new THREE.Mesh(new THREE.SphereGeometry(0.36 - i * 0.03, 12, 10), leaf2); sp.position.set(...P(-2.4 + Math.sin(i * 2.1) * 0.18, 0.8 + i * 0.2, -2.2 + Math.cos(i * 2.1) * 0.18)); sp.castShadow = true; LB.add(sp); }
    boxMesh(LB, P(-3, 3.0, -3), P(3, 3.1, -0.1), lam("lobC", { color: "#a89480" }));
    // part 3: the basement door (right wall, z -0.45 .. -1.25), ajar on a black gap, a sign above it
    const bd = lam("bsmtDoor", { color: "#4a4f5c" });
    const gap = basic(new THREE.Color(0, 0, 0)); gap.fog = false;
    const gp = plane(LB, P(2.985, 1.05, -0.85), 0.8, 2.1, "x-", gap); gp.layers.set(NOINK);
    boxMesh(LB, P(2.25, 0, -1.31), P(2.98, 2.1, -1.25), bd, 1.2); // the door leaf, swung fully open into the lobby
    boxMesh(LB, P(2.9, 2.1, -1.32), P(3.0, 2.2, -0.38), lam("bsmtFrame", { color: "#2a2430" }));
    boxMesh(LB, P(2.9, 0, -1.32), P(3.0, 2.2, -1.25), lam("bsmtFrame", { color: "#2a2430" })); boxMesh(LB, P(2.9, 0, -0.45), P(3.0, 2.2, -0.38), lam("bsmtFrame", { color: "#2a2430" }));
    const sign = basic(new THREE.Color(1, 1, 1)); sign.map = ctex("f13bsmt", 512, 160, (g) => {
      g.fillStyle = "#1d2a22"; g.fillRect(0, 0, 512, 160); g.strokeStyle = "#e9e4d6"; g.lineWidth = 8; g.strokeRect(10, 10, 492, 140);
      g.fillStyle = "#e9e4d6"; g.font = "bold 74px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("BASEMENT \u2193", 256, 84);
    });
    const sm = plane(LB, P(2.97, 2.42, -0.85), 0.62, 0.19, "x-", sign); sm.layers.set(NOINK);
    // ---- the hallway (z 0 .. -HALL_LEN) ----
    const Hh = this.hall, Wd = 1.3, Ht = 2.7;
    boxMesh(Hh, P(-Wd, -0.2, -HALL_LEN), P(Wd, 0, -0.1), lam("carpet", { map: carpet() }), 1.6);
    boxMesh(Hh, P(-Wd - 0.2, Ht, -HALL_LEN), P(Wd + 0.2, Ht + 0.15, -0.1), lam("hallC", { color: "#5c5640" }));
    { const pe = lam("paperEnd", { map: wallpaper() }), L = HALL_LEN; // the end wall: door 1211 (Mrs. Okafor's number, on the wrong floor)
      boxMesh(Hh, P(-Wd - 0.2, 0, -L - 0.2), P(-0.5, Ht, -L), pe, 2.0); boxMesh(Hh, P(0.5, 0, -L - 0.2), P(Wd + 0.2, Ht, -L), pe, 2.0); boxMesh(Hh, P(-0.5, 2.1, -L - 0.2), P(0.5, Ht, -L), pe, 2.0);
      const dg = new THREE.BoxGeometry(0.98, 2.08, 0.04); dg.translate(0.49, 1.04, 0);
      this.d1211 = new THREE.Mesh(dg, lam("door", { map: doorWood() })); this.d1211.castShadow = true; this.d1211.position.set(...P(-0.5, 0, -L - 0.1)); Hh.add(this.d1211);
      const fr = lam("dframe", { color: "#3a2418" });
      boxMesh(Hh, P(-0.56, 0, -L - 0.02), P(-0.48, 2.16, -L + 0.03), fr); boxMesh(Hh, P(0.48, 0, -L - 0.02), P(0.56, 2.16, -L + 0.03), fr); boxMesh(Hh, P(-0.56, 2.1, -L - 0.02), P(0.56, 2.18, -L + 0.03), fr);
      plane(Hh, P(0.8, 1.6, -L + 0.035), 0.26, 0.13, "z+", lam("plq1211", { map: plaque(1211) }));
      const warm = (k: number) => basic(hdr("#ffb468", k), { map: roomPaper() });
      plane(Hh, P(0, 1.2, -L - 3.2), 2.6, 2.4, "z+", warm(1.25)); plane(Hh, P(-1.3, 1.2, -L - 1.7), 3.0, 2.4, "x+", warm(0.8)); plane(Hh, P(1.3, 1.2, -L - 1.7), 3.0, 2.4, "x-", warm(0.8));
      plane(Hh, P(0, 0.001, -L - 1.7), 2.6, 3.0, "y+", basic(hdr("#8a5a3a", 0.9))); plane(Hh, P(0, 2.4, -L - 1.7), 2.6, 3.0, "y-", basic(hdr("#6a4a30", 0.6)));
      this.pool1211 = new THREE.MeshBasicMaterial({ map: poolTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 });
      const pm = plane(Hh, P(0, 0.014, -L + 1.2), 1.8, 2.6, "y+", this.pool1211); pm.layers.set(NOINK);
    }
    // the door with his name on it (left wall, opposite the stair door), a line of warm light under it
    plane(Hh, P(-Wd + 0.006, 1.04, -1.6), 0.95, 2.08, "x+", lam("door", { map: doorWood() }));
    { const fr = lam("dframe", { color: "#3a2418" });
      boxMesh(Hh, P(-Wd - 0.02, 0, -1.13), P(-Wd + 0.03, 2.15, -1.03), fr); boxMesh(Hh, P(-Wd - 0.02, 0, -2.17), P(-Wd + 0.03, 2.15, -2.07), fr); boxMesh(Hh, P(-Wd - 0.02, 2.08, -2.17), P(-Wd + 0.03, 2.16, -1.03), fr); }
    const np = plane(Hh, P(-Wd + 0.012, 1.58, -1.6), 0.44, 0.11, "x+", basic(new THREE.Color(1, 1, 1), { map: nameplate() })); np.layers.set(NOINK);
    const ul = plane(Hh, P(-Wd + 0.012, 0.018, -1.6), 0.9, 0.03, "x+", basic(hdr("#ffc070", 2.4))); ul.layers.set(NOINK);
    // the stair door on the hall side, hinged at z -1.1, swings into the hall; the stairwell behind it is dark now
    { const dg = new THREE.BoxGeometry(0.04, 2.08, 0.98); dg.translate(0, 1.04, -0.49);
      this.hallStair = new THREE.Mesh(dg, lam("stairsDoorH", { map: stairsDoor() })); this.hallStair.castShadow = true; this.hallStair.position.set(...P(Wd + 0.1, 0, -1.1)); Hh.add(this.hallStair);
      const bk = plane(Hh, P(Wd + 0.35, 1.05, -1.6), 1.0, 2.1, "x-", basic("#030305")); bk.layers.set(NOINK); }
    // missing posters taped by the elevator: the faces in the rooms
    POSTERS.forEach(([nm, w], i) => { const pp = plane(Hh, P(i < 2 ? -Wd + 0.008 : Wd - 0.008, 1.55 + (i % 2) * 0.05, -0.5 - (i % 2) * 0.42), 0.3, 0.45, i < 2 ? "x+" : "x-", basic(new THREE.Color(0.9, 0.9, 0.9), { map: posterOf(nm, CAST[w][0]) })); pp.rotation.z += (i % 2 ? 0.04 : -0.03); });
    const paper = lam("paper", { map: wallpaper() });
    const DOORS = [-3.2, -7.4, -11.6, -15.8, -20.0];
    const voidM = basic("#05030a");
    const wood = lam("door", { map: doorWood() });
    for (const side of [-1, 1]) {
      const xw0 = side > 0 ? Wd : -Wd - 0.2, xw1 = side > 0 ? Wd + 0.2 : -Wd;
      let z = -0.1, n = 0;
      for (const dz0 of DOORS) {
        const dz = dz0 + (side > 0 ? -1.0 : 0); // staggered
        if (side > 0 && n === 0) { // part 7: the stair door he comes through, at z -1.1 .. -2.1
          boxMesh(Hh, P(xw0, 0, -1.1), P(xw1, Ht, z), paper, 2.0); boxMesh(Hh, P(xw0, 0, dz + 0.5), P(xw1, Ht, -2.1), paper, 2.0); boxMesh(Hh, P(xw0, 2.1, -2.1), P(xw1, Ht, -1.1), paper, 2.0);
        } else boxMesh(Hh, P(xw0, 0, dz + 0.5), P(xw1, Ht, z), paper, 2.0);          // wall up to the door
        boxMesh(Hh, P(xw0, 2.1, dz - 0.5), P(xw1, Ht, dz + 0.5), paper, 2.0); // lintel
        // the open doorway: pitch-black room beyond, door swung inward
        const xr0 = side > 0 ? Wd + 0.2 : -Wd - 2.4, xr1 = side > 0 ? Wd + 2.4 : -Wd - 0.2;
        void xr0; void xr1; void voidM; this.room(Hh, side, dz, n);
        const dg = new THREE.BoxGeometry(0.04, 2.08, 0.98); dg.translate(0, 1.04, 0.49);
        const door = new THREE.Mesh(dg, wood); door.castShadow = true; door.receiveShadow = true;
        door.position.set(...P(side > 0 ? Wd + 0.2 : -Wd - 0.2, 0, dz - 0.5)); door.rotation.y = side * -1.35; // swung into the dark room
        Hh.add(door);
        const fr = lam("dframe", { color: "#3a2418" });
        boxMesh(Hh, P(side > 0 ? Wd - 0.03 : -Wd - 0.02, 0, dz + 0.45), P(side > 0 ? Wd + 0.02 : -Wd + 0.03, 2.15, dz + 0.55), fr);
        boxMesh(Hh, P(side > 0 ? Wd - 0.03 : -Wd - 0.02, 0, dz - 0.55), P(side > 0 ? Wd + 0.02 : -Wd + 0.03, 2.15, dz - 0.45), fr);
        boxMesh(Hh, P(side > 0 ? Wd - 0.03 : -Wd - 0.02, 2.1, dz - 0.55), P(side > 0 ? Wd + 0.02 : -Wd + 0.03, 2.18, dz + 0.55), fr);
        const pq = lam("plq" + side + n, { map: plaque(1301 + n * 2 + (side > 0 ? 1 : 0)) });
        plane(Hh, P(side > 0 ? Wd - 0.035 : -Wd + 0.035, 1.6, dz + 0.78), 0.26, 0.13, side > 0 ? "x-" : "x+", pq);
        z = dz - 0.5; n++;
      }
      boxMesh(Hh, P(xw0, 0, -HALL_LEN), P(xw1, Ht, z), paper, 2.0);
    }
    // ceiling lights every 3 m; the one above her flickers on its own
    for (let z = -1.6; z > -HALL_LEN; z -= 3) {
      const m = basic(hdr("#f4f2b8", 2.1)); this.hallLights.push(m);
      if (Math.abs(z - (OKAFOR_Z + 0.4)) < 1.5) this.herLight = m;
      const p = plane(Hh, P(0, Ht - 0.01, z), 0.7, 0.35, "y-", m); p.layers.set(NOINK);
    }
    if (!this.herLight) this.herLight = this.hallLights[this.hallLights.length - 1];
    // outer elevator frame on the hall side
    boxMesh(Hh, P(-0.75, 0, -0.16), P(-0.56, 2.3, -0.08), st); boxMesh(Hh, P(0.56, 0, -0.16), P(0.75, 2.3, -0.08), st); boxMesh(Hh, P(-0.75, 2.15, -0.16), P(0.75, 2.32, -0.08), st);
    boxMesh(Hh, P(-Wd - 0.2, 0, -0.12), P(-0.75, Ht, -0.05), paper, 2.0); boxMesh(Hh, P(0.75, 0, -0.12), P(Wd + 0.2, Ht, -0.05), paper, 2.0); boxMesh(Hh, P(-0.75, 2.32, -0.12), P(0.75, Ht, -0.05), paper, 2.0);
  }

  /** a floor-13 room behind an open door: lamp-lit, a chair, a clock stopped at 2:00 */
  private room(G: THREE.Group, s: number, dz: number, n: number) {
    const P = (x: number, y: number, z: number): V3 => [HALL[0] + x, HALL[1] + y, HALL[2] + z];
    const xb = s * 3.7, xm = s * 2.6, k = n > 3 ? 0.25 : 1;
    const wm = basic(hdr("#d0a878", 0.55 * k), { map: roomPaper() });
    plane(G, P(xb, 1.2, dz), 3.2, 2.4, s > 0 ? "x-" : "x+", wm);
    plane(G, P(xm, 1.2, dz + 1.6), 2.2, 2.4, "z-", wm); plane(G, P(xm, 1.2, dz - 1.6), 2.2, 2.4, "z+", wm);
    plane(G, P(xm, 0.001, dz), 2.2, 3.2, "y+", basic(hdr("#5a3a2a", 0.7 * k))); plane(G, P(xm, 2.4, dz), 2.2, 3.2, "y-", basic(hdr("#3a2a22", 0.5 * k)));
    if (n > 3) return;
    const ck = plane(G, P(xb - s * 0.012, 1.9, dz + 0.15), 0.4, 0.4, s > 0 ? "x-" : "x+", new THREE.MeshBasicMaterial({ map: clockTex(), transparent: true, color: hdr("#ffffff", 0.95) })); ck.layers.set(NOINK);
    const tb = s * 3.35; // side table + lamp in the far corner
    boxMesh(G, P(tb - 0.2, 0, dz - 1.45), P(tb + 0.2, 0.62, dz - 1.05), basic(hdr("#4a3020", 0.8)));
    const sh = cyl(G, P(tb, 0.86, dz - 1.25), 0.14, 0.24, basic(hdr("#ffd59a", 2.2)), 14); sh.castShadow = false;
    const cx = s * 2.75; // the chair (they sit facing the door)
    const cm = basic(hdr("#3c2618", 0.9));
    boxMesh(G, P(cx - 0.25, 0.4, dz - 0.15), P(cx + 0.25, 0.48, dz + 0.35), cm); boxMesh(G, P(cx + s * 0.2 - 0.03, 0.48, dz - 0.15), P(cx + s * 0.2 + 0.03, 1.05, dz + 0.35), cm);
    for (const [ax, az] of [[-0.21, -0.11], [0.21, -0.11], [-0.21, 0.31], [0.21, 0.31]]) boxMesh(G, P(cx + ax - 0.025, 0, dz + az - 0.025), P(cx + ax + 0.025, 0.4, dz + az + 0.025), cm);
  }

  // ---------------- part 7: the stairwell (floors 9..13, switchback flights, the door above 12) ----------------
  private buildStair() {
    const G = this.stair, P = (x: number, y: number, z: number): V3 => [STAIR[0] + x, STAIR[1] + y, STAIR[2] + z];
    const conc = lam("stairConc", { map: tiles("f13stairstep", "#8a8a86", "#7e7e7a", 4) });
    const wall = lam("stairWall", { map: stairWall() }), nose = lam("stairNose", { color: "#c8a83a" }), rail = lam("stairRail", { color: "#2c3a32" });
    const slant = (x: number, y0: number, z0: number, y1: number, z1: number) => {
      const L = Math.hypot(y1 - y0, z1 - z0), m = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, L), rail);
      m.position.set(...P(x, (y0 + y1) / 2, (z0 + z1) / 2)); m.rotation.x = Math.atan2(-(y1 - y0), z1 - z0); m.castShadow = true; G.add(m);
    };
    for (let n = 9; n <= 13; n++) {
      const y = stairY(n);
      boxMesh(G, P(-1.5, y - 0.2, 0), P(1.5, y, 1.5), conc, 1.5);
      // the floor door + light on the back wall (z = 1.5)
      if (n < 13) {
        plane(G, P(-0.8, 1.04 + y, 1.49), 0.95, 2.08, "z-", lam("flDoor", { map: floorDoor() }));
        const fnm = plane(G, P(0.75, y + 1.65, 1.49), 0.95, 0.95, "z-", basic(new THREE.Color(0.95, 0.95, 0.95), { map: floorNum(13) })); fnm.layers.set(NOINK);
      } else {
        plane(G, P(-0.2, 1.04 + y, 1.49), 0.95, 2.08, "z-", basic(new THREE.Color(1, 1, 1), { map: door13() }));
        boxMesh(G, P(-0.73, y, 1.45), P(-0.67, y + 2.16, 1.5), rail); boxMesh(G, P(0.27, y, 1.45), P(0.33, y + 2.16, 1.5), rail); boxMesh(G, P(-0.73, y + 2.1, 1.45), P(0.33, y + 2.16, 1.5), rail);
      }
      // part 8 detail: a riser pipe pair in the corner, a red fire-hose cabinet, a glowing EXIT sign, a fuse box, scuffs
      cyl(G, P(1.38, y + 1.5, 1.38), 0.05, 3.2, lam("pipeR", { color: "#8a2a24" }), 10); cyl(G, P(1.24, y + 1.5, 1.4), 0.035, 3.2, lam("pipeG", { color: "#5f6a5c" }), 10);
      boxMesh(G, P(-1.49, y + 0.9, 0.35), P(-1.36, y + 1.6, 1.05), lam("hoseBox", { color: "#b3261e" }));
      boxMesh(G, P(-1.36, y + 0.98, 0.42), P(-1.34, y + 1.52, 0.98), lam("hoseGlass", { color: "#e9d9c4" }));
      boxMesh(G, P(1.36, y + 1.2, 0.2), P(1.49, y + 1.75, 0.62), lam("fuse", { color: "#7c8478" }));
      const ex = plane(G, P(-0.25, y + 2.45, 1.48), 0.42, 0.15, "z-", basic(hdr("#3dff8a", 1.8), { map: exitTex() })); ex.layers.set(NOINK);
      const spool = () => new THREE.MeshBasicMaterial({ map: poolTex(), color: new THREE.Color("#bfffe0"), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
      const lm = basic(hdr("#dff4e6", 2.2)), lpo = spool(); this.stairLights.push({ n, mid: false, m: lm, pool: lpo });
      plane(G, P(0, y + 0.012, 0.8), 3.0, 1.5, "y+", lpo).layers.set(NOINK);
      const lp = plane(G, P(0.1, y + 2.6, 1.48), 0.55, 0.16, "z-", lm); lp.layers.set(NOINK);
      if (n === 10) { // part 8: the doorman's door glows
        this.glow10 = new THREE.MeshBasicMaterial({ color: hdr("#ffd9a0", 1.6), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
        plane(G, P(-0.8, 1.04 + y, 1.46), 1.05, 2.15, "z-", this.glow10).layers.set(NOINK);
        this.glowPool10 = new THREE.MeshBasicMaterial({ map: poolTex(), color: new THREE.Color("#ffd29a"), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
        plane(G, P(-0.8, y + 0.015, 0.6), 2.2, 1.8, "y+", this.glowPool10).layers.set(NOINK);
      }
      if (n === 13) break;
      for (let i = 0; i < 10; i++) {
        boxMesh(G, P(-1.5, y - 0.25 + 0.16 * i, -0.4 * (i + 1)), P(-0.35, y + 0.16 * (i + 1), -0.4 * i), conc, 1.5);
        boxMesh(G, P(-1.5, y + 0.16 * (i + 1) - 0.02, -0.4 * i - 0.05), P(-0.35, y + 0.16 * (i + 1) + 0.005, -0.4 * i), nose);
        const yb = y + 1.6;
        boxMesh(G, P(0.35, yb - 0.25 + 0.16 * i, -4.0 + 0.4 * i), P(1.5, yb + 0.16 * (i + 1), -4.0 + 0.4 * (i + 1)), conc, 1.5);
        boxMesh(G, P(0.35, yb + 0.16 * (i + 1) - 0.02, -4.0 + 0.4 * i), P(1.5, yb + 0.16 * (i + 1) + 0.005, -4.0 + 0.4 * i + 0.05), nose);
      }
      boxMesh(G, P(-1.5, y + 1.4, -5.5), P(1.5, y + 1.6, -4.0), conc, 1.5);
      slant(-0.38, y + 0.95, 0.2, y + 2.55, -4.0); slant(0.38, y + 2.55, -4.0, y + 4.15, 0.2);
      for (let k = 0; k < 5; k++) { const z = -0.4 - 0.8 * k, ys = y + 0.16 * Math.ceil(-z / 0.4); boxMesh(G, P(-0.4, ys, z - 0.02), P(-0.35, ys + 0.95, z + 0.02), rail); }
      for (let k = 0; k < 5; k++) { const z = -3.6 + 0.8 * k, ys = y + 1.6 + 0.16 * Math.ceil((z + 4.0) / 0.4); boxMesh(G, P(0.35, ys, z - 0.02), P(0.4, ys + 0.95, z + 0.02), rail); }
      const mm = basic(hdr("#dff4e6", 2.2)), mpo = spool(); this.stairLights.push({ n, mid: true, m: mm, pool: mpo });
      plane(G, P(0, y + 1.612, -4.75), 3.0, 1.5, "y+", mpo).layers.set(NOINK);
      const mp = plane(G, P(0, y + 1.6 + 2.2, -5.49), 0.55, 0.16, "z+", mm); mp.layers.set(NOINK);
    }
    const top = stairY(13) + 3.0;
    boxMesh(G, P(-1.7, -2.0, -5.7), P(-1.5, top, 1.7), wall, 1.6); boxMesh(G, P(1.5, -2.0, -5.7), P(1.7, top, 1.7), wall, 1.6);
    boxMesh(G, P(-1.7, -2.0, 1.5), P(1.7, top, 1.7), wall, 1.6); boxMesh(G, P(-1.7, -2.0, -5.7), P(1.7, top, -5.5), wall, 1.6);
    boxMesh(G, P(-1.7, top, -5.7), P(1.7, top + 0.2, 1.7), conc); boxMesh(G, P(-1.7, -2.2, -5.7), P(1.7, -2.0, 1.7), conc);
  }


  // ---------------- THE 3AM CALL: a teen bedroom at night (ROOM origin; bed against the back wall z = -3, door on the left wall) ----------------
  private roomG = new THREE.Group(); private roomD!: THREE.Group; private fairy: THREE.Sprite[] = []; private clockM!: THREE.MeshBasicMaterial; private phoneGlow!: THREE.Sprite; private tent!: THREE.Group; private ledM!: THREE.MeshBasicMaterial; private landM!: THREE.MeshBasicMaterial;
  private rainM!: THREE.MeshBasicMaterial; private slipHome!: THREE.Group; private slipThem!: THREE.Group; private beyond!: THREE.Sprite; private disk!: THREE.Mesh; private ring!: THREE.Sprite; private tether!: THREE.Mesh; private torch!: THREE.Sprite; private hole!: THREE.Sprite;
  private buildRoom() {
    const G = this.roomG, O = ROOM, P = (x: number, y: number, z: number): V3 => [O[0] + x, O[1] + y, O[2] + z]; this.root.add(G);
    const H = 2.6, nk = (m: THREE.Object3D) => m.layers.set(NOINK);
    const wall = lam("rwall", { map: roomWall() }), floor = lam("rfloor", { map: callFloor() }), ceil = lam("rceil", { color: "#3a3f5c" }), wood = lam("rwood", { color: "#4a3428" }), white = lam("rwhite", { color: "#e8e4ee" });
    boxMesh(G, P(-2, -0.1, -3), P(2, 0, 1.6), floor, 1.2); boxMesh(G, P(-2.1, H, -3.1), P(2.1, H + 0.1, 1.7), ceil);
    boxMesh(G, P(-2.1, 0, -3.1), P(-1.67, H, -3), wall, 1.6); boxMesh(G, P(-0.82, 0, -3.1), P(2.1, H, -3), wall, 1.6); boxMesh(G, P(-1.67, 2.08, -3.1), P(-0.82, H, -3), wall, 1.6); boxMesh(G, P(2, 0, -3), P(2.1, H, 1.6), wall, 1.6); boxMesh(G, P(-2.1, 0, 1.6), P(2.1, H, 1.7), wall, 1.6);
    boxMesh(G, P(-2.1, 0, -3), P(-2, H, 1.6), wall, 1.6);
    for (const [a, b] of [[P(-0.77, 0, -2.99), P(2, 0.1, -2.97)], [P(1.97, 0, -3), P(1.99, 0.1, 1.6)], [P(-1.99, 0, -3), P(-1.97, 0.1, 1.6)]] as [V3, V3][]) boxMesh(G, a, b, white);
    // the bed: frame, mattress, patterned duvet, pillow, headboard
    boxMesh(G, P(-0.6, 0.08, -3), P(0.9, 0.36, -1.0), wood); for (const [x, z] of [[-0.56, -1.04], [0.86, -1.04]]) boxMesh(G, P(x - 0.04, 0, z - 0.04), P(x + 0.04, 0.1, z + 0.04), wood);
    boxMesh(G, P(-0.58, 0.36, -2.98), P(0.88, 0.52, -1.02), white); boxMesh(G, P(-0.62, 0.5, -2.3), P(0.92, 0.64, -0.97), lam("rduvet", { map: duvetTex() }));
    boxMesh(G, P(-0.62, 0.2, -2.3), P(-0.6, 0.6, -0.97), lam("rduvet", { map: duvetTex() })); boxMesh(G, P(0.9, 0.2, -2.3), P(0.92, 0.6, -0.97), lam("rduvet", { map: duvetTex() }));
    boxMesh(G, P(-0.45, 0.52, -2.95), P(0.75, 0.7, -2.5), white); boxMesh(G, P(-0.62, 0, -3), P(0.92, 1.1, -2.94), wood); boxMesh(G, P(-0.62, 1.1, -3), P(0.92, 1.16, -2.9), wood);
    boxMesh(G, P(-0.4, 0.62, -2.0), P(0.3, 0.66, -1.5), lam("rplush", { color: "#c86a8a" })); // a folded hoodie on the duvet
    // the tent: the duvet pulled over his head (shown only in the hiding shots)
    this.tent = new THREE.Group(); G.add(this.tent); const dv = lam("rduvet", { map: duvetTex() });
    boxMesh(this.tent, P(-0.35, 1.1, -2.85), P(0.65, 1.17, -1.85), dv); boxMesh(this.tent, P(-0.38, 0.5, -2.85), P(-0.33, 1.15, -1.85), dv); boxMesh(this.tent, P(0.63, 0.5, -2.85), P(0.68, 1.15, -1.85), dv); boxMesh(this.tent, P(-0.38, 0.5, -2.9), P(0.68, 1.15, -2.85), dv);
    // nightstand + the red clock + a lamp (off)
    boxMesh(G, P(1.0, 0, -2.95), P(1.5, 0.55, -2.5), wood); boxMesh(G, P(1.02, 0.3, -2.501), P(1.48, 0.32, -2.49), lam("rknob", { color: "#2a1e18" }));
    boxMesh(G, P(1.08, 0.55, -2.8), P(1.36, 0.68, -2.66), lam("rclockb", { color: "#141418" }));
    this.clockM = basic(hdr("#ffffff", 1.6), { map: rClockTex("3:00") }); nk(plane(G, P(1.22, 0.615, -2.659), 0.25, 0.1, "z+", this.clockM));
    cyl(G, P(1.4, 0.6, -2.85), 0.06, 0.1, lam("rlampb", { color: "#d8d2c8" })); cyl(G, P(1.4, 0.78, -2.85), 0.1, 0.16, lam("rlamps", { color: "#efe6d0" }));
    // bookshelf in the corner
    boxMesh(G, P(1.55, 0, -2.98), P(1.98, 1.7, -2.6), wood);
    for (let r = 0; r < 4; r++) for (let i = 0, x = 1.58; i < 9 && x < 1.94; i++) { const w = 0.025 + ((i * 7 + r * 3) % 5) * 0.008, h = 0.22 + ((i * 5 + r) % 4) * 0.04; boxMesh(G, P(x, 0.06 + r * 0.42, -2.62 - 0.02), P(x + w, 0.06 + r * 0.42 + h, -2.59), lam("rbook" + ((i + r) % 6), { color: ["#c0392b", "#2e86de", "#f1c40f", "#27ae60", "#8e44ad", "#e67e22"][(i + r) % 6] })); x += w + 0.004; }
    // the window (right wall): blinds, moon, a tree; cold stripes of moonlight across the floor and the bed
    nk(plane(G, P(1.995, 1.5, -1.6), 1.25, 1.15, "x-", basic(hdr("#ffffff", 1.25), { map: blindTex() })));
    boxMesh(G, P(1.94, 0.88, -2.28), P(2.0, 0.93, -0.92), white);
    const stripe = (c: V3, w: number, h: number, face: "y+" | "x-", op: number) => nk(plane(G, c, w, h, face, new THREE.MeshBasicMaterial({ map: stripeTex(), color: new THREE.Color("#8fb4ff"), transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending })));
    stripe(P(1.05, 0.012, -1.0), 1.6, 1.3, "y+", 0.4); stripe(P(0.35, 0.646, -1.7), 1.2, 1.0, "y+", 0.5);
    // the desk (left wall): monitor on standby, keyboard RGB, chair with a jacket, posters, clothes on the floor
    boxMesh(G, P(-2, 0.72, -0.95), P(-1.4, 0.76, 0.3), wood); for (const z of [-0.9, 0.25]) boxMesh(G, P(-1.46, 0, z - 0.03), P(-1.42, 0.72, z + 0.03), wood);
    boxMesh(G, P(-1.92, 0.76, -0.6), P(-1.86, 1.2, 0.0), lam("rmon", { color: "#111116" })); nk(plane(G, P(-1.858, 0.99, -0.3), 0.54, 0.38, "x+", basic(hdr("#ffffff", 1.0), { map: screenTex() })));
    nk(plane(G, P(-1.6, 0.765, -0.3), 0.16, 0.45, "y+", basic(hdr("#ffffff", 1.2), { map: kbTex() })));
    boxMesh(G, P(-1.35, 0.42, -0.6), P(-0.95, 0.48, -0.1), lam("rchair", { color: "#24242c" })); boxMesh(G, P(-1.0, 0.48, -0.6), P(-0.94, 1.1, -0.1), lam("rchair", { color: "#24242c" })); cyl(G, P(-1.15, 0.22, -0.35), 0.03, 0.42, lam("rchair", { color: "#24242c" }));
    boxMesh(G, P(-1.02, 0.6, -0.57), P(-0.9, 1.08, -0.13), lam("rjacket", { color: "#c9503c" }));
    plane(G, P(-1.995, 1.75, -0.3), 0.6, 0.85, "x+", lam("rpos1", { map: posterTex(0) })); plane(G, P(1.25, 1.6, -2.995), 0.42, 0.6, "z+", lam("rpos2", { map: posterTex(1) })); plane(G, P(-1.995, 1.65, -1.2), 0.4, 0.55, "x+", lam("rpos3", { map: posterTex(2) }));
    for (let i = 0; i < 5; i++) boxMesh(G, P(-1.3 + i * 0.09, 0, -0.55 + (i % 2) * 0.1), P(-1.1 + i * 0.09, 0.06 + (i % 3) * 0.025, -0.35 + (i % 2) * 0.1), lam("rcl" + (i % 3), { color: ["#3e6fa8", "#d8c86a", "#2e3350"][i % 3] }));
    nk(plane(G, P(0.15, 0.006, -0.25), 1.6, 1.6, "y+", new THREE.MeshBasicMaterial({ map: rugTex(), transparent: true, depthWrite: false, color: new THREE.Color(0.55, 0.55, 0.65) })));
    // a magenta LED strip along the top of the walls, glow-in-the-dark stars on the ceiling, fairy lights over the bed
    this.ledM = basic(hdr("#c04cff", 0.25)); nk(boxMesh(G, P(-1.99, H - 0.06, -2.99), P(1.99, H - 0.03, -2.97), this.ledM)); nk(boxMesh(G, P(-1.99, H - 0.06, -2.99), P(-1.97, H - 0.03, 0.5), this.ledM));
    nk(plane(G, P(0, H - 0.25, -2.94), 4, 0.5, "z+", new THREE.MeshBasicMaterial({ map: poolTex(), color: new THREE.Color("#a040ff"), transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending })));
    // the door (back wall, left of the bed; hinge at x = -0.82, opens out onto the landing) and the dark landing + stair top behind it
    const df = lam("rframe", { color: "#e8e4ee" }); boxMesh(G, P(-1.72, 0, -2.99), P(-1.67, 2.12, -2.94), df); boxMesh(G, P(-0.82, 0, -2.99), P(-0.77, 2.12, -2.94), df); boxMesh(G, P(-1.72, 2.07, -2.99), P(-0.77, 2.12, -2.94), df);
    this.roomD = new THREE.Group(); this.roomD.position.set(...P(-0.82, 0, -3.05)); G.add(this.roomD);
    boxMesh(this.roomD, [-0.85, 0.085, -0.02], [0, 2.06, 0.02], lam("rdoor", { map: callDoor(true) })); boxMesh(this.roomD, [-0.78, 0.98, 0.02], [-0.68, 1.02, 0.07], lam("rhandle", { color: "#b8a878" }));
    const dk = lam("rland", { color: "#2a2633" }), lf = lam("rlandf", { color: "#3a3440" });
    boxMesh(G, P(-2.6, -0.1, -4.0), P(0.4, 0, -3.1), lf); boxMesh(G, P(-2.6, -0.1, -5.2), P(-1.6, 0, -4.0), lf); boxMesh(G, P(-0.9, -0.1, -5.2), P(0.4, 0, -4.0), lf);
    for (let i = 1; i < 8; i++) boxMesh(G, P(-1.6, -0.19 * i - 0.1, -4.0 - i * 0.22), P(-0.9, -0.19 * i, -4.22 - i * 0.22), lf);
    boxMesh(G, P(-2.7, 0, -5.3), P(-2.6, H, -3.1), dk); boxMesh(G, P(0.4, 0, -5.3), P(0.5, H, -3.1), dk); boxMesh(G, P(-2.7, -1.8, -5.3), P(0.5, H, -5.2), dk); boxMesh(G, P(-2.7, H, -5.3), P(0.5, H + 0.1, -3.1), dk);
    for (const x of [-1.66, -0.86]) { for (let i = 0; i < 7; i++) boxMesh(G, P(x - 0.015, 0, -4.05 - i * 0.17), P(x + 0.015, 0.95, -4.02 - i * 0.17), wood); boxMesh(G, P(x - 0.035, 0.95, -5.15), P(x + 0.035, 1.0, -4.0), wood); }
    this.landM = new THREE.MeshBasicMaterial({ map: poolTex(), color: new THREE.Color("#ff9a4a"), transparent: true, opacity: 0.45, depthWrite: false, blending: THREE.AdditiveBlending });
    nk(plane(G, P(-0.2, 0.012, -4.4), 1.8, 1.8, "y+", this.landM)); nk(boxMesh(G, P(0.1, 0.25, -5.19), P(0.18, 0.33, -5.17), basic(hdr("#ffb070", 2.5)))); // the night-light plug
    nk(plane(G, P(-0.2, 0.5, -5.18), 1.4, 1.0, "z+", new THREE.MeshBasicMaterial({ map: poolTex(), color: new THREE.Color("#ff8a3a"), transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending })));
    this.phoneGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: poolTex(), color: hdr("#bcd4ff", 1.2), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); nk(this.phoneGlow); G.add(this.phoneGlow);
    // vm1: rain running down the window, the landing lamp spill under the door, my slippers by the bed, the double's slippers, the phone ringing beyond the door
    this.rainM = new THREE.MeshBasicMaterial({ map: rainTex(), color: new THREE.Color("#cfe0ff"), transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending }); this.rainM.map!.wrapS = this.rainM.map!.wrapT = THREE.RepeatWrapping;
    nk(plane(G, P(1.985, 1.5, -1.6), 1.25, 1.15, "x-", this.rainM));
    nk(plane(G, P(-1.245, 0.013, -3.35), 1.0, 0.75, "y+", new THREE.MeshBasicMaterial({ map: poolTex(), color: new THREE.Color("#ffb070"), transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending })));
    nk(plane(G, P(-1.245, 0.011, -2.85), 0.95, 0.35, "y+", new THREE.MeshBasicMaterial({ map: poolTex(), color: new THREE.Color("#ff9a4a"), transparent: true, opacity: 0.45, depthWrite: false, blending: THREE.AdditiveBlending })));
    const slip = lam("vslip", { color: "#8fa6cf" }), sole = lam("vsole", { color: "#3a3440" });
    const pair = (g: THREE.Group, x: number, z: number, rot: number) => { const q = new THREE.Group(); q.position.set(...P(x, 0, z)); q.rotation.y = rot; g.add(q);
      for (const dx of [-0.07, 0.07]) { boxMesh(q, [dx - 0.045, 0, -0.13], [dx + 0.045, 0.025, 0.13], sole); boxMesh(q, [dx - 0.05, 0.025, -0.12], [dx + 0.05, 0.075, 0.12], slip); boxMesh(q, [dx - 0.05, 0.075, 0.0], [dx + 0.05, 0.1, 0.12], slip); } return q; };
    this.slipHome = pair(G, 1.03, -0.72, 0.25); this.slipThem = pair(G, -1.42, -3.4, Math.PI);
    this.beyond = new THREE.Sprite(new THREE.SpriteMaterial({ map: poolTex(), color: hdr("#9cc4ff", 2.0), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); this.beyond.position.set(...P(-1.3, 0.12, -3.3)); this.beyond.scale.set(1.0, 0.35, 1); nk(this.beyond); G.add(this.beyond);
  }

  // ---------------- THE CALL: the flat (front door z = 0, hallway to z = -5.5, his bedroom behind) ----------------
  private buildFlat() {
    const G = this.flatG, O = FLAT, P = (x: number, y: number, z: number): V3 => [O[0] + x, O[1] + y, O[2] + z];
    const wall = lam("callwall", { map: callWall() }), floor = lam("callfloor", { map: callFloor() }), ceil = lam("callceil", { color: "#e2dccb" });
    const skirt = lam("callskirt", { color: "#f1ece2" }), dark = lam("calldark", { color: "#2a2633" }), frameM = lam("callframe", { color: "#f1ece2" });
    const W = 0.8, H2 = 2.5;
    boxMesh(G, P(-W, -0.1, -5.6), P(W, 0, 0.1), floor, 1.2); boxMesh(G, P(-W, H2, -5.6), P(W, H2 + 0.1, 0.1), ceil);
    // side walls (left wall has the kitchen doorway z -2.5..-1.6)
    boxMesh(G, P(W, 0, -5.6), P(W + 0.1, H2, 0.1), wall, 1.5);
    boxMesh(G, P(-W - 0.1, 0, -5.6), P(-W, H2, -2.5), wall, 1.5); boxMesh(G, P(-W - 0.1, 0, -1.6), P(-W, H2, 0.1), wall, 1.5); boxMesh(G, P(-W - 0.1, 2.08, -2.5), P(-W, H2, -1.6), wall, 1.5);
    for (const x of [W - 0.012, -W + 0.012]) boxMesh(G, P(Math.min(x, x + (x > 0 ? 0 : 0.012)) - 0.006, 0, -5.5), P(Math.max(x, x) + 0.006, 0.12, 0), skirt);
    // the kitchen: warm light through the doorway
    boxMesh(G, P(-2.9, -0.1, -3.6), P(-W - 0.1, 0, -0.6), floor, 1.2); boxMesh(G, P(-2.9, 0, -3.7), P(-2.8, H2, -0.5), wall, 1.5);
    boxMesh(G, P(-2.9, 0, -3.7), P(-W - 0.1, H2, -3.6), wall, 1.5); boxMesh(G, P(-2.9, 0, -0.6), P(-W - 0.1, H2, -0.5), wall, 1.5);
    boxMesh(G, P(-2.8, 0, -3.5), P(-2.2, 0.9, -1.0), lam("callcab", { color: "#8a9cb0" })); boxMesh(G, P(-2.82, 0.9, -3.5), P(-2.15, 0.95, -1.0), lam("calltop", { color: "#d9d4c8" }));
    this.moonWin = basic(hdr("#ffffff", 0.9), { map: winTex(false, false) }); plane(G, P(-2.79, 1.75, -2.05), 1.4, 0.9, "x+", this.moonWin).layers.set(NOINK); // the window: boarded, then smashed
    for (const y of [] as number[]) { const b = new THREE.Group(); b.position.set(...P(-2.76, y, -2.05)); G.add(b); boxMesh(b, [-0.02, -0.06, -0.8], [0.02, 0.06, 0.8], lam("hideboard", { color: "#5a4632" })); this.boards.push(b); }
    for (let i = 0; i < 22; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: shardTex(i), color: new THREE.Color("#e8f0ff"), transparent: true, opacity: 0, depthWrite: false, rotation: i * 1.3 })); sp.layers.set(NOINK); G.add(sp); this.shards.push(sp); }
    const kp = new THREE.MeshBasicMaterial({ map: poolTex(), color: new THREE.Color("#7f9cff"), transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending });
    plane(G, P(-0.55, 0.012, -2.05), 1.1, 1.2, "y+", kp).layers.set(NOINK);
    // front wall + door (hinge at x = +0.45, opens inward)
    boxMesh(G, P(-W, 0, 0), P(-0.45, H2, 0.1), wall, 1.5); boxMesh(G, P(0.45, 0, 0), P(W, H2, 0.1), wall, 1.5); boxMesh(G, P(-0.45, 2.08, 0), P(0.45, H2, 0.1), wall, 1.5);
    this.frontD = new THREE.Group(); this.frontD.position.set(...P(0.45, 0, 0.05)); G.add(this.frontD);
    boxMesh(this.frontD, [-0.9, 0.01, -0.02], [0, 2.06, 0.02], lam("callfd", { map: callDoor(false) }));
    // part 2: the keyhole (lantern light through it), the handle, the light under the door, dust shaken loose by the hammer
    this.keyM = basic(hdr("#ffd9a0", 1.6)); boxMesh(this.frontD, [-0.79, 0.92, -0.03], [-0.71, 1.1, -0.021], lam("hideplate", { color: "#3a342a" })); plane(this.frontD, [-0.75, 1.03, -0.032], 0.024, 0.024, "z-", this.keyM).layers.set(NOINK); plane(this.frontD, [-0.75, 1.0, -0.032], 0.012, 0.045, "z-", this.keyM).layers.set(NOINK);
    boxMesh(this.frontD, [-0.82, 1.12, -0.08], [-0.68, 1.15, -0.03], lam("hidehandle", { color: "#2a2620" }));
    this.slitM = basic(hdr("#ffd9a0", 1.4)); plane(G, P(0, 0.006, 0.02), 0.9, 0.012, "z-", this.slitM).layers.set(NOINK);
    this.underM = new THREE.MeshBasicMaterial({ map: poolTex(), color: new THREE.Color("#ffc98a"), transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending });
    plane(G, P(0, 0.014, -0.3), 1.0, 0.75, "y+", this.underM).layers.set(NOINK);
    for (let i = 0; i < 14; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: poolTex(), color: new THREE.Color("#c8c0b4"), transparent: true, opacity: 0, depthWrite: false })); sp.layers.set(NOINK); G.add(sp); this.dust.push(sp); }
    // the landing outside (dark, one dim light)
    boxMesh(G, P(-1.6, -0.1, 0.1), P(1.6, 0, 2.8), lam("calllanding", { color: "#5a5466" }), 1.2);
    { const lw = lam("momlandwall", { color: "#8a8478" }); boxMesh(G, P(-1.7, 0, 0.1), P(-1.6, H2, 2.8), lw); boxMesh(G, P(1.6, 0, 0.1), P(1.7, H2, 2.8), lw); boxMesh(G, P(-1.7, 0, 2.8), P(1.7, H2, 2.9), lw);
      cyl(G, P(0, H2 - 0.03, 1.1), 0.13, 0.05, basic(hdr("#ffe2b0", 2.4))).layers.set(NOINK);
      plane(G, P(0, 0.012, 1.0), 2.2, 1.8, "y+", new THREE.MeshBasicMaterial({ map: poolTex(), color: new THREE.Color("#ffd9a0"), transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending })).layers.set(NOINK); }
    boxMesh(G, P(-1.7, 0, 0.1), P(-1.6, H2, 2.8), dark); boxMesh(G, P(1.6, 0, 0.1), P(1.7, H2, 2.8), dark); boxMesh(G, P(-1.7, 0, 2.8), P(1.7, H2, 2.9), dark); boxMesh(G, P(-1.7, H2, 0.1), P(1.7, H2 + 0.1, 2.9), dark);
    plane(G, P(-0.7, 1.62, 0.111), 0.18, 0.1, "z+", basic(new THREE.Color(0.9, 0.9, 0.9), { map: plaque(312) })); // flat number
    // end wall + his bedroom door (hinge at x = -0.42, opens into the room)
    boxMesh(G, P(-W, 0, -5.6), P(-0.42, H2, -5.5), wall, 1.5); boxMesh(G, P(0.42, 0, -5.6), P(W, H2, -5.5), wall, 1.5); boxMesh(G, P(-0.42, 2.06, -5.6), P(0.42, H2, -5.5), wall, 1.5);
    for (const x of [-0.47, 0.42]) boxMesh(G, P(x, 0, -5.49), P(x + 0.05, 2.11, -5.45), frameM);
    boxMesh(G, P(-0.47, 2.06, -5.49), P(0.47, 2.11, -5.45), frameM);
    this.bedD = new THREE.Group(); this.bedD.position.set(...P(-0.42, 0, -5.55)); G.add(this.bedD);
    boxMesh(this.bedD, [0, 0.035, -0.02], [0.84, 2.05, 0.02], lam("callbd", { map: callDoor(true) }));
    // the light under the door + its spill on the hall floor
    this.gapM = basic(hdr("#6f9cff", 2.0)); plane(G, P(0, 0.018, -5.57), 0.84, 0.035, "z+", this.gapM).layers.set(NOINK);
    this.gapPool = new THREE.MeshBasicMaterial({ map: poolTex(), color: new THREE.Color("#5f8cff"), transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending });
    plane(G, P(0, 0.013, -5.25), 1.2, 0.7, "y+", this.gapPool).layers.set(NOINK);
    // his room: dark, a monitor glowing blue
    boxMesh(G, P(-1.7, -0.1, -8.7), P(1.7, 0, -5.6), floor, 1.2); boxMesh(G, P(-1.7, 0, -8.8), P(1.7, H2, -8.7), dark); boxMesh(G, P(-1.8, 0, -8.8), P(-1.7, H2, -5.6), dark); boxMesh(G, P(1.7, 0, -8.8), P(1.8, H2, -5.6), dark); boxMesh(G, P(-1.8, H2, -8.8), P(1.8, H2 + 0.1, -5.6), dark);
    this.tvM = basic(hdr("#7fa8ff", 1.6)); plane(G, P(-0.9, 1.1, -8.68), 0.9, 0.55, "z+", this.tvM).layers.set(NOINK);
    // hallway dressing: ceiling lamp, photos, coats, radiator, mat
    this.flatLamp = basic(hdr("#fff1d0", 2.2)); cyl(G, P(0, H2 - 0.04, -1.2), 0.16, 0.05, this.flatLamp).layers.set(NOINK); cyl(G, P(0, H2 - 0.04, -3.8), 0.16, 0.05, this.flatLamp).layers.set(NOINK);
    for (const [z, n] of [[-1.3, 1], [-2.2, 0], [-3.1, 1]] as [number, number][]) { const ph = plane(G, P(W - 0.011, 1.55, z), 0.3, 0.38, "x-", lam("callph" + n + z, { map: photoTex(n) })); ph.rotation.z = (z * 7) % 2 > 1 ? 0.03 : -0.02; }
    // hiding places: kitchen table, a wardrobe (door hanging open), an old armchair by the front door
    const wood = lam("hidewood", { color: "#5a4030" }), cloth = lam("hidechair", { color: "#6a3a3a" });
    boxMesh(G, P(-2.05, 1.0, -3.45), P(-1.05, 1.06, -2.55), wood); for (const [x, z] of [[-2.0, -3.4], [-1.1, -3.4], [-2.0, -2.6], [-1.1, -2.6]]) boxMesh(G, P(x - 0.03, 0, z - 0.03), P(x + 0.03, 1.0, z + 0.03), wood);
    boxMesh(G, P(0.62, 0, -4.35), P(W, 1.95, -4.3), wood); boxMesh(G, P(0.62, 0, -3.2), P(W, 1.95, -3.15), wood); boxMesh(G, P(0.62, 1.9, -4.35), P(W, 1.95, -3.15), wood); boxMesh(G, P(W - 0.03, 0, -4.35), P(W, 1.95, -3.15), wood);
    boxMesh(G, P(-0.75, 0, -0.7), P(-0.15, 0.42, -0.25), cloth); boxMesh(G, P(-0.75, 0.42, -0.32), P(-0.15, 0.95, -0.22), cloth); boxMesh(G, P(-0.78, 0, -0.7), P(-0.72, 0.6, -0.22), cloth); boxMesh(G, P(-0.18, 0, -0.7), P(-0.12, 0.6, -0.22), cloth);
    // cobwebs + a dangling bulb
    void oldWall; void oldFloor;
    // torch spots (moved per frame)
    for (let i = 0; i < 6; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: poolTex(), color: new THREE.Color("#fff2c8").multiplyScalar(1.4), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); sp.layers.set(NOINK); G.add(sp); this.torches.push(sp); }
    boxMesh(G, P(-0.4, 0, -0.75), P(0.4, 0.012, -0.25), lam("callmat", { color: "#6a4a3a" }));
  }
  /** the phone insert: a handset with a lit screen (moved between the street and the flat per shot) */
  private buildPhone() {
    const P = this.phone; this.root.add(P); P.visible = false;
    boxMesh(P, [-0.04, -0.082, -0.006], [0.04, 0.082, 0.0], lam("callphb", { color: "#15161c" }));
    this.phoneScr = basic(hdr("#ffffff", 1.15), { map: phoneTex("off", 0) });
    const scr = plane(P, [0, 0, 0.0008], 0.074, 0.152, "z+", this.phoneScr); scr.layers.set(NOINK);
  }

  private card(i: number) { while (this.cards.length <= i) this.cards.push(new Card(this.root)); return this.cards[i]; }
  private flat(i: number) { while (this.flats.length <= i) this.flats.push(new Flat(this.root)); return this.flats[i]; }

  /** part 8: the finale */
  private stage8(id: number, t: number): Stand[] {
    const s = SHOTS[id - 1], st: Stand[] = [];
    const H3 = (p: V3): V3 => [HALL[0] + p[0], HALL[1] + p[1], HALL[2] + p[2]];
    const S3 = (p: V3): V3 => [STAIR[0] + p[0], STAIR[1] + p[1], STAIR[2] + p[2]];
    const ls = (i: number, d = 0) => LS[i - 1] + d, on = (i: number, a = 0, b = 99) => t >= ls(i, a) && t < ls(i, b);
    const flap = (w: [number, number][]) => w.some(([a, b]) => t >= a && t < b) && Math.floor(t * 7) % 2 === 0;
    if (s.place === "hall") {
      const ROOMZ = [-3.2, -7.4, -11.6, -15.8, -20.0];
      for (const [k, who] of Object.entries(ROOMS)) { const [sd, n] = k.split(":").map(Number), dz = ROOMZ[n] + (sd > 0 ? -1.0 : 0); st.push({ who, pos: H3([sd * 2.45, 0, dz + 0.1]), fo: { mode: "sit", expr: "dazed", blink: false } }); }
      const mv = hallRun(t);
      if (t < ls(1, 3.95)) st.push({ who: "narr", pos: H3(danHall(t)), fo: { mode: mv ? "march" : "stand", phase: strideLock(danHall, ls(1, 1.9), t, 0.55), expr: "shock", lift: 85 } });
      if (t < ls(1, 4.15)) st.push({ who: "okaReal", pos: H3(okaHall(t)), fo: { mode: t > ls(1, 2.1) ? "march" : "stand", phase: strideLock(okaHall, ls(1, 2.1), t, 0.45), expr: "shock", headTilt: -0.04, lift: 60 } });
      st.push({ who: "okafor", pos: H3(COPY_H), fo: { mode: "stand", expr: "creep", blink: false, headTilt: 0.07 } });
      return st;
    }
    if (s.place === "stairs") {
      const run = runningS(t);
      const dx: Expr = on(7, 0, 0.9) ? "nervous_talk" : flap([[ls(7, 0.9), ls(8) - 0.2]]) ? "nervous_talk" : t >= GONE ? "relief" : on(6, 0, 1) && !on(7) ? "nervous" : "shock";
      st.push({ who: "narr", pos: S3(danS(t)), fo: { mode: run ? "march" : "stand", phase: strideLock(danS, LS[1], t, 0.5), expr: on(7) && t < ls(8) ? (flap([[ls(7, 0.9), ls(8) - 0.2]]) ? "nervous_talk" : "nervous") : dx, lift: 85 } });
      st.push({ who: "okaReal", pos: S3(okaS(t)), fo: { mode: run ? "march" : "stand", phase: strideLock(okaS, LS[1], t, 0.45), expr: t >= GONE ? "relief" : "nervous", headTilt: -0.04, lift: 60 } });
      if (t >= ls(3, 1.3)) {
        const cp = copyS(t), becameDoorman = t >= SWAP;
        const cx: Expr = becameDoorman ? "creep" : t >= ls(8, 0.1) ? "cracked" : flap([[ls(5), ls(6) - 0.2]]) ? "creep_talk" : "creep";
        st.push({ who: becameDoorman ? "doorman" : "okafor", pos: S3(cp), fo: { mode: copyMovingS(t) ? "stroll" : "stand", phase: strideLock(copyS, ls(6), t, 0.4), expr: cx, blink: false, headTilt: 0.07 } });
      }
      if (t >= ls(9, 0.35) && t < GONE) {
        const old = t >= SWAP;
        st.push({ who: old ? "doormanOld" : "doorman", pos: S3(dmS(t)), fo: { mode: dmWalkingS(t) ? "stroll" : "stand", phase: strideLock(dmS, ls(9, 0.5), t, 0.5), expr: old ? "smile_closed" : flap([[ls(10), ls(11) - 0.2]]) ? "talk" : "stern", headTilt: 0.05 } });
      }
      return st;
    }
    if (s.place === "day") {
      st.push({ who: "narr", pos: H3(danDay(t)), fo: { mode: t > ls(12, 1.0) && t < ls(12, 2.8) ? "stroll" : "stand", phase: strideLock(danDay, ls(12, 1.0), t, 0.5), expr: "relief" } });
      st.push({ who: "okaReal", pos: H3(okaDay(t)), fo: { mode: t > ls(12, 1.3) && t < ls(12, 3.1) ? "stroll" : "stand", phase: strideLock(okaDay, ls(12, 1.3), t, 0.42), expr: "relief_open", headTilt: -0.04 } });
      if (id === 24) {
        st.push({ who: "miss1", pos: H3([-1.35, 0, -1.05]), fo: { mode: "stand", expr: "relief" } });
        st.push({ who: "miss2", pos: H3([1.35, 0, -1.2]), fo: { mode: "stand", expr: "relief_open" } });
        st.push({ who: "miss3", pos: H3([-2.15, 0, -0.55]), fo: { mode: "stand", expr: "smile_closed" } });
        st.push({ who: "ped3", pos: H3([2.2, 0, -0.6]), fo: { mode: "stand", expr: "relief" } });
      }
      return st;
    }
    return st;
  }

  /** HIDE AND SEEK part 2: who stands where */
  // ---------------- think1: a house party in Manchester, 11:47 PM (PARTY origin; back wall z = -3.5, window in it, kitchen on the left, sofa on the right, the dark corner back-right) ----------------
  private partyG = new THREE.Group(); private bulbs: THREE.MeshBasicMaterial[] = []; private thinks: THREE.Sprite[] = []; private jayT!: THREE.Sprite; private countS!: THREE.Sprite;
  private lampM!: THREE.MeshBasicMaterial; private lampPool!: THREE.MeshBasicMaterial; private lampWall!: THREE.MeshBasicMaterial; private spkLed!: THREE.MeshBasicMaterial;
  private buildParty() {
    const G = this.partyG, O = PARTY, P = (x: number, y: number, z: number): V3 => [O[0] + x, O[1] + y, O[2] + z]; this.root.add(G);
    const H = 2.6, nk = (m: THREE.Object3D) => { m.layers.set(NOINK); return m; };
    const wallT = ctex("pwall", 512, 512, (g, r) => { g.fillStyle = "#4a5f63"; g.fillRect(0, 0, 512, 512); g.fillStyle = "#435659"; for (let x = 0; x < 512; x += 64) g.fillRect(x, 0, 30, 512);
      g.fillStyle = "rgba(220,210,170,.10)"; for (let y = 32; y < 512; y += 64) for (let x = 16; x < 512; x += 64) { g.beginPath(); g.arc(x + ((y / 64) % 2) * 32, y, 7, 0, 7); g.fill(); }
      for (let i = 0; i < 120; i++) { g.fillStyle = `rgba(20,20,30,${r() * 0.06})`; g.fillRect(r() * 512, r() * 512, 20, 20); } });
    wallT.wrapS = wallT.wrapT = THREE.RepeatWrapping;
    const floorT = ctex("pfloor", 512, 512, (g, r) => { for (let i = 0; i < 8; i++) { const c = 0x6a + Math.floor(r() * 18); g.fillStyle = `rgb(${c},${Math.floor(c * 0.72)},${Math.floor(c * 0.5)})`; g.fillRect(0, i * 64, 512, 64);
      g.fillStyle = "#2a1c12"; g.fillRect(0, i * 64, 512, 3); g.fillRect(((i * 197) % 512), i * 64, 3, 64); } });
    floorT.wrapS = floorT.wrapT = THREE.RepeatWrapping;
    const wall = lam("pwallM", { map: wallT }), floor = lam("pfloorM", { map: floorT }), ceil = lam("pceil", { color: "#2c2a38" }), white = lam("pwhite", { color: "#e6e2da" }), wood = lam("pwood", { color: "#5a3e2c" }), dark = lam("pdark", { color: "#18171d" });
    boxMesh(G, P(-3.2, -0.1, -3.5), P(3.2, 0, 2.6), floor, 1.5); boxMesh(G, P(-3.3, H, -3.6), P(3.3, H + 0.1, 2.7), ceil);
    boxMesh(G, P(-3.3, 0, -3.6), P(-1.7, H, -3.5), wall, 1.6); boxMesh(G, P(-0.5, 0, -3.6), P(3.3, H, -3.5), wall, 1.6); boxMesh(G, P(-1.7, 0, -3.6), P(-0.5, 0.9, -3.5), wall, 1.6); boxMesh(G, P(-1.7, 2.0, -3.6), P(-0.5, H, -3.5), wall, 1.6);
    boxMesh(G, P(-3.3, 0, -3.5), P(-3.2, H, 2.6), wall, 1.6); boxMesh(G, P(3.2, 0, -3.5), P(3.3, H, 2.6), wall, 1.6); boxMesh(G, P(-3.3, 0, 2.6), P(3.3, H, 2.7), wall, 1.6);
    for (const [a, b] of [[P(-3.2, 0, -3.5), P(3.2, 0.1, -3.47)], [P(-3.2, 0, -3.5), P(-3.17, 0.1, 2.6)], [P(3.17, 0, -3.5), P(3.2, 0.1, 2.6)]] as [V3, V3][]) boxMesh(G, a, b, white);
    // the window: a wet night street of terraces, one orange lamp; white frame, red curtains
    const winT = ctex("pwin", 512, 512, (g, r) => { const q = g.createLinearGradient(0, 0, 0, 512); q.addColorStop(0, "#0b1030"); q.addColorStop(1, "#2a2448"); g.fillStyle = q; g.fillRect(0, 0, 512, 512);
      g.fillStyle = "#0a0a14"; for (let x = 0; x < 512; x += 96) { g.fillRect(x, 230, 92, 282); g.beginPath(); g.moveTo(x, 232); g.lineTo(x + 46, 190); g.lineTo(x + 92, 232); g.fill(); g.fillRect(x + 60, 170, 14, 40); }
      for (let x = 0; x < 512; x += 96) for (const y of [270, 360]) { g.fillStyle = r() < 0.35 ? "#f0b860" : "#1c1c2a"; g.fillRect(x + 14, y, 26, 34); g.fillRect(x + 54, y, 26, 34); }
      const l = g.createRadialGradient(380, 300, 4, 380, 300, 150); l.addColorStop(0, "rgba(255,170,70,.9)"); l.addColorStop(1, "rgba(255,170,70,0)"); g.fillStyle = l; g.fillRect(200, 150, 360, 360);
      g.fillStyle = "#111"; g.fillRect(377, 300, 6, 212); g.fillStyle = "rgba(200,220,255,.35)"; for (let i = 0; i < 160; i++) g.fillRect(r() * 512, r() * 512, 1.5, 9); });
    nk(plane(G, P(-1.1, 1.45, -3.56), 1.2, 1.1, "z+", basic(hdr("#ffffff", 0.9), { map: winT })));
    for (const x of [-1.7, -1.13, -0.56]) boxMesh(G, P(x, 0.9, -3.53), P(x + 0.06, 2.0, -3.5), white); for (const y of [0.88, 1.42, 1.96]) boxMesh(G, P(-1.72, y, -3.53), P(-0.48, y + 0.05, -3.48), white);
    const curt = lam("pcurt", { color: "#7a2430" }); boxMesh(G, P(-2.05, 0.75, -3.48), P(-1.7, 2.3, -3.4), curt); boxMesh(G, P(-0.5, 0.75, -3.48), P(-0.15, 2.3, -3.4), curt);
    // bunting: HAPPY BIRTHDAY JAY across the back wall
    const bunT = ctex("pbunt", 2048, 192, (g) => { g.clearRect(0, 0, 2048, 192); const tx = "HAPPY BIRTHDAY JAY"; g.strokeStyle = "#e8e2d4"; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 18); g.quadraticCurveTo(1024, 70, 2048, 18); g.stroke();
      [...tx].forEach((ch, i) => { const x = 60 + i * 108, y = 20 + 52 * Math.sin((x / 2048) * Math.PI) * 0.9; if (ch === " ") return; g.fillStyle = ["#e74c3c", "#f1c40f", "#3498db", "#2ecc71", "#9b59b6"][i % 5]; g.beginPath(); g.moveTo(x - 46, y); g.lineTo(x + 46, y); g.lineTo(x, y + 120); g.closePath(); g.fill();
        g.fillStyle = "#fff"; g.font = "bold 56px Arial"; g.textAlign = "center"; g.fillText(ch, x, y + 62); }); });
    nk(plane(G, P(0.4, 2.28, -3.48), 3.6, 0.34, "z+", new THREE.MeshBasicMaterial({ map: bunT, transparent: true, alphaTest: 0.4, color: new THREE.Color(0.8, 0.8, 0.8) })));
    // party bulbs: three strands across the ceiling
    for (const z of [-2.6, -0.9, 0.9]) { cyl(G, P(0, H - 0.12, z), 0.006, 6.3, dark, 4, "x"); for (let i = 0; i < 13; i++) { const m = basic(hdr("#ffffff", 1.5), { fog: false }); this.bulbs.push(m); const b = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), m); b.position.set(...P(-3.0 + i * 0.5, H - 0.12 - 0.08 * Math.sin((i / 12) * Math.PI), z)); nk(b); G.add(b); } }
    // the kitchen (left wall): units, worktop, bottles, red cups, a fridge with magnets
    boxMesh(G, P(-3.2, 0, -2.4), P(-2.62, 0.9, 0.4), lam("pcab", { color: "#d6d0c2" })); boxMesh(G, P(-3.2, 0.9, -2.45), P(-2.55, 0.95, 0.45), lam("ptop", { color: "#2a2a30" }));
    for (let i = 0; i < 4; i++) boxMesh(G, P(-2.625, 0.1, -2.3 + i * 0.68), P(-2.615, 0.82, -1.68 + i * 0.68), lam("pcabd", { color: "#c8c2b4" }));
    const bot = [["#2e6a3a", 0.32], ["#6a2a1a", 0.3], ["#c8c8d0", 0.26], ["#2e6a3a", 0.34], ["#d89a2a", 0.22]] as [string, number][];
    bot.forEach(([c, h], i) => { const z = -2.2 + i * 0.32; cyl(G, P(-2.9, 0.95 + h / 2, z), 0.04, h, lam("pbot" + i, { color: c })); cyl(G, P(-2.9, 0.95 + h + 0.04, z), 0.015, 0.08, lam("pbot" + i, { color: c })); });
    for (let i = 0; i < 6; i++) cyl(G, P(-2.72 - (i % 2) * 0.12, 1.0, -0.6 + i * 0.16), 0.04, 0.1, lam("pcup", { color: "#c0302a" }));
    boxMesh(G, P(-3.2, 0, 0.7), P(-2.6, 1.85, 1.35), lam("pfridge", { color: "#e8e6e2" })); boxMesh(G, P(-2.61, 1.2, 0.75), P(-2.59, 1.6, 0.79), dark);
    // sideboard + the speaker (back wall, right of the window)
    boxMesh(G, P(0.85, 0, -3.5), P(1.95, 0.78, -3.1), wood); boxMesh(G, P(1.12, 0.78, -3.42), P(1.58, 1.3, -3.14), lam("pspk", { color: "#4a4a58" }));
    for (const y of [0.92, 1.15]) cyl(G, P(1.35, y, -3.135), y < 1 ? 0.1 : 0.06, 0.02, lam("pcone", { color: "#2c2c34" }), 16, "z");
    this.spkLed = basic(hdr("#40ff80", 2.0)); nk(cyl(G, P(1.5, 1.24, -3.13), 0.012, 0.01, this.spkLed, 8, "z"));
    // the sofa (right wall) with a balloon tied to the arm; balloons in the back-left corner
    const sofa = lam("psofa", { color: "#3a4a7a" }); boxMesh(G, P(2.62, 0, -1.2), P(3.2, 0.45, 1.2), sofa); boxMesh(G, P(2.98, 0.45, -1.2), P(3.2, 0.95, 1.2), sofa); boxMesh(G, P(2.62, 0.45, -1.3), P(3.2, 0.7, -1.1), sofa); boxMesh(G, P(2.62, 0.45, 1.1), P(3.2, 0.7, 1.3), sofa);
    boxMesh(G, P(2.7, 0.45, -0.8), P(2.95, 0.6, -0.4), lam("pcush", { color: "#e8c040" }));
    const balloon = (c: V3, col: string) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), lam("pbal" + col, { color: col })); m.scale.set(1, 1.2, 1); m.position.set(...c); G.add(m); cyl(G, [c[0], c[1] - 0.6, c[2]], 0.004, 0.85, white, 4); };
    balloon(P(2.85, 1.55, 1.15), "#e74c3c"); balloon(P(-2.95, 2.25, -3.2), "#f1c40f"); balloon(P(-2.6, 2.35, -3.25), "#3498db"); balloon(P(-2.85, 2.1, -2.85), "#e74c3c");
    // a rug, cups and crisps on the floor
    nk(plane(G, P(0.1, 0.006, -0.9), 3.0, 2.2, "y+", lam("prug", { color: "#6a3a4a" })));
    for (const [x, z] of [[0.9, 1.1], [-1.6, 0.4], [1.7, -2.6], [-0.4, 1.6]]) cyl(G, P(x, 0.05, z), 0.04, 0.1, lam("pcup", { color: "#c0302a" }));
    // the corner (back-right): a floor lamp that's off, so the corner is the darkest place in the room
    cyl(G, P(2.95, 0.8, -3.25), 0.015, 1.6, dark, 8); cyl(G, P(2.95, 0.02, -3.25), 0.14, 0.03, dark, 16);
    this.lampM = basic(hdr("#ffd9a0", 0.1)); nk(cyl(G, P(2.95, 1.72, -3.25), 0.17, 0.24, this.lampM, 16));
    this.lampPool = new THREE.MeshBasicMaterial({ map: poolTex(), color: new THREE.Color("#ffb070"), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
    nk(plane(G, P(2.6, 0.012, -2.9), 2.2, 2.2, "y+", this.lampPool));
    this.lampWall = new THREE.MeshBasicMaterial({ map: poolTex(), color: new THREE.Color("#ffa060"), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
    nk(plane(G, P(2.6, 1.6, -3.47), 1.8, 1.8, "z+", this.lampWall)); nk(plane(G, P(3.17, 1.6, -2.8), 1.6, 1.8, "x-", this.lampWall));
    // a bare light switch and the front door frame on the near wall (seen in the reverse shots)
    boxMesh(G, P(-1.2, 0, 2.55), P(-0.3, 2.1, 2.6), wood); boxMesh(G, P(0.0, 1.2, 2.58), P(0.08, 1.32, 2.6), white);
    // thoughts: little white bubbles over every head; Jay's red one; the count in the corner
    const bubble = (key: string, txt: string, bg: string, fg: string, w: number) => ctex(key, w, 160, (g) => { g.clearRect(0, 0, w, 160); g.fillStyle = bg; g.strokeStyle = "rgba(20,16,28,.85)"; g.lineWidth = 5;
      const rr = (x: number, y: number, ww: number, hh: number, r: number) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + ww, y, x + ww, y + hh, r); g.arcTo(x + ww, y + hh, x, y + hh, r); g.arcTo(x, y + hh, x, y, r); g.arcTo(x, y, x + ww, y, r); g.closePath(); };
      rr(8, 8, w - 16, 104, 50); g.fill(); g.stroke(); for (const [x, y, r] of [[60, 128, 13], [36, 150, 7]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke(); }
      g.fillStyle = fg; g.font = "italic bold 46px Arial"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, w / 2, 62); });
    THOUGHTS.forEach((th, i) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: bubble("pth" + i, th.txt, "#f6f4ff", "#1a1424", 512), transparent: true, depthWrite: false, fog: false }));
      sp.scale.set(0.8, 0.25, 1); sp.renderOrder = 6; nk(sp); G.add(sp); this.thinks.push(sp); });
    this.jayT = new THREE.Sprite(new THREE.SpriteMaterial({ map: bubble("pjay", "DON'T LOOK AT THE CORNER", "#c0392b", "#ffffff", 900), transparent: true, depthWrite: false, fog: false }));
    this.jayT.scale.set(1.05, 0.187, 1); this.jayT.renderOrder = 6; nk(this.jayT); G.add(this.jayT);
    this.countS = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthWrite: false, fog: false, color: hdr("#dfe8ff", 1.3) }));
    this.countS.scale.set(0.9, 0.3, 1); this.countS.renderOrder = 6; nk(this.countS); G.add(this.countS);
  }
  // ---------------- grav1: a park in Leeds (PARK) and the top of the clouds (CLOUD) ----------------
  private parkG = new THREE.Group(); private cloudG = new THREE.Group(); private drops: THREE.Mesh[] = []; private benches: THREE.Group[] = []; private dogs: THREE.Group[] = [];
  private buildPark() {
    const G = this.parkG, P = (x: number, y: number, z: number): V3 => [PARK[0] + x, PARK[1] + y, PARK[2] + z]; this.root.add(G); this.root.add(this.cloudG);
    const mapT = ctex("gmap", 2048, 2048, (g, r) => { g.fillStyle = "#6a6e74"; g.fillRect(0, 0, 2048, 2048);
      for (let i = 0; i < 1400; i++) { const x = r() * 2048, y = r() * 2048; g.fillStyle = ["#8a5a48", "#9a8a78", "#7a6a5a", "#5a6a4a", "#a89a8a"][Math.floor(r() * 5)]; g.fillRect(x, y, 14 + r() * 30, 10 + r() * 24); }
      g.strokeStyle = "#3a3c42"; g.lineWidth = 10; for (let i = 0; i < 2048; i += 128) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 60, 2048); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(2048, i + 40); g.stroke(); }
      g.fillStyle = "#4f8a3a"; g.fillRect(824, 824, 400, 400); g.fillStyle = "#5e9a44"; for (let i = 0; i < 60; i++) { g.beginPath(); g.arc(824 + r() * 400, 824 + r() * 400, 6 + r() * 10, 0, 7); g.fill(); } });
    const city = lam("gcity", { map: mapT }); const cm = plane(G, P(0, -0.05, 0), 3000, 3000, "y+", city); void cm;
    const grT = ctex("ggrass", 512, 512, (g, r) => { g.fillStyle = "#5c9a46"; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 2500; i++) { g.fillStyle = r() < 0.5 ? "rgba(40,90,30,.35)" : "rgba(150,200,110,.25)"; g.fillRect(r() * 512, r() * 512, 2, 6); } });
    grT.wrapS = grT.wrapT = THREE.RepeatWrapping; grT.repeat.set(30, 30);
    plane(G, P(0, 0, -10), 120, 120, "y+", lam("ggr", { map: grT }));
    const path = lam("gpath", { color: "#c8b89a" }); plane(G, P(0, 0.01, 1.2), 60, 1.6, "y+", path);
    const trunk = lam("gtrunk", { color: "#5a3e2a" }), leaf = lam("gleaf", { color: "#3f7a36" }), leaf2 = lam("gleaf2", { color: "#4e8c3c" });
    for (const [x, z, h] of [[-9, -12, 6], [8, -14, 7], [-14, -4, 5.5], [13, -6, 6.5], [-6, -20, 7], [5, -22, 6], [16, -16, 7], [-18, -14, 6], [10, 4, 5], [-11, 5, 5.5]] as [number, number, number][]) {
      cyl(G, P(x, h * 0.3, z), 0.22, h * 0.6, trunk, 8); for (let i = 0; i < 3; i++) { const sp = new THREE.Mesh(new THREE.SphereGeometry(h * 0.3 - i * 0.2, 14, 10), i % 2 ? leaf : leaf2); sp.position.set(...P(x + Math.sin(i * 2) * 0.5, h * 0.62 + i * 0.6, z + Math.cos(i * 2) * 0.5)); sp.castShadow = true; G.add(sp); } }
    const white = lam("ggoal", { color: "#f0f0f0" }); for (const z of [-3, -16]) { for (const x of [-1.8, 1.8]) cyl(G, P(x + 9, 1.1, z), 0.05, 2.2, white, 6); cyl(G, P(9, 2.2, z), 0.05, 3.7, white, 6, "x"); }
    const wood = lam("gbench", { color: "#8a5a34" }), iron = lam("giron", { color: "#2a2a30" });
    for (const [x, z] of [[1.6, 0.3], [-4, 0.4], [5, 0.3]]) { const b = new THREE.Group(); boxMesh(b, [-0.8, 0.42, -0.2], [0.8, 0.48, 0.2], wood); boxMesh(b, [-0.8, 0.5, 0.18], [0.8, 0.85, 0.22], wood);
      for (const sx of [-0.7, 0.7]) boxMesh(b, [sx - 0.04, 0, -0.18], [sx + 0.04, 0.45, 0.18], iron); b.position.set(...P(x, 0, z)); G.add(b); this.benches.push(b); }
    const cup = lam("gcup", { color: "#f4f0e8" }); cyl(G, P(1.55, 0.53, 0.3), 0.04, 0.11, cup, 12);
    const cof = new THREE.MeshBasicMaterial({ color: "#5a3418" }); for (let i = 0; i < 14; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.012 + 0.012 * ((i * 7) % 3), 8, 6), cof); G.add(d); this.drops.push(d); }
    const fur = [lam("gdog1", { color: "#8a5a2a" }), lam("gdog2", { color: "#2a2422" })];
    for (let k = 0; k < 2; k++) { const d = new THREE.Group(); boxMesh(d, [-0.32, 0.3, -0.12], [0.32, 0.55, 0.12], fur[k]); boxMesh(d, [0.3, 0.48, -0.1], [0.52, 0.68, 0.1], fur[k]); boxMesh(d, [0.5, 0.52, -0.05], [0.6, 0.6, 0.05], iron);
      for (const [lx, lz] of [[-0.25, -0.08], [-0.25, 0.08], [0.25, -0.08], [0.25, 0.08]]) boxMesh(d, [lx - 0.03, 0, lz - 0.03], [lx + 0.03, 0.32, lz + 0.03], fur[k]); cyl(d, [-0.38, 0.6, 0], 0.025, 0.25, fur[k], 6);
      d.position.set(...P(k ? -2.5 : 3.2, 0, k ? -1.5 : -2.2)); G.add(d); this.dogs.push(d); }
    // the clouds: a soft white floor of lumps, footprints leading into the white
    const C = this.cloudG, Q = (x: number, y: number, z: number): V3 => [CLOUD[0] + x, CLOUD[1] + y, CLOUD[2] + z];
    const cw = lam("gcloud", { color: "#f4f6f8" }), cw2 = lam("gcloud2", { color: "#e4eaf0" });
    plane(C, Q(0, 0, -10), 200, 200, "y+", cw);
    for (let i = 0; i < 90; i++) { const a = (i * 137.5 * Math.PI) / 180, r = 1.5 + Math.sqrt(i) * 2.4; const sp = new THREE.Mesh(new THREE.SphereGeometry(1.2 + (i % 5) * 0.4, 14, 10), i % 2 ? cw : cw2);
      sp.scale.set(1.4, 0.28, 1.2); sp.position.set(...Q(Math.cos(a) * r, -0.12, -6 + Math.sin(a) * r)); C.add(sp); }
    const fp = new THREE.MeshBasicMaterial({ color: new THREE.Color("#6a7484"), transparent: true, opacity: 0.85, depthWrite: false });
    for (let l = 0; l < 4; l++) for (let i = 0; i < 16; i++) { const m = new THREE.Mesh(new THREE.CircleGeometry(0.13, 12), fp); m.scale.set(0.9, 1.8, 1); m.rotation.x = -Math.PI / 2;
      m.position.set(...Q(-1.6 + l * 1.1 + (i % 2 ? 0.14 : -0.14) + (l - 1.5) * i * -0.06, 0.03, -0.8 - i * 0.62)); m.layers.set(NOINK); C.add(m); }
  }
  private updatePark(t: number) {
    const P = (x: number, y: number, z: number): [number, number, number] => [PARK[0] + x, PARK[1] + y, PARK[2] + z];
    this.drops.forEach((d, i) => { const u = t - GW.spill - i * 0.05; d.visible = u > 0; d.position.set(...P(1.55 + 0.02 * Math.sin(i * 3), 0.6 + (u > 0 ? 0.6 * u * u + 0.15 * u : 0) + i * 0.012, 0.3 + 0.02 * Math.cos(i * 2))); });
    this.benches.forEach((b, i) => { const y = riseY(t, 0.5 + 0.3 * i); b.position.y = PARK[1] + y; b.rotation.set(0.25 * y * 0.1 * (i - 1), 0.03 * y, 0.02 * y * (i % 2 ? 1 : -1)); });
    this.dogs.forEach((d, i) => { const y = riseY(t, 0.1 + 0.2 * i); d.position.y = PARK[1] + y; d.rotation.z = 0.05 * y * (i ? 1 : -1); });
  }
  private stageGrav(pl: string, t: number): Stand[] {
    const st: Stand[] = [];
    if (pl === "park" || pl === "sky") {
      if (pl === "sky" && t >= GW.home) { RISERS.forEach((r, i) => st.push({ who: r.who as Who, pos: [PARK[0] + r.x * 0.35, 318 - 14.7 * (t - GW.home) ** 2 - 1.5 - 1.2 * i, PARK[2] + r.z * 0.15], fo: { mode: "stand", expr: "shock", blink: false, headTilt: r.tilt * 3 } })); return st; }
      st.push({ who: "narr", pos: narrGPos(t), fo: { mode: "stand", expr: youExprG(t) as Expr, blink: youExprG(t) !== "shock", headTilt: t > GW.flip ? 0.05 * Math.sin(t * 1.3) : 0 } });
      RISERS.forEach((r, i) => st.push({ who: r.who as Who, pos: riserPos(i, t), fo: { mode: "stand", expr: t > GW.flip ? "shock" : "smile", blink: t < GW.flip, headTilt: t > GW.flip ? r.tilt * (1 + 0.5 * Math.sin(t * 2 + i)) : 0 } }));
      return st; }
    st.push({ who: "narr", pos: narrCPos(t), fo: { mode: "stand", expr: youExprG(t) as Expr, blink: youExprG(t) !== "shock" } });
    ONCLOUD.forEach((o) => { const y = cloudFall(t); if (y < 6) st.push({ who: o.who as Who, pos: [o.p[0], o.p[1] - y, o.p[2]], fo: { mode: "stand", expr: t >= GW.grav ? "shock" : "dazed", blink: false, headTilt: o.tilt } }); });
    if (catShown(t)) st.push({ who: "catcher", pos: catPos(t), scale: CAT_S, fo: { mode: "stand", talk: catOpen(t), headTilt: t >= GW.idont ? 1 : 0 } as FrontOpts });
    return st;
  }
  // ---------------- ww1: Sarajevo, 28 June 1914: the Appel Quay, the Miljacka, the Latin Bridge, Franz Joseph Street ----------------
  private saraG = new THREE.Group(); private domG = new THREE.Group();
  private car1G = new THREE.Group(); private car2G = new THREE.Group(); private bombM!: THREE.Mesh; private boom: THREE.Sprite[] = [];
  private doms: THREE.Group[] = []; private birds: THREE.Mesh[] = []; private splash!: THREE.Mesh;
  private buildCar(G: THREE.Group, body: string, plate: boolean) {
    const b = lam("car" + body, { color: body }), blk = lam("carblk", { color: "#18181c" }), seat = lam("carseat", { color: "#7a2a22" }), brass = lam("carbrass", { color: "#c9a24a" });
    boxMesh(G, [-2.2, 0.45, -0.85], [1.0, 1.05, 0.85], b); boxMesh(G, [1.0, 0.55, -0.6], [2.2, 1.0, 0.6], b); boxMesh(G, [2.18, 0.55, -0.55], [2.26, 1.0, 0.55], brass);
    boxMesh(G, [-0.2, 1.05, -0.8], [0.0, 1.35, 0.8], seat); boxMesh(G, [-1.6, 1.05, -0.8], [-1.35, 1.45, 0.8], seat);
    boxMesh(G, [-2.25, 1.05, -0.82], [-1.65, 1.42, 0.82], lam("carroof", { color: "#2a2622" }));
    for (const [x, z] of [[-1.45, -0.86], [-1.45, 0.86], [1.45, -0.86], [1.45, 0.86]]) { cyl(G, [x, 0.45, z], 0.45, 0.16, blk, 20, "z"); cyl(G, [x, 0.45, z + Math.sign(z) * 0.02], 0.16, 0.18, brass, 12, "z"); }
    for (const z of [-0.95, 0.95]) { boxMesh(G, [-2.0, 0.78, z - 0.12], [2.0, 0.86, z + 0.12], blk); }
    for (const z of [-0.55, 0.55]) { cyl(G, [2.15, 1.25, z], 0.015, 0.5, brass, 6); const fl = ctex("ffpennant", 64, 48, (g) => { g.fillStyle = "#1a1a1a"; g.fillRect(0, 0, 64, 24); g.fillStyle = "#f2c230"; g.fillRect(0, 24, 64, 24); });
      const pm = plane(G, [2.27, 1.42, z], 0.26, 0.18, "z+", basic("#ffffff", { map: fl, side: THREE.DoubleSide })); pm.layers.set(NOINK); }
    if (plate) { const pt = ctex("ffplate", 256, 96, (g) => { g.fillStyle = "#f2f0e8"; g.fillRect(0, 0, 256, 96); g.strokeStyle = "#111"; g.lineWidth = 6; g.strokeRect(4, 4, 248, 88); g.fillStyle = "#111"; g.font = "bold 62px serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("A III 118", 128, 52); });
      const pm = plane(G, [-2.215, 0.72, 0], 0.62, 0.23, "x-", basic("#ffffff", { map: pt })); pm.layers.set(NOINK); }
  }
  private buildSara() {
    const G = this.saraG, P = (x: number, y: number, z: number): V3 => [SARA[0] + x, SARA[1] + y, SARA[2] + z]; this.root.add(G); this.root.add(this.domG);
    const stone = lam("sstone", { color: "#b9ae9a" }), pave = lam("spave", { color: "#c3baa8" }), road = lam("sroad", { map: tiles("sroadT", "#9a9284", "#8c8476", 10) }), bed = lam("sbed", { color: "#8a7a5e" });
    boxMesh(G, P(-90, -0.1, -1), P(100, 0, 7), road, 3); boxMesh(G, P(-90, 0, -2.7), P(100, 0.12, -1), pave); boxMesh(G, P(-90, 0, 7), P(16, 0.12, 9), pave); boxMesh(G, P(24, 0, 7), P(100, 0.12, 9), pave);
    boxMesh(G, P(16, -0.1, 7), P(24, 0, 80), road, 3); boxMesh(G, P(14.5, 0, 9), P(16, 0.12, 80), pave); boxMesh(G, P(24, 0, 9), P(25.5, 0.12, 80), pave);
    boxMesh(G, P(-90, -1.45, -3.0), P(100, 0, -2.7), stone); boxMesh(G, P(-90, 0, -3.0), P(100, 0.9, -2.7), stone); boxMesh(G, P(-90, -1.45, -29.0), P(100, 0.9, -28.7), stone);
    boxMesh(G, P(-90, -1.45, -28.7), P(100, -1.33, -3.0), bed); boxMesh(G, P(-90, -0.1, -40), P(100, 0.9, -29), pave);
    const water = new THREE.Mesh(new THREE.PlaneGeometry(190, 25.7), new THREE.MeshBasicMaterial({ color: "#4f8fa8", transparent: true, opacity: 0.72, depthWrite: false })); water.rotation.x = -Math.PI / 2; water.position.set(...P(5, -1.2, -15.85)); water.layers.set(NOINK); G.add(water);
    // the Latin Bridge (stone, two piers)
    boxMesh(G, P(16.2, -0.35, -28.8), P(19.8, 0.1, -2.9), stone); boxMesh(G, P(16.2, 0.1, -28.8), P(16.5, 0.7, -2.9), stone); boxMesh(G, P(19.5, 0.1, -28.8), P(19.8, 0.7, -2.9), stone);
    for (const z of [-11, -20]) boxMesh(G, P(16.6, -1.45, z - 1.2), P(19.4, -0.35, z + 1.2), stone);
    // facades: Austro-Hungarian blocks, painted bays of 4 m with windows, cornices and a red roof
    const fac = (col: string) => ctex("sfac" + col, 256, 256, (g) => { g.fillStyle = col; g.fillRect(0, 0, 256, 256); g.fillStyle = "rgba(0,0,0,.12)"; g.fillRect(0, 236, 256, 20);
      g.fillStyle = "rgba(255,255,255,.35)"; g.fillRect(0, 226, 256, 10); g.fillStyle = "#f4efe4"; g.fillRect(78, 56, 100, 140); g.fillStyle = "#3a4656"; g.fillRect(88, 66, 80, 124); g.fillStyle = "#f4efe4"; g.fillRect(126, 66, 4, 124); g.fillRect(88, 120, 80, 4);
      g.fillStyle = "rgba(255,255,255,.4)"; g.fillRect(70, 40, 116, 12); });
    const cols = ["#e6d3a8", "#d9b48a", "#e2c4b4", "#cfd6b8", "#ecdcc0", "#d6a98a"], roof = lam("sroof", { color: "#8e3e2c" }), r = rng(1914);
    const row = (z0: number, z1: number, x0: number, x1: number, skip: [number, number] | null, hmin: number) => { let x = x0; let k = 0;
      while (x < x1) { const wd = 8 + Math.floor(r() * 3) * 2; if (skip && x + wd > skip[0] && x < skip[1]) { x = skip[1]; continue; }
        const h = hmin + Math.floor(r() * 3) * 2.5, m = lam("sfacm" + cols[k % cols.length], { map: fac(cols[k % cols.length]) });
        boxMesh(G, P(x, 0, Math.min(z0, z1)), P(x + wd - 0.1, h, Math.max(z0, z1)), m, 4); boxMesh(G, P(x - 0.2, h, Math.min(z0, z1) - 0.2), P(x + wd + 0.1, h + 0.5, Math.max(z0, z1) + 0.2), roof);
        x += wd; k += 1 + Math.floor(r() * 2); } };
    row(9, 18, -90, 100, [16, 24], 12); row(-40, -31, -90, 100, null, 10);
    for (const zz of [14.5, 25.5]) { let z = 9; let k = 2; while (z < 80) { const d = 9 + Math.floor(r() * 3) * 2, m = lam("sfacm" + cols[k % cols.length], { map: fac(cols[k % cols.length]) });
      boxMesh(G, P(zz === 14.5 ? 6 : 25.5, 0, z), P(zz === 14.5 ? 14.5 : 34, 12.5, z + d - 0.1), m, 4); z += d; k++; } }
    // green hills behind the town
    const hill = lam("shill", { color: "#6f8f56" });
    for (const [x, z, s2] of [[-80, -170, 60], [-10, -190, 75], [70, -175, 62], [140, -160, 55], [-140, -150, 50]]) { const hm = new THREE.Mesh(new THREE.SphereGeometry(s2, 24, 12), hill); hm.scale.y = 0.45; hm.position.set(...P(x, -6, z)); G.add(hm); }
    // street lamps along the parapet
    const iron = lam("siron", { color: "#2a2a2e" });
    for (let x = -80; x < 95; x += 12) { cyl(G, P(x, 2.0, -2.85), 0.05, 3.2, iron, 8); boxMesh(G, P(x - 0.15, 3.55, -3.0), P(x + 0.15, 3.95, -2.7), lam("slampg", { color: "#e8e0c0" })); }
    // cars
    this.buildCar(this.car1G, "#1f3a2c", true); this.buildCar(this.car2G, "#3a2c22", false); this.root.add(this.car1G); this.root.add(this.car2G);
    this.bombM = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 8), lam("sbomb", { color: "#1a1a1a" })); this.root.add(this.bombM);
    const fire = ctex("sfire", 256, 256, (g) => { const q = g.createRadialGradient(128, 128, 0, 128, 128, 128); q.addColorStop(0, "rgba(255,250,210,1)"); q.addColorStop(0.35, "rgba(255,170,60,.95)"); q.addColorStop(0.7, "rgba(200,60,20,.6)"); q.addColorStop(1, "rgba(120,30,10,0)"); g.fillStyle = q; g.fillRect(0, 0, 256, 256); });
    const smoke = ctex("ssmoke", 256, 256, (g) => { for (let i = 0; i < 9; i++) { const x = 70 + (i * 37) % 120, y = 70 + (i * 53) % 120, q = g.createRadialGradient(x, y, 0, x, y, 70); q.addColorStop(0, "rgba(90,86,84,.7)"); q.addColorStop(1, "rgba(90,86,84,0)"); g.fillStyle = q; g.fillRect(0, 0, 256, 256); } });
    for (const [mp, k] of [[fire, 3.2], [smoke, 1]] as [THREE.Texture, number][]) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: mp, transparent: true, depthWrite: false, color: new THREE.Color(k, k, k) })); sp.layers.set(NOINK); sp.visible = false; this.root.add(sp); this.boom.push(sp); }
    const spl = ctex("ssplash", 256, 128, (g) => { g.fillStyle = "rgba(235,245,250,.85)"; for (let i = 0; i < 14; i++) { g.beginPath(); g.ellipse(20 + i * 16, 110 - (i % 3) * 18, 7, 26 + (i % 4) * 8, 0, 0, 7); g.fill(); } });
    this.splash = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.1), new THREE.MeshBasicMaterial({ map: spl, transparent: true, depthWrite: false, side: THREE.DoubleSide })); this.splash.layers.set(NOINK); this.root.add(this.splash);
    // pigeons on the roof above the corner
    const bm = new THREE.MeshBasicMaterial({ map: birdTex(), transparent: true, alphaTest: 0.4, side: THREE.DoubleSide });
    for (let i = 0; i < 12; i++) { const b2 = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), bm); b2.layers.set(NOINK); b2.userData.home = P(19 + i * 0.7, 12.7, 9.2 + (i % 2) * 0.3); this.root.add(b2); this.birds.push(b2); }
    // the dominoes: one country each, flag on the face
    const flag = (k: string) => ctex("sflag" + k, 256, 160, (g) => { const H3 = (a: string, b: string, c: string) => { g.fillStyle = a; g.fillRect(0, 0, 256, 54); g.fillStyle = b; g.fillRect(0, 53, 256, 54); g.fillStyle = c; g.fillRect(0, 106, 256, 54); };
      const V3c = (a: string, b: string, c: string) => { g.fillStyle = a; g.fillRect(0, 0, 86, 160); g.fillStyle = b; g.fillRect(85, 0, 86, 160); g.fillStyle = c; g.fillRect(170, 0, 86, 160); };
      if (k === "aus") H3("#c8102e", "#ffffff", "#c8102e"); if (k === "ser") H3("#c6363c", "#0c4076", "#ffffff"); if (k === "rus") H3("#ffffff", "#0039a6", "#d52b1e"); if (k === "ger") H3("#111111", "#ffffff", "#d00000");
      if (k === "fra") V3c("#0055a4", "#ffffff", "#ef4135"); if (k === "bel") V3c("#111111", "#fdda24", "#ef3340");
      if (k === "gbr") { g.fillStyle = "#012169"; g.fillRect(0, 0, 256, 160); g.strokeStyle = "#fff"; g.lineWidth = 30; g.beginPath(); g.moveTo(0, 0); g.lineTo(256, 160); g.moveTo(256, 0); g.lineTo(0, 160); g.stroke();
        g.strokeStyle = "#c8102e"; g.lineWidth = 10; g.stroke(); g.fillStyle = "#fff"; g.fillRect(103, 0, 50, 160); g.fillRect(0, 55, 256, 50); g.fillStyle = "#c8102e"; g.fillRect(113, 0, 30, 160); g.fillRect(0, 65, 256, 30); }
      g.strokeStyle = "#111"; g.lineWidth = 6; g.strokeRect(3, 3, 250, 154); });
    const dm = lam("sdom", { color: "#f2efe6" });
    DOMS.forEach(([k], i) => { const pv = new THREE.Group(); pv.position.set(...P(DOM_X(i) + 0.25, 0, 2)); this.domG.add(pv);
      boxMesh(pv, [-0.5, 0, -0.85], [0, 3.2, 0.85], dm); for (const zz of [-0.86, 0.86]) { const fm = plane(pv, [-0.25, 1.95, zz], 1.5, 0.94, zz < 0 ? "z-" : "z+", basic("#ffffff", { map: flag(k) })); fm.layers.set(NOINK); fm.rotation.z += Math.PI / 2 * 0; }
      for (const yy of [0.7, 1.0]) for (const zz of [-0.86, 0.86]) { const pp = plane(pv, [-0.25 + (yy === 0.7 ? -0.12 : 0.12), yy, zz], 0.12, 0.12, zz < 0 ? "z-" : "z+", basic("#151515")); pp.layers.set(NOINK); }
      this.doms.push(pv); });
  }
  private updateSara(t: number, pl: string) {
    const on = pl === "sara" || pl === "dom"; this.car1G.visible = on && !(t > WW.five && t < WW.car); this.car2G.visible = on && t < WW.later;
    const a = car1(t), b = car2(t); this.car1G.position.set(...a.p); this.car1G.rotation.set(0, a.yaw, 0); this.car2G.position.set(...b.p); this.car2G.rotation.set(b.hit * 0.06, 0, b.hit * 0.05);
    const bp = bombP(t); this.bombM.visible = on && !!bp; if (bp) this.bombM.position.set(...bp);
    const e = t - WW.blows, c2 = b.p; this.boom.forEach((sp, i) => { const k = i === 0 ? Math.max(0, 1 - e / 0.9) : Math.max(0, 1 - e / 6); sp.visible = on && e > 0 && k > 0;
      const s = i === 0 ? 1.5 + 6 * Math.min(1, e / 0.25) : 3 + 3.5 * Math.min(1, e / 3); sp.scale.set(s, s, 1); sp.position.set(c2[0] + 0.6, 0.8 + (i === 0 ? 0.6 : 1.0 + 0.9 * e), c2[2]); (sp.material as THREE.SpriteMaterial).opacity = i === 0 ? k : 0.85 * k; });
    const se = t - WW.jumps - 0.72; this.splash.visible = on && se > 0 && se < 0.9; const sp2 = cabP(WW.unl); this.splash.position.set(sp2[0], -1.2 + 0.55 * Math.min(1, se / 0.2), sp2[2]); this.splash.scale.set(1 + se, Math.max(0.05, 1 - se), 1);
    this.splash.lookAt(this.splash.position.x, this.splash.position.y, this.splash.position.z + 10);
    this.birds.forEach((b2, i) => { const h = b2.userData.home as V3, d = Math.max(0, t - WW.two - (i % 4) * 0.05); b2.visible = on; b2.position.set(h[0] + d * (1.5 + (i % 5) * 0.9) * (i % 2 ? 1 : -1), h[1] + d * (3.5 + (i % 3)), h[2] - d * (2 + (i % 4))); b2.rotation.set(0, Math.PI, 0); b2.scale.y = d > 0 ? (Math.sin(t * 40 + i) > 0 ? 1 : -0.6) : 1; });
    this.domG.visible = pl === "dom"; this.doms.forEach((d, i) => { d.rotation.z = -domAng(t, i); });
  }
  private stageSara(pl: string, t: number): Stand[] {
    const st: Stand[] = []; const P = (x: number, y: number, z: number): V3 => [SARA[0] + x, SARA[1] + y, SARA[2] + z];
    if (pl === "dom") return st;
    const a = car1(t), ry = a.yaw, seatAt = (dx: number, dz: number): V3 => [a.p[0] + dx * Math.cos(ry) + dz * Math.sin(ry), 0.62, a.p[2] - dx * Math.sin(ry) + dz * Math.cos(ry)];
    const ffWave = t < WW.he || (t > WW.later && t < WW.nobody) ? 0.5 + 0.5 * Math.sin(t * 5) : 0, scared = t > WW.blows - 0.2 && t < WW.he;
    if (t < WW.he || t > WW.later) {
      st.push({ who: "ff", pos: seatAt(-0.9, -0.35), fo: { mode: "sit", expr: scared ? "shock" : "grin", wave: ffWave || undefined, blink: true } });
      st.push({ who: "sophie", pos: seatAt(-0.9, 0.35), fo: { mode: "sit", expr: scared ? "shock" : "grin", blink: true } });
      st.push({ who: "driver", pos: seatAt(0.45, -0.35), fo: { mode: "sit", expr: t > WW.princip ? "shock" : t > WW.nobody ? "whistle" : "neutral", blink: true } }); }
    if (t > WW.blows - 1 && t < WW.he) { const b = car2(t).p; st.push({ who: "w3", pos: [b[0] - 0.6, 0.62, b[2] - 0.35], fo: { mode: "sit", expr: "shock" } }); }
    // the waiting assassins and the crowd along the river parapet + the house side
    if (t < WW.later) {
      st.push({ who: "meh", pos: NERVOUS, fo: { mode: "stand", expr: t > WW.first ? "nervous" : "neutral", blink: true } });
      st.push({ who: "cab", pos: cabP(t), fo: { mode: t > WW.jumps && t < WW.jumps + 0.75 ? "fall" : "stand", expr: t < WW.second ? "neutral" : t < WW.he ? "grin" : t < WW.luckily ? "shock" : t < WW.unl ? "dazed" : "nervous", wave: t > WW.throws - 0.3 && t < WW.throws + 0.4 ? 1 : undefined, blink: true } });
    }
    const r = rng(28), crowdOn = t < WW.drv;
    if (crowdOn) for (let i = 0; i < 46; i++) { const side = i % 2, x = -60 + i * 1.55 + r() * 0.6; if (Math.abs(x - THROWER[0] + SARA[0]) < 1 || Math.abs(x - NERVOUS[0] + SARA[0]) < 1) continue;
      const who = (["w1", "w2", "w3", "w4"] as Who[])[Math.floor(r() * 4)], z = side ? 7.6 + r() * 0.8 : -2.25 - r() * 0.2, wv = t < WW.he && Math.sin(i * 1.7 + t * 4) > 0.3 ? 1 : undefined;
      const lookRiver = t > WW.jumps && t < WW.later && !side && Math.abs(x - (THROWER[0] - SARA[0])) < 9;
      st.push({ who, pos: P(x, 0.12, z), fo: { mode: "stand", wave: lookRiver ? undefined : wv, expr: lookRiver ? "shock" : t > WW.blows && t < WW.he ? "shock" : "grin", blink: true } }); }
    if (t > WW.drv - 0.5 && t < WW.then) st.push({ who: "princip", pos: PRINCIP, fo: { mode: "stand", expr: t > WW.princip ? "stern" : "neutral", blink: true } });
    if (t > WW.five - 0.3 && t < WW.car) for (let i = 0; i < 32; i++) st.push({ who: "sold", pos: soldierP(t, i), fo: { mode: "march", phase: t * 1.6 + (i % 4) * 0.05, expr: "stern" } });
    return st;
  }
  // ---------------- shad1: my bathroom in Leeds (BATH): x -1.6..1.6, z -1.5..1.5, H 2.5; sink + mirror on the back wall, the shadow wall x = -1.6, door in the front wall at x 0.6..1.4 ----------------
  private bathG = new THREE.Group();
  /** swap a procedural set for its Blender bake: same layout, light baked into one texture, unlit material */
  useBake(name: string, obj: THREE.Object3D, tex: THREE.Texture) {
    if (name !== "bath") return;
    tex.flipY = false; tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const m = new THREE.MeshBasicMaterial({ map: tex });
    obj.traverse((o) => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).material = m; });
    this.bathG.children.filter((c) => ((c as THREE.Mesh).material as THREE.MeshLambertMaterial | undefined)?.isMeshLambertMaterial).forEach((c) => this.bathG.remove(c));
    obj.position.set(BATH[0], BATH[1], BATH[2]); this.bathG.add(obj);
  }
  private buildBath() {
    const G = this.bathG, P = (x: number, y: number, z: number): V3 => [BATH[0] + x, BATH[1] + y, BATH[2] + z]; this.root.add(G); const H = 2.5;
    const nk = (m: THREE.Object3D) => { m.layers.set(NOINK); return m; };
    const tile = lam("btile", { map: tiles("btileT", "#dcdcd4", "#c8c8c0", 8) }), floor = lam("bfloor", { map: tiles("bfloorT", "#4a5058", "#3e444c", 6) }), ceil = lam("bceil", { color: "#c8c4bc" });
    const white = lam("bwhite", { color: "#f0f0ec" }), chrome = lam("bchrome", { color: "#9aa0a8" }), doorM = lam("bdoor", { color: "#e8e2d4" });
    boxMesh(G, P(-1.7, -0.1, -1.6), P(1.7, 0, 3.2), floor, 1.2); boxMesh(G, P(-1.7, H, -1.6), P(1.7, H + 0.1, 1.6), ceil);
    boxMesh(G, P(-1.7, 0, -1.6), P(1.7, H, -1.5), tile, 1.6); boxMesh(G, P(-1.7, 0, -1.5), P(-1.6, H, 1.5), tile, 1.6); boxMesh(G, P(1.6, 0, -1.5), P(1.7, H, 1.5), tile, 1.6);
    boxMesh(G, P(-1.7, 0, 1.5), P(0.6, H, 1.6), tile, 1.6); boxMesh(G, P(1.4, 0, 1.5), P(1.7, H, 1.6), tile, 1.6); boxMesh(G, P(0.6, 2.05, 1.5), P(1.4, H, 1.6), tile, 1.6);
    boxMesh(G, P(0.62, 0.025, 1.52), P(1.38, 2.04, 1.57), doorM); cyl(G, P(0.72, 1.0, 1.5), 0.025, 0.04, chrome);
    for (const [a, b] of [[P(0.56, 0, 1.49), P(0.62, 2.1, 1.6)], [P(1.38, 0, 1.49), P(1.44, 2.1, 1.6)], [P(0.56, 2.04, 1.49), P(1.44, 2.1, 1.6)]] as [V3, V3][]) boxMesh(G, a, b, white);
    // the hall light leaking under the door, and the light it throws on the floor tiles
    nk(plane(G, P(1.0, 0.012, 1.53), 0.76, 0.03, "z-", basic(hdr("#ffcf8a", 2.0))));
    const lk = ctex("bleak", 128, 256, (g) => { const q = g.createLinearGradient(0, 0, 0, 256); q.addColorStop(0, "rgba(255,200,130,.55)"); q.addColorStop(1, "rgba(255,200,130,0)"); g.fillStyle = q; g.fillRect(0, 0, 128, 256); });
    const lm = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.3), new THREE.MeshBasicMaterial({ map: lk, transparent: true, depthWrite: false })); lm.rotation.x = -Math.PI / 2; lm.position.set(...P(1.0, 0.003, 0.85)); nk(lm); G.add(lm);
    // sink on a pedestal, taps, mirror cabinet, toothbrush mug
    boxMesh(G, P(-0.15, 0, -1.5), P(0.15, 0.78, -1.3), white); boxMesh(G, P(-0.4, 0.78, -1.5), P(0.4, 0.9, -1.05), white); boxMesh(G, P(-0.3, 0.86, -1.42), P(0.3, 0.9, -1.12), lam("bbasin", { color: "#b8c0c8" }));
    cyl(G, P(0, 0.9, -1.42), 0.02, 0.14, chrome); boxMesh(G, P(-0.02, 1.02, -1.42), P(0.02, 1.04, -1.3), chrome);
    boxMesh(G, P(-0.4, 1.25, -1.5), P(0.4, 1.95, -1.42), lam("bcab", { color: "#e4e4e0" })); nk(plane(G, P(0, 1.6, -1.415), 0.72, 0.62, "z+", basic("#7c8894")));
    cyl(G, P(0.28, 0.9, -1.38), 0.035, 0.1, lam("bmug", { color: "#3a8ad8" })); boxMesh(G, P(0.27, 1.0, -1.39), P(0.29, 1.12, -1.37), lam("bbrush", { color: "#e74c3c" }));
    // toilet, towel rail, bath mat
    boxMesh(G, P(1.0, 0, -1.5), P(1.45, 0.75, -1.3), white); boxMesh(G, P(1.03, 0, -1.3), P(1.42, 0.42, -0.85), white); boxMesh(G, P(1.02, 0.42, -1.32), P(1.43, 0.46, -0.83), lam("bseat", { color: "#e8e8e4" }));
    boxMesh(G, P(1.58, 1.1, -0.2), P(1.6, 1.13, 0.6), chrome); boxMesh(G, P(1.55, 0.6, -0.1), P(1.58, 1.12, 0.5), lam("btowel", { color: "#8a5aa0" }));
    boxMesh(G, P(-0.4, 0, -0.95), P(0.6, 0.015, -0.35), lam("bmat", { color: "#5a8a6a" }));
    // the bulb on its flex, and the big light's glow
    boxMesh(G, P(-0.005, 2.1, -0.005), P(0.005, H, 0.005), lam("bflex", { color: "#202020" })); nk(boxMesh(G, P(-0.05, 2.02, -0.05), P(0.05, 2.12, 0.05), basic(hdr("#fff2d8", 2.6))));
  }
  private stageBath(_pl: string, t: number): Stand[] {
    const st: Stand[] = [];
    st.push({ who: "narr", pos: NARR_B, fo: { mode: "stand", expr: youExprB(t) as Expr, blink: true } });
    const a = shadA(t); if (a > 0.02) { const z = -0.75 + (shadZ(t) + 0.75); st.push({ who: "narr", pos: [BATH[0] - 1.585, 0.2, BATH[2] + z], scale: shadS(t), sil: a, rot: [0, Math.PI / 2], fo: { mode: "stand", wave: shadWave(t) || undefined, expr: "neutral" } }); }
    if (t > BW.two - 0.3) { st.push({ who: "narr", pos: [BATH[0] + 0.85, 0.004, BATH[2] + underZ(t, 0)], sil: 0.85, rot: [-Math.PI / 2, 0], fo: { mode: "stand", expr: "neutral" } });
      st.push({ who: "grey", pos: [BATH[0] + 1.15, 0.005, BATH[2] + underZ(t, 1)], scale: 1.25, sil: 0.92, rot: [-Math.PI / 2, 0], fo: { mode: "stand" } }); }
    return st;
  }
  // ---------------- fut1: York 3026 (FUT): square at the origin, statue on a plinth, the Minster in black glass behind (z < -38), my pod kiosk at z 15..17 facing -z ----------------
  private futG = new THREE.Group(); private lid!: THREE.Group;
  private buildFut() {
    const G = this.futG, P = (x: number, y: number, z: number): V3 => [FUT[0] + x, FUT[1] + y, FUT[2] + z]; this.root.add(G);
    const nk = (m: THREE.Object3D) => { m.layers.set(NOINK); return m; };
    const pave = lam("fpave", { map: tiles("fpaveT", "#5c5e66", "#50525a", 10) }); pave.map!.wrapS = pave.map!.wrapT = THREE.RepeatWrapping; pave.map!.repeat.set(40, 40);
    boxMesh(G, P(-160, -0.3, -160), P(160, 0, 160), pave);
    const stone = lam("fstone", { map: ctex("fstoneT", 512, 512, (g, r) => { g.fillStyle = "#9a9080"; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 512; y += 24) for (let x = (y / 24) % 2 ? -40 : 0; x < 512; x += 80) { g.fillStyle = `rgba(${60 + r() * 40},${55 + r() * 30},45,.25)`; g.fillRect(x + 2, y + 2, 76, 20); } }) });
    const glass = lam("fglass", { color: "#0b0d14" }), cyan = basic(hdr("#5ad0ff", 1.3));
    // the plinth and its plaque
    boxMesh(G, P(-1.7, 0, -1.7), P(1.7, PLINTH_H, 1.7), stone); boxMesh(G, P(-1.9, PLINTH_H - 0.12, -1.9), P(1.9, PLINTH_H, 1.9), lam("fcap", { color: "#7a7468" }));
    const pq = ctex("fplaq", 512, 192, (g) => { g.fillStyle = "#6a5430"; g.fillRect(0, 0, 512, 192); g.strokeStyle = "#c9a256"; g.lineWidth = 8; g.strokeRect(8, 8, 496, 176); g.fillStyle = "#f0d890"; g.textAlign = "center";
      g.font = "bold 64px serif"; g.fillText("THE LAST ONE", 256, 90); g.font = "bold 40px serif"; g.fillText("DO NOT WAKE HIM", 256, 150); });
    nk(plane(G, P(0, 0.72, 1.705), 1.7, 0.64, "z+", new THREE.MeshBasicMaterial({ map: pq })));
    // the Minster: nave + two west towers in pale stone, the towers and the upper nave sealed in black glass with cyan seams
    boxMesh(G, P(-10, 0, -70), P(10, 22, -44), stone); for (const s of [-1, 1]) boxMesh(G, P(s > 0 ? 3 : -9, 0, -44), P(s > 0 ? 9 : -3, 44, -38), stone);
    nk(plane(G, P(0, 11, -43.9), 4.6, 16, "z+", basic("#141820"))); boxMesh(G, P(-3, 22, -44), P(3, 26, -43.8), stone);
    for (const s of [-1, 1]) { const x0 = s > 0 ? 2.6 : -9.4, x1 = s > 0 ? 9.4 : -2.6; boxMesh(G, P(x0, 16, -44.4), P(x1, 46, -37.6), glass);
      for (const x of [x0 + 1.6, (x0 + x1) / 2, x1 - 1.6]) nk(plane(G, P(x, 31, -37.55), 0.08, 30, "z+", cyan)); }
    boxMesh(G, P(-10.4, 15, -70), P(10.4, 23, -44.2), glass); nk(plane(G, P(0, 15.2, -44.15), 20.8, 0.1, "z+", cyan));
    // the city: black towers round the square, four diagonal streets left open
    const win = lam("fwin", { map: ctex("fwinT", 256, 512, (g, r) => { g.fillStyle = "#0e1018"; g.fillRect(0, 0, 256, 512); for (let y = 8; y < 512; y += 22) for (let x = 8; x < 256; x += 26) { g.fillStyle = r() < 0.06 ? "#3a90b8" : r() < 0.5 ? "#161a24" : "#12141c"; g.fillRect(x, y, 16, 12); } }) });
    for (let i = 0; i < 26; i++) { const a = (i / 26) * Math.PI * 2, d = Math.min(...[1, 3, 5, 7].map((k) => Math.abs(((a - (k * Math.PI) / 4 + 3 * Math.PI) % (2 * Math.PI)) - Math.PI)));
      if (d < 0.32) continue; const R = 48 + (i % 3) * 9, x = Math.cos(a) * R, z = 7 + Math.sin(a) * R; if (z < -30 && Math.abs(x) < 26) continue;
      const w = 9 + (i % 4) * 2.5, h = 30 + ((i * 37) % 50); boxMesh(G, P(x - w / 2, 0, z - w / 2), P(x + w / 2, h, z + w / 2), win, 2); }
    // street lamps still burning
    for (const [x, z] of [[-7, 4], [7, 4], [-7, 12], [7, 12]] as [number, number][]) { boxMesh(G, P(x - 0.06, 0, z - 0.06), P(x + 0.06, 4.2, z + 0.06), lam("fpost", { color: "#1a1c22" })); nk(boxMesh(G, P(x - 0.2, 4.1, z - 0.2), P(x + 0.2, 4.35, z + 0.2), basic(hdr("#bfe8ff", 2.0)))); }
    // my pod in its kiosk: white shell, glass lid hinged at the top, a screen above
    const shell = lam("fshell", { color: "#d8dce4" }), metal = lam("fmetal", { color: "#2a2e38" });
    boxMesh(G, P(-2.2, 0, 17.0), P(2.2, 3.4, 17.2), glass); for (const s of [-1, 1]) boxMesh(G, P(s * 2.2 - 0.1, 0, 14.6), P(s * 2.2 + 0.1, 3.4, 17.2), glass); boxMesh(G, P(-2.3, 3.4, 14.4), P(2.3, 3.6, 17.2), glass);
    nk(plane(G, P(0, 3.38, 15.8), 3.6, 0.06, "y-", cyan));
    boxMesh(G, P(-0.75, 0, 15.45), P(0.75, 0.15, 16.95), metal); boxMesh(G, P(-0.75, 0.15, 16.6), P(0.75, 2.45, 16.95), shell);
    for (const s of [-1, 1]) boxMesh(G, P(s * 0.75 - (s > 0 ? 0.12 : 0), 0.15, 15.55), P(s * 0.75 + (s < 0 ? 0.12 : 0), 2.45, 16.95), shell); boxMesh(G, P(-0.78, 2.45, 15.5), P(0.78, 2.6, 16.95), shell);
    nk(plane(G, P(0, 1.3, 16.58), 1.2, 1.9, "z-", basic("#24485e")));
    this.lid = new THREE.Group(); this.lid.position.set(...P(0, 2.45, 15.5)); G.add(this.lid);
    const gm = new THREE.MeshBasicMaterial({ color: "#a8dcff", transparent: true, opacity: 0.12, depthWrite: false }); const lp = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 2.3), gm); lp.position.set(0, -1.15, 0); lp.rotation.y = Math.PI; nk(lp); this.lid.add(lp);
    const scr = ctex("fscr", 512, 192, (g) => { g.fillStyle = "#04101a"; g.fillRect(0, 0, 512, 192); g.fillStyle = "#6ae0ff"; g.textAlign = "center"; g.font = "bold 40px monospace"; g.fillText("REVIVAL COMPLETE", 256, 64); g.font = "bold 92px monospace"; g.fillText("YEAR 3026", 256, 160); });
    nk(plane(G, P(0, 2.95, 15.45), 1.7, 0.64, "z-", new THREE.MeshBasicMaterial({ map: scr, color: new THREE.Color(1.4, 1.4, 1.4) })));
  }
  private updateFut(t: number) { this.lid.rotation.x = -1.7 * podLid(t); }
  private stageFut(_pl: string, t: number): Stand[] {
    const st: Stand[] = [];
    st.push({ who: "narr", pos: NARR_F(t), fo: { mode: narrWalkF(t) ? "stroll" : "stand", phase: t * 1.6, expr: youExprF(t) as Expr, blink: true } });
    st.push({ who: "narr", pos: STATUE_P, scale: STATUE_S, stone: true, fo: { mode: "stand", expr: "neutral", look: statueLook(t), blink: false } });
    if (t >= FW.then - 0.8) FCROWD.forEach((_, i) => st.push({ who: "grey", pos: fcrowdPos(i, t), fo: { mode: fcrowdWalk(t) ? "march" : "stand", phase: t * 1.4, headTilt: t > FW.kneels ? 12 : 0 } }));
    return st;
  }
  // ---------------- moon2: a caravan park on the cliffs at Whitby (CLIFF): cliff top y 0 for z < 0, beach y -30 below, the sea from z = seaZ(t) ----------------
  private cliffG = new THREE.Group(); private seaM!: THREE.Mesh; private eyeS!: THREE.Sprite; private eyeC!: HTMLCanvasElement; private eyeT!: THREE.CanvasTexture; private eyeKey = "";
  private buildCliff() {
    const G = this.cliffG, P = (x: number, y: number, z: number): V3 => [CLIFF[0] + x, CLIFF[1] + y, CLIFF[2] + z]; this.root.add(G);
    const nk = (m: THREE.Object3D) => { m.layers.set(NOINK); return m; };
    const grass = lam("kgrass", { map: ctex("kgrassT", 512, 512, (g, r) => { g.fillStyle = "#3a5a34"; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 2500; i++) { g.fillStyle = r() < 0.5 ? "rgba(20,40,20,.35)" : "rgba(120,160,100,.2)"; g.fillRect(r() * 512, r() * 512, 2, 6); } }) });
    const rock = lam("krock", { map: ctex("krockT", 512, 512, (g, r) => { g.fillStyle = "#5a5048"; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 300; i++) { g.fillStyle = r() < 0.5 ? "rgba(30,25,20,.35)" : "rgba(150,140,120,.2)"; g.fillRect(r() * 512, r() * 512, 20 + r() * 60, 4 + r() * 10); } }) });
    const sand = lam("ksand", { map: ctex("ksandT", 512, 512, (g, r) => { g.fillStyle = "#6a6458"; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 1200; i++) { g.fillStyle = r() < 0.5 ? "rgba(40,40,46,.25)" : "rgba(160,170,180,.15)"; g.fillRect(r() * 512, r() * 512, 30, 2); } }) });
    grass.map!.wrapS = grass.map!.wrapT = THREE.RepeatWrapping; grass.map!.repeat.set(20, 20); sand.map!.wrapS = sand.map!.wrapT = THREE.RepeatWrapping; sand.map!.repeat.set(30, 30);
    boxMesh(G, P(-80, -0.3, -80), P(80, 0, 0), grass); boxMesh(G, P(-80, -31, -2), P(80, -0.3, 3), rock, 2); boxMesh(G, P(-80, -31, 3), P(80, -30, 200), sand);
    this.seaM = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), lam("ksea", { color: "#1c2a44" })); this.seaM.rotation.x = -Math.PI / 2; G.add(this.seaM);
    // fence along the edge, path lamps
    const wood = lam("kwood", { color: "#5a4632" }); for (let x = -30; x <= 30; x += 2.5) boxMesh(G, P(x - 0.05, 0, -1.05), P(x + 0.05, 1.0, -0.95), wood);
    boxMesh(G, P(-30, 0.85, -1.03), P(30, 0.92, -0.97), wood); boxMesh(G, P(-30, 0.45, -1.03), P(30, 0.52, -0.97), wood);
    for (const x of [-12, 8]) { boxMesh(G, P(x - 0.05, 0, -4.2), P(x + 0.05, 2.6, -4.1), lam("kpost", { color: "#202024" })); nk(boxMesh(G, P(x - 0.14, 2.5, -4.25), P(x + 0.14, 2.75, -4.05), basic(hdr("#ffcf8a", 2.2)))); }
    // caravans: two rows; the neighbour's (x 3, z -7) has its door open and her slippers on the step
    const cv = lam("kcar", { color: "#e6e0d0" }), stripe = lam("kstripe", { color: "#3a6a8a" }), dark = lam("kdark", { color: "#0c0c12" });
    const car = (x: number, z: number, open: boolean, lit: boolean) => { boxMesh(G, P(x - 2.6, 0.45, z - 1.1), P(x + 2.6, 2.55, z + 1.1), cv); boxMesh(G, P(x - 2.62, 1.1, z + 1.1), P(x + 2.62, 1.25, z + 1.13), stripe);
      boxMesh(G, P(x - 2.7, 2.55, z - 1.2), P(x + 2.7, 2.65, z + 1.2), lam("kroof", { color: "#b8b2a2" }));
      for (const wx of [x - 1.8, x + 1.6]) nk(plane(G, P(wx, 1.75, z + 1.115), 1.0, 0.6, "z+", basic(lit ? hdr("#ffcf8a", 1.1) : "#1c2030")));
      boxMesh(G, P(x - 0.35, 0.45, z + 1.1), P(x + 0.35, 2.2, z + 1.13), open ? dark : lam("kdoor", { color: "#d8d2c2" })); boxMesh(G, P(x - 0.45, 0, z + 1.1), P(x + 0.45, 0.45, z + 1.6), lam("kstep", { color: "#7a7a80" }));
      if (open) { boxMesh(G, P(x + 0.35, 0.45, z + 1.13), P(x + 0.4, 2.2, z + 1.85), lam("kdoor", { color: "#d8d2c2" })); nk(plane(G, P(x, 1.3, z + 1.0), 0.66, 1.7, "z+", basic(hdr("#ffd9a0", 0.8))));
        const sl = lam("kslip", { color: "#d87a9a" }); for (const dx of [-0.12, 0.1]) { boxMesh(G, P(x + dx - 0.05, 0.45, z + 1.25), P(x + dx + 0.05, 0.5, z + 1.5), sl); boxMesh(G, P(x + dx - 0.055, 0.5, z + 1.25), P(x + dx + 0.055, 0.53, z + 1.34), lam("kfluff", { color: "#f0d8e0" })); } } };
    for (let i = -3; i <= 3; i++) { car(i * 7 + 3, -7, i === 0, (i + 9) % 3 === 0); car(i * 7, -15, false, i % 2 === 0); }
    // dogs (box dogs) outside the caravans, howling: snouts up
    for (const [x, z] of [[-5, -4.5], [-1.5, -5.2], [9, -4.4]] as [number, number][]) { const d = new THREE.Group(); d.position.set(...P(x, 0, z)); G.add(d); const fur = lam("kdog" + x, { color: x > 0 ? "#c8a070" : "#3a3028" });
      boxMesh(d, [-0.35, 0.3, -0.12], [0.25, 0.55, 0.12], fur); for (const lx of [-0.3, 0.18]) for (const lz of [-0.09, 0.05]) boxMesh(d, [lx, 0, lz], [lx + 0.06, 0.3, lz + 0.05], fur);
      const h = new THREE.Group(); h.position.set(0.25, 0.55, 0); h.rotation.z = 1.0; d.add(h); boxMesh(h, [-0.05, 0, -0.1], [0.15, 0.3, 0.1], fur); boxMesh(h, [0.02, 0.28, -0.05], [0.1, 0.42, 0.05], fur); }
    // boats on the mud
    for (const [x, z, r] of [[-7, 22, 0.3], [4, 26, -0.5], [10, 19, 0.9], [-2, 35, 0.1]] as [number, number, number][]) { const b = new THREE.Group(); b.position.set(...P(x, -30, z)); b.rotation.set(0, r, 0.25); G.add(b);
      boxMesh(b, [-1.6, 0, -0.6], [1.6, 0.6, 0.6], lam("kboat" + x, { color: ["#a83a32", "#2a5a8a", "#e6e0d0", "#3a7a4a"][Math.abs(x) % 4] })); boxMesh(b, [-0.05, 0.6, -0.05], [0.05, 3.2, 0.05], wood); }
    // the new moon: an eye, drawn on a canvas each time its state changes
    this.eyeC = document.createElement("canvas"); this.eyeC.width = this.eyeC.height = 512; this.eyeT = new THREE.CanvasTexture(this.eyeC);
    this.eyeS = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.eyeT, color: new THREE.Color(1.6, 1.55, 1.45), fog: false, depthWrite: false, transparent: true })); this.eyeS.layers.set(NOINK); this.root.add(this.eyeS);
  }
  private drawEye(t: number) {
    const ir = Math.round(eyeIris(t) * 10) / 10, ld = Math.round(eyeLid(t) * 12) / 12, [px, py] = eyePupil(t), k = `${ir}|${ld}|${Math.round(px * 20)}|${Math.round(py * 20)}`;
    if (k === this.eyeKey) return; this.eyeKey = k; const g = this.eyeC.getContext("2d")!, c = 256, R = 200; g.clearRect(0, 0, 512, 512);
    const gl = g.createRadialGradient(c, c, R * 0.9, c, c, 256); gl.addColorStop(0, "rgba(230,225,200,.5)"); gl.addColorStop(1, "rgba(230,225,200,0)"); g.fillStyle = gl; g.fillRect(0, 0, 512, 512);
    g.save(); g.beginPath(); g.ellipse(c, c, R, R * 0.93, 0, 0, Math.PI * 2); g.clip();
    g.fillStyle = "#e8e2cc"; g.fillRect(0, 0, 512, 512); g.fillStyle = "rgba(150,140,120,.35)"; for (const [x, y, r] of [[200, 190, 40], [310, 240, 30], [240, 330, 55], [330, 340, 22], [170, 300, 18]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
    g.globalAlpha = ir; g.strokeStyle = "rgba(160,40,40,.7)"; g.lineWidth = 3; for (let i = 0; i < 18; i++) { const a = i * 0.35; g.beginPath(); g.moveTo(c + Math.cos(a) * R, c + Math.sin(a) * R); g.quadraticCurveTo(c + Math.cos(a + 0.2) * R * 0.75, c + Math.sin(a + 0.2) * R * 0.75, c + Math.cos(a) * R * 0.5, c + Math.sin(a) * R * 0.5); g.stroke(); }
    const ix = c + px * 90, iy = c + py * 90, ig = g.createRadialGradient(ix, iy, 10, ix, iy, 92); ig.addColorStop(0, "#3a2a10"); ig.addColorStop(0.4, "#a8802a"); ig.addColorStop(1, "#5a3a14"); g.fillStyle = ig; g.beginPath(); g.arc(ix, iy, 92, 0, 7); g.fill();
    g.strokeStyle = "#1a0c04"; g.lineWidth = 6; g.stroke(); g.fillStyle = "#050302"; g.beginPath(); g.ellipse(ix, iy, 22, 60, 0, 0, 7); g.fill(); g.globalAlpha = 1;
    if (ld > 0) { g.fillStyle = "#0a0c16"; g.fillRect(0, 0, 512, c - R + 2 * R * ld); g.strokeStyle = "#20222c"; g.lineWidth = 10; g.beginPath(); g.moveTo(0, c - R + 2 * R * ld); g.lineTo(512, c - R + 2 * R * ld); g.stroke(); }
    g.restore(); this.eyeT.needsUpdate = true;
  }
  private updateCliff(t: number) { this.seaM.position.set(CLIFF[0], -29.85, CLIFF[2] + seaZ(t) + 200); }
  private stageCliff(pl: string, t: number): Stand[] {
    const st: Stand[] = [];
    st.push({ who: "narr", pos: NARR_C(t), fo: { mode: narrWalkC(t) ? "stroll" : "stand", phase: t * 1.6, expr: youExprM(t) as Expr, blink: youExprM(t) === "neutral" || youExprM(t) === "nervous" } });
    if (t >= MW.beach - 1) WALKERS.forEach((_, i) => st.push({ who: (["g1", "g2", "g3", "ped2", "ped3", "miss1", "g1", "g2"] as Who[])[i], pos: walkerPos(i, t), fo: { mode: "stroll", phase: t * 1.3 + i, expr: t >= MW.d && t < MW.d + 1.2 && Math.floor(t * 7) % 2 ? "shock" : "dazed", blink: false } }));
    void pl; return st;
  }
  // ---------------- door1: a terraced street in Bristol (DSTR): my house facade z = 0 facing +z, road z 2..9, the terrace opposite z = 11; my hall z < 0 ----------------
  private doorG = new THREE.Group(); private dhallG = new THREE.Group(); private puffs: THREE.Sprite[] = []; private hazard!: THREE.MeshBasicMaterial; private flap!: THREE.Mesh; private pen!: THREE.Group;
  private buildDoor() {
    const G = this.doorG, H = this.dhallG, P = (x: number, y: number, z: number): V3 => [DSTR[0] + x, DSTR[1] + y, DSTR[2] + z]; this.root.add(G); this.root.add(H);
    const nk = (m: THREE.Object3D) => { m.layers.set(NOINK); return m; };
    const brick = (key: string, base: string) => ctex(key, 512, 512, (g, r) => { g.fillStyle = "#3a2a26"; g.fillRect(0, 0, 512, 512);
      for (let y = 0; y < 512; y += 32) for (let x = (y / 32) % 2 ? -32 : 0; x < 512; x += 64) { const c = new THREE.Color(base).offsetHSL(0, 0, (r() - 0.5) * 0.08); g.fillStyle = "#" + c.getHexString(); g.fillRect(x + 3, y + 3, 58, 26); } });
    const brA = lam("dbrickA", { map: brick("dbrA", "#8a4a3a") }), brB = lam("dbrickB", { map: brick("dbrB", "#7a5a4a") });
    const slab = lam("dslab", { map: tiles("dslabT", "#6a6a70", "#5e5e64", 12) }), road = lam("droad", { color: "#24252b" }), kerb = lam("dkerb", { color: "#8a8a90" });
    const dark = lam("ddark", { color: "#1a1820" }), sill = lam("dsill", { color: "#d8d2c4" }), doorM = lam("ddoorM", { color: "#1f3a6a" }), brass = lam("dbrass", { color: "#c9a256" });
    boxMesh(G, P(-40, -0.12, 2), P(40, -0.02, 9), road); boxMesh(G, P(-40, -0.1, 0), P(40, 0, 2), slab, 1); boxMesh(G, P(-40, -0.1, 9), P(40, 0, 11), slab, 1);
    boxMesh(G, P(-40, -0.12, 1.9), P(40, 0.02, 2.05), kerb); boxMesh(G, P(-40, -0.12, 8.95), P(40, 0.02, 9.1), kerb);
    for (let x = -36; x < 40; x += 6) { const m = basic("#e8e4dc"); boxMesh(G, P(x - 0.6, -0.015, 5.45), P(x + 0.6, -0.005, 5.55), m); } // centre line
    const winLit = (k: number) => basic(hdr(k ? "#ffcf8a" : "#2a2c3a", k ? 1.1 : 1));
    // my terrace (z 0, faces +z): door every 5 m, my door at x 0 (blue, 47)
    for (let i = -7; i <= 7; i++) { const x = i * 5, br = i % 2 ? brB : brA;
      boxMesh(G, P(x - 2.5, 0, -0.6), P(x - 0.45, 6.2, 0), br, 1.5); boxMesh(G, P(x + 0.45, 0, -0.6), P(x + 2.5, 6.2, 0), br, 1.5); boxMesh(G, P(x - 0.45, 2.1, -0.6), P(x + 0.45, 6.2, 0), br, 1.5);
      if (i !== 0) { boxMesh(G, P(x - 0.45, 0, -0.1), P(x + 0.45, 2.1, -0.05), i % 3 ? doorM : lam("ddoorR", { color: "#6a2a2a" })); }
      for (const [wx, wy] of [[x + 1.5, 1.0], [x - 1.5, 3.6], [x + 1.5, 3.6]] as [number, number][]) { plane(G, P(wx, wy + 0.6, 0.01), 1.2, 1.2, "z+", winLit(Math.abs(i * 7 + wy) % 3 === 0 ? 1 : 0)); boxMesh(G, P(wx - 0.7, wy - 0.06, 0), P(wx + 0.7, wy, 0.08), sill); }
      boxMesh(G, P(x - 2.5, 6.2, -1.5), P(x + 2.5, 6.4, 0.2), lam("droof", { color: "#3a3a44" })); }
    // my door: inside the hall group too (both faces), letterbox flap + peephole, number 47
    boxMesh(G, P(-0.45, 0, -0.06), P(0.45, 2.1, -0.01), doorM); boxMesh(G, P(-0.16, 0.98, -0.01), P(0.16, 1.04, 0.01), brass); boxMesh(G, P(-0.02, 1.54, -0.01), P(0.02, 1.58, 0.01), brass);
    const num = ctex("d47", 128, 128, (g) => { g.fillStyle = "#c9a256"; g.font = "bold 90px Georgia"; g.textAlign = "center"; g.fillText("47", 64, 96); }); nk(plane(G, P(0, 1.78, 0.0), 0.2, 0.2, "z+", basic("#ffffff", { map: num, transparent: true })));
    const porch = basic(hdr("#ffe2a8", 1.6)); nk(cyl(G, P(0.62, 2.05, 0.06), 0.07, 0.16, porch));
    // the terrace opposite (z 11, faces -z): one ground-floor window open onto a lit front room (the neighbour's)
    for (let i = -7; i <= 7; i++) { const x = i * 5 + 1, br = i % 2 ? brA : brB;
      if (i === -1) { boxMesh(G, P(x - 2.5, 0, 11), P(x - 2.2, 6.2, 11.6), br, 1.5); boxMesh(G, P(x - 0.4, 0, 11), P(x + 2.5, 6.2, 11.6), br, 1.5);
        boxMesh(G, P(x - 2.2, 0, 11), P(x - 0.4, 0.9, 11.6), br, 1.5); boxMesh(G, P(x - 2.2, 2.3, 11), P(x - 0.4, 6.2, 11.6), br, 1.5); boxMesh(G, P(x - 2.3, 0.84, 10.9), P(x - 0.3, 0.9, 11.05), sill);
        const room = lam("dnroom", { color: "#c8a070" }, 1.6); boxMesh(G, P(x - 2.5, 0, 13.4), P(x + 0.5, 3, 13.5), room); boxMesh(G, P(x - 2.5, -0.05, 11.6), P(x + 0.5, 0, 13.5), lam("dnfloor", { color: "#6a4a30" }));
        boxMesh(G, P(x - 2.6, 0, 11.6), P(x - 2.5, 3, 13.5), room); boxMesh(G, P(x + 0.4, 0, 11.6), P(x + 0.5, 3, 13.5), room); boxMesh(G, P(x - 2.5, 3, 11.6), P(x + 0.5, 3.1, 13.5), room);
        nk(cyl(G, P(x - 1.3, 2.75, 12.8), 0.12, 0.2, basic(hdr("#ffd9a0", 2.2))));
      } else { boxMesh(G, P(x - 2.5, 0, 11), P(x + 2.5, 6.2, 11.6), br, 1.5); for (const [wx, wy] of [[x - 1.5, 1.0], [x - 1.5, 3.6], [x + 1.5, 3.6]] as [number, number][]) { plane(G, P(wx, wy + 0.6, 10.99), 1.2, 1.2, "z-", winLit(Math.abs(i * 5 + wy) % 4 === 0 ? 1 : 0)); boxMesh(G, P(wx - 0.7, wy - 0.06, 10.92), P(wx + 0.7, wy, 11), sill); } }
      boxMesh(G, P(x + 0.55, 0, 10.94), P(x + 1.45, 2.1, 11), i % 2 ? doorM : lam("ddoorG", { color: "#2a4a2a" })); boxMesh(G, P(x - 2.5, 6.2, 11), P(x + 2.5, 6.4, 12.6), lam("droof", { color: "#3a3a44" })); }
    // street lamps
    for (const x of [-14, 6, 26]) { boxMesh(G, P(x - 0.06, 0, 1.6), P(x + 0.06, 5.2, 1.72), dark); boxMesh(G, P(x - 0.06, 5.1, 1.6), P(x + 0.06, 5.2, 2.6), dark); nk(boxMesh(G, P(x - 0.18, 4.98, 2.4), P(x + 0.18, 5.1, 2.8), basic(hdr("#ffb860", 2.4)))); }
    // the van: white courier van at the kerb, facing +x, engine running, hazards on; the driver's door (road side, +z) open
    const vanW = lam("dvan", { color: "#e8e8ea" }), glass = lam("dglass", { color: "#20242c" }), tyre = lam("dtyre", { color: "#151518" });
    boxMesh(G, P(2.4, 0.45, 2.35), P(6.7, 2.55, 4.35), vanW); boxMesh(G, P(6.7, 0.45, 2.35), P(8.2, 0.8, 4.35), vanW); boxMesh(G, P(6.7, 2.1, 2.35), P(7.6, 2.2, 4.35), vanW); boxMesh(G, P(6.7, 0.8, 2.35), P(7.6, 2.1, 2.45), vanW); boxMesh(G, P(7.6, 0.8, 2.35), P(8.2, 1.3, 4.35), vanW); boxMesh(G, P(6.7, 0.8, 4.25), P(6.85, 2.1, 4.35), vanW);
    boxMesh(G, P(7.6, 1.3, 2.45), P(7.95, 2.0, 4.25), glass); 
    for (const [x, z] of [[3.3, 2.3], [3.3, 4.4], [7.2, 2.3], [7.2, 4.4]] as [number, number][]) cyl(G, P(x, 0.38, z), 0.38, 0.22, tyre, 18, "z");
    const logo = ctex("dvanlogo", 512, 160, (g) => { g.fillStyle = "#e0b43a"; g.fillRect(0, 50, 512, 60); g.fillStyle = "#3a2a1a"; g.font = "bold 64px Impact"; g.fillText("SWIFTDROP", 24, 100); });
    nk(plane(G, P(4.5, 1.6, 4.36), 3.6, 1.1, "z+", basic("#ffffff", { map: logo }))); nk(plane(G, P(4.5, 1.6, 2.34), 3.6, 1.1, "z-", basic("#ffffff", { map: logo })));
    nk(boxMesh(G, P(8.2, 0.7, 2.5), P(8.22, 0.9, 2.9), basic(hdr("#fff6dc", 2.0)))); nk(boxMesh(G, P(8.2, 0.7, 3.8), P(8.22, 0.9, 4.2), basic(hdr("#fff6dc", 2.0))));
    this.hazard = basic(hdr("#ffa020", 2.4)); for (const [x, z] of [[8.21, 2.4], [8.21, 4.3], [2.39, 2.4], [2.39, 4.3]] as [number, number][]) nk(boxMesh(G, P(x - 0.01, 1.0, z - 0.06), P(x + 0.01, 1.12, z + 0.06), this.hazard));
    // the cab inside: seat with the empty uniform folded on it (seen through the open driver's door)
    boxMesh(G, P(7.55, 0.6, 4.35), P(7.6, 2.0, 5.1), vanW); // the open door, swung out at its front hinge
    boxMesh(G, P(7.2, 0.8, 3.4), P(7.75, 1.0, 4.1), dark); boxMesh(G, P(7.15, 1.0, 3.4), P(7.25, 1.75, 4.1), dark);
    const uni = ctex("duniform", 512, 512, (g) => { g.lineJoin = "round"; g.strokeStyle = "#120c10"; g.lineWidth = 10;
      g.fillStyle = "#6e4b2a"; g.beginPath(); g.moveTo(80, 120); g.lineTo(430, 110); g.lineTo(470, 420); g.lineTo(50, 430); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = "#e0b43a"; g.fillRect(56, 270, 406, 30); g.strokeRect(56, 270, 406, 30); g.fillStyle = "#c9a256"; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(250, 150 + i * 70, 12, 0, 7); g.fill(); g.stroke(); }
      g.fillStyle = "#6e4b2a"; g.beginPath(); g.ellipse(360, 80, 90, 50, 0.2, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#e0b43a"; g.fillRect(280, 84, 160, 16);
      g.fillStyle = "#f2efe6"; g.fillRect(120, 160, 70, 90); g.strokeRect(120, 160, 70, 90); g.fillStyle = "#c8c0b4"; g.fillRect(132, 172, 46, 40); });
    const um = nk(plane(G, P(7.47, 1.02, 3.75), 0.62, 0.62, "y+", basic("#ffffff", { map: uni, transparent: true })));  void um;
    for (let i = 0; i < 6; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ color: new THREE.Color("#c8ccd4"), transparent: true, opacity: 0, depthWrite: false })); sp.layers.set(NOINK); G.add(sp); this.puffs.push(sp); }
    // my hall (z < 0): narrow, wallpaper, wood floor, stairs going up on the right, a ceiling bulb
    const wp = lam("dwall", { map: ctex("dwallT", 512, 512, (g, r) => { g.fillStyle = "#b9a98a"; g.fillRect(0, 0, 512, 512); g.strokeStyle = "rgba(90,70,50,.25)"; g.lineWidth = 6; for (let x = 0; x < 512; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke(); } for (let i = 0; i < 80; i++) { g.fillStyle = "rgba(120,90,60,.2)"; g.beginPath(); g.arc(r() * 512, r() * 512, 6, 0, 7); g.fill(); } }) });
    const wood = lam("dwood", { map: tiles("dwoodT", "#7a5a3c", "#6a4c32", 6) });
    boxMesh(H, P(-0.6, -0.1, -4.8), P(0.6, 0, -0.05), wood, 1); boxMesh(H, P(-0.6, 2.45, -4.8), P(0.6, 2.55, -0.05), lam("dceil", { color: "#e4ddd0" }));
    boxMesh(H, P(-0.7, 0, -4.8), P(-0.6, 2.5, -0.05), wp, 1.5); boxMesh(H, P(0.6, 0, -4.8), P(0.7, 2.5, -0.05), wp, 1.5); boxMesh(H, P(-0.6, 0, -4.9), P(0.6, 2.5, -4.8), wp, 1.5);
    for (let k = 0; k < 9; k++) boxMesh(H, P(0.15, 0, -2.6 - k * 0.24), P(0.6, 0.2 + k * 0.22, -2.36 - k * 0.24), wood);
    boxMesh(H, P(-0.45, 0, -0.08), P(0.45, 2.1, -0.04), doorM); boxMesh(H, P(-0.6, 2.1, -0.08), P(0.6, 2.5, -0.04), wp);
    boxMesh(H, P(-0.6, 0, -0.08), P(-0.45, 2.1, -0.04), wp); boxMesh(H, P(0.45, 0, -0.08), P(0.6, 2.1, -0.04), wp);
    const brH = basic("#b8923e"); boxMesh(H, P(-0.17, 0.96, -0.1), P(0.17, 0.99, -0.08), brH); boxMesh(H, P(-0.17, 1.03, -0.1), P(0.17, 1.06, -0.08), brH); boxMesh(H, P(-0.17, 0.99, -0.085), P(0.17, 1.03, -0.08), basic("#050506")); boxMesh(H, P(-0.025, 1.53, -0.1), P(0.025, 1.59, -0.08), brass);
    this.flap = boxMesh(H, P(-0.15, 0.99, -0.095), P(0.15, 1.03, -0.088), brH);
    this.pen = new THREE.Group(); H.add(this.pen); cyl(this.pen, [0, 0, 0], 0.008, 0.16, lam("dpen", { color: "#1d2a6a" }), 10, "z"); cyl(this.pen, [0, 0, 0.09], 0.004, 0.03, brass, 8, "z");
    nk(cyl(H, P(0, 2.38, -2.2), 0.07, 0.12, basic(hdr("#ffe8c0", 2.2)))); boxMesh(H, P(-0.6, 0, -1.2), P(-0.25, 0.85, -0.75), lam("dshoe", { color: "#5a4a3a" }));
  }
  private updateDoor(t: number) {
    const P = (x: number, y: number, z: number): [number, number, number] => [DSTR[0] + x, DSTR[1] + y, DSTR[2] + z];
    this.hazard.color.copy(hdr("#ffa020", Math.floor(t * 1.6) % 2 ? 2.4 : 0.15));
    this.puffs.forEach((sp, i) => { const u = (t * 0.7 + i / 6) % 1; sp.position.set(...P(2.2 - u * 0.8, 0.35 + u * 0.5, 3.0 + 0.2 * Math.sin(i))); sp.scale.setScalar(0.15 + u * 0.5); (sp.material as THREE.SpriteMaterial).opacity = 0.35 * (1 - u); });
    this.flap.rotation.x = 0; this.flap.position.z = flapOpen(t) ? -0.03 : 0; this.flap.position.y = flapOpen(t) ? 0.03 : 0;
    const u = penOut(t); this.pen.visible = u > 0; this.pen.position.set(...P(0.02, 1.01, -0.05 - 0.12 * u)); this.pen.rotation.y = 0.08;
  }
  private stageDoor(pl: string, t: number): Stand[] {
    const st: Stand[] = [];
    if (pl === "dhall") { st.push({ who: "narr", pos: NARR_D, fo: { mode: "stand", expr: youExprD(t) as Expr, blink: youExprD(t) !== "shock" } }); return st; }
    st.push({ who: "mimic", pos: mimPos(t), scale: MIM_S, fo: { mode: "stand", talk: mimTalk(t) ? 1 : 0, headTilt: mimSide(t) ? 1 : 0 } as FrontOpts });
    if (twoShown(t)) for (const p of [NB1, NB2]) st.push({ who: "g1", pos: p, fo: { mode: "stand", expr: "dazed", blink: false } });
    return st;
  }
  // ---------------- lift1: a tower block lift in Birmingham (LIFT origin: cab x -1..1, z 0..2, door at z 0; the -1 corridor z < 0) + the tower outside (TOWER) ----------------
  private liftG = new THREE.Group(); private towerG = new THREE.Group(); private ldL!: THREE.Mesh; private ldR!: THREE.Mesh; private lPanel!: THREE.MeshBasicMaterial; private lDisp!: THREE.MeshBasicMaterial; private lTube!: THREE.MeshBasicMaterial;
  private buildLift() {
    const G = this.liftG, P = (x: number, y: number, z: number): V3 => [LIFT[0] + x, LIFT[1] + y, LIFT[2] + z]; this.root.add(G); this.root.add(this.towerG);
    const nk = (m: THREE.Object3D) => { m.layers.set(NOINK); return m; }, Hc = 2.3;
    const stT = ctex("lsteel", 512, 512, (g, r) => { g.fillStyle = "#8a9098"; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 900; i++) { g.fillStyle = r() < 0.5 ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.08)"; g.fillRect(r() * 512, r() * 512, 1 + r() * 2, 40 + r() * 160); }
      g.strokeStyle = "rgba(30,30,40,.35)"; g.lineWidth = 2; for (let i = 0; i < 40; i++) { g.beginPath(); const x = r() * 512, y = r() * 512; g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 120, y + (r() - 0.5) * 30); g.stroke(); }
      g.font = "bold 70px Impact"; g.fillStyle = "rgba(40,30,60,.55)"; g.save(); g.translate(120, 380); g.rotate(-0.15); g.fillText("KEZ 0121", 0, 0); g.restore(); g.fillStyle = "rgba(200,40,40,.4)"; g.font = "bold 40px Arial"; g.fillText("DONT PRESS 0", 260, 140); });
    const steel = lam("lsteelM", { map: stT }), floorM = lam("lfloor", { map: tiles("lfloorT", "#3a3a40", "#2c2c32", 10) }), ceil = lam("lceil", { color: "#4a4e58" });
    boxMesh(G, P(-1.05, -0.1, 0), P(1.05, 0, 2.05), floorM, 1); boxMesh(G, P(-1.1, Hc, -0.05), P(1.1, Hc + 0.1, 2.1), ceil);
    boxMesh(G, P(-1.1, 0, 0), P(-1.0, Hc, 2.05), steel, 1.2); boxMesh(G, P(1.0, 0, 0), P(1.1, Hc, 2.05), steel, 1.2); boxMesh(G, P(-1.0, 0, 1.98), P(1.0, Hc, 2.05), steel, 1.2);
    boxMesh(G, P(-1.1, 0, -0.08), P(-0.5, Hc, 0), steel, 1.2); boxMesh(G, P(0.5, 0, -0.08), P(1.1, Hc, 0), steel, 1.2); boxMesh(G, P(-0.5, 2.0, -0.08), P(0.5, Hc, 0), steel, 1.2);
    boxMesh(G, P(-0.95, 0.9, 1.9), P(0.95, 0.95, 1.95), lam("lrail", { color: "#c8ccd2" }));
    const dm = lam("ldoor", { map: stT }); this.ldL = boxMesh(G, P(-0.51, 0, -0.05), P(0.005, 2.0, -0.02), dm, 1.2); this.ldR = boxMesh(G, P(-0.005, 0, -0.05), P(0.51, 2.0, -0.02), dm, 1.2);
    this.lTube = basic(hdr("#e8f4ff", 2.2)); nk(plane(G, P(0, Hc - 0.01, 1.0), 0.5, 1.4, "y-", this.lTube));
    this.lPanel = basic(new THREE.Color(1, 1, 1)); nk(plane(G, P(0.72, 1.25, 0.012), 0.3, 0.66, "z+", this.lPanel));
    this.lDisp = basic(new THREE.Color(1, 1, 1)); nk(plane(G, P(0, 2.12, 0.012), 0.3, 0.13, "z+", this.lDisp));
    // the -1 corridor: bare concrete, pipes, a wet floor, one orange bulb
    const con = lam("lcon", { map: plaster("lconT", "#5a5650") }), wetT = lam("lwet", { color: "#2a2824" });
    boxMesh(G, P(-1.2, -0.1, -7.5), P(1.2, 0, -0.08), wetT, 1); boxMesh(G, P(-1.3, Hc, -7.5), P(1.3, Hc + 0.1, -0.08), con, 2);
    boxMesh(G, P(-1.3, 0, -7.5), P(-1.2, Hc, -0.08), con, 2); boxMesh(G, P(1.2, 0, -7.5), P(1.3, Hc, -0.08), con, 2); boxMesh(G, P(-1.3, 0, -7.6), P(1.3, Hc, -7.5), con, 2);
    const pipe = lam("lpipe", { color: "#3a3430" }); for (const x of [-0.9, -0.75, 0.85]) cyl(G, P(x, Hc - 0.12, -3.8), 0.05, 7.4, pipe, 8, "z");
    cyl(G, P(0, Hc - 0.15, -1.6), 0.006, 0.3, pipe, 4); const bulb = basic(hdr("#ffa040", 3.0), { fog: false }); const b = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 10), bulb); b.position.set(...P(0, Hc - 0.32, -1.6)); nk(b); G.add(b);
    const pool = new THREE.MeshBasicMaterial({ map: poolTex(), color: new THREE.Color("#ff9040"), transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending });
    nk(plane(G, P(0, 0.012, -1.8), 3.2, 3.2, "y+", pool)); nk(plane(G, P(-1.19, 1.2, -1.8), 2.6, 2.6, "x+", pool)); nk(plane(G, P(1.19, 1.2, -1.8), 2.6, 2.6, "x-", pool));
    nk(plane(G, P(0, 1.6, -0.09), 0.6, 0.2, "z-", basic(new THREE.Color(1, 1, 1), { map: ctex("lsignm1", 256, 96, (g) => { g.fillStyle = "#1a1a1a"; g.fillRect(0, 0, 256, 96); g.fillStyle = "#ff5030"; g.font = "bold 64px monospace"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("-1", 128, 50); }) })));
    // the tower outside: 16 floors of lit and dark windows; the whole of floor 12 dark
    const T = this.towerG, Q = (x: number, y: number, z: number): V3 => [TOWER[0] + x, TOWER[1] + y, TOWER[2] + z];
    const winT = ctex("ltower", 512, 1024, (g, r) => { g.fillStyle = "#4a4a52"; g.fillRect(0, 0, 512, 1024); for (let f = 0; f < 16; f++) for (let c = 0; c < 8; c++) { const y = 1024 - (f + 1) * 64 + 14, x = 10 + c * 63;
      g.fillStyle = f === 11 ? "#08080c" : r() < 0.45 ? (r() < 0.7 ? "#f2c070" : "#b8d0f0") : "#16161e"; g.fillRect(x, y, 44, 36); g.fillStyle = "#2a2a30"; g.fillRect(x - 4, y + 38, 52, 4); } });
    boxMesh(T, Q(-8, 0, -6), Q(8, 51.2, 0), lam("ltw", { map: winT }), 1); boxMesh(T, Q(-40, -0.1, -40), Q(40, 0, 60), lam("lgr", { color: "#2c2e34" }), 1);
    cyl(T, Q(4, 2.5, 8), 0.06, 5, pipe, 6); const lamp = basic(hdr("#ffb060", 3), { fog: false }); const lb = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), lamp); lb.position.set(...Q(4, 5.1, 8)); nk(lb); T.add(lb);
  }
  private updateLift(t: number) {
    const k = liftDoor(t); const bl = (this.ldL.userData.x0 ??= this.ldL.position.x), br = (this.ldR.userData.x0 ??= this.ldR.position.x); this.ldL.position.x = bl - 0.48 * k; this.ldR.position.x = br + 0.48 * k;
    this.lTube.color.copy(hdr("#e8f4ff", 2.2 * cabFlick(t)));
    const z = zeroGlow(t), l12 = lit12(t); this.lPanel.map = ctex(`lpan_${z.toFixed(2)}_${l12 ? 1 : 0}`, 512, 1100, (g) => { g.fillStyle = "#9aa2ac"; g.fillRect(0, 0, 512, 1100); g.strokeStyle = "#3a3f4c"; g.lineWidth = 8; g.strokeRect(8, 8, 496, 1084);
      const btn = (cx: number, cy: number, lb: string, lit: number, red = false) => { g.fillStyle = "#2b2f3a"; g.beginPath(); g.arc(cx, cy, 48, 0, 7); g.fill();
        g.fillStyle = lit > 0 ? (red ? `rgb(255,${Math.round(120 - 60 * lit)},${Math.round(60 - 40 * lit)})` : "#ffb040") : "#d8dde3"; g.beginPath(); g.arc(cx, cy, 39, 0, 7); g.fill();
        if (lit > 0 && red) { g.shadowColor = "#ff4020"; g.shadowBlur = 40 * lit; g.beginPath(); g.arc(cx, cy, 39, 0, 7); g.fill(); g.shadowBlur = 0; }
        g.fillStyle = "#1c1f28"; g.font = "bold 46px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(lb, cx, cy + 2); };
      for (let i = 0; i < 6; i++) { const y = 760 - i * 124; btn(170, y, String(2 * i + 1), 0); btn(342, y, String(2 * i + 2), i === 5 && l12 ? 1 : 0); }
      btn(256, 880, "G", 0); btn(256, 985, "0", z, true); });
    this.lDisp.map = ctex("ldisp" + liftDisp(t), 256, 112, (g) => { g.fillStyle = "#14060a"; g.fillRect(0, 0, 256, 112); g.fillStyle = liftDisp(t) === "-1" ? "#ff3020" : "#ff8a2a"; g.font = "bold 84px monospace"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(liftDisp(t), 128, 60); });
  }
  private stageLift(t: number): Stand[] {
    const st: Stand[] = [{ who: "narr", pos: LYOU, fo: { mode: "stand", expr: youExprL(t) as Expr, blink: youExprL(t) !== "shock" } }];
    if (attShown(t)) st.push({ who: "attendant", pos: ATT_P, scale: ATT_S, fo: { mode: "stand", talk: attTalk(t) ? 1 : 0 } as FrontOpts });
    if (t >= 45.3) NEIGH.forEach((n) => st.push({ who: n.who as Who, pos: n.p, fo: { mode: "stand", expr: "dazed", blink: false, headTilt: n.tilt } }));
    return st;
  }
  private updateParty(t: number) {
    const P = (x: number, y: number, z: number): [number, number, number] => [PARTY[0] + x, PARTY[1] + y, PARTY[2] + z];
    const live = bulbsLive(t);
    this.bulbs.forEach((m, i) => { if (live) m.color.setHSL(((i * 0.17 + t * 0.35) % 1), 0.85, 0.55).multiplyScalar(2.0); else m.color.copy(hdr("#ff2a1a", 0.55)); });
    this.spkLed.color.copy(t < 5.32 ? hdr("#40ff80", 2.0) : hdr("#ff3020", Math.floor(t * 2) % 2 ? 1.6 : 0.2));
    const lk = cornerLamp(t); this.lampM.color.copy(hdr("#ffd9a0", 2.4 * lk)); this.lampPool.opacity = 0.5 * lk; this.lampWall.opacity = 0.4 * lk;
    const on = thoughtsOn(t);
    this.thinks.forEach((sp, i) => { const th = THOUGHTS[i], gp = GUESTS[th.g].p; sp.visible = false && on; const pop = Math.min(1, Math.max(0, (t - 7.47 - i * 0.12) / 0.2));
      sp.position.set(gp[0] + th.dx, gp[1] + 2.0 + th.dy + 0.025 * Math.sin(t * 2.2 + i * 1.7), gp[2]); sp.scale.set(0.8 * pop, 0.25 * pop, 1); });
    this.jayT.visible = false && jayThought(t); this.jayT.position.set(JAY_P[0], 2.05 + 0.02 * Math.sin(t * 3), JAY_P[2]);
    this.countS.visible = countOn(t);
    if (this.countS.visible) { const str = countStr(t); (this.countS.material as THREE.SpriteMaterial).map = ctex("pcount" + str, 512, 170, (g) => { g.clearRect(0, 0, 512, 170); g.fillStyle = "#ffffff"; g.font = "bold 120px Georgia"; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = "#8ab4ff"; g.shadowBlur = 30; g.fillText(str, 256, 88); });
      this.countS.position.set(...P(2.5, 2.38, -3.05)); }
    void TALL_P; void YOU_P;
  }
  private stageParty(t: number): Stand[] {
    const st: Stand[] = [];
    st.push({ who: "narr", pos: YOU_P, fo: { mode: "stand", expr: youExprP(t) as Expr, blink: youExprP(t) !== "shock" } });
    st.push({ who: "jayA", pos: JAY_P, fo: { mode: "stand", expr: jayExprP(t) as Expr, blink: t < 31.17, headTilt: t >= 31.17 ? 0.05 : 0 } });
    const empty = guestEmpty(t), moods: Expr[] = ["nervous", "smile", "neutral", "nervous", "stern", "pained", "neutral"];
    GUESTS.forEach((g, i) => st.push({ who: g.who as Who, pos: g.p, fo: { mode: "stand", expr: empty ? "dazed" : moods[i], blink: !empty, headTilt: g.tilt * (empty ? 2.5 : 1) } }));
    if (tallShown(t)) st.push({ who: "nomouth", pos: TALL_P, scale: 1.2, fo: { mode: "stand", headTilt: 6 } });
    return st;
  }
  private stageRoom(t: number, id: number): Stand[] {
    const st: Stand[] = [];
    if (SHOTS[id - 1].place === "phonef") return st;
    st.push({ who: "narr", pos: youPos(t), fo: { mode: "stand", expr: youExpr(t) as Expr, look: 0, blink: youExpr(t) !== "shock", ...(youPhone(t) ? { prop: ["phone", 0, 0] } : {}) } });
    if (otherShown(t)) st.push({ who: "narr", pos: otherPos(t), fo: { mode: "stand", expr: otherExpr(t) as Expr, blink: false, headTilt: otherTilt(t) } });
    return st;
  }
  private stageCall(id: number, t: number): Stand[] {
    const st: Stand[] = [];
    if (!PEEP(id)) {
      const p = kidPos("narr", t), jit = sinceTap(t) < 0.12 ? 0.004 : 0; // a flinch on every knock
      st.push({ who: "kidn", pos: [p[0] + jit, p[1], p[2]], fo: { mode: kidWalking("narr", t) ? "stroll" : "stand", phase: strideLock((tt) => kidPos("narr", tt), 0, t, 0.5), expr: kidExpr("narr", t) as Expr, look: 0, ...(kidPhone(t) ? { prop: ["phone", 0, 0] } : {}) } });
      if (realShown(t)) st.push({ who: "mumr", pos: realPos(t), fo: { mode: realWalking(t) ? "stroll" : "stand", phase: strideLock(realPos, 0, t, 0.5), expr: realExpr(t) as Expr, blink: t > T_INSIDE ? false : undefined, headTilt: t > T_INSIDE ? 0.09 : -0.03 } });
    }
    st.push({ who: "mum", pos: copyPos(t), fo: { mode: "stand", expr: copyExpr(t) as Expr, blink: false, headTilt: copyTilt(t) } });
    void kidHidden; void thingShown; void thingPos; void thingScale; void thingTilt; void thingExpr; void mayaShown; void mayaTilt; void kidWalking;
    return st;
  }

  /** who stands where in shot id at time t */
  /** WHAT IF THE SUN WENT OUT: you, the lunch crowd, the frost one */
  /** WHAT IF EARTH STOPPED SPINNING: just me (the hand, the fingers and the face are world objects) */
  private stageSpin(id: number, t: number): Stand[] {
    if (id === 12) return []; // the bruise insert
    const tube = SHOTS[id - 1].place === "tube", ex: Expr = tube ? (t < SW.cup + 0.6 ? "neutral" : t < SW.jolt ? "nervous" : t >= SW.back && t < SW.but ? "nervous" : "shock") : "shock";
    return [{ who: "narr", pos: tube ? tubeYou(t) : youS, fo: { mode: "stand", expr: ex, ...(t >= SW.stars && t < SW.not ? { look: 1, headTilt: -0.06 } : {}) } }];
  }
  private stageSun(t: number): Stand[] {
    const st: Stand[] = [];
    const yx: Expr = t < SW.run ? "nervous" : "shock";
    st.push({ who: "narr", pos: sunYou(t), fo: { mode: sunYouRun(t) ? "march" : "stand", phase: strideLock(sunYou, SW.run, t, 0.55), expr: yx, prop: ["phone", 0, 0], ...(sunYouRun(t) ? { lift: 85 } : {}) } });
    if (frostShown(t)) st.push({ who: "thing", pos: frostPos(t), scale: 1.45, fo: { mode: "stand", expr: "neutral", blink: false, headTilt: frostTilt(t), look: frostLook(t), talk: frostTalk(t) } as FrontOpts });
    return st;
  }
  /** THE LAST TRAIN: me, six sleepers, the driver asleep in his cab, the guard */
  private stageTrain(id: number, t: number): Stand[] {
    const st: Stand[] = [];
    const pov = [9, 10, 11, 19, 20, 21].includes(id);
    const asleep = t >= 44.75 && id >= 22;
    const ex: Expr = asleep ? "sleep" : t < TW.six ? "neutral" : t < TW.sign ? "nervous" : "shock";
    if (!pov) st.push({ who: "narr", pos: youT(t), fo: { mode: "stand", expr: ex, ...(asleep ? { headTilt: 0.06 } : {}) } });
    if (id === 21) st.push({ who: "narr", pos: REFL, fo: { mode: "stand", expr: "sleep", headTilt: 0.05 } });
    SLEEPERS.forEach((s, i) => { const w = sleeperWalking(i, t);
      st.push({ who: s.who as Who, pos: sleeperPos(i, t), fo: { mode: w ? "stroll" : "stand", phase: strideLock((tt) => sleeperPos(i, tt), 0, t, 0.55), expr: "sleep", blink: false, headTilt: [0.12, -0.08, 0.15, -0.1, 0.07, -0.14][i] } }); });
    st.push({ who: "doormanOld", pos: DRIVER, fo: { mode: "stand", expr: "sleep", blink: false, headTilt: 0.3 } });
    if (t >= TW.guard - 0.05 && id !== 21) st.push({ who: "doorman", pos: guardPos(t), fo: { mode: guardWalking(t) ? "stroll" : "stand", phase: strideLock(guardPos, TW.guard, t, 0.6), expr: "voidgrin", blink: false, headTilt: 0.08 } });
    return st;
  }
  private stage(id: number, t: number, f: number): { stands: Stand[]; hand?: { px: [number, number]; u: number } } {
    if (SHOTS[id - 1].place === "train") return { stands: this.stageTrain(id, t) };
    if (SHOTS[id - 1].place === "street" || SHOTS[id - 1].place === "tube") return { stands: this.stageSpin(id, t) };
    if (SHOTS[id - 1].place === "party") return { stands: this.stageParty(t) };
    if (["park", "sky", "cloud"].includes(SHOTS[id - 1].place)) return { stands: this.stageGrav(SHOTS[id - 1].place, t) };
    if (["cliff", "beach"].includes(SHOTS[id - 1].place)) return { stands: this.stageCliff(SHOTS[id - 1].place, t) };
    if (["fpod", "fsq"].includes(SHOTS[id - 1].place)) return { stands: this.stageFut(SHOTS[id - 1].place, t) };
    if (SHOTS[id - 1].place === "bath") return { stands: this.stageBath("bath", t) };
    if (["sara", "dom"].includes(SHOTS[id - 1].place)) return { stands: this.stageSara(SHOTS[id - 1].place, t) };
    if (["dst", "dpeep", "dhall"].includes(SHOTS[id - 1].place)) return { stands: this.stageDoor(SHOTS[id - 1].place, t) };
    if (["lift", "base", "tower"].includes(SHOTS[id - 1].place)) return { stands: SHOTS[id - 1].place === "tower" ? [] : this.stageLift(t) };
    if (["room", "phonef"].includes(SHOTS[id - 1].place)) return { stands: this.stageRoom(t, id) };
    if (["street", "flat", "phone", "peep"].includes(SHOTS[id - 1].place)) return { stands: this.stageCall(id, t) };
    if (["hall", "stairs", "day", "cab"].includes(SHOTS[id - 1].place)) return { stands: this.stage8(id, t) };
    const H3 = (x: number, y: number, z: number): V3 => [HALL[0] + x, HALL[1] + y, HALL[2] + z];
    const her = (fo: FrontOpts): Stand => ({ who: "okafor", pos: H3(0, 0, OKAFOR_Z), fo });
    const st: Stand[] = [];
    const narr = (fo: FrontOpts, pos: V3 = NARR_CU): Stand => ({ who: "narr", pos, fo });
    const door = (fo: FrontOpts, pos: V3 = DOORMAN): Stand => ({ who: "doorman", pos, fo });
    void f;
    const at = (who: "narr" | "doorman", fo: FrontOpts): Stand => (who === "narr" ? narr(fo) : door(fo));
    const creep = (talkOn: boolean): FrontOpts => ({ mode: "stand", expr: talkOn && Math.floor(t * 7) % 2 ? "creep_talk" : "creep", blink: false, headTilt: 0.07 });
    void at; void creep; void narr; void door; void dmWalking; void DM_STEP; void dmPhoneK; void dmRinging; void CAP_OFF; void DANNY; void OKZ;
    // Danny: running (side-on when the lens is beside him, front-on otherwise) or standing
    const sg = segAt(t), sp = danSpeed(t), ph = danPhase(t), dp = danPos(t);
    const dan = (expr: Expr, extra: FrontOpts = {}): Stand => sp > 1.2
      ? { who: "narr", pos: dp, side: { mirror: false, phase: ph, run: true, dir: sg.dir }, fo: { mode: "march", phase: ph, expr, lift: 95, ...extra } }
      : { who: "narr", pos: dp, fo: { mode: sp > 0.3 ? "stroll" : "stand", phase: ph, expr, ...extra } };
    // the doorman: old Danny, cap back on, at the door. Steps aside when the lobby door opens
    const dmS = (expr: Expr): Stand => ({ who: "doorman", pos: doormanAt(t), fo: { mode: t > 48.6 && t < 49.8 ? "stroll" : "stand", phase: strideLock(doormanAt, 48.6, t, 0.5), expr, blink: false, headTilt: 0.06 } });
    const phoneHeld: FrontOpts = { prop: ["phone", 0, 0] };
    const dExpr: Expr = t < 1.0 ? "shock" : t < 24.8 ? "shock" : t < 29.9 ? "nervous" : "shock";
    if (SHOTS[id - 1].place === "street") {
      if (![20, 22, 23, 24].includes(id) && id !== 19) st.push(dan(dExpr, t >= 18.2 && t < 24.8 ? phoneHeld : id === 18 || id === 21 || id === 25 ? { look: 1, headTilt: -0.05 } : {}));
      if (![9, 10, 20, 22, 23, 24].includes(id)) st.push(dmS(id === 7 || id === 11 ? "creep" : "creep"));
    }
    if (id === 33) st.push(her({ mode: "stand", expr: "creep", blink: false, wave: 1, headTilt: 0.06 }));
    void running;
    if (SHOTS[id - 1].place === "street") { // people on the street: a woman by the far kerb, a man walking, a hooded figure on the shelter bench
      st.push({ who: "ped1", pos: [-7.8, PAVE_Y, -15], fo: { mode: "stand", expr: "neutral", look: 1 } });
      const wz = 28 - ((1.3 * t) % 60);
      st.push({ who: "ped2", pos: [-8.3, PAVE_Y, wz], side: { mirror: false, phase: ((1.3 * t) / 1.2) % 1 }, fo: { mode: "stroll", phase: ((1.3 * t) / 1.2) % 1, expr: "neutral" } });
      st.push({ who: "ped3", pos: [9.0, PAVE_Y, -15.4], fo: { mode: "sit", expr: "dazed" } });
    }
    const hnd = id === 2 || id === 5 ? handAt(f) : null;
    return { stands: st, ...(hnd ? { hand: hnd } : {}) };
  }

  private tNow = 0;
  update(id: number, f: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene) {
    const t = f / FPS; this.tNow = t; const s = SHOTS[id - 1], L = LIGHTS[s.light as LightName];
    const c = camAt(id, f);
    cam.position.set(...c.pos); cam.up.set(0, 1, 0); cam.lookAt(...c.look); cam.rotateZ(c.roll);
    cam.fov = c.fov; cam.near = 0.05; cam.far = 1500; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    cam.layers.enable(NOINK);
    const focus = V(...c.look);
    // ---- sets: only the one in use is visible (keeps the ink pass and shadows cheap) ----
    const pl = s.place as string, onStreet = pl === "street" || pl === "phone", inFlat = pl === "flat" || pl === "phonef" || pl === "peep";
    this.street.visible = onStreet; this.tube.visible = pl === "tube"; this.trainG.visible = pl === "train"; this.flatG.visible = inFlat; const inRoom = pl === "room"; this.roomG.visible = inRoom || pl === "phonef"; this.partyG.visible = pl === "party"; this.liftG.visible = pl === "lift" || pl === "base"; this.towerG.visible = pl === "tower"; this.parkG.visible = pl === "park" || pl === "sky"; this.cloudG.visible = pl === "cloud"; this.doorG.visible = pl === "dst" || pl === "dpeep" || pl === "dhall"; this.dhallG.visible = pl === "dhall"; this.cliffG.visible = pl === "cliff" || pl === "beach"; this.futG.visible = pl === "fpod" || pl === "fsq"; this.bathG.visible = pl === "bath"; this.saraG.visible = pl === "sara" || pl === "dom"; this.updateSara(t, pl);
    this.lobby.visible = false;
    const cabVisible = s.place === "cab" || s.place === "hall";
    this.hall.visible = s.place === "hall"; this.stair.visible = s.place === "stairs";
    this.lobbyBack.visible = s.place === "day";
    void cabVisible;
    // ---- key light: camera-relative, frozen per shot ----
    const sc = camAt(id, s.a), fwd = V(sc.look[0] - sc.pos[0], 0, sc.look[2] - sc.pos[2]).normalize(), rt = V(-fwd.z, 0, fwd.x);
    const az = THREE.MathUtils.degToRad(L.az), el = THREE.MathUtils.degToRad(L.el);
    const dir = fwd.clone().multiplyScalar(Math.cos(az)).addScaledVector(rt, Math.sin(az)).multiplyScalar(Math.cos(el)).add(V(0, Math.sin(el), 0)).normalize();
    const fl = flicker(t);
    this.key.color.set(L.sunCol); this.key.intensity = L.sunI;
    const dist = cam.position.distanceTo(focus), Rr = THREE.MathUtils.clamp(dist * 1.2 + 4, 6, onStreet || inRoom ? 70 : 20);
    this.key.position.copy(focus).addScaledVector(dir, 120); this.key.target.position.copy(focus); this.key.target.updateMatrixWorld();
    const shc = this.key.shadow.camera as THREE.OrthographicCamera;
    shc.left = -Rr; shc.right = Rr; shc.top = Rr; shc.bottom = -Rr; shc.near = 60; shc.far = 200; shc.updateProjectionMatrix();
    this.key.shadow.bias = L.bias; this.key.shadow.normalBias = L.normalBias * (Rr / 10);
    const k = fl * (s.place === "stairs" ? stairK(t) : 1) * (inFlat ? houseK(t) : 1) * (pl === "tube" && id !== 12 ? 0.22 + 0.78 * tubeK(t) : 1);
    TONE.uLitCol.value.set(L.lit[0] * k, L.lit[1] * k, L.lit[2] * k); TONE.uShadeCol.value.set(...L.shade); TONE.uShadeLift.value.set(...L.lift);
    TONE.uLambert.value = L.lambert; TONE.uSideK.value = L.sideK; TONE.uTerm.value = L.term; TONE.uBounce.value.set(0, 0, 0); TONE.uSat.value = L.sat;
    CHAR.uCharTint.value.set(L.charTint[0] * (0.55 + 0.45 * k), L.charTint[1] * (0.55 + 0.45 * k), L.charTint[2] * (0.55 + 0.45 * k));
    CHAR.uCharShade.value = L.charShade; CHAR.uGrad.value = L.charGrad; CHAR.uBodyGrad.value = L.bodyGrad; CHAR.uSideTint.value.set(...L.sideTint);
    // ---- sky / fog ----
    const noon = s.light === "noon";
    untone(noon ? "#121a36" : "#020308", this.skyMat.uniforms.cTop.value); untone(noon ? "#33406c" : "#03040a", this.skyMat.uniforms.cMid.value); untone(noon ? "#9a8296" : "#060812", this.skyMat.uniforms.cHor.value);
    this.skyMat.uniforms.uStars.value = onStreet ? 1.6 * starsK(t) : 0;
    this.sky.position.copy(cam.position); this.sky.visible = onStreet || inRoom || pl === "park" || pl === "sky" || pl === "cloud" || pl === "dst" || pl === "dpeep" || pl === "cliff" || pl === "beach" || pl === "fpod" || pl === "fsq" || pl === "sara" || pl === "dom";
    if (["park", "sky", "cloud", "sara", "dom"].includes(pl)) { const cl = pl === "cloud"; untone(cl ? "#d8e4f0" : "#3e7fd2", this.skyMat.uniforms.cTop.value); untone(cl ? "#e6edf4" : "#7eaee6", this.skyMat.uniforms.cMid.value); untone(cl ? "#eef2f6" : "#c9def2", this.skyMat.uniforms.cHor.value); this.skyMat.uniforms.uStars.value = 0; }
    this.moon.visible = false; this.sunS.visible = false;
    // frost in the air once the sun is gone: flakes in a box wrapped round the lens, catching the frost one's pale glow
    if (!this.flakes) { this.flakes = []; const fc = document.createElement("canvas"); fc.width = fc.height = 64; const fg = fc.getContext("2d")!;
      const r = fg.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.35, "rgba(210,225,255,.55)"); r.addColorStop(1, "rgba(210,225,255,0)"); fg.fillStyle = r; fg.fillRect(0, 0, 64, 64);
      const fm = new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(fc), color: new THREE.Color("#cfe0ff"), transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
      for (let i = 0; i < 140; i++) { const sp = new THREE.Sprite(fm); sp.layers.set(NOINK); sp.scale.setScalar(0.035 + ((i * 0.37) % 1) * 0.05); this.root.add(sp); this.flakes.push({ s: sp, k: i }); } }
    { const on = false, B = 9; void noon; for (const fl of this.flakes) { fl.s.visible = on; if (!on) continue; const k = fl.k;
      const w = (v: number, c: number) => c + ((((v - c) % B) + 1.5 * B) % B) - B / 2;
      const bx = ((k * 0.618) % 1) * B, by = ((k * 0.377) % 1) * B, bz = ((k * 0.851) % 1) * B;
      fl.s.position.set(w(bx + 0.25 * Math.sin(t * 0.7 + k), cam.position.x), w(by - 0.55 * t, cam.position.y), w(bz + 0.3 * t + 0.2 * Math.cos(t * 0.5 + k), cam.position.z)); if (fl.s.position.distanceTo(cam.position) < 1.3) fl.s.visible = false; } }
    this.sunS.position.copy(cam.position).add(V(-60 * 0.45, 300 * 0.45, -516 * 0.45)); this.sunS.scale.setScalar(40);
    this.moon.position.copy(cam.position).add(V(-260, 330, -620)); this.moon.scale.setScalar(70);
    { const cl = pl === "cliff" || pl === "beach"; this.eyeS.visible = cl; if (cl) { this.moon.visible = true; this.moon.position.copy(cam.position).add(V(...MOON_D)); this.moon.scale.setScalar(45);
      this.drawEye(t); this.eyeS.position.copy(cam.position).add(V(...EYE_D)); this.eyeS.scale.set(150, 150, 1);
      untone("#05070f", this.skyMat.uniforms.cTop.value); untone("#0c1226", this.skyMat.uniforms.cMid.value); untone("#1c2440", this.skyMat.uniforms.cHor.value); this.skyMat.uniforms.uStars.value = 1; } }
    untone(L.fog, this.fog.color); this.fog.near = inRoom ? 400 : L.fogNear; this.fog.far = inRoom ? 3000 : L.fogFar; scene.fog = this.fog;
    scene.background = new THREE.Color(s.place === "day" ? "#b9c6d6" : onStreet ? (noon ? "#33406c" : "#020308") : inRoom ? "#04050c" : s.place === "stairs" ? "#05090a" : "#0a080e");
    // ---- lamps / lights ----
    this.lampBulbs.forEach((m, i) => m.color.copy(hdr("#ffcf8a", 0.05 + 3.2 * lampK(t, i)))); this.pools.forEach((m, i) => { m.opacity = lampK(t, i); });
    for (const m of this.facM) m.emissive.copy(hdr("#ffffff", 1.25 * winK(t)));
    { const pp = pramPos(t); this.pram.position.set(pp[0], pp[1], pp[2]); this.pram.children.forEach((c) => { if (c.userData.wheel) c.rotation.x = -(3.5 - pp[2]) / 0.16; }); }
    // ---- train1: the outside slides past, the doors open, the ticket at the glass ----
    { this.trainOut.position.set(TT(0, 0, 0)[0], 0, trainS(t)); const dk = doorK(t); for (const [d, zc, side] of this.trainDoors) d.position.z = TT(0, 0, zc + side * 0.39 + side * 0.74 * dk)[2];
      this.reflGlass.visible = pl === "train" && id === 21; this.ticket.visible = pl === "train" && ticketK(t) > 0.01 && t < TW.refl; this.ticket.position.set(TICKET[0], TICKET[1] - 0.25 * (1 - ticketK(t)), TICKET[2]); }
    // ---- spin1: tunnel lights, the cup, the hand, the shoes sliding, the face ----
    { const tk = tubeK(t); this.tubeL.forEach((m) => m.color.copy(hdr("#fff1c8", 0.03 + 3.0 * tk))); this.tubePools.forEach((m) => { m.opacity = 0.85 * tk; });
      const cp = cupPos(t); this.cup.position.set(...cp.p); this.cup.rotation.set(0, 0, -cp.tip);
      const gk = grabK(t), yp = tubeYou(t), toC = V(cam.position.x - yp[0], 0, cam.position.z - yp[2]).normalize();
      this.grab.visible = gk > 0; this.grab.position.set(yp[0] + toC.x * 0.09, yp[1] - 0.12 * (1 - gk), yp[2] + toC.z * 0.09); this.grab.rotation.set(0, Math.atan2(toC.x, toC.z), 0);
      const sz = slideZ(t); if (this.shoes && (sz !== 0 || this.shoes.userData.sz !== 0)) { const M4 = new THREE.Matrix4(), q = new THREE.Quaternion();
        this.shoeBase.forEach(([x, y, z, yaw], i) => { if (i >= this.shoes.count) return; q.setFromAxisAngle(V(0, 1, 0), yaw + sz * 0.02 * ((i % 5) - 2)); M4.compose(V(x, y, z + sz * (0.7 + 0.3 * ((i * 7) % 10) / 10)), q, V(1, 1, 1)); this.shoes.setMatrixAt(i, M4); this.sole.setMatrixAt(i, M4); });
        this.shoes.instanceMatrix.needsUpdate = true; this.sole.instanceMatrix.needsUpdate = true; this.shoes.userData.sz = sz; }
      if (this.face) { this.face.material = this.faceM[faceTalk(t)]; const fk = faceK(t); this.face.position.set(FACE[0], FACE[1] - 80 * (1 - fk), FACE[2]); this.face.visible = fk > 0.01; }
      this.pram.visible = false; }
    for (const m of this.headL) m.color.copy(hdr("#fff4d8", darkOn(t) ? 0.15 : 2.4));
    this.cabLight.color.copy(hdr("#eef6ff", 2.4 * k));
    for (const m of this.hallLights) m.color.copy(hdr("#f4f2b8", 2.1 * k));
    for (const L7 of this.stairLights) { const on = stairLit(L7.n, L7.mid, t); L7.m.color.copy(hdr("#dff4e6", 0.03 + 2.2 * on)); L7.pool.opacity = 0.42 * on; }
    const o13 = door1211(t); this.d1211.rotation.y = 1.45 * o13; this.pool1211.opacity = 0.6 * o13;
    this.hallStair.rotation.y = 1.3 * hallStairDoor(t);
    const gk = doorGlowS(t); this.glow10.opacity = 0.75 * gk; this.glowPool10.opacity = 0.7 * gk;

    // ---- HIDE AND SEEK: torch spots, moonlight, the phone is unused ----
    void PHONE_ST; void PHONE_FL; void setWin3;
    this.flatLamp.color.copy(hdr("#ffd9a0", 0.9)); this.gapM.color.setScalar(0); this.gapPool.opacity = 0; this.tvM.color.setScalar(0); { const w = winState(t), P = (x: number, y: number, z: number): [number, number, number] => [FLAT[0] + x, FLAT[1] + y, FLAT[2] + z];
      this.moonWin.map = winTex(w.face, w.smash >= 0); this.moonWin.color.copy(hdr("#ffffff", w.k));
      this.boards.forEach((b, i) => { const a = w.smash; const y = [1.45, 1.75, 2.05][i];
        if (a < 0) { b.visible = true; b.position.set(...P(-2.76, y, -2.05)); b.rotation.set(0, 0, 0); return; }
        b.visible = a < 0.9; b.position.set(...P(-2.76 + a * (2.2 - i * 0.4), y + a * (0.9 + i * 0.3) - 4.9 * a * a, -2.05 + (i - 1) * a * 0.9)); b.rotation.set(a * (5 + i), a * (3 - i * 2), a * (6 - i * 3)); });
      this.shards.forEach((sp, i) => { const a = w.smash, m = sp.material as THREE.SpriteMaterial; if (a < 0 || a > 1.1) { sp.visible = false; return; }
        const r1 = Math.sin(i * 12.9) * 0.5 + 0.5, r2 = Math.sin(i * 78.2) * 0.5 + 0.5, r3 = Math.sin(i * 37.7) * 0.5 + 0.5;
        sp.visible = true; sp.position.set(...P(-2.75 + a * (1.2 + 2.2 * r1), 1.75 + (r2 - 0.4) * 0.8 + a * (1.4 * r3) - 4.9 * a * a, -2.05 + (r3 - 0.5) * 1.3 + (r1 - 0.5) * a * 1.6)); sp.scale.setScalar(0.05 + 0.07 * r2); m.opacity = Math.max(0, 1 - a / 1.1); }); }

    // ---- vm1: the bedroom: door, clock, rain, slippers, the phone ringing beyond the door, the phone insert ----
    if (this.roomG.visible) { this.roomD.rotation.y = roomDoor(t); this.clockM.map = rClockTex(clockStr(t)); this.clockM.color.copy(hdr("#ffffff", 1.6));
      this.rainM.map!.offset.set(0, -t * 0.35); this.slipHome.visible = slippersHome(t); this.slipThem.visible = otherShown(t);
      (this.beyond.material as THREE.SpriteMaterial).opacity = ringBeyond(t);
      this.phoneGlow.visible = false; }
    this.tent.visible = false;
    if (this.partyG.visible) this.updateParty(t);
    if (this.liftG.visible) this.updateLift(t);
    if (this.parkG.visible) this.updatePark(t);
    if (this.doorG.visible) this.updateDoor(t);
    if (this.cliffG.visible) this.updateCliff(t); if (this.futG.visible) this.updateFut(t);
    { const ph = SHOTS[id - 1].place === "phonef"; this.phone.visible = ph; if (ph) { const [st, k] = phoneState(t); const sh = st === "ring" ? 0.003 * Math.sin(t * 90) : 0;
      this.phone.position.set(PHONE_IN[0] + sh, PHONE_IN[1], PHONE_IN[2]); this.phone.rotation.set(0, 0, sh * 3); this.phoneScr.map = phoneTex(st, k); } }
    this.frontD.visible = !PEEP(id); this.frontD.rotation.y = 0; this.bedD.rotation.y = bedOpen(t);
    { const P = (x: number, y: number, z: number): [number, number, number] => [FLAT[0] + x, FLAT[1] + y, FLAT[2] + z]; const ds = doorShake(t), lk = lanternK(t); this.frontD.position.set(...P(0.45 + ds * 0.4, 0, 0.05 + ds)); this.frontD.rotation.z = ds * 0.3;
      this.keyM.color.copy(hdr("#ffd9a0", 2.2 * lk)); this.slitM.color.copy(hdr("#ffd9a0", 2.0 * lk)); this.underM.opacity = 0.55 * lk;
      // dust: a puff shaken off the lintel on every blow, drifting down
      this.dust.forEach((sp, i) => { let tb = -1; for (const x of TAPS) if (x <= t && t - x < 1.6) tb = x; const m = sp.material as THREE.SpriteMaterial;
        if (!inFlat || tb < 0) { sp.visible = false; return; } const a = t - tb, r1 = Math.sin(i * 12.9 + tb * 7.1) * 0.5 + 0.5, r2 = Math.sin(i * 78.2 + tb * 3.3) * 0.5 + 0.5;
        sp.visible = true; sp.position.set(...P(-0.4 + 0.8 * r1, 2.05 - a * (0.5 + 0.6 * r2) - 0.3 * a * a, -0.05 - 0.25 * r2)); sp.scale.setScalar(0.012 + 0.02 * r2); m.opacity = 0.75 * Math.max(0, 1 - a / 1.6); }); }
    { const tk = torchK(t), fwd = V(...c.look).sub(cam.position).normalize();
      const spots: [THREE.Vector3, number][] = [[cam.position.clone().addScaledVector(fwd, 2.6).add(V(0.7, 0.2, 0)), 0.9], [cam.position.clone().addScaledVector(fwd, 3.4).add(V(-0.75, -0.3, 0)), 1.1], [cam.position.clone().addScaledVector(fwd, 4.2).add(V(0.2, -1.0, 0)), 1.2]];
      this.torches.forEach((sp, i) => { const q = spots[i]; sp.visible = inFlat && !!q && tk > 0; if (q) { const j = 0.06 * Math.sin(t * 2.3 + i * 2); sp.position.copy(q[0]).add(V(j, j * 0.6, 0)); sp.scale.setScalar(q[1]); (sp.material as THREE.SpriteMaterial).opacity = 0.18 * tk; } }); }
    // ---- bus ----
    this.amber.color.copy(hdr("#ffb030", Math.floor(t * 1.25) % 2 ? 3 : 0.12));
    const bz = busFront(t); void bz; this.bus.visible = onStreet; this.bus.position.set(4.3, 0, -86); this.bus.rotation.y = -0.2; void BUS_X;
    const bd = busDoor(t); this.busDoorM.color.copy(bd > 0 ? hdr("#ffe3b0", 0.12 + 1.6 * bd) : new THREE.Color("#1b1e26"));
    this.okaPlane.visible = false; this.okaPlane.material = this.okaMats[Math.floor(t * 3.2) % 2];
    // his building: floors 1..12 switch on one by one, 13 burns red (with a flicker)
    for (const w of this.floorWins) {
      const a = winLight(w.row, w.col, t); w.mesh.visible = a > 0;
      if (a > 0) w.mat.color.copy(hdr("#ffcf7a", 1.4 * a));
    }
    if (this.realOka) { const k = okaforWin13(t); this.realOka.visible = k >= 0; if (k >= 0) this.realOka.material = this.realOkaM[k]; }
    this.poster.map = posterDanny(t) ? missingDanny() : missingTex();
    this.dwy.color.copy(hdr("#ffd9a0", 1.6 * doorGlow(t)));
    // ---- cab doors, panel, display ----
    const o = doorOpen(t);
    this.doorL.position.x = HALL[0] - 0.2775 - 0.54 * o; this.doorR.position.x = HALL[0] + 0.2775 + 0.54 * o;
    const cr = crackL(t);
    void cr; const k14 = p14(t); this.panel.map = panel8(k14, false); this.panel.emissiveMap = panel8(k14, true);
    this.disp.map = displayTex("13"); this.disp.color.setScalar(1.3 * dispPulse(t) * (0.25 + 0.75 * Math.min(1, fl * 1.5)));
    // ---- cast ----
    const { stands, hand } = this.stage(id, t, f);
    const right = V(0, 0, 0).setFromMatrixColumn(cam.matrixWorld, 0);
    const sx = dir.dot(right), sy = -dir.y; const light = Math.round(Math.atan2(sy, sx) / (Math.PI / 4)) * (Math.PI / 4);
    let ci = 0, fi = 0;
    const usedC: Card[] = [], usedF: Flat[] = [];
    for (const p of stands) {
      const [o2, seed] = CAST[p.who];
      const d = cam.position.distanceTo(this.v.set(p.pos[0], p.pos[1] + 1.3, p.pos[2]));
      const [w, h, kk] = tier(d);
      const blink = lidAt(f, seed);
      // side view only when walking across the lens (street tracking shot)
      const tx = cam.position.x - p.pos[0], tz = cam.position.z - p.pos[2], tl = Math.hypot(tx, tz) || 1;
      const sideView = !!p.side && Math.abs(-tz / tl) < 0.6;
      let key: string, draw: (pn: Pen) => void, mirror = false;
      if (sideView) {
        const run = !!p.side!.run, so: SideOpts = { mode: "march", phase: p.side!.phase, stride: run ? 0.95 : 0.75, run, light, seed, blink, expr: p.fo?.expr ?? "neutral", stomp: run ? 1.7 : 0.6 };
        mirror = (right.z > 0) !== (p.side!.dir === 1); // he faces the way he runs along z
        key = `S|${p.who}|${fkey(so)}`; draw = (pn) => bodySide(pn, o2, so);
      } else {
        const fo: FrontOpts = { ...p.fo, light, seed, blink: p.fo?.blink === false ? 0 : blink };
        if (p.who === "mum") { const tl = Math.round(fo.headTilt ?? 0), tk = fo.expr === "talk", rc = fo.expr === "smile"; key = `O|${tl}|${tk}|${rc}`; draw = (pn) => frozenFront(pn.g, { you: true, tilt: tl, talk: tk, reach: rc, seed: 0 }); }
        else if (p.who.startsWith("froz")) { const sd = +p.who[4], tl = Math.round(fo.headTilt ?? 0); key = `Z|${sd}|${tl}`; draw = (pn) => frozenFront(pn.g, { seed: sd, tilt: tl }); }
        else if (p.who === "catcher") { const op = Math.round(((fo as { talk?: number }).talk ?? 0) * 4) / 4, rc = fo.headTilt ? 1 : 0; key = `CT|${op}|${rc}`; draw = (pn) => catcherFront(pn.g, { open: op, reach: rc }); }
        else if (p.who === "mimic") { const tk = (fo as { talk?: number }).talk ? 1 : 0, sd = fo.headTilt ? 1 : 0, fc = mimFace(this.tNow), hd = mimHold(this.tNow), gl = fc === "load" ? Math.floor(this.tNow * 8) % 6 : 0;
          key = `MM|${tk}|${sd}|${fc}|${hd}|${gl}`; draw = (pn) => mimicFront(pn.g, { talk: !!tk, side: !!sd, face: fc, hold: hd, seed: gl + 3 }); }
        else if (p.who === "attendant") { const tk = (fo as { talk?: number }).talk ? 1 : 0; key = `AT|${tk}`; draw = (pn) => attendantFront(pn.g, { talk: !!tk }); }
        else if (p.who === "nomouth") { const tl = Math.round(fo.headTilt ?? 0); key = `NM|${tl}`; draw = (pn) => noMouthFront(pn.g, { tilt: tl }); }
        else if (p.who === "grey" && !p.sil) { const tl = Math.round(fo.headTilt ?? 0); key = `GY|${tl}`; draw = (pn) => noMouthFront(pn.g, { tilt: tl, plain: true }); }
        else if (p.who === "thing") { // the frost one: an original painted villain
          const tl = Math.round(fo.headTilt ?? 0), lkk = Math.round(((fo as { look?: number }).look ?? 0) * 4) / 4, tk = Math.round(((fo as { talk?: number }).talk ?? 0) * 3) / 3;
          const rg = ringK(this.tNow) ? Math.floor(this.tNow * 6) % 3 / 3 + 0.01 : 0; key = `CL|${tl}|${lkk}|${tk}|${rg}`; draw = (pn) => callerFront(pn.g, { tilt: tl, look: lkk, talk: tk, ring: rg }); void frostFront; void creepFront; void (null as unknown as CreepExpr);
        } else if (p.sil) { const a0 = Math.round(p.sil * 10) / 10; key = `F|${p.who}|${fkey(fo)}|SIL${a0}`; draw = (pn) => { if (p.who === "grey") noMouthFront(pn.g, { plain: true }); else bodyFront(pn, o2, fo); silify(pn.g, a0); }; } else if (p.stone) { key = `F|${p.who}|${fkey(fo)}|ST`; draw = (pn) => { bodyFront(pn, o2, fo); stoneify(pn.g); }; } else { key = `F|${p.who}|${fkey(fo)}`; draw = (pn) => bodyFront(pn, o2, fo); }
      }
      const a = this.card(ci++);
      a.r = this.pool.req(key, w, h, kk, draw);
      a.mesh.visible = true; a.mesh.position.set(...p.pos);
      if (p.rot) a.mesh.rotation.set(p.rot[0], p.rot[1], 0, "YXZ"); else a.mesh.rotation.set(0, Math.atan2(cam.position.x - p.pos[0], cam.position.z - p.pos[2]), 0);
      const scl = p.scale ?? 1; a.mesh.scale.set(mirror ? -scl : scl, scl, scl);
      usedC.push(a);
      // contact blob
      const b = this.flat(fi++);
      const cc = "#" + L.blob.map((v) => Math.round(255 * v).toString(16).padStart(2, "0")).join("");
      b.r = this.pool.req(`blob|${cc}`, 128, 128, 1, (pn) => fxContact(pn, cc));
      b.mesh.visible = true; b.mesh.position.set(p.pos[0], p.pos[1] + 0.012, p.pos[2]); b.mesh.rotation.set(-Math.PI / 2, 0, 0); b.mesh.scale.set(0.62, 0.46, 1);
      b.mesh.renderOrder = 0.5; usedF.push(b);
    }
    if (hand !== undefined) {
      const b = this.flat(fi++);
      b.r = this.pool.req("hand", 512, 512, 1, (pn) => { pn.g.scale(0.5, 0.5); drawHand(pn); });
      // the dot hand lands on button 12 (card 0.5 m; the dot sits at (482, 312) of 1000)
      const u = smooth(hand.u), off = 0.25 * (1 - u), BT = btnAt(hand.px[0], hand.px[1]);
      b.mesh.visible = true; b.mesh.rotation.set(0, 0, 0);
      b.mesh.position.set(BT[0] - (0.482 - 0.5) * 0.5 + off * 0.6, BT[1] - (0.5 - 0.312) * 0.5 - off, BT[2] + 0.04);
      b.mesh.scale.set(0.5, 0.5, 1); b.mesh.renderOrder = 3; usedF.push(b);
    }
    for (let i = ci; i < this.cards.length; i++) this.cards[i].mesh.visible = false;
    for (let i = fi; i < this.flats.length; i++) this.flats[i].mesh.visible = false;
    this.pool.flush();
    for (const a of usedC) if (a.r?.tex) a.mat.map = a.r.tex;
    for (const b of usedF) if (b.r?.tex) {
      if (b.r.key.includes("|blob|")) { const tx = b.r.tex; if (tx.generateMipmaps) { tx.generateMipmaps = false; tx.minFilter = THREE.LinearFilter; tx.needsUpdate = true; } b.blob.map = tx; b.mesh.material = b.blob; }
      else { b.cut.map = b.r.tex; b.mesh.material = b.cut; }
    }
    return focus;
  }
}
void HALL_LEN;
