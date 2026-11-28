// Episode 091 sets:
//  - the Episode 038 kitchen with Mama and Affan on his stool, a basin of
//    water, a bar of soap and foam bubbles;
//  - the big hand (from Episode 032) with oily patches hiding germs, and
//    water drops that roll off the oil;
//  - the soap stage: soap particles (a water-loving head and an oil-loving
//    tail), a big germ that they poke and break, and water that rinses the
//    bits away;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng } from '../../shared/core.js';
import { add, glow } from '../../shared/props.js';
import { std, makeStage } from '../../shared/epkit.js';
import { buildKitchen, AFF_POS, MAMA_POS, ISLAND_TOP } from '../038-bawang-menangis/worlds.js';
import { makeBigHand } from '../032-jari-kecut/worlds.js';
import { makeGerm } from '../056-penapis-air/worlds.js';

export { AFF_POS, MAMA_POS, ISLAND_TOP };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const BASIN = V(1.2, ISLAND_TOP, -0.95);

// ----------------------------------------------------------------- kitchen
export function buildKitchen91() {
  const k = buildKitchen();
  for (const o of [k.onion, k.knife, k.shine, k.coldOnion, ...(k.pieces || []), ...(k.tears || [])]) if (o) o.visible = false;
  const s = k.scene;
  const basin = new THREE.Group();
  basin.position.copy(BASIN);
  s.add(basin);
  add(basin, new THREE.CylinderGeometry(0.34, 0.26, 0.18, 28, 1, true), std(0xeaf2ff, 0.3, { side: THREE.DoubleSide }), [0, 0.09, 0]);
  add(basin, new THREE.CylinderGeometry(0.26, 0.26, 0.02, 28), std(0xeaf2ff, 0.3), [0, 0.01, 0]);
  add(basin, new THREE.CylinderGeometry(0.32, 0.27, 0.12, 28), new THREE.MeshStandardMaterial({ color: 0x8ad0ff, roughness: 0.1, transparent: true, opacity: 0.7 }), [0, 0.07, 0], [0, 0, 0], [1, 1, 1], false);
  const soap = add(s, new THREE.CapsuleGeometry(0.06, 0.12, 6, 12), std(0xff9ad0, 0.4), [BASIN.x - 0.48, ISLAND_TOP + 0.05, BASIN.z + 0.05], [0, 0.4, Math.PI / 2], [1, 0.7, 1.3]);
  const foamM = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2, transparent: true, opacity: 0.85 });
  const R = rng(91);
  const foam = Array.from({ length: 26 }, () => {
    const m = add(s, new THREE.SphereGeometry(0.035 + R() * 0.04, 10, 8), foamM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.userData = { d: V(R() - 0.5, R() - 0.3, R() - 0.5).normalize(), r: 0.05 + R() * 0.12, ph: R() * 6 };
    m.visible = false;
    return m;
  });
  // foam(t, k, at): bubbles around a point (Affan's hands)
  const setFoam = (t, k, at) => {
    foam.forEach((m) => {
      const u = m.userData;
      m.visible = k > 0.02;
      if (!m.visible) return;
      m.position.copy(at).addScaledVector(u.d, u.r * (1 + 0.2 * Math.sin(t * 3 + u.ph)));
      m.scale.setScalar(k);
    });
  };
  return { ...k, basin, soap, setFoam };
}

// ---------------------------------------------------------------- big hand
export function buildHand() {
  const st = makeStage({ top: 0xe8f4ff, bot: 0xfff6ee, floor: null });
  const s = st.scene;
  const hand = makeBigHand();
  hand.scale.setScalar(2.0);
  hand.position.set(0, -1.6, 0);
  s.add(hand);
  const R = rng(911);
  const oilM = new THREE.MeshStandardMaterial({ color: 0xffd23a, roughness: 0.15, transparent: true, opacity: 0.7, emissive: 0x403000, emissiveIntensity: 0.3 });
  const spots = [[-0.6, 0.6], [0.55, 0.9], [0.0, -0.1], [-0.4, 1.5], [0.6, 2.2]];
  const oils = [], germs = [];
  spots.forEach(([x, y], i) => {
    const o = add(s, new THREE.SphereGeometry(0.42, 20, 12), oilM, [x, y, 0.66], [0, 0, R() * 3], [1.2, 0.9, 0.25], false);
    oils.push(o);
    const g = makeGerm([0x7ad84a, 0xa05ae0, 0x5ac8e0][i % 3]);
    g.position.set(x, y, 0.72);
    g.scale.setScalar(0.9);
    s.add(g);
    germs.push(g);
  });
  // water drops that roll down and off
  const dropM = new THREE.MeshStandardMaterial({ color: 0x6cc6ff, roughness: 0.05, transparent: true, opacity: 0.85 });
  const drops = Array.from({ length: 12 }, (_, i) => {
    const m = add(s, new THREE.SphereGeometry(0.12, 14, 10), dropM, [0, 0, 0], [0, 0, 0], [1, 1.25, 1], false);
    m.userData = { x: -0.9 + (i % 6) * 0.36, ph: i / 12 };
    m.visible = false;
    return m;
  });
  const set = (t, { water = 0, wiggle = 1 } = {}) => {
    germs.forEach((g, i) => {
      g.rotation.z = 0.15 * Math.sin(t * 3 + i) * wiggle;
      g.userData.pupils.forEach((p, k) => (p.position.x = (k ? 0.08 : -0.08) + 0.02 * Math.sin(t * 2 + i)));
    });
    drops.forEach((d) => {
      const u = d.userData;
      d.visible = water > 0.02;
      if (!d.visible) return;
      const k = (t * 0.55 + u.ph) % 1;
      // roll over the oil, then fall off the side
      const y = 3.0 - k * 4.4;
      d.position.set(u.x + Math.sin(k * 6 + u.x) * 0.1, y, 0.8 + 0.1 * Math.sin(k * 9));
    });
  };
  set(0);
  return { ...st, hand, oils, germs, set };
}

