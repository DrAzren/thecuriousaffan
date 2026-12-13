// Episode 133 sets:
//  - the Episode 052 park with its hibiscus bush; one big pink hibiscus
//    leans out at Affan's nose height so he can sniff it, with pink scent
//    puffs and wavy scent lines drifting up to him and a little bee nearby;
//  - the flower garden: two big hibiscus flowers (a red one low on the left
//    and a pink one higher on the right), each with a stamen tipped with
//    yellow pollen ("debunga") and glowing nectar, a honeybee (Episode 042)
//    and a tiger butterfly (Episode 052); pink scent waves drift from the
//    flower to the bee like an invitation; pollen sticks to the bee's fuzzy
//    body and rubs off on the next flower;
//  - the rainforest floor: a huge red Rafflesia with white warts and a
//    dark open centre, green stink lines rising and flies buzzing in;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng, lerp, clamp } from '../../shared/core.js';
import { add, glow } from '../../shared/props.js';
import { std, gradientSky } from '../../shared/epkit.js';
import { park, A_PK } from '../_lib/b3sets.js';
import { makeBee } from '../042-lebah-madu/worlds.js';
import { makeHibiscus, makeButterfly } from '../052-ulat-rama-rama/worlds.js';

export { A_PK };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const sm = (x) => { const k = clamp(x); return k * k * (3 - 2 * k); };

