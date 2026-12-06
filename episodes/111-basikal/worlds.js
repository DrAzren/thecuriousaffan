// Episode 111 sets:
//  - the Episode 052 park with Affan standing by his red bicycle, which tips
//    over and falls when it stops;
//  - the riding rig: a second Affan in a helmet sitting on a bicycle (hands on
//    the handlebar, feet turning the pedals); the whole rig leans, steers and
//    rolls along; a yellow "balance" dot over the rider with a drop line to
//    the ground and a ring where the tyres touch;
//  - the ride track: a long grey path across a soft green stage with lane
//    marks, used for the lean-and-steer demo, the stop-and-fall and the fast
//    and slow rides;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glow } from '../../shared/props.js';
import { std, makeStage } from '../../shared/epkit.js';
import { makeAffan } from '../../shared/affan.js';
import { park, makeBicycle, A_PK } from '../_lib/b3sets.js';

export { A_PK };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// ------------------------------------------------------------- park
export const BIKE_AT = V(A_PK.x - 1.1, 0, A_PK.z + 0.2);
export function buildPark111() {
  const w = park();
  const bike = makeBicycle(0xff4d5e);
  bike.root.scale.setScalar(0.75);
  bike.root.position.copy(BIKE_AT);
  bike.root.rotation.y = 0.5;
  w.scene.add(bike.root);
  return { ...w, bike };
}

// ------------------------------------------------------------- rider rig
export function makeRider(scene) {
  const rig = new THREE.Group();
  scene.add(rig);
  const lean = new THREE.Group();
  rig.add(lean);
  const bike = makeBicycle(0xff4d5e);
  lean.add(bike.root);
  const aff = makeAffan();
  aff.root.scale.setScalar(0.5);
  lean.add(aff.root);
  // helmet
  const helmet = new THREE.Group();
  aff.parts.head.add(helmet);
  add(helmet, new THREE.SphereGeometry(1.0, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), std(0x2f9bff, 0.35), [0, 0.2, -0.06], [0, 0, 0], [1.02, 0.95, 1.08]);
  add(helmet, new THREE.TorusGeometry(1.0, 0.06, 8, 40), std(0xffffff, 0.4), [0, 0.2, -0.06], [Math.PI / 2, 0, 0], [1.02, 1.08, 1]);
  // balance marker
  const dot = glow(0xffd23a, 0.5, 0);
  scene.add(dot);
  const lineM = new THREE.MeshBasicMaterial({ color: 0xffd23a, transparent: true, opacity: 0 });
  const line = add(scene, new THREE.CylinderGeometry(0.015, 0.015, 1, 8), lineM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  const ringM = new THREE.MeshBasicMaterial({ color: 0x4ad86a, transparent: true, opacity: 0, side: THREE.DoubleSide });
  const ring = add(scene, new THREE.RingGeometry(0.12, 0.17, 32), ringM, [0, 0.02, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  const set = (t, { x = 0, z = 0, yaw = 0, roll = 0, steer = 0, spin = 0, pedal = 0, marker = 0, smile = 0.8, wow = 0, onBike = 1 } = {}) => {
    rig.position.set(x, 0, z);
    rig.rotation.y = yaw;
    lean.rotation.z = roll;
    bike.set({ spin, steer, pedal });
    // rider on the seat
    aff.root.position.set(0, 0.52, -0.24);
    const ph = pedal;
    const legA = (s) => ({ x: -1.15 + 0.35 * Math.sin(ph + (s > 0 ? 0 : Math.PI)), knee: 1.3 + 0.35 * Math.cos(ph + (s > 0 ? 0 : Math.PI)) });
    aff.pose({ yaw: 0, lean: 0.25, blink: 0, smile, wow, talk: 0, legL: legA(1), legR: legA(-1) });
    lean.updateMatrixWorld(true);
    const bw = (lx) => bike.fork.localToWorld(V(lx, 0.72, -0.05));
    aff.pose({ yaw: 0, lean: 0.25, blink: 0, smile, wow, talk: 0, legL: legA(1), legR: legA(-1),
      armL: { reach: aff.toTorso(bw(0.33)), pole: [1, -0.4, -0.6] }, armR: { reach: aff.toTorso(bw(-0.33)), pole: [-1, -0.4, -0.6] } });
    lean.updateMatrixWorld(true);
    // balance marker: rider's middle and the ground below it
    const c = aff.parts.torso.getWorldPosition(V());
    dot.position.copy(c);
    dot.material.opacity = marker;
    const g = c.clone().setY(0.02);
    line.position.copy(c).add(g).multiplyScalar(0.5);
    line.scale.set(1, Math.max(0.01, c.y - 0.02), 1);
    lineM.opacity = marker * 0.9;
    const contact = rig.localToWorld(V(0, 0.02, 0));
    ring.position.copy(contact);
    const off = Math.hypot(g.x - contact.x, g.z - contact.z);
    ringM.color.setHex(off > 0.12 ? 0xff4d5e : 0x4ad86a);
    ringM.opacity = marker;
  };
  return { rig, lean, bike, aff, set };
}

// ------------------------------------------------------------- ride track
export function buildTrack() {
  const st = makeStage({ top: 0x9fd8ff, bot: 0xfff4e0, floor: 0xbfe8c8, radius: 40 });
  add(st.scene, new THREE.PlaneGeometry(3.0, 80), std(0x9aa0aa, 0.9), [0, 0.01, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false).receiveShadow = true;
  for (let i = -20; i < 20; i++) add(st.scene, new THREE.PlaneGeometry(0.12, 0.9), new THREE.MeshBasicMaterial({ color: 0xffffff }), [0, 0.02, i * 2], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  // a few trees and bushes along the path
  for (let i = -8; i < 8; i++) {
    for (const s of [-1, 1]) {
      const x = s * (3.4 + ((i * 7 + 13) % 5) * 0.4), z = i * 4.5 + s;
      add(st.scene, new THREE.CylinderGeometry(0.12, 0.16, 1.2, 8), std(0x8a5a3a, 0.8), [x, 0.6, z]);
      add(st.scene, new THREE.IcosahedronGeometry(0.8, 0), std(i % 2 ? 0x4ab84a : 0x3a9a4a, 0.8, { flatShading: true }), [x, 1.6, z]);
    }
  }
  const rider = makeRider(st.scene);
  // speed lines for the fast ride
  const lines = Array.from({ length: 8 }, (_, i) => {
    const m = add(st.scene, new THREE.BoxGeometry(0.03, 0.03, 1.2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.userData.o = V((i % 2 ? 1 : -1) * (0.5 + (i % 4) * 0.15), 0.4 + (i % 3) * 0.3, 0);
    return m;
  });
  const setLines = (t, at, k) => lines.forEach((m, i) => {
    const u = (t * 2.2 + i * 0.37) % 1;
    m.position.copy(at).add(m.userData.o).add(V(0, 0, -0.8 - u * 1.6));
    m.material.opacity = k * Math.sin(Math.PI * u) * 0.9;
  });
  return { ...st, rider, setLines };
}