// ------------------------------------------------------------ soap particle
export function makeSoap(sc = 1) {
  const g = new THREE.Group();
  const head = add(g, new THREE.SphereGeometry(0.32, 20, 14), std(0x3fa2ff, 0.35, { emissive: 0x0a2a60, emissiveIntensity: 0.3 }), [0, 0, 0]);
  const pts = [];
  for (let i = 0; i <= 8; i++) pts.push(V((i % 2 ? 0.1 : -0.1), -0.3 - i * 0.2, 0));
  const tail = add(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.07, 8), std(0xffa83a, 0.5, { emissive: 0x402000, emissiveIntensity: 0.25 }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  add(g, new THREE.SphereGeometry(0.08, 10, 8), std(0xffa83a, 0.5), [0.1 * (8 % 2 ? 1 : -1), -1.9, 0], [0, 0, 0], [1, 1, 1], false);
  g.scale.setScalar(sc);
  return { g, head, tail };
}

// --------------------------------------------------------------- soap stage
export const GERM_AT = V(0, 1.2, 0);
export function buildSoap() {
  const st = makeStage({ top: 0xe0f4ff, bot: 0xf8fdff, floor: null });
  const s = st.scene;
  const R = rng(912);
  const R2 = rng(913);
  // the big soap particle (for the explanation)
  const big = makeSoap(1.6);
  big.g.position.set(0, 2.8, 0);
  s.add(big.g);
  const headGlow = glow(0x6ac8ff, 2.4, 0);
  headGlow.position.copy(big.g.position);
  s.add(headGlow);
  const tailGlow = glow(0xffc86a, 2.4, 0);
  tailGlow.position.copy(big.g.position).add(V(0, -1.9, 0));
  s.add(tailGlow);
  // the germ, surrounded by soap particles
  const germ = makeGerm(0x7ad84a);
  germ.scale.setScalar(5);
  germ.position.copy(GERM_AT);
  s.add(germ);
  const ring = Array.from({ length: 12 }, (_, i) => {
    const m = makeSoap(0.75);
    const a = (i / 12) * Math.PI * 2;
    m.g.userData = { a };
    s.add(m.g);
    return m;
  });
  const bits = Array.from({ length: 26 }, (_, i) => {
    const m = add(s, new THREE.SphereGeometry(0.12 + R() * 0.2, 10, 8), std([0x7ad84a, 0x5aa83a][i % 2], 0.6), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.userData = { d: V(R2() - 0.5, R2() - 0.5, (R2() - 0.5) * 0.3).normalize(), sp: 0.6 + R2() * 0.8 };
    m.visible = false;
    return m;
  });
  const waterM = new THREE.SpriteMaterial({ color: 0x6cc6ff, transparent: true, opacity: 0.85 });
  const water = Array.from({ length: 30 }, (_, i) => {
    const sp = glow(0x6cc6ff, 0.6, 0);
    sp.userData = { y: (R() - 0.5) * 8, ph: R() };
    s.add(sp);
    return sp;
  });
  // stage: 'one' shows the big particle; 'attack' shows the ring + germ
  // close 0..1 ring moves in; poke 0..1 tails stab; burst 0..1; rinse 0..1
  const set = (t, { one = 0, headOn = 0, tailOn = 0, attack = 0, close = 0, poke = 0, burst = 0, rinse = 0 } = {}) => {
    big.g.visible = one > 0.01;
    big.g.rotation.z = 0.15 * Math.sin(t * 1.2);
    headGlow.material.opacity = 0.8 * headOn * one;
    tailGlow.material.opacity = 0.8 * tailOn * one;
    germ.visible = attack > 0.01 && burst < 0.5;
    germ.rotation.z = 0.1 * Math.sin(t * 2);
    germ.scale.setScalar(5 * (1 + 0.15 * poke * Math.sin(t * 30)));
    ring.forEach((m) => {
      const a = m.g.userData.a + t * 0.15 * (1 - close);
      const r = lerp(4.2, 2.1, close) - 0.4 * poke;
      m.g.visible = attack > 0.01;
      const off = rinse * (6 + 3 * Math.sin(a * 3));
      m.g.position.copy(GERM_AT).add(V(Math.cos(a) * r + off, Math.sin(a) * r, 0.3));
      // tail points at the germ: rotate so local -y points to the centre
      m.g.rotation.set(0, 0, Math.atan2(Math.sin(a), Math.cos(a)) - Math.PI / 2 + 0.15 * Math.sin(t * 3 + a) * (1 - poke));
    });
    bits.forEach((m) => {
      const u = m.userData;
      m.visible = burst > 0.02;
      m.position.copy(GERM_AT).addScaledVector(u.d, 0.5 + burst * 2.2 * u.sp).add(V(rinse * 8 * u.sp, 0, 0.2));
    });
    water.forEach((w) => {
      const u = w.userData;
      const k = (t * 0.7 + u.ph) % 1;
      w.position.set(-6 + k * 12, GERM_AT.y + u.y, 0.6);
      w.material.opacity = 0.9 * rinse;
    });
  };
  set(0);
  return { ...st, set, big, germ };
}

function lerp(a, b, k) {
  return a + (b - a) * k;
}