// ------------------------------------------------------------- scent
// puffs and wavy lines that drift from `from` to `to`, swirling as they go
export function makeScent(parent, { n = 14, waves = 5, color = 0xff8ac0, color2 = 0xc39bff, size = 0.06, len = 0.5, thick = 0.02 } = {}) {
  const g = new THREE.Group();
  parent.add(g);
  const puffs = Array.from({ length: n }, (_, i) => {
    const m = new THREE.MeshBasicMaterial({ color: i % 2 ? color : color2, transparent: true, opacity: 0, depthWrite: false });
    const p = add(g, new THREE.SphereGeometry(size * (0.7 + 0.5 * ((i * 7) % 5) / 4), 12, 8), m, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    p.renderOrder = 5;
    return p;
  });
  // a squiggle along +x, centred on the origin
  const pts = [];
  for (let i = 0; i <= 40; i++) { const u = i / 40; pts.push(V((u - 0.5) * len, Math.sin(u * Math.PI * 3) * len * 0.12, 0)); }
  const sq = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, thick, 6);
  const lines = Array.from({ length: waves }, (_, i) => {
    const m = new THREE.MeshBasicMaterial({ color: i % 2 ? color2 : color, transparent: true, opacity: 0, depthWrite: false });
    const l = add(g, sq, m, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    l.renderOrder = 5;
    return l;
  });
  const d = V(0, 0, 0), a = V(0, 0, 0), b = V(0, 0, 0), p = V(0, 0, 0);
  const set = (t, { from = V(0, 0, 0), to = V(0, 1, 0), k = 0, amp = 0.15, rate = 0.45, spread = 1, opacity = 0.85 } = {}) => {
    g.visible = k > 0.01;
    if (!g.visible) return;
    d.copy(to).sub(from);
    const L = d.length();
    d.normalize();
    a.set(0, 1, 0);
    if (Math.abs(d.y) > 0.9) a.set(1, 0, 0);
    a.cross(d).normalize();
    b.copy(d).cross(a).normalize();
    puffs.forEach((m, i) => {
      const u = (t * rate + i / n) % 1;
      const sw = amp * spread * (0.4 + 0.6 * Math.sin(u * Math.PI));
      p.copy(from).addScaledVector(d, u * L).addScaledVector(a, Math.sin(u * 9 + i * 1.7) * sw).addScaledVector(b, Math.cos(u * 7 + i) * sw);
      m.position.copy(p);
      m.scale.setScalar(0.6 + 0.8 * u);
      m.material.opacity = opacity * k * Math.sin(u * Math.PI);
    });
    lines.forEach((l, i) => {
      const u = (t * rate * 0.8 + i / waves + 0.07) % 1;
      const sw = amp * spread * 0.6 * Math.sin(u * Math.PI);
      l.position.copy(from).addScaledVector(d, u * L).addScaledVector(a, Math.sin(i * 2.1 + u * 4) * sw);
      l.quaternion.setFromUnitVectors(V(1, 0, 0), d);
      l.rotateX(i * 0.9 + t * 0.8);
      l.scale.setScalar(0.6 + 0.7 * Math.sin(u * Math.PI));
      l.material.opacity = opacity * k * Math.sin(u * Math.PI);
    });
  };
  return { g, set };
}

// a pink hibiscus (recoloured copy of the Episode 052 one)
function hibiscus(s, petalCol = 0xe8203a, eyeCol = 0x9a1020) {
  const f = makeHibiscus(s);
  const near = (c, hex) => { const d = new THREE.Color(hex); return Math.abs(c.r - d.r) + Math.abs(c.g - d.g) + Math.abs(c.b - d.b) < 0.02; };
  const done = new Map();
  f.traverse((o) => {
    if (!o.isMesh) return;
    if (done.has(o.material)) { o.material = done.get(o.material); return; }
    const old = o.material;
    if (near(old.color, 0xe8203a)) { o.material = old.clone(); o.material.color.setHex(petalCol); o.material.emissive.setHex(petalCol).multiplyScalar(0.25); }
    else if (near(old.color, 0x9a1020)) { o.material = old.clone(); o.material.color.setHex(eyeCol); }
    done.set(old, o.material);
  });
  return f;
}

// pollen: a cluster of fuzzy yellow balls; show(n) shows the first n
function makePollen(parent, n = 10, r = 0.05, spread = 0.12, seed = 1) {
  const R = rng(seed);
  const m = std(0xffd23a, 0.9, { emissive: 0x8a6000, emissiveIntensity: 0.45 });
  const balls = Array.from({ length: n }, () => add(parent, new THREE.IcosahedronGeometry(r * (0.8 + R() * 0.5), 1), m, [(R() - 0.5) * spread * 2, (R() - 0.5) * spread * 2, (R() - 0.5) * spread * 2], [R() * 3, R() * 3, 0], [1, 1, 1], false));
  const show = (k) => balls.forEach((b, i) => {
    const s = clamp(k * n - i);
    b.visible = s > 0.01;
    b.scale.setScalar(Math.max(0.01, s));
  });
  return { balls, show };
}

// ------------------------------------------------------------- park
export const SNIFF = V(A_PK.x - 0.55, 1.47, A_PK.z + 0.8);
export function buildPark133() {
  const w = park();
  const s = w.scene;
  // a big pink hibiscus on a long stem leaning out of the bush to nose height
  const stemPts = [V(A_PK.x - 1.2, 0.9, A_PK.z - 0.2), V(A_PK.x - 1.0, 1.6, A_PK.z + 0.1), V(SNIFF.x - 0.12, SNIFF.y - 0.12, SNIFF.z - 0.08)];
  add(s, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(stemPts), 20, 0.03, 8), std(0x3f8a36, 0.6), [0, 0, 0]);
  for (const [u, r] of [[0.45, 0.6], [0.75, -0.5]]) {
    const p = new THREE.CatmullRomCurve3(stemPts).getPoint(u);
    add(s, new THREE.SphereGeometry(0.16, 12, 8), std(0x3a9a42, 0.7), [p.x + 0.08, p.y, p.z + 0.05], [0.3, r, 0.4], [1, 0.25, 0.55]);
  }
  const big = hibiscus(0.34, 0xff5ca8, 0xb01860);
  big.position.copy(SNIFF);
  big.lookAt(SNIFF.clone().add(V(0.8, 0.2, 0.6)));
  s.add(big);
  const scent = makeScent(s, { n: 16, waves: 5, size: 0.035, len: 0.3, thick: 0.012 });
  const bee = makeBee();
  bee.root.scale.setScalar(0.2);
  s.add(bee.root);
  return { ...w, big, scent, bee, flowerTip: () => big.localToWorld(V(0, 0, 0.6)) };
}

