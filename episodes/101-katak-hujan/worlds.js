// Episode 101 sets:
//  - a frog: squat green body, big eyes on top, folded back legs, and a
//    throat sac that blows up like a balloon when it croaks;
//  - the Episode 083 park just after the rain (a light drizzle) with a big
//    puddle and three croaking frogs next to Affan;
//  - the puddle stage: grass, reeds and rocks round a puddle that grows in the
//    rain, a male frog calling, a female hopping over, frog eggs in the water,
//    sound rings from the throat sac, and water drops soaking into the skin;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glowTex } from '../../shared/props.js';
import { std, gradientSky } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { buildPark, A_PK } from '../083-hujan/worlds.js';

export { A_PK };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// frog facing +x, about 1.2 long
export function makeFrog({ color = 0x5ab84a, belly = 0xf0f0c0, sac = true } = {}) {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const skin = std(color, 0.45);
  const dark = std(new THREE.Color(color).multiplyScalar(0.6).getHex(), 0.5);
  add(body, new THREE.SphereGeometry(0.5, 28, 18), skin, [0, 0.38, 0], [0, 0, 0.25], [1.1, 0.62, 0.9]);
  add(body, new THREE.SphereGeometry(0.44, 24, 16), std(belly, 0.6), [0.08, 0.3, 0], [0, 0, 0.25], [1.0, 0.5, 0.8]);
  add(body, new THREE.SphereGeometry(0.38, 24, 16), skin, [0.42, 0.55, 0], [0, 0, 0], [1, 0.62, 1.1]);
  const R = rng(101);
  for (let i = 0; i < 8; i++) add(body, new THREE.SphereGeometry(0.06, 8, 6), dark, [-0.35 + R() * 0.6, 0.62 + R() * 0.06, (R() - 0.5) * 0.5], [0, 0, 0], [1, 0.4, 1], false);
  for (const s of [-1, 1]) {
    add(body, new THREE.SphereGeometry(0.14, 16, 12), skin, [0.48, 0.78, s * 0.22]);
    add(body, new THREE.SphereGeometry(0.11, 16, 12), new THREE.MeshBasicMaterial({ color: 0xfff6c0 }), [0.54, 0.82, s * 0.25]);
    add(body, new THREE.SphereGeometry(0.06, 12, 8), new THREE.MeshBasicMaterial({ color: 0x111111 }), [0.62, 0.84, s * 0.27], [0, 0, 0], [1, 0.7, 1]);
    // back leg (thigh + foot) and front leg
    const thigh = new THREE.Group();
    thigh.position.set(-0.32, 0.3, s * 0.36);
    body.add(thigh);
    add(thigh, new THREE.SphereGeometry(0.3, 16, 12), skin, [0.05, 0, 0], [0, 0, 0.3], [1.1, 0.42, 0.5]);
    add(thigh, new THREE.SphereGeometry(0.22, 12, 8), dark, [0.28, -0.24, s * 0.08], [0, 0, 0], [1.4, 0.18, 0.6], false);
    thigh.userData.s = s;
    (body.userData.legs ||= []).push(thigh);
    add(body, new THREE.CylinderGeometry(0.06, 0.05, 0.3, 8), skin, [0.55, 0.15, s * 0.24], [s * 0.2, 0, 0.2]);
    add(body, new THREE.SphereGeometry(0.1, 10, 8), dark, [0.62, 0.02, s * 0.28], [0, 0, 0], [1.2, 0.25, 1], false);
  }
  add(body, new THREE.TorusGeometry(0.3, 0.012, 6, 24, Math.PI * 0.8), std(0x2a3a1a, 0.6), [0.55, 0.48, 0], [Math.PI / 2, 0, Math.PI * 0.1 - Math.PI * 0.4], [1, 1, 1], false);
  const sacM = new THREE.MeshStandardMaterial({ color: 0xf6f0c8, roughness: 0.25, transparent: true, opacity: 0.92 });
  const sacMesh = add(body, new THREE.SphereGeometry(0.22, 24, 16), sacM, [0.62, 0.3, 0], [0, 0, 0], [1, 1, 1], false);
  sacMesh.visible = sac;
  // croak 0..1 (sac size), hop 0..1 (legs stretch out)
  const set = (t, { croak = 0, hop = 0 } = {}) => {
    const c = croak * (0.75 + 0.25 * Math.abs(Math.sin(t * 7)));
    sacMesh.scale.setScalar(0.25 + 1.35 * c);
    sacMesh.position.set(0.62 + 0.12 * c, 0.3 - 0.06 * c, 0);
    body.userData.legs.forEach((l) => {
      l.rotation.z = -1.1 * hop;
      l.position.x = -0.32 - 0.3 * hop;
    });
    body.rotation.z = 0.25 * hop;
  };
  set(0);
  return { root, body, set, sac: sacMesh };
}

