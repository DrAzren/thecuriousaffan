// Episode 089 sets:
//  - the Episode 031 living room with Affan and a picture book of a tiger;
//  - the jungle: tall grass, tree trunks, dappled light and shadow, a
//    Malayan tiger (the shared cat rig with a tiger coat), a deer, and a
//    "deer's-eye" tiger whose orange looks green;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng } from '../../shared/core.js';
import { add, glow, makeTree } from '../../shared/props.js';
import { std, gradientSky, canvasTex } from '../../shared/epkit.js';
import { makeCat } from '../../shared/cat.js';
import { RoundedBoxGeometry } from '../005-bulan-ikut-kereta/worlds.js';
import { buildLivingRoom } from '../031-geletek-diri-sendiri/worlds.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const A_STAND = V(0.6, 0, 0.6);
export const TIGER = { name: 'Harimau Malaya', coat: 0xf2841c, dark: 0x1c140e, white: 0xfff4e4, pattern: 'tabby', eye: 0xe8c33a, fur: 0, ears: 0.6, size: 3.0, kink: 0, whiskers: 0 };
export const TIGER_DEER = { ...TIGER, coat: 0x7a9a3a, dark: 0x1e2414, white: 0xd8e0c0, eye: 0xc8d23a };

// stripes drawn on a canvas (a card per tiger)
export function drawStripes(g, x, y, w, h, seed) {
  const R = rng(seed);
  g.save();
  g.fillStyle = '#f2841c';
  g.beginPath();
  g.roundRect(x, y, w, h, 24);
  g.fill();
  g.fillStyle = '#1c140e';
  for (let i = 0; i < 9; i++) {
    const cx = x + 20 + (i / 8) * (w - 40) + (R() - 0.5) * 16;
    const len = h * (0.35 + R() * 0.45);
    const top = R() < 0.5;
    g.beginPath();
    g.moveTo(cx - 10, top ? y : y + h);
    g.quadraticCurveTo(cx + (R() - 0.5) * 50, y + h / 2, cx + (R() - 0.5) * 20, top ? y + len : y + h - len);
    g.quadraticCurveTo(cx + 14, y + h / 2, cx + 12, top ? y : y + h);
    g.fill();
    if (R() < 0.5) {
      const yy = y + h * (0.3 + R() * 0.4);
      g.beginPath();
      g.ellipse(cx + 18, yy, 10, 26, 0.4, 0, Math.PI * 2);
      g.fill();
    }
  }
  g.restore();
}