// ------------------------------------------------------------- garden
export const FA = V(-0.75, 1.75, 0), FB = V(0.85, 4.35, -1.0);
export function buildGarden133() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x8fd4ff, 0xfff3dc, -0.3, 0.7);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8aa86a, 1.35));
  const key = new THREE.DirectionalLight(0xfff4e0, 1.9);
  key.position.set(-4, 10, 9);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xdcecff, 0.6);
  fill.position.set(5, 3, 6);
  scene.add(fill);
  add(scene, new THREE.CylinderGeometry(16, 16, 0.4, 64), std(0x8ad86a, 0.95), [0, -0.2, -3], [0, 0, 0], [1, 1, 1], false);
  const R = rng(133);
  // grass and little background flowers
  const grass = new THREE.InstancedMesh(new THREE.ConeGeometry(0.07, 0.8, 4), std(0x5fbf4a, 0.8), 600);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion();
  for (let i = 0; i < 600; i++) {
    const x = (R() - 0.5) * 18, z = -1 - R() * 12;
    q.setFromEuler(new THREE.Euler((R() - 0.5) * 0.4, R() * 3, (R() - 0.5) * 0.4));
    m4.compose(V(x, 0.35, z + (i % 5 === 0 ? 4 : 0)), q, V(1, 0.6 + R() * 0.9, 1));
    grass.setMatrixAt(i, m4);
  }
  scene.add(grass);
  const cols = [0xffd84a, 0xffffff, 0xb07aff, 0xff9a4a, 0xff7ab0];
  for (let i = 0; i < 26; i++) {
    const x = (R() - 0.5) * 16, z = -4 - R() * 9, h = 0.6 + R() * 1.4;
    add(scene, new THREE.CylinderGeometry(0.03, 0.04, h, 6), std(0x3f8a36, 0.6), [x, h / 2, z], [0, 0, 0], [1, 1, 1], false);
    const head = new THREE.Group();
    head.position.set(x, h, z);
    scene.add(head);
    for (let k = 0; k < 6; k++) add(head, new THREE.SphereGeometry(0.14, 10, 8), std(cols[i % 5], 0.6), [Math.cos(k) * 0.15, Math.sin(k) * 0.15, 0], [0, 0, k], [1.1, 0.5, 0.3], false);
    add(head, new THREE.SphereGeometry(0.08, 10, 8), std(0xffc928, 0.6), [0, 0, 0.03], [0, 0, 0], [1, 1, 0.5], false);
  }
  for (let i = 0; i < 10; i++) {
    const b = glow([0xfff0c0, 0xffd0e8, 0xd0f0ff][i % 3], 2 + R() * 3, 0.3);
    b.position.set((R() - 0.5) * 20, 2 + R() * 8, -12 - R() * 5);
    scene.add(b);
  }
  // the two big flowers on stems with leaves
  const mk = (p, s, col, eye, yaw, pitch) => {
    const f = hibiscus(s, col, eye);
    f.position.copy(p);
    f.rotation.set(pitch, yaw, 0);
    scene.add(f);
    const stem = [V(p.x + 0.2, 0, p.z - 0.4), V(p.x + 0.1, p.y * 0.5, p.z - 0.35), V(p.x, p.y - 0.1, p.z - 0.15)];
    add(scene, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(stem), 20, 0.07, 8), std(0x3f8a36, 0.6), [0, 0, 0]);
    for (const [u, sd] of [[0.35, 1], [0.6, -1]]) {
      const q2 = new THREE.CatmullRomCurve3(stem).getPoint(u);
      add(scene, new THREE.SphereGeometry(0.45, 16, 10), std(0x3a9a42, 0.7), [q2.x + sd * 0.4, q2.y, q2.z], [0.2, 0, sd * 0.5], [1, 0.22, 0.5]);
    }
    const nectar = glow(0xfff2a0, 0.9, 0);
    nectar.position.set(0, 0, 0.15);
    f.add(nectar);
    const pol = new THREE.Group();
    pol.position.set(0, 0, 0.84);
    f.add(pol);
    const pollen = makePollen(pol, 12, 0.035, 0.07, p.x > 0 ? 7 : 3);
    pollen.show(1);
    return { f, nectar, pollen, tip: () => f.localToWorld(V(0, 0, 0.9)), centre: () => f.localToWorld(V(0, 0, 0.1)) };
  };
  const A = mk(FA, 1.25, 0xe8203a, 0x9a1020, 0.35, -0.25);
  const B = mk(FB, 1.05, 0xff5ca8, 0xb01860, -0.3, 0.1);
  // the dots of pollen that land on flower B (separate so they can grow in)
  const polB = new THREE.Group();
  polB.position.set(0, 0, 0.9);
  B.f.add(polB);
  const landed = makePollen(polB, 8, 0.03, 0.05, 11);
  landed.show(0);
  const bee = makeBee();
  bee.root.scale.setScalar(0.95);
  scene.add(bee.root);
  // pollen stuck on the bee's fuzzy body and legs (bee-local)
  const onBee = new THREE.Group();
  bee.body.add(onBee);
  const stuck = [];
  const R2 = rng(77);
  for (let i = 0; i < 22; i++) {
    const a = R2() * Math.PI * 2, el = (R2() - 0.3) * 1.2;
    const onAbd = i % 3 !== 0;
    const c = onAbd ? V(0, 0, -0.32) : V(0, 0.02, 0);
    const r = onAbd ? 0.31 : 0.2;
    const pos = V(Math.cos(a) * Math.cos(el) * r * (onAbd ? 1 : 1), Math.sin(el) * r, Math.sin(a) * Math.cos(el) * r * (onAbd ? 1.25 : 1)).add(c);
    const b = add(onBee, new THREE.IcosahedronGeometry(0.035 + R2() * 0.02, 1), std(0xffd23a, 0.9, { emissive: 0x8a6000, emissiveIntensity: 0.45 }), pos.toArray(), [0, 0, 0], [1, 1, 1], false);
    stuck.push(b);
  }
  // pollen baskets on the back legs
  for (const sd of [-1, 1]) stuck.push(add(onBee, new THREE.SphereGeometry(0.07, 12, 10), std(0xffc21a, 0.8, { emissive: 0x8a5a00, emissiveIntensity: 0.4 }), [0.16 * sd, -0.22, -0.14], [0, 0, 0], [1, 1.3, 1], false));
  const fly = makeButterfly('tiger', 0.55);
  scene.add(fly.root);
  const scent = makeScent(scene, { n: 18, waves: 7, size: 0.07, len: 0.7, thick: 0.03 });
  const scent2 = makeScent(scene, { n: 10, waves: 4, size: 0.06, len: 0.6, thick: 0.025, color: 0xff6fb0, color2: 0xffb0d8 });
  const setBee = (t, p, look, { land = 0 } = {}) => {
    bee.root.position.copy(p).add(V(0, (1 - land) * 0.06 * Math.sin(t * 5), 0));
    bee.root.lookAt(look);
    bee.setWings(t * 55, land > 0.9 ? 0.25 : 0.7);
  };
  const set = (t, { stuckK = 0, landedK = 0, nectarK = 0, polA = 1, flyOn = 1 } = {}) => {
    scent.set(t, { k: 0 });
    scent2.set(t, { k: 0 });
    stuck.forEach((b, i) => { const s = clamp(stuckK * stuck.length - i); b.visible = s > 0.01; b.scale.setScalar(Math.max(0.01, s)); });
    landed.show(landedK);
    A.pollen.show(polA);
    A.nectar.material.opacity = 0.7 * nectarK * (0.85 + 0.15 * Math.sin(t * 6));
    B.nectar.material.opacity = 0.5 * nectarK * (0.85 + 0.15 * Math.sin(t * 6 + 1));
    fly.root.visible = flyOn > 0;
    // a gentle sway of both flowers
    A.f.rotation.z = 0.03 * Math.sin(t * 1.1);
    B.f.rotation.z = 0.03 * Math.sin(t * 1.3 + 1);
    scene.updateMatrixWorld(true);
  };
  set(0);
  return { scene, sky, A, B, bee, fly, scent, scent2, set, setBee };
}

