// Episode 073 sets:
//  - the Episode 038 kitchen with Mama and Affan on his stool, a plate of red
//    chillies, a glass of water and a glass of milk;
//  - the chilli stage: a giant chilli cut open lengthwise, its white pith and
//    seeds glowing with orange capsaicin dots;
//  - the tongue stage: a giant tongue with a little "heat sensor" door that
//    the capsaicin dots unlock, a water drop that slides off and milk that
//    wraps the dots and carries them away;
//  - the chilli bush: a chilli plant in a garden with a little bird that eats
//    a chilli and drops seeds as it flies;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng } from '../../shared/core.js';
import { add, glow, glowTex, makeTree } from '../../shared/props.js';
import { std, makeStage, gradientSky } from '../../shared/epkit.js';
import { buildKitchen, AFF_POS, MAMA_POS, ISLAND_TOP } from '../038-bawang-menangis/worlds.js';

export { AFF_POS, MAMA_POS, ISLAND_TOP };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const PLATE_AT = V(0.75, ISLAND_TOP, -0.75);

// a chilli pod: stalk at the origin, pointing down -y, length ~len
export function makeChilli(len = 1, color = 0xe8281e) {
  const g = new THREE.Group();
  const pts = [];
  for (let i = 0; i <= 14; i++) {
    const u = i / 14;
    const r = 0.13 * Math.sin(Math.min(1, u * 3.2) * Math.PI / 2) * (1 - 0.92 * u * u) + 0.004;
    pts.push(new THREE.Vector2(r * len, -u * len));
  }
  const body = add(g, new THREE.LatheGeometry(pts, 24), std(color, 0.25, { emissive: color, emissiveIntensity: 0.1 }), [0, 0, 0]);
  body.rotation.z = 0.0;
  add(g, new THREE.CylinderGeometry(0.03 * len, 0.05 * len, 0.16 * len, 10), std(0x3f8a2a, 0.6), [0, 0.06 * len, 0], [0, 0, 0.3]);
  add(g, new THREE.SphereGeometry(0.1 * len, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), std(0x3f8a2a, 0.6), [0, -0.02 * len, 0], [Math.PI, 0, 0], [1, 0.5, 1]);
  // a gentle curl
  g.userData.body = body;
  return g;
}

// a cartoon bird, facing +x
export function makeBird(color = 0x3fa2ff) {
  const root = new THREE.Group();
  const m = std(color, 0.45);
  add(root, new THREE.SphereGeometry(0.32, 20, 14), m, [0, 0, 0], [0, 0, 0], [1.25, 1, 0.95]);
  add(root, new THREE.SphereGeometry(0.2, 18, 12), std(0xfff0c0, 0.5), [0.12, -0.08, 0], [0, 0, 0], [1.1, 0.9, 0.85]);
  add(root, new THREE.SphereGeometry(0.22, 18, 12), m, [0.36, 0.22, 0]);
  add(root, new THREE.ConeGeometry(0.07, 0.2, 10), std(0xffa82a, 0.4), [0.62, 0.2, 0], [0, 0, -Math.PI / 2]);
  for (const s of [-1, 1]) {
    add(root, new THREE.SphereGeometry(0.06, 10, 8), std(0xffffff, 0.3), [0.46, 0.3, s * 0.15], [0, 0, 0], [1, 1, 0.6], false);
    add(root, new THREE.SphereGeometry(0.035, 8, 6), std(0x101010, 0.3), [0.5, 0.3, s * 0.18], [0, 0, 0], [1, 1, 0.6], false);
  }
  add(root, new THREE.ConeGeometry(0.16, 0.36, 8), m, [-0.46, 0.08, 0], [0, 0, Math.PI / 2 + 0.3], [1, 1, 0.4]);
  const wings = [-1, 1].map((s) => {
    const w = new THREE.Group();
    w.position.set(-0.02, 0.12, s * 0.26);
    root.add(w);
    add(w, new THREE.SphereGeometry(0.22, 14, 10), std(new THREE.Color(color).multiplyScalar(0.8).getHex(), 0.5), [-0.08, 0, s * 0.1], [0, 0, 0], [1.2, 0.3, 0.8]);
    w.userData.s = s;
    return w;
  });
  const flap = (t, k) => wings.forEach((w) => (w.rotation.x = w.userData.s * (0.2 + 0.9 * Math.sin(t * 22)) * k));
  return { root, flap };
}

