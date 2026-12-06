// Episode 095 sets:
//  - the Episode 052 park with Affan's bicycle lying on the grass and a red
//    scrape on his knee (later a plaster);
//  - the skin stage: a slice of skin (skin layer, pink layer, yellow fat)
//    with a cut; red blood fills the cut and clots, the clot dries into a
//    brown scab, new skin grows up underneath, germs try to sneak in and
//    white blood cells chase them away; a finger can peel the scab;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add } from '../../shared/props.js';
import { std, makeStage } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { park, makeBicycle, A_PK } from '../_lib/b3sets.js';
import { makeGerm } from '../056-penapis-air/worlds.js';

export { A_PK };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

export function buildPark95() {
  const w = park();
  const bike = makeBicycle(0x2f9bff);
  bike.root.position.set(A_PK.x - 1.3, 0.05, A_PK.z + 0.3);
  bike.root.rotation.set(0, 0.9, Math.PI / 2 - 0.05);
  w.scene.add(bike.root);
  // scrape and plaster on Affan's right knee
  const knee = w.aff.parts.legs.R.knee;
  const scrape = add(knee, new THREE.CircleGeometry(0.12, 20), std(0xd8323a, 0.6), [0, 0.02, 0.19], [0, 0, 0], [1, 0.8, 1], false);
  const plaster = add(knee, new THREE.BoxGeometry(0.26, 0.14, 0.02), std(0xf2c8a0, 0.7), [0, 0.02, 0.2], [0, 0, 0.3], [1, 1, 1], false);
  for (const dx of [-0.04, 0, 0.04]) add(plaster, new THREE.SphereGeometry(0.008, 6, 4), std(0xc89a70, 0.7), [dx, 0, 0.012], [0, 0, 0], [1, 1, 1], false);
  plaster.visible = false;
  return { ...w, bike, scrape, plaster };
}

