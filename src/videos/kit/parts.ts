// Set-building helpers every video used to repeat. const k = parts(); k.box(...); return { root: k.root, update }
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { Shot, V } from "./Stage";
export const parts = () => {
  const root = new THREE.Group();
  const add = (geo: THREE.BufferGeometry, m: THREE.Material, p: V, par: THREE.Object3D = root) => { const o = new THREE.Mesh(geo, m); o.position.set(...p); o.castShadow = true; o.receiveShadow = true; par.add(o); return o; };
  const box = (p: V, d: V, m: THREE.Material, par?: THREE.Object3D) => add(new THREE.BoxGeometry(...d), m, p, par);
  const soft = (p: V, d: V, r: number, m: THREE.Material, par?: THREE.Object3D) => add(new RoundedBoxGeometry(...d, 4, r), m, p, par);
  const cyl = (p: V, r: number, h: number, m: THREE.Material, par?: THREE.Object3D, r2 = r) => add(new THREE.CylinderGeometry(r2, r, h, 28), m, p, par);
  const ball = (p: V, r: number, m: THREE.Material, par?: THREE.Object3D) => add(new THREE.SphereGeometry(r, 24, 18), m, p, par);
  const sheet = (p: V, w: number, h: number, m: THREE.Material, ry = 0, par?: THREE.Object3D) => { const o = add(new THREE.PlaneGeometry(w, h), m, p, par); o.rotation.y = ry; o.castShadow = false; return o; };
  const floor = (p: V, w: number, d: number, m: THREE.Material) => { const o = sheet(p, w, d, m); o.rotation.x = -Math.PI / 2; return o; };
  const light = <L extends THREE.Light>(l: L, p: V) => { l.position.set(...p); root.add(l); return l; };
  /** a canvas that is redrawn every frame (screens, clocks, lists) */
  const live = (w: number, h: number, draw: (g: CanvasRenderingContext2D, t: number) => void, k = 1) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d")!, map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8; const m = new THREE.MeshBasicMaterial({ map, color: new THREE.Color("#ffffff").multiplyScalar(k) }); return { m, redraw: (t: number) => { draw(g, t); map.needsUpdate = true; } }; };
  return { root, add, box, soft, cyl, ball, sheet, floor, light, live };
};
/** word timings of a lines.json: at(line, word, nth) starts 0.04 s early; T and E are line starts and ends */
export const timing = (lines: any[]) => { const T: number[] = lines.map((l) => l.start), E: number[] = lines.map((l) => l.end); return { T, E, at: (i: number, k: string, n = 0): number => { const x = lines[i].w?.filter((q: any) => q[0] === k)?.[n]?.[1]; if (x === undefined) throw new Error(`no word "${k}" in line ${i}: ${lines[i].w?.map((q: any) => q[0]).join(" ")}`); return x - 0.04; } }; };
export const inR = (t: number, ...r: number[][]) => r.some(([a, b]) => t >= a && t < b);
export const shotAt = (shots: Shot[], t: number) => { let i = 0; while (i + 1 < shots.length && t >= shots[i + 1].t) i++; return shots[i]; };
