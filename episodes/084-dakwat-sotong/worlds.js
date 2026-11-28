// Episode 084 sets:
//  - the Episode 047 living room aquarium, with a little squid in the tank;
//  - the Episode 047 underwater scene with a big squid, a hungry predator
//    fish, an ink cloud and a squid-shaped ink decoy (pseudomorph);
//  - a dining table with black squid-ink rice and black noodles;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng } from '../../shared/core.js';
import { add, glowTex } from '../../shared/props.js';
import { std, makeStage } from '../../shared/epkit.js';
import { buildRoom as buildRoom47, buildWater, makeFish, TANK_AT, A_LR } from '../047-ikan-bernafas/worlds.js';

export { TANK_AT, A_LR };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// ------------------------------------------------------------------ a squid
// Mantle points +x (the way it jets), arms trail towards -x. ~3 units long.
export function makeSquid({ color = 0xff9a86, spot = 0xd8503e, ink = false } = {}) {
  const root = new THREE.Group();
  const g = new THREE.Group();
  root.add(g);
  const mat = ink
    ? new THREE.MeshStandardMaterial({ color: 0x1a1020, roughness: 0.9, transparent: true, opacity: 0.82, depthWrite: false })
    : std(color, 0.4, { emissive: color, emissiveIntensity: 0.12 });
  // mantle
  add(g, new THREE.SphereGeometry(0.5, 32, 20), mat, [0.55, 0, 0], [0, 0, -Math.PI / 2], [0.62, 1.55, 0.62], !ink);
  // fins at the tip
  const fs = new THREE.Shape();
  fs.moveTo(0, 0);
  fs.quadraticCurveTo(0.2, 0.55, 0.55, 0.05);
  fs.lineTo(0, 0);
  for (const s of [-1, 1]) add(g, new THREE.ShapeGeometry(fs, 12), ink ? mat : std(color, 0.4, { side: THREE.DoubleSide, emissive: color, emissiveIntensity: 0.12 }), [0.95, 0, 0], [s * Math.PI / 2, 0, 0], [1, 1, 1], false);
  // head
  add(g, new THREE.SphereGeometry(0.34, 28, 18), mat, [-0.32, 0, 0], [0, 0, 0], [0.9, 0.85, 0.9], !ink);
  const eyes = [];
  if (!ink) {
    const R = rng(84);
    for (let i = 0; i < 16; i++) {
      const a = R() * Math.PI * 2, x = 0.1 + R() * 0.8;
      add(g, new THREE.SphereGeometry(0.035 + R() * 0.03, 8, 6), std(spot, 0.5), [x, Math.cos(a) * 0.3 * (1 - (x - 0.1) * 0.3), Math.sin(a) * 0.3 * (1 - (x - 0.1) * 0.3)], [0, 0, 0], [1, 1, 0.5], false);
    }
    for (const s of [-1, 1]) {
      const e = new THREE.Group();
      e.position.set(-0.36, 0.08, s * 0.27);
      g.add(e);
      add(e, new THREE.SphereGeometry(0.13, 18, 12), std(0xffffff, 0.25), [0, 0, 0], [0, 0, 0], [1, 1, 0.6], false);
      add(e, new THREE.SphereGeometry(0.075, 14, 10), new THREE.MeshBasicMaterial({ color: 0x101018 }), [-0.02, 0, s * 0.05], [0, 0, 0], [1, 1, 0.6], false);
      add(e, new THREE.SphereGeometry(0.025, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), [-0.05, 0.04, s * 0.08], [0, 0, 0], [1, 1, 1], false);
      eyes.push(e);
    }
  }
  // arms: chains of segments that wave
  const arms = [];
  for (let i = 0; i < 10; i++) {
    const long = i >= 8;
    const a = (i / 8) * Math.PI * 2;
    let parent = new THREE.Group();
    parent.position.set(-0.55, long ? 0 : Math.cos(a) * 0.16, long ? (i === 8 ? 0.12 : -0.12) : Math.sin(a) * 0.16);
    parent.rotation.set(0, long ? (i === 8 ? -0.15 : 0.15) : Math.sin(a) * 0.35, long ? 0 : -Math.cos(a) * 0.35);
    g.add(parent);
    const n = long ? 6 : 4, segL = long ? 0.24 : 0.2;
    const joints = [parent];
    for (let k = 0; k < n; k++) {
      const r = (long ? 0.05 : 0.075) * (1 - k / (n + 1));
      add(parent, new THREE.CapsuleGeometry(r, segL, 4, 8), mat, [-segL / 2, 0, 0], [0, 0, Math.PI / 2], [1, 1, 1], false);
      if (long && k === n - 1) add(parent, new THREE.SphereGeometry(0.07, 10, 8), mat, [-segL, 0, 0], [0, 0, 0], [1.4, 0.8, 0.8], false);
      const j = new THREE.Group();
      j.position.set(-segL, 0, 0);
      parent.add(j);
      joints.push(j);
      parent = j;
    }
    arms.push({ joints, ph: i * 0.7, long });
  }
  // squeeze 0..1 contracts the mantle (jetting); swim(t, k) waves the arms
  const set = (t, k = 1, squeeze = 0) => {
    arms.forEach((a) => a.joints.forEach((j, n) => {
      if (n === 0) return;
      j.rotation.y = 0.18 * k * Math.sin(t * 4 + a.ph + n * 0.8);
      j.rotation.z = 0.12 * k * Math.cos(t * 3.3 + a.ph + n * 0.7);
    }));
    g.scale.set(1 + 0.08 * squeeze, 1 - 0.12 * squeeze, 1 - 0.12 * squeeze);
  };
  set(0);
  return { root, g, set, mat, eyes };
}

