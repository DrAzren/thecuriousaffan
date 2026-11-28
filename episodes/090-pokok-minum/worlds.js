// Episode 090 sets:
//  - the Episode 053 park, with Affan, a watering can and a potted plant;
//  - the plant cutaway: a slice of soil with roots and fine root hairs, a
//    see-through stem with thin water tubes, and leaves on top; blue water
//    dots travel from the soil up into the leaves;
//  - the leaf close-up: tiny pores (stomata) letting out water vapour;
//  - the celery experiment: a glass of red water and a celery stalk whose
//    leaves turn red;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng } from '../../shared/core.js';
import { add, glow } from '../../shared/props.js';
import { std, makeStage } from '../../shared/epkit.js';
import { buildPark53, A_PK } from '../053-siang-malam/worlds.js';
import { makeFlow } from '../077-lampu-menyala/worlds.js';

export { A_PK };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// a leaf shape (pointing +y), flat
function leafGeo(w = 0.5, h = 1) {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.quadraticCurveTo(w, h * 0.4, 0, h);
  s.quadraticCurveTo(-w, h * 0.4, 0, 0);
  return new THREE.ShapeGeometry(s, 16);
}

// a little potted plant
function makePotPlant(R) {
  const g = new THREE.Group();
  add(g, new THREE.CylinderGeometry(0.42, 0.3, 0.55, 24), std(0xd8703a, 0.7), [0, 0.275, 0]);
  add(g, new THREE.TorusGeometry(0.42, 0.05, 8, 24), std(0xc8602a, 0.7), [0, 0.55, 0], [Math.PI / 2, 0, 0]);
  add(g, new THREE.CylinderGeometry(0.39, 0.39, 0.04, 24), std(0x5a3a22, 0.95), [0, 0.52, 0]);
  add(g, new THREE.CylinderGeometry(0.03, 0.04, 0.8, 8), std(0x3f9a3a, 0.6), [0, 0.92, 0]);
  const lm = std(0x4ab84a, 0.6, { side: THREE.DoubleSide });
  for (let i = 0; i < 6; i++) {
    const l = add(g, leafGeo(0.18, 0.45), lm, [0, 0.65 + i * 0.1, 0], [0, (i * 2.4) % (Math.PI * 2), 0], [1, 1, 1], false);
    l.rotation.order = 'YXZ';
    l.rotation.x = -0.9;
  }
  return g;
}

// ------------------------------------------------------------------ park
export function buildPark() {
  const w = buildPark53();
  w.ball.visible = false;
  const R = rng(90);
  const pot = makePotPlant(R);
  pot.position.set(A_PK.x - 1.0, 0, A_PK.z + 0.7);
  pot.scale.setScalar(1.1);
  w.scene.add(pot);
  // watering can
  const can = new THREE.Group();
  const cm = std(0x3fa2ff, 0.4, { metalness: 0.2 });
  add(can, new THREE.CylinderGeometry(0.2, 0.22, 0.32, 20), cm, [0, 0, 0]);
  const spout = add(can, new THREE.CylinderGeometry(0.03, 0.04, 0.45, 10), cm, [0.27, 0.06, 0], [0, 0, -1.0]);
  add(can, new THREE.CylinderGeometry(0.07, 0.04, 0.06, 12), cm, [0.46, 0.2, 0], [0, 0, -1.0]);
  add(can, new THREE.TorusGeometry(0.12, 0.025, 8, 16, Math.PI), cm, [-0.02, 0.18, 0], [0, 0, 0.4]);
  w.scene.add(can);
  const dropM = new THREE.MeshBasicMaterial({ color: 0x6cc6ff, transparent: true, opacity: 0.9 });
  const drops = Array.from({ length: 18 }, () => {
    const m = add(w.scene, new THREE.SphereGeometry(0.025, 8, 6), dropM, [0, 0, 0], [0, 0, 0], [1, 1.8, 1], false);
    m.visible = false;
    return m;
  });
  // pour(t, on): drops fall from the rose to the pot
  const pour = (t, on) => {
    const from = can.localToWorld(V(0.48, 0.18, 0));
    const to = pot.localToWorld(V(0, 0.6, 0));
    drops.forEach((d, i) => {
      d.visible = on > 0.02;
      if (!d.visible) return;
      const u = (t * 2.2 + i / drops.length) % 1;
      d.position.copy(from).lerp(to, u).add(V((i % 3 - 1) * 0.03, -0.25 * Math.sin(u * Math.PI) * 0 , 0));
    });
  };
  return { ...w, pot, can, pour };
}

