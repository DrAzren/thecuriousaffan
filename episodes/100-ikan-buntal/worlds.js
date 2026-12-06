// Episode 100 sets:
//  - a pufferfish: round spotted body, big eyes, little fins and tail; it can
//    puff up into a ball and show sharp spines;
//  - the Episode 047 living room with a pufferfish in the fish tank;
//  - the sea: a reef with sand, rocks and seaweed, the pufferfish and a big
//    hungry fish (Episode 047 fish model), and a stream of water dots going
//    into the puffer's mouth;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glowTex } from '../../shared/props.js';
import { std, gradientSky } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { buildRoom, makeFish, TANK_AT, A_LR } from '../047-ikan-bernafas/worlds.js';

export { A_LR, TANK_AT };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// pufferfish facing +x
export function makePuffer() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const skin = std(0xe8c860, 0.6);
  const belly = std(0xfff4d8, 0.6);
  add(body, new THREE.SphereGeometry(0.5, 28, 20), skin, [0, 0, 0], [0, 0, 0], [1.25, 0.95, 0.9]);
  add(body, new THREE.SphereGeometry(0.46, 24, 16), belly, [0.02, -0.12, 0], [0, 0, 0], [1.15, 0.75, 0.85]);
  const R = rng(100);
  for (let i = 0; i < 14; i++) {
    const a = R() * Math.PI * 2, e = 0.2 + R() * 0.9;
    add(body, new THREE.SphereGeometry(0.05, 8, 6), std(0x6a4a2a, 0.6), [Math.cos(a) * 0.55 * Math.cos(e) - 0.05, 0.42 * Math.sin(e), Math.sin(a) * 0.42 * Math.cos(e)], [0, 0, 0], [1, 1, 0.4], false);
  }
  for (const s of [-1, 1]) {
    add(body, new THREE.SphereGeometry(0.13, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffffff }), [0.42, 0.18, s * 0.24]);
    add(body, new THREE.SphereGeometry(0.07, 12, 10), new THREE.MeshBasicMaterial({ color: 0x111111 }), [0.5, 0.19, s * 0.29]);
    add(body, new THREE.SphereGeometry(0.12, 12, 8), std(0xe8b850, 0.6), [0.05, -0.02, s * 0.42], [0, 0, 0], [1, 0.6, 0.25]);
  }
  const mouth = add(body, new THREE.TorusGeometry(0.06, 0.025, 8, 16), std(0xd8806a, 0.5), [0.62, -0.05, 0], [0, Math.PI / 2, 0]);
  add(root, new THREE.ConeGeometry(0.22, 0.32, 4), skin, [-0.7, 0, 0], [0, 0, Math.PI / 2], [1, 1, 0.3]);
  const spines = new THREE.Group();
  body.add(spines);
  for (let i = 0; i < 46; i++) {
    const u = R() * 2 - 1, a = R() * Math.PI * 2;
    const r = Math.sqrt(1 - u * u);
    const n = V(r * Math.cos(a), u, r * Math.sin(a));
    if (n.x > 0.75) continue;
    const c = add(spines, new THREE.ConeGeometry(0.035, 0.16, 6), std(0xfff0c8, 0.5), [n.x * 0.5 * 1.25, n.y * 0.5 * 0.95, n.z * 0.5 * 0.9], [0, 0, 0], [1, 1, 1], false);
    c.quaternion.setFromUnitVectors(V(0, 1, 0), n);
  }
  // puff 0..1, spike 0..1, scared 0..1 (eyes bigger)
  const set = (t, { puff = 0, spike = 0 } = {}) => {
    const s = 1 + 0.9 * puff;
    body.scale.set(s * (1 - 0.15 * puff), s * (1 + 0.2 * puff), s * (1 + 0.15 * puff));
    spines.visible = spike > 0.02;
    spines.scale.setScalar(Math.max(0.001, 0.5 + 0.5 * spike));
    mouth.scale.setScalar(1 + 0.4 * Math.sin(t * 6));
    root.rotation.z = 0.05 * Math.sin(t * 2);
  };
  set(0);
  return { root, body, set };
}

export function buildRoom100() {
  const w = buildRoom();
  w.fish.forEach((f) => (f.root.visible = false));
  const puffer = makePuffer();
  puffer.root.scale.setScalar(0.3);
  w.tank.add(puffer.root);
  return { ...w, puffer };
}

export function buildReef() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x0a3a6a, 0x3aa8e0, -0.4, 0.6, 300);
  scene.add(sky);
  scene.fog = new THREE.Fog(0x1a6a9a, 10, 45);
  scene.add(new THREE.HemisphereLight(0xbff0ff, 0x0a3a5a, 1.5));
  const key = new THREE.DirectionalLight(0xffffff, 1.5);
  key.position.set(2, 10, 6);
  scene.add(key);
  add(scene, new THREE.PlaneGeometry(120, 120), std(0xe8d8a8, 0.9), [0, -2.5, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  const R = rng(1001);
  for (let i = 0; i < 16; i++) add(scene, new THREE.IcosahedronGeometry(0.6 + R() * 1.2, 0), std(0x8a8a9a, 0.9, { flatShading: true }), [-14 + R() * 28, -2.3, -4 - R() * 10], [R(), R(), R()], [1, 0.6, 1], false);
  const weed = std(0x3fa84a, 0.6);
  for (let i = 0; i < 26; i++) add(scene, new THREE.ConeGeometry(0.12, 1.6 + R() * 2, 5), weed, [-14 + R() * 28, -1.5, -2 - R() * 10], [0, 0, (R() - 0.5) * 0.4], [1, 1, 0.3], false);
  for (let i = 0; i < 6; i++) add(scene, new THREE.SphereGeometry(0.4 + R() * 0.4, 12, 8), std([0xff7ab8, 0xffa840, 0xb07aff][i % 3], 0.6), [-8 + R() * 16, -2.1, -3 - R() * 5], [0, 0, 0], [1, 0.7, 1], false);
  const rays = new THREE.SpriteMaterial({ map: glowTex, color: 0xd8f4ff, transparent: true, opacity: 0.2, depthWrite: false });
  for (let i = 0; i < 6; i++) {
    const s = new THREE.Sprite(rays);
    s.position.set(-10 + i * 4, 4, -8);
    s.scale.set(2, 16, 1);
    scene.add(s);
  }
  const puffer = makePuffer();
  puffer.root.scale.setScalar(1.6);
  scene.add(puffer.root);
  const big = makeFish({ color: 0x3a6ab8, belly: 0xc8dcf0, len: 1.4 });
  big.root.scale.setScalar(2.2);
  scene.add(big.root);
  const dropM = new THREE.MeshBasicMaterial({ color: 0xbfeaff, transparent: true, opacity: 0.8 });
  const drops = Array.from({ length: 18 }, () => add(scene, new THREE.SphereGeometry(0.06, 8, 6), dropM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false));
  const setDrops = (t, k, mouth) => drops.forEach((d, i) => {
    d.visible = k > 0;
    const u = (t * 1.2 + i / drops.length) % 1;
    d.position.copy(mouth).add(V(1.6 * (1 - u), 0.25 * Math.sin(i * 2.1) * (1 - u), 0.25 * Math.cos(i * 1.7) * (1 - u)));
  });
  setDrops(0, 0, V());
  return { scene, sky, puffer, big, setDrops };
}
