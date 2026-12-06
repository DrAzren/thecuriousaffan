// Episode 098 sets:
//  - a camel (one hump): long legs that can walk, a curved neck, eyes with
//    long double eyelashes, and a hump that can shrink and turn see-through
//    to show the yellow fat inside;
//  - the Episode 076 zoo with the camel in place of the giraffe;
//  - the desert: dunes, a hot sun, an oasis pool with palms, blowing sand;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glow } from '../../shared/props.js';
import { std, gradientSky } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { buildZoo, A_ZOO, GIR } from '../076-zirafah/worlds.js';

export { A_ZOO };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

export function makeCamel() {
  const root = new THREE.Group();
  const fur = std(0xd8a868, 0.85);
  const dark = std(0x8a6a42, 0.8);
  add(root, new THREE.CapsuleGeometry(0.95, 2.0, 10, 24), fur, [0, 3.0, 0], [0, 0, Math.PI / 2], [1, 1, 0.8]);
  const humpM = new THREE.MeshStandardMaterial({ color: 0xd8a868, roughness: 0.85, transparent: true, opacity: 1 });
  const hump = new THREE.Group();
  hump.position.set(-0.1, 3.75, 0);
  root.add(hump);
  const humpMesh = add(hump, new THREE.SphereGeometry(0.95, 28, 20, 0, Math.PI * 2, 0, Math.PI / 2), humpM, [0, 0, 0], [0, 0, 0], [1.25, 1.15, 0.85]);
  const fat = add(hump, new THREE.SphereGeometry(0.7, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2), std(0xffd85a, 0.4, { emissive: 0xffb820, emissiveIntensity: 0.3 }), [0, 0.02, 0], [0, 0, 0], [1.25, 1.15, 0.85], false);
  fat.visible = false;
  // neck and head
  const neck = new THREE.Group();
  neck.position.set(1.55, 3.3, 0);
  root.add(neck);
  add(neck, new THREE.CapsuleGeometry(0.34, 1.2, 8, 16), fur, [0.45, 0.6, 0], [0, 0, -0.75]);
  const head = new THREE.Group();
  head.position.set(0.95, 1.35, 0);
  neck.add(head);
  add(head, new THREE.CapsuleGeometry(0.32, 0.7, 8, 16), fur, [0.35, 0, 0], [0, 0, Math.PI / 2 - 0.15]);
  add(head, new THREE.SphereGeometry(0.28, 16, 12), std(0xc89a5a, 0.8), [0.85, -0.12, 0], [0, 0, 0], [1, 0.8, 0.9]);
  const lashM = std(0x2a1a10, 0.6);
  for (const s of [-1, 1]) {
    add(head, new THREE.SphereGeometry(0.1, 12, 10), new THREE.MeshBasicMaterial({ color: 0xffffff }), [0.3, 0.15, s * 0.27]);
    add(head, new THREE.SphereGeometry(0.06, 10, 8), new THREE.MeshBasicMaterial({ color: 0x1a1008 }), [0.35, 0.15, s * 0.33]);
    for (let k = 0; k < 2; k++) for (let i = 0; i < 5; i++) add(head, new THREE.BoxGeometry(0.015, 0.14, 0.015), lashM, [0.22 + i * 0.045, 0.27 + k * 0.03, s * (0.33 + k * 0.03)], [s * 0.6, 0, -0.5 + i * 0.25]);
    add(head, new THREE.ConeGeometry(0.08, 0.2, 8), fur, [0.05, 0.36, s * 0.18], [s * 0.4, 0, 0]);
  }
  // legs
  const legs = [];
  for (const [x, z] of [[1.0, 0.42], [1.0, -0.42], [-1.0, 0.42], [-1.0, -0.42]]) {
    const hip = new THREE.Group();
    hip.position.set(x, 2.7, z);
    root.add(hip);
    add(hip, new THREE.CylinderGeometry(0.2, 0.15, 1.4, 10), fur, [0, -0.7, 0]);
    add(hip, new THREE.SphereGeometry(0.17, 10, 8), fur, [0, -1.4, 0]);
    add(hip, new THREE.CylinderGeometry(0.14, 0.12, 1.2, 10), fur, [0, -2.0, 0]);
    add(hip, new THREE.CylinderGeometry(0.2, 0.22, 0.1, 12), dark, [0, -2.62, 0.04]);
    legs.push(hip);
  }
  add(root, new THREE.CylinderGeometry(0.05, 0.03, 0.9, 6), fur, [-1.95, 2.8, 0], [0, 0, -0.4]);
  // walk 0..1 speed; humpK 1 full .. 0.4 small; see 0..1 see-through; drink 0..1 head down
  const set = (t, { walk = 0, humpK = 1, see = 0, drink = 0 } = {}) => {
    legs.forEach((h, i) => (h.rotation.z = walk * 0.35 * Math.sin(t * 5 + (i % 2 ? Math.PI : 0) + (i < 2 ? 0 : Math.PI / 2))));
    hump.scale.set(1, Math.max(0.05, humpK), 1);
    hump.rotation.z = (1 - humpK) * 0.25;
    humpM.opacity = 1 - 0.6 * see;
    humpM.depthWrite = see < 0.1;
    fat.visible = see > 0.02;
    neck.rotation.z = -1.2 * drink;
    head.rotation.z = 0.6 * drink;
    root.position.y = walk * 0.05 * Math.abs(Math.sin(t * 5));
  };
  set(0);
  return { root, set, head, hump };
}