// ------------------------------------------------------------- a fly
export function makeFly() {
  const root = new THREE.Group();
  const dark = std(0x2a3240, 0.4, { metalness: 0.2 });
  add(root, new THREE.SphereGeometry(0.16, 16, 12), dark, [0, 0, 0.05], [0, 0, 0], [1, 0.9, 1.1], false);
  add(root, new THREE.SphereGeometry(0.17, 16, 12), std(0x3a7a5a, 0.3, { metalness: 0.4 }), [0, 0, -0.22], [0, 0, 0], [0.95, 0.8, 1.3], false);
  const head = new THREE.Group();
  head.position.set(0, 0.02, 0.24);
  root.add(head);
  add(head, new THREE.SphereGeometry(0.1, 14, 10), dark, [0, 0, 0]);
  for (const s of [-1, 1]) {
    add(head, new THREE.SphereGeometry(0.075, 14, 10), std(0xd02a2a, 0.3), [0.08 * s, 0.03, 0.04], [0, 0, 0], [1, 1.1, 1], false);
    add(head, new THREE.SphereGeometry(0.018, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), [0.1 * s, 0.07, 0.09], [0, 0, 0], [1, 1, 1], false);
  }
  const wm = new THREE.MeshPhysicalMaterial({ color: 0xdfefff, roughness: 0.1, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false });
  const wings = [];
  for (const s of [-1, 1]) {
    const pv = new THREE.Group();
    pv.position.set(0.06 * s, 0.13, 0.02);
    root.add(pv);
    add(pv, new THREE.CircleGeometry(1, 20), wm, [s * 0.17, 0, -0.08], [-Math.PI / 2, 0, s * 0.3], [0.18, 0.08, 1], false).renderOrder = 6;
    wings.push({ pv, s });
  }
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) add(root, new THREE.CylinderGeometry(0.01, 0.008, 0.2, 5), dark, [0.1 * s, -0.12, 0.1 - i * 0.1], [0.3 * (i - 1), 0, 0.6 * s], [1, 1, 1], false);
  const setWings = (ph) => wings.forEach((w) => (w.pv.rotation.z = w.s * (0.2 + 0.6 * Math.sin(ph))));
  return { root, setWings };
}