export const GAP = 0.9; // width of the cut
export function buildSkin() {
  const st = makeStage({ top: 0xffe0e8, bot: 0xfff6f0, floor: null });
  const R = rng(95);
  const g = new THREE.Group();
  st.scene.add(g);
  const D = 3.2, Wd = 9;
  const half = (Wd - GAP) / 2;
  const layer = (y0, y1, col, cut) => {
    const m = std(col, 0.7);
    if (!cut) return add(g, new THREE.BoxGeometry(Wd, y1 - y0, D), m, [0, (y0 + y1) / 2, 0]);
    for (const s of [-1, 1]) add(g, new THREE.BoxGeometry(half, y1 - y0, D), m, [s * (GAP / 2 + half / 2), (y0 + y1) / 2, 0]);
  };
  layer(0, 1.2, 0xffe08a, false);
  layer(1.2, 1.9, 0xff9ab0, false);
  layer(1.9, 2.7, 0xff9ab0, true);
  layer(2.7, 3.1, 0xffc8a0, true);
  // little fat blobs and a blood vessel for texture
  for (let i = 0; i < 14; i++) add(g, new THREE.SphereGeometry(0.28 + R() * 0.12, 12, 10), std(0xffd66a, 0.6), [-4 + R() * 8, 0.6, D / 2 - 0.05], [0, 0, 0], [1, 0.8, 0.3], false);
  add(g, new THREE.CylinderGeometry(0.16, 0.16, Wd, 14), std(0xd8323a, 0.5), [0, 1.55, D / 2 - 0.2], [0, 0, Math.PI / 2], [1, 1, 1], false);
  // blood filling the cut
  const blood = add(g, new THREE.BoxGeometry(GAP, 1, D * 0.98), std(0xd8323a, 0.35, { emissive: 0x500808, emissiveIntensity: 0.3 }), [0, 1.9, 0], [0, 0, 0], [1, 1, 1], false);
  const cells = Array.from({ length: 16 }, () => {
    const c = add(g, new THREE.CylinderGeometry(0.13, 0.13, 0.05, 16), std(0xff4a4a, 0.4), [0, 0, 0], [R() * 3, R() * 3, 0], [1, 1, 1], false);
    c.userData = { x: (R() - 0.5) * GAP * 0.8, y: 1.95 + R() * 1.1, ph: R() };
    return c;
  });
  // clot fibres
  const fib = new THREE.Group();
  g.add(fib);
  for (let i = 0; i < 12; i++) add(fib, new THREE.CylinderGeometry(0.015, 0.015, GAP * 1.2, 4), std(0xfff2a0, 0.5), [0, 2.0 + R() * 1.0, D / 2 - 0.02 - R() * 0.4], [0, 0, R() * Math.PI], [1, 1, 1], false);
  // scab
  const scab = add(g, new THREE.CapsuleGeometry(0.22, GAP + 0.1, 6, 12), std(0x8a3a22, 0.95, { flatShading: true }), [0, 3.15, 0], [0, 0, Math.PI / 2], [1, 1, 6.5], false);
  // new skin growing up
  const newSkin = add(g, new THREE.BoxGeometry(GAP, 1.2, D * 0.98), std(0xffb8c0, 0.6), [0, 1.9, 0], [0, 0, 0], [1, 1, 1], false);
  // germs and white blood cells
  const germs = Array.from({ length: 4 }, (_, i) => {
    const gm = makeGerm(i % 2 ? 0x7ad84a : 0xb07aff);
    gm.scale.setScalar(0.9);
    g.add(gm);
    gm.userData.home = V(-1.6 + i * 1.05, 3.9 + (i % 2) * 0.5, D / 2 + 0.2);
    return gm;
  });
  const white = Array.from({ length: 3 }, (_, i) => {
    const w = new THREE.Group();
    g.add(w);
    add(w, new THREE.SphereGeometry(0.38, 20, 16), std(0xfafaff, 0.5), [0, 0, 0], [1.1, 0.9, 0.9]);
    add(w, new THREE.SphereGeometry(0.16, 12, 10), std(0xb8a0ff, 0.5), [0.05, 0.05, 0.25]);
    for (const x of [-0.12, 0.12]) add(w, new THREE.SphereGeometry(0.05, 8, 6), new THREE.MeshBasicMaterial({ color: 0x111111 }), [x, 0.12, 0.33]);
    return w;
  });
  // open 0..1, blood 0..1, clot 0..1, scab 0..1, grow 0..1, germ 0..1 (arrive), fight 0..1, peel 0..1
  const set = (t, { open = 1, blood: bl = 0, clot = 0, scab: sk = 0, grow = 0, germ = 0, fight = 0, peel = 0 } = {}) => {
    blood.visible = bl > 0.01;
    blood.scale.y = Math.max(0.001, 1.2 * bl);
    blood.position.y = 1.9 + 0.6 * bl;
    blood.material.color.setHex(0xd8323a).lerp(new THREE.Color(0x8a3a22), 0.6 * clot);
    cells.forEach((c) => {
      const u = c.userData;
      c.visible = bl > 0.05 && sk < 0.8;
      c.position.set(u.x + 0.05 * Math.sin(t * 2 + u.ph * 9) * (1 - clot), Math.min(u.y, 1.9 + 1.2 * bl) + 0.05 * Math.sin(t * 3 + u.ph * 7), D / 2 + 0.02);
    });
    fib.visible = clot > 0.02 && sk < 0.9;
    fib.scale.setScalar(Math.max(0.001, clot));
    scab.visible = sk > 0.01 || peel > 0.01;
    const ss = peel > 0 ? 1 : Math.max(0.001, sk);
    scab.scale.set(ss, ss, 6.5 * ss);
    scab.position.set(0.6 * peel, 3.15 + 1.2 * peel, 0);
    scab.rotation.set(0, 0, Math.PI / 2 + 0.8 * peel);
    newSkin.visible = grow > 0.01;
    newSkin.scale.y = Math.max(0.001, grow);
    newSkin.position.y = 1.9 + 0.6 * grow;
    germs.forEach((gm, i) => {
      const h = gm.userData.home;
      const a = Math.min(1, germ * 1.4 - i * 0.12);
      gm.visible = a > 0 && fight < 0.98;
      const tgt = V(-0.2 + i * 0.15, 2.9, D / 2 + 0.2);
      gm.position.copy(h.clone().add(V(0, 1.5 * (1 - Math.max(0, a)), 0)).lerp(tgt, Math.max(0, a) * 0.6));
      gm.scale.setScalar(0.9 * (1 - fight));
      gm.rotation.z = Math.sin(t * 4 + i) * 0.3;
    });
    white.forEach((w, i) => {
      w.visible = fight > 0.01 || germ > 0.6;
      const from = V(-2.4 + i * 2.4, 1.45, D / 2 + 0.3);
      const to = V(-0.6 + i * 0.6, 2.95, D / 2 + 0.3);
      w.position.copy(from.lerp(to, Math.min(1, fight * 1.5)));
      w.position.y += 0.06 * Math.sin(t * 5 + i);
    });
  };
  set(0);
  return { ...st, g, set };
}