// ------------------------------------------------------------- living room
export function buildRoom() {
  const w = buildLivingRoom();
  w.kak.root.visible = false;
  const book = new THREE.Group();
  const page = canvasTex(1024, 512, (g, W, H) => {
    g.fillStyle = '#fffaf0';
    g.fillRect(0, 0, W, H);
    g.fillStyle = '#5fae4a';
    g.fillRect(0, H * 0.7, W, H * 0.3);
    // tiger body
    g.fillStyle = '#f2841c';
    g.beginPath();
    g.ellipse(W * 0.55, H * 0.55, 230, 95, 0, 0, Math.PI * 2);
    g.fill();
    g.beginPath();
    g.arc(W * 0.3, H * 0.42, 95, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#fff4e4';
    g.beginPath();
    g.ellipse(W * 0.28, H * 0.5, 55, 40, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#1c140e';
    for (let i = 0; i < 9; i++) {
      const x = W * 0.42 + i * 42;
      g.beginPath();
      g.moveTo(x - 8, H * 0.38);
      g.quadraticCurveTo(x + 14, H * 0.52, x - 2, H * 0.62);
      g.lineTo(x + 8, H * 0.38);
      g.fill();
    }
    g.beginPath();
    g.arc(W * 0.26, H * 0.38, 12, 0, Math.PI * 2);
    g.arc(W * 0.34, H * 0.38, 12, 0, Math.PI * 2);
    g.fill();
    g.font = '800 56px sans-serif';
    g.textAlign = 'center';
    g.fillText('HARIMAU MALAYA', W / 2, H * 0.17);
  });
  add(book, new RoundedBoxGeometry(1.5, 0.06, 0.8, 2, 0.02), std(0xd8403a, 0.6), [0, -0.035, 0]);
  add(book, new THREE.PlaneGeometry(1.44, 0.74), new THREE.MeshStandardMaterial({ map: page, roughness: 0.8 }), [0, 0.001, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  w.scene.add(book);
  return { ...w, book };
}

// ---------------------------------------------------------------- a deer
export function makeDeer() {
  const root = new THREE.Group();
  const fur = std(0x9a6a3e, 0.8);
  const light = std(0xe8d0b0, 0.8);
  add(root, new THREE.CapsuleGeometry(0.45, 1.3, 8, 16), fur, [0, 1.6, 0], [Math.PI / 2, 0, 0]);
  add(root, new THREE.SphereGeometry(0.4, 16, 12), light, [0, 1.45, 0.1], [0, 0, 0], [0.9, 0.7, 1.5]);
  const neck = new THREE.Group();
  neck.position.set(0, 1.85, 0.75);
  root.add(neck);
  add(neck, new THREE.CapsuleGeometry(0.18, 0.7, 6, 12), fur, [0, 0.4, 0.1], [0.4, 0, 0]);
  const head = new THREE.Group();
  head.position.set(0, 0.85, 0.3);
  neck.add(head);
  add(head, new THREE.SphereGeometry(0.25, 16, 12), fur, [0, 0, 0], [0, 0, 0], [0.9, 0.9, 1.3]);
  add(head, new THREE.SphereGeometry(0.13, 12, 8), std(0x3a2a20, 0.5), [0, -0.05, 0.32]);
  for (const s of [-1, 1]) {
    add(head, new THREE.SphereGeometry(0.06, 12, 8), std(0x101010, 0.2), [s * 0.17, 0.06, 0.12]);
    add(head, new THREE.SphereGeometry(0.02, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), [s * 0.2, 0.09, 0.16], [0, 0, 0], [1, 1, 1], false);
    add(head, new THREE.SphereGeometry(0.1, 12, 8), fur, [s * 0.24, 0.2, -0.08], [0, 0, s * 0.6], [0.6, 1.4, 0.4]);
    const c = new THREE.CatmullRomCurve3([V(s * 0.08, 0.2, -0.05), V(s * 0.18, 0.55, -0.1), V(s * 0.12, 0.85, 0.02)]);
    add(head, new THREE.TubeGeometry(c, 10, 0.035, 6), std(0xd8c8a8, 0.6), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    const c2 = new THREE.CatmullRomCurve3([V(s * 0.16, 0.5, -0.09), V(s * 0.32, 0.65, -0.05)]);
    add(head, new THREE.TubeGeometry(c2, 6, 0.03, 6), std(0xd8c8a8, 0.6), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  }
  for (const [x, z] of [[-0.25, 0.6], [0.25, 0.6], [-0.25, -0.6], [0.25, -0.6]]) {
    add(root, new THREE.CylinderGeometry(0.07, 0.06, 1.3, 8), fur, [x, 0.65, z]);
    add(root, new THREE.CylinderGeometry(0.07, 0.08, 0.1, 8), std(0x2a2018, 0.5), [x, 0.05, z]);
  }
  add(root, new THREE.SphereGeometry(0.12, 10, 8), light, [0, 1.75, -0.95]);
  return { root, head, neck };
}

// ---------------------------------------------------------------- the jungle
export const T_AT = V(0, 0, 0);
export function buildJungle() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0xbfe8b0, 0xf4ffe0, -0.2, 0.6, 300);
  scene.add(sky);
  scene.fog = new THREE.Fog(0xcfe8c0, 18, 60);
  scene.add(new THREE.HemisphereLight(0xfff8e0, 0x4a6a3a, 1.2));
  const sun = new THREE.DirectionalLight(0xfff0c8, 2.2);
  sun.position.set(6, 14, 8);
  scene.add(sun);
  const R = rng(89);
  add(scene, new THREE.PlaneGeometry(200, 200), std(0x7a8a4a, 0.95), [0, 0, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  // trees: tall trunks
  for (let i = 0; i < 26; i++) {
    const x = (R() - 0.5) * 40, z = -4 - R() * 26;
    const tr = makeTree(R, { scale: 2.4 + R() * 1.4, leaf: [0x2f6e3a, 0x3c7a42, 0x24603a] });
    tr.position.set(x, 0, z);
    scene.add(tr);
  }
  for (let i = 0; i < 10; i++) add(scene, new THREE.CylinderGeometry(0.25, 0.35, 14, 10), std(0x5a4030, 0.9), [(R() - 0.5) * 22, 7, -2 - R() * 8]);
  // dappled light: soft light shafts and shadow stripes on the ground
  const shaftM = new THREE.MeshBasicMaterial({ color: 0xfff8d0, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  for (let i = 0; i < 10; i++) add(scene, new THREE.PlaneGeometry(0.8 + R() * 1.2, 20), shaftM, [(R() - 0.5) * 16, 9, -1 - R() * 6], [0, 0, 0.25 + (R() - 0.5) * 0.2], [1, 1, 1], false);
  const shadowM = new THREE.MeshBasicMaterial({ color: 0x1a2a10, transparent: true, opacity: 0.28, depthWrite: false });
  for (let i = 0; i < 12; i++) add(scene, new THREE.PlaneGeometry(0.5 + R() * 0.9, 30), shadowM, [(R() - 0.5) * 18, 0.02, 2 - R() * 10], [-Math.PI / 2, 0, 0.5 + (R() - 0.5) * 0.3], [1, 1, 1], false);
  // tall grass blades
  const bladeGeo = new THREE.ConeGeometry(0.06, 1, 4);
  bladeGeo.translate(0, 0.5, 0);
  const cols = [0x6a9a3a, 0x8aaa4a, 0x4a7a2a, 0xaab05a];
  cols.forEach((c, ci) => {
    const n = 420;
    const im = new THREE.InstancedMesh(bladeGeo, std(c, 0.8), n);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    for (let i = 0; i < n; i++) {
      const x = (R() - 0.5) * 22, z = 4 - R() * 14;
      const h = 1.6 + R() * 1.8;
      e.set((R() - 0.5) * 0.35, R() * 6, (R() - 0.5) * 0.35);
      q.setFromEuler(e);
      m4.compose(V(x, 0, z), q, V(1, h, 1));
      im.setMatrixAt(i, m4);
    }
    scene.add(im);
  });
  const tiger = makeCat(TIGER, { seed: 89 });
  scene.add(tiger.root);
  const tigerG = makeCat(TIGER_DEER, { seed: 89 });
  tigerG.root.visible = false;
  scene.add(tigerG.root);
  const deer = makeDeer();
  deer.root.visible = false;
  scene.add(deer.root);
  return { scene, sky, tiger, tigerG, deer };
}