// expanding sound rings, pointing along `dir` from `at`
function makeRings(scene, n = 4, col = 0xffffff) {
  const rings = Array.from({ length: n }, () => {
    const m = add(scene, new THREE.TorusGeometry(0.5, 0.035, 8, 40), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0, depthWrite: false }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.renderOrder = 9;
    return m;
  });
  return (t, on, at, yaw = 0, sc = 1) => rings.forEach((m, i) => {
    const u = (t * 1.1 + i / n) % 1;
    m.visible = on > 0;
    m.position.copy(at).add(V(Math.cos(yaw) * u * 1.8 * sc, 0, -Math.sin(yaw) * u * 1.8 * sc));
    m.rotation.set(0, yaw + Math.PI / 2, 0);
    m.scale.setScalar((0.3 + 1.4 * u) * sc);
    m.material.opacity = on * 0.8 * (1 - u);
  });
}

export const PUD = V(A_PK.x - 1.9, 0, A_PK.z + 0.6);
export function buildPark101() {
  const w = buildPark();
  w.umb.visible = false;
  const pud = add(w.scene, new THREE.CircleGeometry(1.2, 40), std(0x8ab4d8, 0.08, { metalness: 0.3 }), [PUD.x, 0.025, PUD.z], [-Math.PI / 2, 0, 0], [1.3, 1, 1], false);
  const frogs = [[-0.9, -0.7, 0.9], [0.9, -0.55, 2.6], [0.1, 0.75, -1.4]].map(([x, z, yaw], i) => {
    const f = makeFrog({ color: [0x5ab84a, 0x7ac84a, 0x4aa85a][i] });
    f.root.position.set(PUD.x + x, 0.02, PUD.z + z);
    f.root.rotation.y = yaw;
    f.root.scale.setScalar(0.32);
    w.scene.add(f.root);
    return f;
  });
  const rings = makeRings(w.scene, 3);
  return { ...w, pud, frogs, rings };
}

