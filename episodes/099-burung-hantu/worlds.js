// Episode 099 sets:
//  - an owl: round body, a pale face disc, big forward-facing eyes that do not
//    move, ear tufts, a hooked beak, folded or flapping wings; the head can
//    turn far round on its own;
//  - the Episode 086 riverside at night with the owl on a branch near Affan
//    (the fireflies kept dim);
//  - the neck stage: owl neck bones (14) next to ours (7), the owl column
//    twisting bone by bone;
//  - the night sky: a big moon for the silent flight;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glow, glowTex } from '../../shared/props.js';
import { std, makeStage, gradientSky } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { buildRiver, A_RV } from '../086-kelip-kelip/worlds.js';

export { A_RV };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

export function makeOwl() {
  const root = new THREE.Group();
  const fur = std(0x9a6a42, 0.9);
  const light = std(0xf2dcb0, 0.8);
  add(root, new THREE.SphereGeometry(0.7, 28, 20), fur, [0, 0.8, 0], [0, 0, 0], [1, 1.2, 0.95]);
  add(root, new THREE.SphereGeometry(0.5, 24, 16), light, [0, 0.7, 0.32], [0, 0, 0], [1, 1.2, 0.6]);
  for (let i = 0; i < 6; i++) add(root, new THREE.ConeGeometry(0.05, 0.12, 6), fur, [-0.25 + (i % 3) * 0.25, 0.55 + Math.floor(i / 3) * 0.25, 0.6], [Math.PI, 0, 0], [1, 1, 0.5], false);
  const head = new THREE.Group();
  head.position.set(0, 1.75, 0);
  root.add(head);
  add(head, new THREE.SphereGeometry(0.62, 28, 20), fur, [0, 0, 0], [0, 0, 0], [1.1, 0.95, 1]);
  add(head, new THREE.SphereGeometry(0.52, 28, 20), light, [0, -0.02, 0.22], [0, 0, 0], [1.15, 1, 0.7]);
  for (const s of [-1, 1]) {
    add(head, new THREE.SphereGeometry(0.2, 20, 16), std(0xffc830, 0.3, { emissive: 0xffa800, emissiveIntensity: 0.25 }), [s * 0.24, 0.06, 0.52]);
    add(head, new THREE.SphereGeometry(0.11, 16, 12), new THREE.MeshBasicMaterial({ color: 0x111111 }), [s * 0.24, 0.06, 0.66]);
    add(head, new THREE.SphereGeometry(0.035, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), [s * 0.21, 0.1, 0.76]);
    add(head, new THREE.ConeGeometry(0.11, 0.38, 8), fur, [s * 0.4, 0.58, 0], [0, 0, -s * 0.35]);
  }
  add(head, new THREE.ConeGeometry(0.07, 0.2, 8), std(0x5a4a3a, 0.5), [0, -0.12, 0.62], [Math.PI / 2 + 0.3, 0, 0]);
  const wings = [-1, 1].map((s) => {
    const piv = new THREE.Group();
    piv.position.set(s * 0.6, 1.1, -0.05);
    root.add(piv);
    add(piv, new THREE.SphereGeometry(0.5, 20, 14), fur, [s * 0.05, -0.35, 0], [0, 0, 0], [0.35, 1.1, 0.8]);
    return { piv, s };
  });
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) add(root, new THREE.CylinderGeometry(0.03, 0.02, 0.2, 6), std(0x5a4a3a, 0.6), [s * 0.2 + (k - 1) * 0.06, 0.0, 0.3], [0.6, 0, 0], [1, 1, 1], false);
  // turn: head yaw (radians); flap 0..1; spread 0..1 (wings open)
  const set = (t, { turn = 0, flap = 0, spread = 0 } = {}) => {
    head.rotation.y = turn;
    wings.forEach(({ piv, s }) => {
      piv.rotation.z = s * (spread * (1.2 + 0.6 * Math.sin(t * 8)) * (flap > 0 ? 1 : 0.8));
    });
  };
  set(0);
  return { root, head, set };
}

