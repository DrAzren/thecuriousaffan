// Episode 116 sets:
//  - a cute low-poly crab: a wide, flat orange shell, eyes on stalks, a
//    smile, two pincers that snap, and four jointed walking legs a side whose
//    joints bend out to the side (in the plane across the body), so its
//    natural walk is a sideways scuttle; the joints can light up yellow;
//  - small blue soldier crabs (ketam askar): round blue bodies on tall
//    purple legs that swing forwards and backwards, so they march forwards;
//  - the Episode 069 beach (Mama hidden) with the crab, a little army of
//    soldier crabs near the water and a pile of rocks with a low gap under a
//    big boulder that the flat crab slips into;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add } from '../../shared/props.js';
import { std } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { buildBeach, A_BEACH, SHORE_Z } from '../069-ombak-laut/worlds.js';

export { A_BEACH, SHORE_Z };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// ------------------------------------------------------------- crab
// Model units: the shell is 2 wide; the crab's origin is on the ground under
// the shell; it faces +z (eyes and pincers at the front).
export function makeCrab({ shell = 0xff6a3a, leg = 0xff8a4a, claw = 0xff5a2e, belly = 0xffd2a8, soldier = false } = {}) {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const H0 = soldier ? 1.05 : 0.75;
  body.position.y = H0;
  const shellM = std(shell, 0.45, { emissive: shell, emissiveIntensity: 0.08 });
  const legM = std(leg, 0.5);
  const clawM = std(claw, 0.45);
  if (soldier) {
    add(body, new THREE.SphereGeometry(1, 32, 22), shellM, [0, 0.05, 0], [0, 0, 0], [0.78, 0.72, 0.82]);
    add(body, new THREE.SphereGeometry(0.98, 28, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), std(belly, 0.6), [0, 0.02, 0], [0, 0, 0], [0.74, 0.55, 0.78]);
  } else {
    add(body, new THREE.SphereGeometry(1, 36, 22), shellM, [0, 0, 0], [0, 0, 0], [1.0, 0.36, 0.74]);
    add(body, new THREE.SphereGeometry(0.98, 32, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), std(belly, 0.6), [0, -0.02, 0], [0, 0, 0], [0.96, 0.3, 0.7]);
    // little bumps on the shell
    for (const [x, z, r] of [[-0.45, 0.1, 0.12], [0.45, 0.1, 0.12], [0, -0.2, 0.15], [-0.25, -0.38, 0.09], [0.25, -0.38, 0.09]]) add(body, new THREE.SphereGeometry(r, 12, 8), std(0xff8a5a, 0.45), [x, 0.3, z], [0, 0, 0], [1, 0.45, 1]);
  }
  // eyes on stalks and a smile
  const white = std(0xffffff, 0.3), dark = new THREE.MeshBasicMaterial({ color: 0x15151c });
  const eyeY = soldier ? 0.6 : 0.28, eyeZ = soldier ? 0.55 : 0.55;
  for (const s of [-1, 1]) {
    add(body, new THREE.CylinderGeometry(0.06, 0.07, 0.36, 10), shellM, [s * 0.26, eyeY + 0.12, eyeZ]);
    add(body, new THREE.SphereGeometry(0.16, 16, 12), white, [s * 0.26, eyeY + 0.36, eyeZ + 0.02], [0, 0, 0], [1, 1, 1], false);
    add(body, new THREE.SphereGeometry(0.085, 12, 10), dark, [s * 0.26, eyeY + 0.37, eyeZ + 0.14], [0, 0, 0], [1, 1, 0.6], false);
    add(body, new THREE.SphereGeometry(0.03, 8, 6), white, [s * 0.26 + 0.03, eyeY + 0.41, eyeZ + 0.19], [0, 0, 0], [1, 1, 1], false);
  }
  add(body, new THREE.TorusGeometry(0.1, 0.025, 8, 16, Math.PI), dark, [0, soldier ? 0.25 : 0.06, soldier ? 0.78 : 0.78], [0.1, 0, Math.PI], [1, 1, 1], false);
  // walking legs: hip (up angle) -> knee (bend) -> tip; joints bend in the
  // plane across the body (about the local z axis)
  const jointM = std(soldier ? 0xffffff : 0xffb060, 0.4, { emissive: 0xffd040, emissiveIntensity: 0 });
  const legs = [];
  const L1 = soldier ? 0.7 : 0.75, L2 = soldier ? 1.3 : 1.12;
  const zs = soldier ? [0.3, 0.1, -0.1, -0.3] : [0.38, 0.12, -0.14, -0.4];
  const fans = [-0.55, -0.18, 0.18, 0.55];
  for (const s of [-1, 1]) {
    zs.forEach((z, i) => {
      const hip = new THREE.Group();
      hip.position.set(s * (soldier ? 0.6 : 0.82), soldier ? -0.15 : 0, z);
      hip.scale.x = s;
      body.add(hip);
      const lr = soldier ? 0.06 : 0.1;
      add(hip, new THREE.CapsuleGeometry(lr, L1 - lr * 2, 6, 10), legM, [L1 / 2, 0, 0], [0, 0, Math.PI / 2]);
      const knee = new THREE.Group();
      knee.position.set(L1, 0, 0);
      hip.add(knee);
      const jm = add(knee, new THREE.SphereGeometry(lr * 1.45, 12, 10), jointM, [0, 0, 0]);
      add(knee, new THREE.ConeGeometry(lr * 0.95, L2, 10), legM, [L2 / 2, 0, 0], [0, 0, -Math.PI / 2]);
      legs.push({ hip, knee, s, i, fan: fans[i], jm });
    });
  }
  // pincers
  const claws = [];
  for (const s of [-1, 1]) {
    const sh = new THREE.Group();
    sh.position.set(s * (soldier ? 0.4 : 0.62), soldier ? -0.05 : 0.02, soldier ? 0.5 : 0.5);
    sh.scale.x = s;
    body.add(sh);
    const k = soldier ? 0.6 : 1;
    add(sh, new THREE.CapsuleGeometry(0.11 * k, 0.4 * k, 6, 10), clawM, [0, 0, 0.25 * k], [Math.PI / 2, 0, 0]);
    const hand = new THREE.Group();
    hand.position.set(0, 0, 0.55 * k);
    sh.add(hand);
    add(hand, new THREE.SphereGeometry(1, 20, 14), clawM, [0, 0.05 * k, 0.25 * k], [0, 0, 0], [0.26 * k, 0.24 * k, 0.36 * k]);
    add(hand, new THREE.ConeGeometry(0.09 * k, 0.4 * k, 10), clawM, [-0.07 * k, 0.0, 0.66 * k], [Math.PI / 2, 0, 0]);
    const finger = new THREE.Group();
    finger.position.set(0.08 * k, 0.12 * k, 0.48 * k);
    hand.add(finger);
    add(finger, new THREE.ConeGeometry(0.08 * k, 0.4 * k, 10), clawM, [0, 0, 0.2 * k], [Math.PI / 2, 0, 0]);
    claws.push({ sh, hand, finger, s });
  }
  // set({ gait, side, fwd, bend, glow, pinch, raise, squash })
  //  gait: walking phase (radians), side: 1 sideways walk, fwd: forward walk,
  //  bend: slow big bend of the joints (demo), glow: joints light up,
  //  pinch: 0 open .. 1 closed (snapping), raise: pincers up, squash: legs splay flat
  const set = (t, { gait = 0, side = 0, fwd = 0, bend = 0, glow = 0, pinch = 0.5, raise = 0, squash = 0 } = {}) => {
    let bob = 0;
    legs.forEach((l) => {
      const ph = gait + (l.i % 2) * Math.PI + (l.s > 0 ? 0 : Math.PI / 2);
      const lift = Math.max(0, Math.sin(ph));
      let up = 0.5 + 0.38 * lift * (side + fwd) + 0.35 * squash;
      let kn = -1.9 + 0.32 * Math.cos(ph) * side + 0.5 * squash;
      const demo = bend * Math.sin(t * 3.2 + l.i * 0.3);
      up += 0.3 * demo;
      kn += -0.55 * demo;
      l.hip.rotation.set(0, l.s * (l.fan + fwd * 0.38 * Math.cos(ph)), l.s * up);
      l.knee.rotation.z = kn;
      l.jm.material.emissiveIntensity = glow * (0.6 + 0.4 * Math.sin(t * 6));
      bob += lift;
    });
    body.position.y = H0 - 0.22 * squash + 0.03 * (side + fwd) * Math.sin(gait * 2);
    body.rotation.z = 0.04 * side * Math.sin(gait);
    claws.forEach((c) => {
      c.sh.rotation.set(-0.3 - 0.9 * raise, c.s * 0.35, 0);
      c.finger.rotation.y = 0.55 * (1 - pinch);
    });
  };
  set(0);
  return { root, body, set, legs, claws, knee: (i = 4) => legs[i].knee.getWorldPosition(V(0, 0, 0)) };
}