export function buildPuddle() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x6a7a90, 0xc8d4e0, -0.2, 0.6, 300);
  scene.add(sky);
  scene.fog = new THREE.Fog(0xb8c4d0, 14, 60);
  scene.add(new THREE.HemisphereLight(0xe8f0ff, 0x4a6a3a, 1.5));
  const key = new THREE.DirectionalLight(0xffffff, 1.3);
  key.position.set(3, 10, 8);
  scene.add(key);
  add(scene, new THREE.PlaneGeometry(200, 200), std(0x5a9a44, 0.95), [0, 0, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  const pud = add(scene, new THREE.CircleGeometry(2.6, 48), std(0x6a9ac8, 0.06, { metalness: 0.35 }), [0, 0.02, 0], [-Math.PI / 2, 0, 0], [1.4, 1, 1], false);
  const R = rng(1011);
  const reed = std(0x3a7a2a, 0.7);
  for (let i = 0; i < 30; i++) {
    const a = Math.PI * (1.05 + R() * 0.9), r = 4.2 + R() * 2.5;
    add(scene, new THREE.ConeGeometry(0.06, 1.2 + R() * 1.4, 5), reed, [Math.cos(a) * r * 1.3, 0.6, Math.sin(a) * r - 1.5], [0, 0, (R() - 0.5) * 0.3], [1, 1, 1], false);
  }
  for (let i = 0; i < 8; i++) add(scene, new THREE.IcosahedronGeometry(0.3 + R() * 0.4, 0), std(0x8a8a8a, 0.9, { flatShading: true }), [-6 + R() * 12, 0.1, -3 - R() * 4], [R(), R(), R()], [1, 0.6, 1], false);
  // rain
  const rm = new THREE.MeshBasicMaterial({ color: 0xdfeaff, transparent: true, opacity: 0.6, depthWrite: false });
  const rain = Array.from({ length: 200 }, () => {
    const m = add(scene, new THREE.PlaneGeometry(0.02, 0.45), rm, [0, 0, 0], [0, 0, 0.1], [1, 1, 1], false);
    m.userData = { x: (R() - 0.5) * 14, z: -4 + R() * 8, ph: R(), sp: 1.3 + R() * 0.6 };
    return m;
  });
  const ripM = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false });
  const ripples = Array.from({ length: 14 }, () => {
    const m = add(scene, new THREE.RingGeometry(0.06, 0.09, 24), ripM.clone(), [0, 0.04, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
    m.userData = { x: (R() - 0.5) * 5, z: (R() - 0.5) * 3, ph: R() };
    return m;
  });
  const setRain = (t, r, size = 1) => {
    pud.scale.set(1.4 * size, size, 1);
    rain.forEach((m) => {
      const u = m.userData, ph = (t * u.sp + u.ph) % 1;
      m.visible = r > 0.02;
      m.position.set(u.x - ph * 0.4, 8 - ph * 8, u.z);
    });
    ripples.forEach((m) => {
      const u = m.userData, ph = (t * 1.3 + u.ph) % 1;
      m.visible = r > 0.02;
      m.position.set(u.x * size, 0.04, u.z * size);
      m.scale.setScalar(1 + ph * 4);
      m.material.opacity = 0.6 * r * (1 - ph);
    });
  };
  // eggs (frogspawn): clear jelly balls with a dark dot
  const eggs = new THREE.Group();
  scene.add(eggs);
  const jelly = new THREE.MeshPhysicalMaterial({ color: 0xeaf6ff, roughness: 0.1, transparent: true, opacity: 0.55, depthWrite: false });
  const dot = new THREE.MeshBasicMaterial({ color: 0x1a1a1a });
  const eggList = [];
  for (let i = 0; i < 60; i++) {
    const g = new THREE.Group();
    const a = R() * Math.PI * 2, r = Math.sqrt(R()) * 0.7;
    g.position.set(1.2 + Math.cos(a) * r, 0.06 + R() * 0.08, 0.5 + Math.sin(a) * r * 0.7);
    add(g, new THREE.SphereGeometry(0.08, 12, 8), jelly, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    add(g, new THREE.SphereGeometry(0.028, 8, 6), dot, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    eggs.add(g);
    eggList.push(g);
  }
  const setEggs = (k) => eggList.forEach((g, i) => (g.visible = k * eggList.length > i));
  setEggs(0);
  const male = makeFrog();
  scene.add(male.root);
  const female = makeFrog({ color: 0x9aa84a, sac: false });
  scene.add(female.root);
  const rings = makeRings(scene, 4, 0xfff6a0);
  // water drops soaking into the skin
  const dM = new THREE.SpriteMaterial({ map: glowTex, color: 0x3aa8ff, transparent: true, opacity: 1, depthWrite: false });
  const drops = Array.from({ length: 16 }, () => {
    const s = new THREE.Sprite(dM);
    scene.add(s);
    return s;
  });
  const setDrops = (t, on, at) => drops.forEach((s, i) => {
    const u = (t * 0.8 + i / drops.length) % 1;
    const a = (i / drops.length) * Math.PI * 2;
    s.visible = on > 0;
    s.position.copy(at).add(V(Math.cos(a) * 1.2 * (1 - u), -0.35 + 0.2 * u, Math.sin(a) * 1.0 * (1 - u)));
    s.scale.setScalar(0.32 * (1 - 0.5 * u));
  });
  setDrops(0, 0, V());
  return { scene, sky, setRain, setEggs, eggs, male, female, rings, setDrops };
}