export const BRANCH = V(-1.2, 3.1, 0.8);
export function buildRiver99() {
  const w = buildRiver();
  const bark = std(0x5a3a28, 0.9);
  add(w.scene, new THREE.CylinderGeometry(0.14, 0.18, 4.5, 8), bark, [BRANCH.x + 0.4, BRANCH.y - 0.1, BRANCH.z], [0, 0, Math.PI / 2 - 0.15]);
  add(w.scene, new THREE.CylinderGeometry(0.3, 0.4, 7, 10), bark, [BRANCH.x - 1.8, 3.2, BRANCH.z - 0.2]);
  const owl = makeOwl();
  owl.root.scale.setScalar(0.55);
  owl.root.position.copy(BRANCH).add(V(0, 0.05, 0));
  w.scene.add(owl.root);
  return { ...w, owl };
}

export function buildNeck() {
  const st = makeStage({ top: 0x1a2350, bot: 0x3a4a80, floor: null });
  st.scene.background = new THREE.Color(0x1a2350);
  const boneM = std(0xfff4dc, 0.5);
  const owlBones = [], ourBones = [];
  for (let i = 0; i < 14; i++) {
    const b = new THREE.Group();
    b.position.set(-1.6, 0.6 + i * 0.36, 0);
    st.scene.add(b);
    add(b, new THREE.CylinderGeometry(0.42, 0.42, 0.22, 20), boneM, [0, 0, 0]);
    add(b, new THREE.BoxGeometry(0.16, 0.2, 0.5), boneM, [0, 0, -0.45]);
    owlBones.push(b);
  }
  for (let i = 0; i < 7; i++) {
    const b = new THREE.Group();
    b.position.set(1.6, 0.6 + i * 0.72, 0);
    st.scene.add(b);
    add(b, new THREE.CylinderGeometry(0.42, 0.42, 0.42, 20), boneM, [0, 0, 0]);
    add(b, new THREE.BoxGeometry(0.16, 0.36, 0.5), boneM, [0, 0, -0.45]);
    ourBones.push(b);
  }
  const owl = makeOwl();
  owl.root.scale.setScalar(0.55);
  owl.root.position.set(-1.6, 5.6, 0);
  st.scene.add(owl.root);
  // twist 0..1 spreads a turn of `amount` radians up the owl column
  const set = (t, { show = 1, twist = 0, amount = Math.PI * 1.2 } = {}) => {
    owlBones.forEach((b, i) => {
      b.visible = show * 14 > i;
      b.rotation.y = twist * amount * (i / 13);
    });
    ourBones.forEach((b, i) => (b.visible = show * 7 > i));
    owl.set(t, { turn: twist * amount });
  };
  set(0);
  return { ...st, set, owl };
}

export function buildNight() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x050820, 0x1a2a5a, -0.2, 0.6, 300);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0x8aa0ff, 0x101830, 0.9));
  const moonL = new THREE.DirectionalLight(0xd8e0ff, 1.4);
  moonL.position.set(4, 8, 10);
  scene.add(moonL);
  const R = rng(99);
  const starM = new THREE.SpriteMaterial({ map: glowTex, color: 0xffffff, transparent: true, opacity: 0.8, depthWrite: false });
  for (let i = 0; i < 90; i++) {
    const s = new THREE.Sprite(starM);
    s.position.set((R() - 0.5) * 60, -5 + R() * 40, -30);
    s.scale.setScalar(0.3 + R() * 0.4);
    scene.add(s);
  }
  const moon = add(scene, new THREE.CircleGeometry(4.2, 48), new THREE.MeshBasicMaterial({ color: 0xfff6d8 }), [0, 5, -20], [0, 0, 0], [1, 1, 1], false);
  const halo = glow(0xfff2c0, 16, 0.5);
  halo.position.set(0, 5, -20.5);
  scene.add(halo);
  for (let i = 0; i < 6; i++) add(scene, new THREE.ConeGeometry(1.2 + R(), 5 + R() * 3, 7), std(0x0a1a14, 0.9), [-12 + i * 5, 0, -12 - R() * 4]);
  const owl = makeOwl();
  scene.add(owl.root);
  return { scene, sky, owl, moon };
}