// ------------------------------------------------------------- rocks with a gap
function rock(parent, r, pos, sc, col, seed) {
  const g = new THREE.IcosahedronGeometry(r, 1);
  const R = rng(seed);
  return add(parent, g, std(col, 0.85, { flatShading: true }), pos, [R() * 0.3, R() * 3, R() * 0.2], sc);
}
export const GAP_H = 0.42; // clearance under the boulder (world units)
export function makeRocks() {
  const g = new THREE.Group();
  // two supports at the back and the sides, a flat boulder resting on them
  rock(g, 0.55, [-1.25, 0.3, -0.3], [1, 1, 1], 0x8a8a92, 1161);
  rock(g, 0.5, [1.25, 0.28, -0.25], [1, 1, 1], 0x9a9aa2, 1162);
  rock(g, 0.45, [0, 0.25, -0.95], [1.4, 1, 1], 0x80808a, 1163);
  rock(g, 1.0, [0, GAP_H + 0.42, -0.25], [1.45, 0.42, 0.95], 0xa0a0a8, 1164);
  rock(g, 0.35, [-1.9, 0.18, -0.7], [1, 0.8, 1], 0x9a9aa2, 1165);
  rock(g, 0.28, [1.95, 0.15, -0.75], [1, 0.8, 1], 0x8a8a92, 1166);
  // a dark shadow strip under the boulder so the gap reads
  add(g, new THREE.PlaneGeometry(2.2, 1.3), new THREE.MeshBasicMaterial({ color: 0x3a3428, transparent: true, opacity: 0.55, depthWrite: false }), [0, 0.02, -0.25], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  return g;
}

// ------------------------------------------------------------- beach
export const ROCKS = V(4.6, 0, 1.0);
export const ARMY = V(-1.2, 0, -1.6);
export function buildBeach116() {
  const w = buildBeach();
  w.mama.root.visible = false;
  const crab = makeCrab();
  w.scene.add(crab.root);
  const rocks = makeRocks();
  rocks.position.copy(ROCKS);
  w.scene.add(rocks);
  // the soldier crab army
  const R = rng(1167);
  const army = Array.from({ length: 9 }, (_, i) => {
    const c = makeCrab({ shell: 0x5aa8ff, leg: 0xc77ac0, claw: 0xf0eaff, belly: 0xe8f2ff, soldier: true });
    w.scene.add(c.root);
    const r = Math.floor(i / 3), k = i % 3;
    return { c, off: V((k - 1) * 0.55 + (R() - 0.5) * 0.15 + (r % 2) * 0.25, 0, -r * 0.55 + (R() - 0.5) * 0.1), ph: R() * 6, s: 0.16 + R() * 0.03 };
  });
  const setArmy = (t, { on = 0, walk = 0, from = 0 } = {}) => {
    army.forEach((a, i) => {
      a.c.root.visible = on > 0;
      if (!on) return;
      const z = ARMY.z + a.off.z + walk * (t - from) * 0.55;
      a.c.root.position.set(ARMY.x + a.off.x, 0, z);
      a.c.root.scale.setScalar(a.s * (i === 4 ? 1.25 : 1));
      a.c.root.rotation.y = 0.05 * Math.sin(t + a.ph);
      a.c.set(t, { gait: t * 11 + a.ph, fwd: walk, pinch: 0.5 + 0.5 * Math.sin(t * 4 + a.ph) });
    });
  };
  setArmy(0);
  return { ...w, crab, rocks, army, setArmy };
}
