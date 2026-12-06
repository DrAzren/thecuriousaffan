// Episode 104 sets:
//  - a bean seed: a smooth coat that can turn see-through, two fat seed
//    leaves (the food store) and a tiny curled baby plant between them;
//  - the Episode 090 park with Affan and a pot where a bean sprout pops up;
//  - the soil slice: water seeping down, the seed swelling and its coat
//    splitting, the root growing down with root hairs, the shoot pushing up
//    in a hook and opening its first leaves towards the sun;
//  - the lotus pond: a dark lotus seed asleep for hundreds of years, then
//    sprouting a round leaf and a pink flower;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glow } from '../../shared/props.js';
import { std, makeStage, gradientSky } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { buildPark, A_PK } from '../090-pokok-minum/worlds.js';

export { A_PK };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// a chain of short cylinders along a curve fn(s) (s 0..1), shown up to k
function makeChain(parent, N, mat, r0, r1 = r0) {
  const segs = Array.from({ length: N }, () => add(parent, new THREE.CylinderGeometry(1, 1, 1, 10), mat, [0, 0, 0], [0, 0, 0], [1, 1, 1], false));
  const caps = add(parent, new THREE.SphereGeometry(1, 12, 8), mat, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  const set = (k, fn) => {
    let last = null;
    segs.forEach((m, i) => {
      const s0 = i / N, s1 = (i + 1) / N;
      m.visible = k > 1e-3;
      if (!m.visible) return;
      const a = fn(s0 * k), b = fn(s1 * k);
      const r = r0 + (r1 - r0) * s0;
      m.position.copy(a).add(b).multiplyScalar(0.5);
      m.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize());
      m.scale.set(r, a.distanceTo(b) * 1.05, r);
      last = [b, r];
    });
    caps.visible = !!last;
    if (last) {
      caps.position.copy(last[0]);
      caps.scale.setScalar(last[1]);
    }
  };
  return { set, segs };
}

// bean seed, long axis along x, about 1.6 wide at scale 1
export function makeSeed() {
  const root = new THREE.Group();
  const halves = [-1, 1].map((s) => {
    const h = new THREE.Group();
    root.add(h);
    add(h, new THREE.SphereGeometry(0.5, 28, 18, 0, Math.PI), std(0xf2dc8a, 0.6, { side: THREE.DoubleSide }), [0, 0, 0], [0, s > 0 ? 0 : Math.PI, 0], [1.55, 1.0, 0.62]);
    add(h, new THREE.CircleGeometry(0.5, 28), std(0xe8cc70, 0.7, { side: THREE.DoubleSide }), [0, 0, 0], [0, 0, 0], [1.55, 1.0, 1], false);
    return { h, s };
  });
  // baby plant (embryo): a little root and two tiny leaves at one end
  const emb = new THREE.Group();
  emb.position.set(-0.5, 0.0, 0.04);
  root.add(emb);
  const embM = std(0xfff6d0, 0.5, { emissive: 0xffe080, emissiveIntensity: 0.25 });
  add(emb, new THREE.CapsuleGeometry(0.07, 0.3, 6, 10), embM, [0, -0.1, 0], [0, 0, 0.35], [1, 1, 0.5]);
  add(emb, new THREE.SphereGeometry(0.09, 12, 8), std(0x9ad860, 0.5), [0.12, 0.14, 0], [0, 0, 0.5], [1.4, 0.55, 0.3]);
  add(emb, new THREE.SphereGeometry(0.09, 12, 8), std(0x9ad860, 0.5), [0.02, 0.18, 0], [0, 0, -0.4], [1.4, 0.55, 0.3]);
  const coatM = new THREE.MeshStandardMaterial({ color: 0x8a3a2a, roughness: 0.35, transparent: true, opacity: 1 });
  const coat = [-1, 1].map((s) => {
    const c = new THREE.Group();
    root.add(c);
    add(c, new THREE.SphereGeometry(0.53, 32, 20, 0, Math.PI), coatM, [0, 0, 0], [0, s > 0 ? 0 : Math.PI, 0], [1.55, 1.02, 0.66]);
    return { c, s };
  });
  add(root, new THREE.SphereGeometry(0.07, 10, 8), std(0xf4f0e0, 0.5), [-0.2, -0.5, 0], [0, 0, 0], [1.6, 0.5, 0.8]);
  // see 0..1 coat see-through; swell 0..1; split 0..1 coat cracks open
  const set = ({ see = 0, swell = 0, split = 0, open = 0, cut = 0 } = {}) => {
    halves.forEach(({ h, s }) => (h.visible = !(cut && s > 0)));
    coat.forEach(({ c, s }) => (c.visible = !(cut && s > 0)));
    emb.visible = !!cut;
    coatM.opacity = 1 - 0.8 * see;
    coatM.depthWrite = see < 0.1;
    root.scale.setScalar(1 + 0.25 * swell);
    coat.forEach(({ c, s }) => {
      c.rotation.x = s * 0.5 * split;
      c.position.z = s * 0.08 * split;
    });
    halves.forEach(({ h, s }) => (h.rotation.x = s * 0.5 * open));
  };
  set();
  return { root, set, emb };
}