// ----------------------------------------------------------- an ink cloud
// Dark sprites puffing out from a point. set(t, k, spread, from, dir)
export function makeInk(parent, n = 36, seed = 841) {
  const R = rng(seed);
  const mat = new THREE.SpriteMaterial({ map: glowTex, color: 0x140a1c, transparent: true, opacity: 0, depthWrite: false });
  const puffs = Array.from({ length: n }, () => {
    const s = new THREE.Sprite(mat.clone());
    s.userData = { d: V(R() - 0.5, R() - 0.5, (R() - 0.5) * 0.6).normalize(), r: 0.35 + R() * 0.65, ph: R() * 6, sz: 0.6 + R() * 0.8 };
    s.visible = false;
    parent.add(s);
    return s;
  });
  // k: 0..1 how far it has spread, size: overall radius, from: origin, dir: drift
  const set = (t, k, size, from, dir = V(-1, 0, 0), fade = 1) => {
    puffs.forEach((s) => {
      const u = s.userData;
      s.visible = k > 0.01 && fade > 0.01;
      if (!s.visible) return;
      const r = size * u.r * k;
      s.position.copy(from).addScaledVector(dir, size * 0.8 * k).addScaledVector(u.d, r);
      s.position.y += 0.1 * Math.sin(t * 0.8 + u.ph) * k;
      s.scale.setScalar(size * u.sz * (0.3 + 0.9 * k));
      s.material.opacity = Math.min(1, k * 3) * fade * 0.95;
    });
  };
  return { set, puffs };
}

// -------------------------------------------------------------- living room
export function buildRoom() {
  const w = buildRoom47();
  w.fish.forEach((f) => (f.root.visible = false));
  const sq = makeSquid();
  sq.root.scale.setScalar(0.2);
  w.tank.add(sq.root);
  const ink = makeInk(w.tank, 24, 842);
  ink.puffs.forEach((p) => (p.renderOrder = 9));
  return { ...w, sq, ink };
}