export function buildZoo98() {
  const w = buildZoo();
  w.gir.visible = false;
  w.deer.visible = false;
  const camel = makeCamel();
  camel.root.position.copy(GIR).add(V(0.5, 0, 0));
  camel.root.scale.setScalar(1.25);
  w.scene.add(camel.root);
  return { ...w, camel };
}

export function buildDesert() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x6ab4f0, 0xffe8c0, -0.2, 0.6, 300);
  scene.add(sky);
  scene.fog = new THREE.Fog(0xf8e0b0, 30, 120);
  scene.add(new THREE.HemisphereLight(0xfff4e0, 0xc89a5a, 1.4));
  const sun = new THREE.DirectionalLight(0xfff0c8, 2.6);
  sun.position.set(-6, 14, 8);
  scene.add(sun);
  const disc = glow(0xfff2a0, 14, 0.9);
  disc.position.set(-14, 22, -60);
  scene.add(disc);
  const sand = std(0xe8c27a, 0.95);
  add(scene, new THREE.PlaneGeometry(300, 300), sand, [0, 0, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  const R = rng(98);
  for (let i = 0; i < 12; i++) add(scene, new THREE.SphereGeometry(6 + R() * 8, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), std(0xe0b870, 0.95), [-60 + R() * 120, -1, -20 - R() * 50], [0, R() * 3, 0], [1.6, 0.35, 1], false);
  // oasis
  const oasis = new THREE.Group();
  oasis.position.set(14, 0, 0);
  scene.add(oasis);
  add(oasis, new THREE.CircleGeometry(3.2, 40), std(0x3aa8e0, 0.15, { metalness: 0.2 }), [0, 0.03, 0.4], [-Math.PI / 2, 0, 0], [1, 0.7, 1], false);
  for (const [x, z, h] of [[-3.2, -2.0, 4.5], [3.0, -2.6, 5.2]]) {
    add(oasis, new THREE.CylinderGeometry(0.16, 0.24, h, 8), std(0x9a6a3a, 0.8), [x, h / 2, z], [0, 0, 0.1]);
    for (let k = 0; k < 7; k++) {
      const a = (k / 7) * Math.PI * 2;
      add(oasis, new THREE.SphereGeometry(1.0, 10, 6), std(0x3f9a44, 0.7, { flatShading: true }), [x + Math.cos(a) * 1.0, h + 0.1, z + Math.sin(a) * 1.0], [0, -a, 0.5], [1.3, 0.12, 0.45], false);
    }
  }
  const camel = makeCamel();
  scene.add(camel.root);
  // blowing sand
  const sandM = new THREE.MeshBasicMaterial({ color: 0xf4d898 });
  const grains = Array.from({ length: 70 }, () => {
    const g = add(scene, new THREE.SphereGeometry(0.035, 6, 4), sandM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    g.userData = { y: 3 + R() * 3, z: -1.5 + R() * 3, ph: R() };
    return g;
  });
  const setSand = (t, k, cx = 0) => grains.forEach((g) => {
    g.visible = k > 0;
    const u = (t * 0.7 + g.userData.ph) % 1;
    g.position.set(cx + 6 - u * 10, g.userData.y + 0.3 * Math.sin(t * 3 + g.userData.ph * 9), g.userData.z);
  });
  setSand(0, 0);
  return { scene, sky, camel, oasis, setSand };
}