// a bean seedling: stem with a hook that straightens and two leaves that open
export function makeSprout(mat = std(0x6ac84a, 0.55)) {
  const root = new THREE.Group();
  const stem = makeChain(root, 14, mat, 0.045);
  const leafM = std(0x4ab84a, 0.55, { side: THREE.DoubleSide });
  const leaves = [-1, 1].map((s) => {
    const p = new THREE.Group();
    root.add(p);
    add(p, new THREE.SphereGeometry(0.2, 16, 10), leafM, [s * 0.2, 0.02, 0], [0, 0, 0], [1.1, 0.12, 0.65], false);
    return { p, s };
  });
  const tip = V();
  // grow 0..1 (height), hook 0..1 (bent over), open 0..1 (leaves)
  const set = ({ grow = 1, hook = 0, open = 1, h = 1.2, leafS = 1 } = {}) => {
    const fn = (s) => {
      const y = s * h;
      const b = hook * Math.max(0, (s - 0.7) / 0.3);
      return V(-Math.sin(b * 2.4) * 0.18, y - (1 - Math.cos(b * 2.4)) * 0.12 * 0, 0);
    };
    stem.set(grow, fn);
    tip.copy(fn(grow));
    leaves.forEach(({ p, s }) => {
      p.visible = grow > 0.15;
      p.position.copy(tip);
      p.rotation.z = s * (1.3 * (1 - open) + 0.15);
      p.scale.setScalar((0.4 + 0.6 * open) * leafS);
    });
  };
  set();
  return { root, set, tip };
}

export function buildPark104() {
  const w = buildPark();
  w.pot.children.slice(3).forEach((c) => (c.visible = false));
  const sp = makeSprout();
  sp.root.position.set(0, 0.54, 0);
  w.pot.add(sp.root);
  w.can.visible = false;
  return { ...w, sprout: sp };
}

export function buildSoil() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x6ab8f4, 0xfff6e0, -0.2, 0.6, 300);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x6a4a3a, 1.3));
  const key = new THREE.DirectionalLight(0xfff0d8, 2.0);
  key.position.set(3, 8, 8);
  scene.add(key);
  const sunG = glow(0xffe070, 5, 0.9);
  sunG.position.set(2.4, 5.4, -2);
  scene.add(sunG);
  add(scene, new THREE.BoxGeometry(6, 4.2, 1.2), std(0x7a5232, 0.95), [0, -2.1, -0.1]);
  add(scene, new THREE.BoxGeometry(6, 0.05, 1.2), std(0x5aa83a, 0.9), [0, 0.02, -0.1]);
  const R = rng(104);
  for (let i = 0; i < 40; i++) add(scene, new THREE.IcosahedronGeometry(0.05 + R() * 0.08, 0), std([0x9a7252, 0x5a3a22, 0xb8a080][i % 3], 0.9, { flatShading: true }), [(R() - 0.5) * 5.6, -0.2 - R() * 3.8, 0.52], [R(), R(), R()], [1, 1, 0.5], false);
  const g = new THREE.Group();
  g.position.set(0, -1.1, 0.62);
  scene.add(g);
  const seed = makeSeed();
  seed.root.scale.setScalar(0.5);
  g.add(seed.root);
  const rootM = std(0xfff0d0, 0.6);
  const rootC = makeChain(g, 16, rootM, 0.05, 0.025);
  const hairs = Array.from({ length: 16 }, () => add(g, new THREE.CylinderGeometry(0.008, 0.008, 0.22, 4), rootM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false));
  const shoot = makeSprout();
  shoot.root.position.set(-0.15, 0.1, 0);
  g.add(shoot.root);
  const dropM = new THREE.MeshBasicMaterial({ color: 0x3fa8ff, transparent: true, opacity: 0.9 });
  const drops = Array.from({ length: 22 }, () => add(scene, new THREE.SphereGeometry(0.05, 8, 6), dropM, [0, 0, 0], [0, 0, 0], [1, 1.4, 1], false));
  const rootFn = (s) => V(-0.3 + 0.12 * Math.sin(s * 5), -0.15 - s * 2.2, 0);
  const set = (t, { water = 0, swell = 0, split = 0, root = 0, shoot: sh = 0, hook = 1, open = 0, see = 0, sun = 0, cut = 0 } = {}) => {
    seed.set({ swell, split, see, cut });
    rootC.set(root, rootFn);
    hairs.forEach((m, i) => {
      const s = 0.2 + (i / hairs.length) * 0.7;
      m.visible = root > s + 0.05;
      const p = rootFn(s * root);
      m.position.copy(p).add(V((i % 2 ? 1 : -1) * 0.1, 0, 0));
      m.rotation.set(0, 0, (i % 2 ? 1 : -1) * 1.2);
    });
    shoot.root.visible = sh > 0.01;
    shoot.set({ grow: Math.max(0.01, sh), hook, open, h: 2.2, leafS: 2.2 });
    drops.forEach((d, i) => {
      d.visible = water > 0;
      const u = (t * 0.5 + i / drops.length) % 1;
      d.position.set(-2.4 + (i * 0.53) % 4.8, 0.3 - u * 1.8, 0.6);
      d.material.opacity = 0.9 * (1 - u);
    });
    sunG.material.opacity = 0.4 + 0.6 * sun;
  };
  set(0);
  return { scene, sky, set, seed, g };
}