// ------------------------------------------------------------- rafflesia
export const RAF = V(0, 0.25, 0);
export function buildRafflesia() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0xbfe8b0, 0xfff2d0, -0.3, 0.7);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x6a7a4a, 1.4));
  const key = new THREE.DirectionalLight(0xfff0d8, 2.0);
  key.position.set(-3, 9, 7);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xe8ffe0, 0.6);
  fill.position.set(5, 3, 6);
  scene.add(fill);
  add(scene, new THREE.CylinderGeometry(16, 16, 0.4, 64), std(0x7a6a3a, 0.95), [0, -0.2, -2], [0, 0, 0], [1, 1, 1], false);
  const R = rng(1330);
  // leaf litter
  const litCols = [0xa07a3a, 0x8a6a2a, 0xb88a4a, 0x6a8a3a];
  for (let i = 0; i < 90; i++) {
    const a = R() * Math.PI * 2, r = 1.8 + R() * 8;
    add(scene, new THREE.SphereGeometry(0.22, 8, 6), std(litCols[i % 4], 0.9), [Math.cos(a) * r, 0.02, Math.sin(a) * r - 1], [0, R() * 3, 0], [1, 0.08, 0.5], false);
  }
  // jungle: trunks, vines and big leaves behind
  for (let i = 0; i < 9; i++) {
    const x = -8 + i * 2 + (R() - 0.5), z = -6 - R() * 4, r = 0.3 + R() * 0.35;
    add(scene, new THREE.CylinderGeometry(r, r * 1.2, 16, 12), std(0x7a5a3a, 0.9), [x, 8, z], [0, 0, 0], [1, 1, 1], false);
  }
  const leafM = [std(0x2f9a45, 0.7, { side: THREE.DoubleSide }), std(0x45b04f, 0.7, { side: THREE.DoubleSide })];
  for (let i = 0; i < 22; i++) {
    const a = (R() - 0.5) * 2.6, r = 3.2 + R() * 4;
    const x = Math.sin(a) * r, z = -Math.cos(a) * r - 0.5;
    const grp = new THREE.Group();
    grp.position.set(x, 0, z);
    grp.rotation.y = -a + (R() - 0.5);
    scene.add(grp);
    for (let k = 0; k < 4; k++) add(grp, new THREE.SphereGeometry(0.9, 12, 8), leafM[k % 2], [0, 0.9 + k * 0.4, 0], [0.6 + k * 0.15, k * 1.6, 0], [0.35, 1.4, 0.05], false);
  }
  for (let i = 0; i < 6; i++) {
    const b = glow([0xfff0c0, 0xe0ffd0][i % 2], 3 + R() * 3, 0.25);
    b.position.set((R() - 0.5) * 16, 3 + R() * 6, -10);
    scene.add(b);
  }
  // the flower: five thick petals with warts, a rim and a dark centre
  const raf = new THREE.Group();
  raf.position.copy(RAF);
  scene.add(raf);
  const petalM = std(0xc8321e, 0.75, { emissive: 0x4a0a00, emissiveIntensity: 0.25 });
  const wartM = std(0xf6e6d6, 0.8);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.3;
    const pg = new THREE.Group();
    pg.rotation.y = -a;
    raf.add(pg);
    add(pg, new THREE.SphereGeometry(1, 28, 16), petalM, [1.35, 0, 0], [0, 0, -0.08], [1.0, 0.16, 0.95]);
    for (let k = 0; k < 14; k++) {
      const u = 0.6 + R() * 1.25, v = (R() - 0.5) * 1.3 * (1 - Math.abs(u - 1.35) / 1.3);
      add(pg, new THREE.SphereGeometry(0.06 + R() * 0.06, 10, 8), wartM, [u, 0.14 - Math.abs(u - 1.35) * 0.05, v], [0, 0, 0], [1, 0.45, 1], false);
    }
  }
  // the rim (a raised ring) and the dark opening with spikes
  add(raf, new THREE.CylinderGeometry(0.85, 0.95, 0.45, 40, 1, true), std(0xb02a1a, 0.7, { side: THREE.DoubleSide }), [0, 0.3, 0]);
  add(raf, new THREE.TorusGeometry(0.82, 0.09, 12, 40), std(0xd84a2e, 0.7), [0, 0.52, 0], [Math.PI / 2, 0, 0]);
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2;
    add(raf, new THREE.SphereGeometry(0.05, 8, 6), wartM, [Math.cos(a) * 0.82, 0.6, Math.sin(a) * 0.82], [0, 0, 0], [1, 0.6, 1], false);
  }
  add(raf, new THREE.CircleGeometry(0.8, 40), std(0x3a0a08, 0.9), [0, 0.35, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  for (let i = 0; i < 16; i++) {
    const a = R() * Math.PI * 2, r = 0.15 + R() * 0.45;
    add(raf, new THREE.ConeGeometry(0.035, 0.22, 6), std(0xe0c8b0, 0.7), [Math.cos(a) * r, 0.45, Math.sin(a) * r], [0, 0, 0], [1, 1, 1], false);
  }
  raf.scale.setScalar(1.15);
  // stink lines rising
  const stinkM = (c) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0, depthWrite: false });
  const stink = Array.from({ length: 6 }, (_, i) => {
    const pts = [];
    for (let k = 0; k <= 40; k++) { const u = k / 40; pts.push(V(Math.sin(u * Math.PI * 3 + i) * 0.14, u * 1.4, 0)); }
    const m = add(scene, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.045, 8), stinkM(i % 2 ? 0x7fdc5a : 0x9ae04a), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.renderOrder = 5;
    return m;
  });
  const flies = Array.from({ length: 5 }, () => {
    const f = makeFly();
    f.root.scale.setScalar(1.0);
    scene.add(f.root);
    return f;
  });
  const set = (t, { stinkK = 0, fliesK = 0, land = 0 } = {}) => {
    stink.forEach((m, i) => {
      const u = (t * 0.35 + i / stink.length) % 1;
      const a = (i / stink.length) * Math.PI * 2;
      m.position.set(Math.cos(a) * 0.6, 0.9 + u * 1.6, Math.sin(a) * 0.45 + 0.2);
      m.rotation.y = a;
      m.scale.set(1, 0.6 + 0.6 * u, 1);
      m.material.opacity = 0.9 * stinkK * Math.sin(u * Math.PI);
      m.visible = stinkK > 0.01;
    });
    flies.forEach((f, i) => {
      const ph = t * (1.6 + 0.2 * i) + i * 1.3;
      const r = lerp(3.4 + 0.4 * i, 1.0 + 0.25 * i, sm(fliesK));
      const h = lerp(2.6 + 0.3 * i, 1.0 + 0.15 * i, sm(fliesK));
      const p = V(Math.cos(ph) * r, h + 0.2 * Math.sin(t * 4 + i), Math.sin(ph) * r * 0.6 + 0.3);
      // the last two settle on the flower
      if (i >= 3) p.lerp(V((i - 3.5) * 1.6, 0.62, 0.9 + (i - 3) * 0.3), sm(land));
      f.root.position.copy(p).add(RAF);
      const ahead = V(Math.cos(ph + 0.3) * r, h, Math.sin(ph + 0.3) * r * 0.6 + 0.3).add(RAF);
      if (i >= 3 && land > 0.5) ahead.set(0, 1.0, 0);
      f.root.lookAt(ahead);
      f.setWings(t * 70 + i);
      f.root.visible = fliesK > 0.01;
    });
  };
  set(0);
  return { scene, sky, raf, set, flies };
}
