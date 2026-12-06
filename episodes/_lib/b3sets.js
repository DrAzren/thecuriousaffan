// Shared sets and props for Episodes 094-114:
//  - park(): the Episode 052 park (hibiscus bush, playground) with its
//    caterpillar, butterfly and nibbled leaf hidden, ready for Affan;
//  - makeBall(): a striped play ball;
//  - makeBicycle(): a kid's bicycle with spinning wheels, a turning handlebar
//    and pedals (Episodes 095 and 111);
//  - affanKit(K, w, A, yaw0): the usual pose / head / close-up helpers.
import * as THREE from 'three';
import { add } from '../../shared/props.js';
import { std } from '../../shared/epkit.js';
import { buildPark52, A_PK } from '../052-ulat-rama-rama/worlds.js';

export { A_PK };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

export function park() {
  const w = buildPark52();
  w.ghost.root.visible = false;
  w.caterpillar.root.visible = false;
  w.nib.visible = false;
  w.fly.root.visible = false;
  return w;
}

export function makeBall(r = 0.3, cols = [0xff4d5e, 0xffffff, 0x2f9bff, 0xffffff, 0xffcf33, 0xffffff]) {
  const g = new THREE.Group();
  cols.forEach((c, i) => {
    const geo = new THREE.SphereGeometry(r, 24, 16, (i / cols.length) * Math.PI * 2, (Math.PI * 2) / cols.length);
    add(g, geo, std(c, 0.4), [0, 0, 0]);
  });
  return g;
}

// kid's bicycle, front faces +z; set({ spin, steer, pedal, lean })
export function makeBicycle(frameCol = 0xff4d5e) {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const frame = std(frameCol, 0.35);
  const dark = std(0x22262e, 0.6);
  const metal = std(0xc8ccd4, 0.3, { metalness: 0.6 });
  const wheel = (z) => {
    const g = new THREE.Group();
    g.position.set(0, 0.42, z);
    add(g, new THREE.TorusGeometry(0.38, 0.05, 10, 40), dark, [0, 0, 0], [0, Math.PI / 2, 0]);
    for (let i = 0; i < 6; i++) add(g, new THREE.CylinderGeometry(0.012, 0.012, 0.74, 6), metal, [0, 0, 0], [(i / 6) * Math.PI, 0, 0]);
    add(g, new THREE.CylinderGeometry(0.06, 0.06, 0.1, 12), metal, [0, 0, 0], [0, 0, Math.PI / 2]);
    return g;
  };
  const rear = wheel(-0.55);
  body.add(rear);
  const fork = new THREE.Group();
  fork.position.set(0, 0.42, 0.55);
  body.add(fork);
  const front = wheel(0);
  front.position.set(0, 0, 0);
  fork.add(front);
  const bar = (a, b, r = 0.035, m = frame, parent = body) => {
    const A = V(...a), B = V(...b);
    const len = A.distanceTo(B);
    const mesh = add(parent, new THREE.CylinderGeometry(r, r, len, 10), m, [0, 0, 0]);
    mesh.position.copy(A).add(B).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(V(0, 1, 0), B.clone().sub(A).normalize());
    return mesh;
  };
  bar([0, 0.42, -0.55], [0, 0.5, 0.0]);
  bar([0, 0.5, 0.0], [0, 0.95, -0.2]);
  bar([0, 0.95, -0.2], [0, 0.98, 0.42]);
  bar([0, 0.5, 0.0], [0, 0.98, 0.42]);
  bar([0, 0.95, -0.2], [0, 0.42, -0.55]);
  bar([0, 0.0, 0], [0, 0.65, -0.05], 0.03, metal, fork);
  bar([0, 0.65, -0.05], [0, 0.72, -0.05], 0.03, metal, fork);
  bar([-0.32, 0.72, -0.05], [0.32, 0.72, -0.05], 0.03, metal, fork);
  for (const s of [-1, 1]) add(fork, new THREE.CylinderGeometry(0.045, 0.045, 0.14, 10), dark, [s * 0.36, 0.72, -0.05], [0, 0, Math.PI / 2]);
  add(body, new THREE.BoxGeometry(0.16, 0.06, 0.3), dark, [0, 1.02, -0.22]);
  bar([0, 0.95, -0.2], [0, 1.0, -0.22], 0.025, metal);
  const crank = new THREE.Group();
  crank.position.set(0, 0.5, 0);
  body.add(crank);
  add(crank, new THREE.CylinderGeometry(0.1, 0.1, 0.04, 16), metal, [0, 0, 0], [0, 0, Math.PI / 2]);
  for (const s of [-1, 1]) {
    add(crank, new THREE.BoxGeometry(0.03, 0.2, 0.04), metal, [s * 0.08, -s * 0.1, 0]);
    add(crank, new THREE.BoxGeometry(0.14, 0.03, 0.08), dark, [s * 0.14, -s * 0.2, 0]);
  }
  const set = ({ spin = 0, steer = 0, pedal = 0, lean = 0 } = {}) => {
    rear.rotation.x = spin;
    front.rotation.x = spin;
    fork.rotation.y = steer;
    crank.rotation.x = pedal;
    body.rotation.z = lean;
  };
  set();
  return { root, body, set, fork };
}

// common Affan helpers for an episode world `w` with Affan standing at A
export function affanKit(K, w, A, yaw0 = 0.15) {
  const { V: Vk, blinkAt } = K;
  const head = () => w.aff.parts.head.getWorldPosition(Vk());
  const set = (t, p = {}) => {
    const a = w.aff;
    a.root.position.copy(A);
    a.pose({ yaw: yaw0, blink: blinkAt(t, 1), talk: K.talk(t), smile: 0.9, ...p });
    a.root.updateMatrixWorld(true);
  };
  const close = (d = 3.4) => {
    const h = head();
    K.lookCam(h.clone().add(Vk(0.35, 0.1, d)), h.clone().add(Vk(0, -0.35, 0)), 46);
  };
  return { head, set, close };
}