export function buildLotus() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x7ac0f4, 0xfff0e0, -0.2, 0.6, 300);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x3a6a4a, 1.3));
  const key = new THREE.DirectionalLight(0xfff0d8, 2.0);
  key.position.set(3, 9, 7);
  scene.add(key);
  add(scene, new THREE.PlaneGeometry(200, 200), std(0x3a8a9a, 0.15, { metalness: 0.2 }), [0, 0, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  const R = rng(1040);
  const padM = std(0x3f9a3a, 0.6, { side: THREE.DoubleSide });
  for (let i = 0; i < 9; i++) add(scene, new THREE.CircleGeometry(0.6 + R() * 0.5, 24, 0.3, Math.PI * 1.85), padM, [(R() - 0.5) * 10, 0.03, -2 - R() * 6], [-Math.PI / 2, 0, R() * 6], [1, 1, 1], false);
  // the old seed in a hand-sized dish of mud at the front
  const seedG = new THREE.Group();
  seedG.position.set(0, 0.25, 1.6);
  scene.add(seedG);
  add(seedG, new THREE.CylinderGeometry(0.9, 0.7, 0.3, 28), std(0x6a4a32, 0.9), [0, -0.1, 0]);
  const seed = add(seedG, new THREE.SphereGeometry(0.22, 20, 14), std(0x3a2a1a, 0.5), [0, 0.12, 0], [0, 0, 0.3], [1.3, 1, 1]);
  const sp = makeSprout(std(0x5ab84a, 0.55));
  sp.root.position.set(0, 0.2, 0);
  seedG.add(sp.root);
  const pad = add(seedG, new THREE.CircleGeometry(0.55, 28, 0.25, Math.PI * 1.85), padM, [0, 0, 0], [-Math.PI / 2 + 0.25, 0, 0.5], [1, 1, 1], false);
  const flower = new THREE.Group();
  seedG.add(flower);
  const petM = std(0xff8ab8, 0.5, { side: THREE.DoubleSide });
  for (let r = 0; r < 2; r++) for (let i = 0; i < 8; i++) {
    const p = new THREE.Group();
    p.rotation.y = (i / 8) * Math.PI * 2 + r * 0.4;
    flower.add(p);
    const pet = add(p, new THREE.SphereGeometry(0.2, 12, 8), petM, [0, 0.18, 0.12], [0, 0, 0], [0.6, 1.2, 0.25], false);
    pet.userData.r = r;
  }
  add(flower, new THREE.CylinderGeometry(0.1, 0.08, 0.08, 16), std(0xffd23a, 0.5), [0, 0.12, 0]);
  const set = (t, { grow = 0, bloom = 0 } = {}) => {
    sp.root.visible = grow > 0.01;
    sp.set({ grow: Math.max(0.01, grow), hook: 1 - grow, open: grow, h: 1.4 });
    pad.visible = grow > 0.6;
    pad.position.copy(sp.root.position).add(V(0.35, 0.9 * grow, 0.1));
    pad.scale.setScalar(Math.max(0.01, (grow - 0.6) / 0.4));
    flower.visible = bloom > 0.01;
    flower.position.copy(sp.root.position).add(sp.tip).add(V(0, 0.05, 0));
    flower.children.forEach((p) => {
      if (!p.isGroup) return;
      p.rotation.x = -(0.15 + 0.7 * bloom) * (p.children[0].userData.r ? 0.6 : 1);
    });
    flower.scale.setScalar(0.3 + 0.9 * bloom);
    seed.scale.set(1.3, 1, 1).multiplyScalar(1 + 0.05 * Math.sin(t * 2) * (1 - grow));
  };
  set(0);
  return { scene, sky, set, seedG, seed };
}