// ----------------------------------------------------------------- kitchen
export function buildKitchen73() {
  const w = buildKitchen();
  for (const k of ['knife', 'onion', 'coldOnion']) if (w[k]) w[k].visible = false;
  w.shine.visible = false;
  if (w.pieces && w.pieces.forEach) w.pieces.forEach((p) => (p.visible = false));
  if (w.pieces && w.pieces.isObject3D) w.pieces.visible = false;
  w.tears.forEach((d) => (d.visible = false));
  add(w.scene, new THREE.CylinderGeometry(0.42, 0.36, 0.05, 32), std(0xffffff, 0.3), [PLATE_AT.x, ISLAND_TOP + 0.03, PLATE_AT.z]);
  const R = rng(73);
  for (let i = 0; i < 5; i++) {
    const c = makeChilli(0.42);
    c.position.set(PLATE_AT.x - 0.22 + i * 0.11, ISLAND_TOP + 0.08, PLATE_AT.z - 0.1 + R() * 0.2);
    c.rotation.set(0, R() * 0.6, Math.PI / 2 + (R() - 0.5) * 0.3);
    w.scene.add(c);
  }
  const bite = makeChilli(0.42);
  w.scene.add(bite);
  const mkGlass = (color) => {
    const g = new THREE.Group();
    add(g, new THREE.CylinderGeometry(0.09, 0.08, 0.26, 18), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.35 }), [0, 0, 0]);
    add(g, new THREE.CylinderGeometry(0.08, 0.07, 0.2, 18), new THREE.MeshStandardMaterial({ color, roughness: 0.2, transparent: color === 0xfffaf0 ? false : true, opacity: 0.8 }), [0, -0.02, 0]);
    w.scene.add(g);
    return g;
  };
  const water = mkGlass(0x9fd8ff), milk = mkGlass(0xfffaf0);
  water.position.set(PLATE_AT.x + 0.55, ISLAND_TOP + 0.13, PLATE_AT.z + 0.15);
  milk.position.set(PLATE_AT.x + 0.8, ISLAND_TOP + 0.13, PLATE_AT.z + 0.05);
  // steam puffs from Affan's ears / head
  const steam = Array.from({ length: 10 }, (_, i) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffffff, transparent: true, opacity: 0, depthWrite: false }));
    s.userData = { ph: i / 10, side: i % 2 ? 1 : -1 };
    w.scene.add(s);
    return s;
  });
  const setSteam = (t, k, head) => {
    steam.forEach((s) => {
      const u = s.userData;
      const f = (t * 1.2 + u.ph) % 1;
      s.position.copy(head).add(V(u.side * (0.2 + 0.1 * f), 0.05 + f * 0.4, 0));
      s.scale.setScalar(0.12 + 0.2 * f);
      s.material.opacity = 0.9 * k * (1 - f);
    });
  };
  return { ...w, bite, water, milk, setSteam };
}

// --------------------------------------------------------- chilli cutaway
export function buildChilli() {
  const st = makeStage({ top: 0xfff0e0, bot: 0xfff8f0, floor: null });
  const s = st.scene;
  const R = rng(731);
  // half a giant chilli lying on its side, cut face towards the camera
  const half = new THREE.Group();
  s.add(half);
  const pts = [];
  for (let i = 0; i <= 30; i++) {
    const u = i / 30;
    const r = 1.2 * Math.sin(Math.min(1, u * 3.0) * Math.PI / 2) * (1 - 0.92 * u * u) + 0.02;
    pts.push(new THREE.Vector2(r, -u * 8));
  }
  const skin = add(half, new THREE.LatheGeometry(pts, 40, Math.PI / 2, Math.PI), std(0xd8201a, 0.3, { side: THREE.DoubleSide, emissive: 0x400000, emissiveIntensity: 0.2 }), [0, 0, 0]);
  const flesh = add(half, new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(p.x * 0.9, p.y)), 40, Math.PI / 2, Math.PI), std(0xff6a4a, 0.5, { side: THREE.BackSide }), [0, 0, 0]);
  // white pith (urat) down the middle and seeds
  add(half, new THREE.CylinderGeometry(0.22, 0.05, 5.5, 14), std(0xfff6e8, 0.6), [0, -2.9, 0.15]);
  add(half, new THREE.SphereGeometry(0.55, 20, 14), std(0xfff6e8, 0.6), [0, -0.9, 0.1], [0, 0, 0], [1, 1.3, 0.5]);
  for (let i = 0; i < 18; i++) add(half, new THREE.SphereGeometry(0.12, 12, 8), std(0xffe9a8, 0.5), [(R() - 0.5) * 0.8, -0.6 - R() * 3.2, 0.25], [0, 0, R() * 3], [1, 0.6, 0.4]);
  add(half, new THREE.CylinderGeometry(0.25, 0.35, 1.0, 14), std(0x3f8a2a, 0.6), [0, 0.55, 0], [0, 0, 0.2]);
  half.rotation.z = Math.PI / 2;
  half.position.set(-4, 0, 0);
  // capsaicin dots: concentrated on the pith and seeds
  const dots = Array.from({ length: 70 }, () => {
    const g = glow(0xff8a1a, 0.5, 0);
    const along = 0.6 + R() * 4.2;
    g.userData = { p: V(-4 + along, (R() - 0.5) * (0.9 - along * 0.12), 0.6), ph: R() * 6 };
    s.add(g);
    return g;
  });
  const set = (t, k) => {
    dots.forEach((g) => {
      const u = g.userData;
      g.position.copy(u.p).add(V(0.05 * Math.sin(t * 2 + u.ph), 0.05 * Math.cos(t * 2.3 + u.ph), 0));
      g.material.opacity = 0.95 * k * (0.7 + 0.3 * Math.sin(t * 4 + u.ph));
    });
  };
  set(0, 0);
  return { ...st, set, half };
}