// ---------------------------------------------------------------- cutaway
export const GROUND_Y = 0;
export function buildCutaway() {
  const st = makeStage({ top: 0xcfeeff, bot: 0xf4fff0, floor: null });
  const s = st.scene;
  const R = rng(901);
  // soil slice
  add(s, new THREE.BoxGeometry(7, 4.2, 2.4), std(0x7a5232, 0.95), [0, -2.1, -0.3]);
  add(s, new THREE.BoxGeometry(7.02, 0.25, 2.42), std(0x5aa84a, 0.8), [0, 0.12, -0.3]);
  for (let i = 0; i < 40; i++) add(s, new THREE.SphereGeometry(0.06 + R() * 0.1, 8, 6), std([0x9a7252, 0x6a4a2a, 0xb89a7a][i % 3], 0.9), [(R() - 0.5) * 6.6, -0.3 - R() * 3.6, 0.92], [0, 0, 0], [1, 0.7, 0.4], false);
  // water droplets in the soil
  const soilWater = [];
  for (let i = 0; i < 26; i++) {
    const d = glow(0x5ab8ff, 0.32, 0.9);
    d.position.set((R() - 0.5) * 6, -0.6 - R() * 3.2, 1.0);
    s.add(d);
    soilWater.push(d);
  }
  // roots
  const rootM = std(0xe8d0a0, 0.7);
  const rootCurves = [];
  const mkRoot = (pts, r) => {
    const c = new THREE.CatmullRomCurve3(pts);
    add(s, new THREE.TubeGeometry(c, 40, r, 8), rootM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    rootCurves.push(c);
    // root hairs
    for (let k = 0; k < 14; k++) {
      const u = 0.35 + k / 22;
      const p = c.getPoint(u);
      const d = V(R() - 0.5, R() - 0.5, 0).normalize().multiplyScalar(0.18 + R() * 0.12);
      add(s, new THREE.CylinderGeometry(0.008, 0.008, d.length(), 4), rootM, p.clone().addScaledVector(d, 0.5).toArray(), [0, 0, Math.atan2(-d.x, d.y)], [1, 1, 1], false);
    }
    return c;
  };
  mkRoot([V(0, 0, 0.9), V(0, -1.2, 0.95), V(-0.2, -2.6, 0.95), V(0.1, -3.8, 0.95)], 0.12);
  mkRoot([V(0, -0.3, 0.9), V(-1.0, -1.0, 0.95), V(-2.0, -1.8, 0.95), V(-2.6, -2.9, 0.95)], 0.08);
  mkRoot([V(0, -0.4, 0.9), V(1.0, -1.1, 0.95), V(1.9, -2.0, 0.95), V(2.7, -2.6, 0.95)], 0.08);
  mkRoot([V(0, -1.4, 0.9), V(-0.9, -2.4, 0.95), V(-1.3, -3.6, 0.95)], 0.06);
  mkRoot([V(0, -1.6, 0.9), V(1.0, -2.8, 0.95), V(1.4, -3.7, 0.95)], 0.06);
  // see-through stem with tubes
  const stem = add(s, new THREE.CylinderGeometry(0.42, 0.5, 6.6, 24), new THREE.MeshStandardMaterial({ color: 0x5ac85a, roughness: 0.4, transparent: true, opacity: 0.45, depthWrite: false }), [0, 3.3, 0.6], [0, 0, 0], [1, 1, 1], false);
  stem.renderOrder = 5;
  const tubes = [];
  for (const x of [-0.18, 0, 0.18]) {
    add(s, new THREE.CylinderGeometry(0.05, 0.05, 6.6, 8), new THREE.MeshStandardMaterial({ color: 0x9adfff, roughness: 0.2, transparent: true, opacity: 0.7 }), [x, 3.3, 0.85], [0, 0, 0], [1, 1, 1], false);
    tubes.push(new THREE.CatmullRomCurve3([V(x, -0.2, 1.2), V(x, 3.3, 1.2), V(x, 6.6, 1.2)]));
  }
  // leaves
  const leafM = std(0x4ab84a, 0.55, { side: THREE.DoubleSide });
  const leafTips = [];
  for (const [ang, y, sc] of [[0.9, 6.0, 1.6], [-0.9, 6.2, 1.6], [0.5, 6.8, 1.4], [-0.5, 7.0, 1.4], [0, 7.2, 1.2]]) {
    const l = add(s, leafGeo(0.7, 2.2), leafM, [0, y, 0.7], [0, 0, -ang], [sc, sc, 1], false);
    leafTips.push(l.localToWorld(V(0, 1.6, 0)));
    l.updateMatrixWorld(true);
  }
  // water flows: soil -> root -> stem -> leaves
  const flowsRoot = rootCurves.map((c) => {
    const pts = c.getPoints(10).reverse().map((p) => p.add(V(0, 0, 0.25)));
    return makeFlow(s, new THREE.CatmullRomCurve3(pts), 6, 0x2f8bff, 0.5);
  });
  const flowsStem = tubes.map((c) => makeFlow(s, c, 10, 0x2f8bff, 0.45));
  const leafFlows = [];
  for (const [ang, y, sc] of [[0.9, 6.0, 1.6], [-0.9, 6.2, 1.6], [0, 7.2, 1.2]]) {
    const tip = V(-Math.sin(-ang) * 2.2 * sc * 0.75, y + Math.cos(ang) * 2.2 * sc * 0.75, 0.75);
    leafFlows.push(makeFlow(s, new THREE.CatmullRomCurve3([V(0, 6.2, 0.9), V(tip.x * 0.5, (6.2 + tip.y) / 2, 0.85), tip]), 5, 0x3fa2ff, 0.3));
  }
  // vapour leaving the leaves
  const vap = Array.from({ length: 22 }, (_, i) => {
    const g = glow(0xffffff, 0.5, 0);
    g.userData = { ph: R(), x: (R() - 0.5) * 4, y: 6.5 + R() * 2 };
    s.add(g);
    return g;
  });
  const set = (t, { soil = 1, root = 0, stemOn = 0, leaf = 0, vapour = 0, speed = 0.25 } = {}) => {
    soilWater.forEach((d, i) => (d.material.opacity = 0.9 * soil * (0.6 + 0.4 * Math.sin(t * 2 + i))));
    flowsRoot.forEach((f) => f(t, root, speed));
    flowsStem.forEach((f) => f(t, stemOn, speed * 0.7));
    leafFlows.forEach((f) => f(t, leaf, speed));
    vap.forEach((g) => {
      const u = g.userData;
      const k = (t * 0.3 + u.ph) % 1;
      g.position.set(u.x + 0.3 * Math.sin(t + u.ph * 6), u.y + k * 2.5, 1.0);
      g.material.opacity = 0.8 * vapour * Math.sin(k * Math.PI);
    });
  };
  set(0);
  return { ...st, set };
}

// ------------------------------------------------------------- leaf pores
export function buildLeaf() {
  const st = makeStage({ top: 0xd8f8d0, bot: 0xf4fff0, floor: null });
  const s = st.scene;
  const R = rng(902);
  add(s, new THREE.PlaneGeometry(14, 14), std(0x4ab84a, 0.6, { side: THREE.DoubleSide }), [0, 0, -0.1]);
  // leaf cells pattern
  for (let i = 0; i < 70; i++) add(s, new THREE.CircleGeometry(0.5 + R() * 0.3, 7), std(0x5ac85a, 0.6), [(R() - 0.5) * 12, (R() - 0.5) * 12, -0.05], [0, 0, R() * 3], [1.3, 1, 1], false);
  const pores = [];
  for (const [x, y] of [[-1.6, 1.2], [1.4, 2.2], [0, -0.6], [-1.8, -2.4], [1.8, -2.0]]) {
    const p = new THREE.Group();
    p.position.set(x, y, 0);
    s.add(p);
    for (const sd of [-1, 1]) add(p, new THREE.CapsuleGeometry(0.22, 0.7, 6, 12), std(0x7ad85a, 0.5), [sd * 0.24, 0, 0.05], [0, 0, 0], [1, 1, 0.6]);
    const hole = add(p, new THREE.CircleGeometry(0.16, 16), new THREE.MeshBasicMaterial({ color: 0x1a3a1a }), [0, 0, 0.12], [0, 0, 0], [0.6, 2.4, 1], false);
    pores.push({ p, hole });
  }
  const vap = Array.from({ length: 30 }, (_, i) => {
    const g = glow(0xffffff, 0.7, 0);
    g.userData = { ph: R(), k: i % pores.length };
    s.add(g);
    return g;
  });
  const set = (t, open = 1, out = 1) => {
    pores.forEach(({ hole }) => hole.scale.set(0.3 + 0.5 * open, 2.4, 1));
    vap.forEach((g) => {
      const u = g.userData;
      const k = (t * 0.45 + u.ph) % 1;
      const P = pores[u.k].p.position;
      g.position.set(P.x + 0.4 * Math.sin(t * 1.5 + u.ph * 6) * k, P.y + 0.3 * k, 0.3 + k * 3.5);
      g.material.opacity = 0.9 * out * Math.sin(k * Math.PI);
    });
  };
  set(0);
  return { ...st, set };
}

// ---------------------------------------------------------------- celery
export function buildCelery() {
  const st = makeStage({ top: 0xfff0f0, bot: 0xfffaf4, floor: 0xd8a070, radius: 8 });
  const s = st.scene;
  const glass = new THREE.MeshPhysicalMaterial({ color: 0xe8f6ff, roughness: 0.05, transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide });
  add(s, new THREE.CylinderGeometry(1.0, 0.9, 2.6, 32, 1, true), glass, [0, 1.3, 0], [0, 0, 0], [1, 1, 1], false).renderOrder = 8;
  add(s, new THREE.CylinderGeometry(0.9, 0.9, 0.06, 32), glass, [0, 0.03, 0], [0, 0, 0], [1, 1, 1], false);
  const water = add(s, new THREE.CylinderGeometry(0.95, 0.88, 1.7, 32), new THREE.MeshPhysicalMaterial({ color: 0xff3a4a, roughness: 0.1, transparent: true, opacity: 0.75, depthWrite: false }), [0, 0.9, 0], [0, 0, 0], [1, 1, 1], false);
  water.renderOrder = 7;
  const cel = new THREE.Group();
  cel.position.set(0, 0.2, 0);
  cel.rotation.z = 0.12;
  s.add(cel);
  const stalkM = std(0x9ad86a, 0.55);
  for (const [x, z, r] of [[0, 0, 0], [0.18, 0.1, 0.12], [-0.16, 0.08, -0.12]]) add(cel, new THREE.CylinderGeometry(0.16, 0.2, 5.2, 14), stalkM, [x, 2.6, z], [0, 0, r]);
  const leafM = std(0x5ac84a, 0.55, { side: THREE.DoubleSide });
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    add(cel, leafGeo(0.45, 1.2), leafM, [Math.cos(a) * 0.2, 5.1, Math.sin(a) * 0.2], [Math.sin(a) * 0.6, a, -Math.cos(a) * 0.6], [1, 1, 1], false);
  }
  const vein = std(0xff3a4a, 0.5);
  const veins = [];
  for (const x of [-0.06, 0.06]) {
    const v = add(cel, new THREE.CylinderGeometry(0.03, 0.03, 1, 6), vein, [x, 0, 0.17], [0, 0, 0], [1, 1, 1], false);
    veins.push(v);
  }
  // k: 0..1 how far the red has climbed
  const set = (t, k) => {
    veins.forEach((v) => {
      const h = 0.01 + 5.0 * k;
      v.scale.y = h;
      v.position.y = h / 2;
    });
    leafM.color.setHex(0x5ac84a).lerp(new THREE.Color(0xe8405a), Math.max(0, (k - 0.8) / 0.2));
  };
  set(0, 0);
  return { ...st, set, cel };
}
