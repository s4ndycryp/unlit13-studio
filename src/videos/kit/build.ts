// Short names for building a set: const B = mk(root); B.box(...), B.soft(...), B.light(...). One place, so each video only writes what is new.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { V, painted, rnd } from "./Stage";
export const mk = (root: THREE.Group) => {
  const add = (geo: THREE.BufferGeometry, m: THREE.Material, p: V, par: THREE.Object3D = root) => { const o = new THREE.Mesh(geo, m); o.position.set(...p); o.castShadow = true; o.receiveShadow = true; par.add(o); return o; };
  return {
    add,
    box: (p: V, d: V, m: THREE.Material, par?: THREE.Object3D) => add(new THREE.BoxGeometry(...d), m, p, par),
    soft: (p: V, d: V, r: number, m: THREE.Material, par?: THREE.Object3D) => add(new RoundedBoxGeometry(...d, 4, r), m, p, par),
    cyl: (p: V, r: number, h: number, m: THREE.Material, par?: THREE.Object3D, r2 = r, n = 24) => add(new THREE.CylinderGeometry(r2, r, h, n), m, p, par),
    ball: (p: V, r: number, m: THREE.Material, par?: THREE.Object3D) => add(new THREE.SphereGeometry(r, 24, 18), m, p, par),
    sheet: (p: V, w: number, h: number, m: THREE.Material, ry = 0, par?: THREE.Object3D) => { const o = add(new THREE.PlaneGeometry(w, h), m, p, par); o.rotation.y = ry; o.castShadow = false; return o; },
    light: <L extends THREE.Light>(l: L, p: V) => { l.position.set(...p); root.add(l); return l; },
    group: (p: V, par: THREE.Object3D = root) => { const g = new THREE.Group(); g.position.set(...p); par.add(g); return g; },
  };
};
/** wooden boards: n planks across, grain and gaps */
export const planks = (c: string, n: number, rx = 1, ry = 1) => painted(c, 512, 512, 1.7, (g) => { const w = 512 / n; for (let i = 0; i < n; i++) { g.fillStyle = `rgba(16,8,24,${rnd(0.03, 0.28)})`; g.fillRect(i * w, 0, w, 512); for (let k = 0; k < 5; k++) { g.strokeStyle = k % 2 ? "rgba(20,8,16,.3)" : "rgba(255,225,190,.1)"; g.lineWidth = rnd(1, 3); const x = i * w + rnd(6, w - 6); g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + 8, 170, x - 8, 340, x + 4, 512); g.stroke(); } g.fillStyle = "rgba(10,4,14,.85)"; g.fillRect(i * w, 0, 5, 512); g.fillRect(i * w, rnd(40, 470), w, 4); } }, rx, ry);
/** when word k (n-th time) of line i is said */
export const words = (lines: any[]) => (i: number, k: string, n = 0): number => lines[i].w?.filter((x: any) => x[0] === k)[n]?.[1] ?? lines[i].start;