// ------------------------------------------------------------ tongue stage
export function buildTongue() {
  const st = makeStage({ top: 0xffe0e8, bot: 0xfff4f4, floor: null });
  const s = st.scene;
  const R = rng(732);
  const tongue = add(s, new THREE.SphereGeometry(3, 40, 24), std(0xf47a8a, 0.55), [0, -2.4, 0], [0, 0, 0], [1.1, 0.45, 1.4]);
  for (let i = 0; i < 80; i++) {
    const a = R() * Math.PI * 2, r = Math.sqrt(R()) * 2.8;
    add(s, new THREE.SphereGeometry(0.07, 8, 6), std(0xff9aa8, 0.5), [Math.cos(a) * r, -2.4 + 1.33 * Math.sqrt(Math.max(0, 1 - (r / 3.2) ** 2)), Math.sin(a) * r * 1.2], [0, 0, 0], [1, 0.6, 1], false);
  }
  // the heat sensor: a little door with a flame sign on top of the tongue
  const sensor = new THREE.Group();
  sensor.position.set(0, -1.05, 1.2);
  s.add(sensor);
  add(sensor, new THREE.CylinderGeometry(0.55, 0.6, 0.3, 24), std(0xff6a7a, 0.5), [0, 0, 0]);
  const lid = new THREE.Group();
  lid.position.set(-0.5, 0.17, 0);
  sensor.add(lid);
  add(lid, new THREE.CylinderGeometry(0.5, 0.5, 0.06, 24), std(0xffcf33, 0.4), [0.5, 0, 0]);
  const flame = new THREE.Group();
  flame.position.set(0, 0.6, 0);
  sensor.add(flame);
  add(flame, new THREE.ConeGeometry(0.35, 0.9, 16), new THREE.MeshBasicMaterial({ color: 0xff6a1a, transparent: true, opacity: 0.9 }), [0, 0.4, 0]);
  add(flame, new THREE.ConeGeometry(0.2, 0.55, 16), new THREE.MeshBasicMaterial({ color: 0xffd23a }), [0, 0.3, 0.05]);
  const halo = glow(0xff7a1a, 4, 0);
  halo.position.set(0, 0.6, 0);
  sensor.add(halo);
  // capsaicin dots (oily) arriving at the sensor
  const dots = Array.from({ length: 12 }, (_, i) => {
    const g = add(s, new THREE.SphereGeometry(0.13, 12, 10), std(0xff8a1a, 0.3, { emissive: 0x803000, emissiveIntensity: 0.5 }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    g.userData = { a: (i / 12) * Math.PI * 2, r: 0.5 + (i % 3) * 0.25 };
    return g;
  });
  // water drop and milk blob
  const drop = add(s, new THREE.SphereGeometry(0.45, 24, 16), new THREE.MeshStandardMaterial({ color: 0x7ac8ff, roughness: 0.05, transparent: true, opacity: 0.75 }), [0, 0, 0], [0, 0, 0], [1, 1.2, 1], false);
  const milk = add(s, new THREE.SphereGeometry(0.3, 18, 12), std(0xfffaf0, 0.4), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  const milkBlobs = Array.from({ length: 12 }, () => add(s, new THREE.SphereGeometry(0.24, 14, 10), std(0xfffaf0, 0.4), [0, 0, 0], [0, 0, 0], [1, 1, 1], false));
  // arrive 0..1; open 0..1 lid; fire 0..1 flame; water: -1 off else 0..1 path; milk: -1 off else 0..1
  const set = (t, { arrive = 0, open = 0, fire = 0, water = -1, milkK = -1 } = {}) => {
    lid.rotation.z = 1.4 * open;
    flame.visible = fire > 0.02;
    flame.scale.setScalar(0.3 + 0.7 * fire + 0.08 * Math.sin(t * 18));
    halo.material.opacity = 0.9 * fire;
    const washed = milkK > 0 ? Math.max(0, (milkK - 0.5) / 0.5) : 0;
    dots.forEach((g) => {
      const u = g.userData;
      const home = V(Math.cos(u.a + t * 0.4) * u.r * 1.6, -0.75, 1.2 + Math.sin(u.a + t * 0.4) * u.r);
      const far = V(Math.cos(u.a) * 4, 2.5 + u.r, Math.sin(u.a) * 2);
      g.visible = arrive > 0.01;
      g.position.copy(far.lerp(home, arrive)).add(V(6 * washed, 0, 0));
    });
    drop.visible = water >= 0;
    if (water >= 0) {
      const p = water < 0.5 ? V(-0.4, 3 - 7 * water, 1.3) : V(-0.4 + (water - 0.5) * 5, -0.55 - (water - 0.5) * 1.2, 1.4);
      drop.position.copy(p);
    }
    milk.visible = milkK >= 0 && milkK < 0.35;
    if (milk.visible) milk.position.set(0, 3 - 9 * milkK, 1.3);
    milkBlobs.forEach((m, i) => {
      m.visible = milkK >= 0.3;
      const d = dots[i].position;
      m.position.copy(d).add(V(0.04, 0.04, 0.05));
      m.scale.setScalar(Math.min(1, (milkK - 0.3) / 0.15));
    });
  };
  set(0);
  return { ...st, set, tongue };
}

// ----------------------------------------------------------- chilli bush
export function buildGarden() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x7ac0f4, 0xf0faff, -0.2, 0.6, 300);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x6a8a4a, 1.3));
  const sun = new THREE.DirectionalLight(0xfff0d8, 2.0);
  sun.position.set(5, 10, 8);
  scene.add(sun);
  const R = rng(733);
  add(scene, new THREE.PlaneGeometry(200, 200), std(0x7ab85a, 0.95), [0, 0, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  for (let i = 0; i < 8; i++) {
    const tr = makeTree(R, { scale: 1.2 + R() * 0.6 });
    tr.position.set((R() - 0.5) * 24, 0, -8 - R() * 10);
    scene.add(tr);
  }
  // chilli bush
  const bush = new THREE.Group();
  scene.add(bush);
  add(bush, new THREE.CylinderGeometry(0.08, 0.12, 1.4, 8), std(0x4a7a2a, 0.7), [0, 0.7, 0]);
  const leaf = std(0x3f9a3a, 0.6, { flatShading: true });
  for (let i = 0; i < 6; i++) add(bush, new THREE.IcosahedronGeometry(0.7, 1), leaf, [Math.cos(i) * 0.6, 1.4 + (i % 3) * 0.35, Math.sin(i) * 0.5]);
  const pods = [];
  for (let i = 0; i < 9; i++) {
    const c = makeChilli(0.55);
    const a = (i / 9) * Math.PI * 2;
    c.position.set(Math.cos(a) * 1.0, 1.35 + (i % 3) * 0.3, Math.sin(a) * 0.8 + 0.3);
    c.rotation.z = Math.cos(a) * 0.3;
    bush.add(c);
    pods.push(c);
  }
  const bird = makeBird(0x3fa2ff);
  bird.root.scale.setScalar(0.7);
  scene.add(bird.root);
  const seeds = Array.from({ length: 6 }, () => add(scene, new THREE.SphereGeometry(0.05, 8, 6), std(0xffe9a8, 0.5), [0, 0, 0], [0, 0, 0], [1, 0.6, 1], false));
  return { scene, sky, bush, pods, bird, seeds };
}