// -------------------------------------------------------------- the open sea
export function buildSea() {
  const w = buildWater();
  w.big.root.visible = false;
  w.aff.root.visible = false;
  w.flow.forEach((s) => (s.visible = false));
  w.oxy.forEach((s) => (s.visible = false));
  const sq = makeSquid();
  sq.root.scale.setScalar(1.1);
  w.scene.add(sq.root);
  const decoy = makeSquid({ ink: true });
  decoy.root.scale.setScalar(1.1);
  decoy.root.visible = false;
  w.scene.add(decoy.root);
  const foe = makeFish({ color: 0x6a7f96, belly: 0xd8e0ea, len: 1.4 });
  foe.root.scale.setScalar(2.2);
  w.scene.add(foe.root);
  // angry brows for the predator
  for (const s of [-1, 1]) add(foe.g, new THREE.BoxGeometry(0.2, 0.04, 0.04), new THREE.MeshBasicMaterial({ color: 0x1a1a24 }), [foe.X - 0.27, 0.2, s * 0.3], [0, 0, -0.35], [1, 1, 1], false);
  const ink = makeInk(w.scene, 46, 843);
  return { ...w, sq, decoy, foe, ink };
}

// ------------------------------------------------------- black rice & noodles
export function buildPlates() {
  const st = makeStage({ top: 0xffe8c8, bot: 0xfff8ee, floor: 0xd8a070, radius: 8 });
  const s = st.scene;
  const R = rng(844);
  const mk = (x) => {
    const p = new THREE.Group();
    p.position.set(x, 0, 0);
    s.add(p);
    add(p, new THREE.CylinderGeometry(1.7, 1.4, 0.16, 40), std(0xffffff, 0.3), [0, 0.08, 0]);
    add(p, new THREE.TorusGeometry(1.55, 0.06, 8, 40), std(0x2f9bff, 0.4), [0, 0.17, 0], [Math.PI / 2, 0, 0], [1, 1, 1], false);
    return p;
  };
  const rice = mk(-2.0), mee = mk(2.0);
  const riceM = std(0x22202a, 0.6);
  add(rice, new THREE.SphereGeometry(1.05, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), riceM, [0, 0.16, 0], [0, 0, 0], [1, 0.7, 1]);
  for (let i = 0; i < 90; i++) {
    const a = R() * Math.PI * 2, r = R() * 0.95, y = 0.16 + Math.sqrt(Math.max(0, 1 - (r / 1.05) ** 2)) * 0.73;
    add(rice, new THREE.CapsuleGeometry(0.035, 0.07, 3, 6), std(0x3a3644, 0.4), [Math.cos(a) * r, y, Math.sin(a) * r], [R() * 3, R() * 3, R() * 3], [1, 1, 1], false);
  }
  // squid rings and a prawn-ish garnish on the rice
  for (let i = 0; i < 3; i++) add(rice, new THREE.TorusGeometry(0.2, 0.07, 8, 20), std(0xfff0e0, 0.4), [-0.4 + i * 0.4, 0.9 - Math.abs(i - 1) * 0.15, 0.3], [1.2, 0, 0.3 * i], [1, 1, 1], false);
  add(rice, new THREE.SphereGeometry(0.12, 12, 8), std(0x5fc04a, 0.6), [0.3, 0.95, -0.2]);
  const meeM = std(0x1e1c26, 0.35);
  for (let i = 0; i < 26; i++) {
    const pts = [];
    const a0 = R() * Math.PI * 2;
    for (let k = 0; k < 8; k++) {
      const a = a0 + k * 0.7, r = 0.2 + R() * 0.75;
      pts.push(V(Math.cos(a) * r, 0.22 + R() * 0.45, Math.sin(a) * r));
    }
    add(mee, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.04, 6), meeM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  }
  add(mee, new THREE.SphereGeometry(0.14, 12, 8), std(0xff5a3a, 0.5), [0.2, 0.75, 0.1]);
  add(mee, new THREE.SphereGeometry(0.12, 12, 8), std(0x5fc04a, 0.6), [-0.3, 0.7, 0.3]);
  const sq = makeSquid();
  sq.root.scale.setScalar(0.9);
  sq.root.position.set(0, 3.9, -1.5);
  sq.root.rotation.z = 0.2;
  s.add(sq.root);
  return { ...st, rice, mee, sq };
}
