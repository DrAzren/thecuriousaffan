// Episode 102 sets:
//  - a porcupine: round dark-brown body, a small face with a blunt nose,
//    short legs, and long black-and-white quills that lie flat or stand up
//    and rattle; a few loose quills can come off;
//  - the forest: tall trees, ferns, fallen logs and dappled light, with Affan
//    on the path and the porcupine by a log;
//  - the hair stage: one soft wavy hair turning into a hard, sharp quill;
//  - a wild cat (the shared cat rig) for the enemy;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, makeTree } from '../../shared/props.js';
import { std, gradientSky, makeStage } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { makeAffan } from '../../shared/affan.js';
import { makeCat } from '../../shared/cat.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const A_FR = V(0.8, 0, 2.2);
export const PORC = V(-1.4, 0, 1.2);
const WILDCAT = { name: 'Kucing Hutan', coat: 0xc89a5a, dark: 0x4a3020, white: 0xf4e8d4, pattern: 'tabby', eye: 0xd8c040, fur: 0, ears: 0.8, size: 1.25, kink: 0 };

// porcupine facing +x, about 1.6 long
export function makePorcupine({ soft = false } = {}) {
  const root = new THREE.Group();
  const fur = std(0x4a3426, 0.9);
  add(root, new THREE.SphereGeometry(0.55, 28, 20), fur, [0, 0.55, 0], [0, 0, 0], [1.3, 0.85, 0.95]);
  const head = new THREE.Group();
  head.position.set(0.68, 0.48, 0);
  root.add(head);
  add(head, new THREE.SphereGeometry(0.28, 20, 16), std(0x5a4232, 0.85), [0, 0, 0], [0, 0, 0], [1.2, 0.95, 0.95]);
  add(head, new THREE.SphereGeometry(0.1, 12, 10), std(0x2a1a14, 0.4), [0.33, -0.02, 0]);
  for (const s of [-1, 1]) {
    add(head, new THREE.SphereGeometry(0.06, 12, 10), new THREE.MeshBasicMaterial({ color: 0x0a0a0a }), [0.2, 0.09, s * 0.16]);
    add(head, new THREE.SphereGeometry(0.02, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), [0.24, 0.11, s * 0.19]);
    add(head, new THREE.SphereGeometry(0.07, 10, 8), fur, [-0.05, 0.2, s * 0.2], [0, 0, 0], [0.6, 1, 1]);
  }
  for (const [x, z] of [[0.35, 0.3], [0.35, -0.3], [-0.35, 0.32], [-0.35, -0.32]]) add(root, new THREE.CylinderGeometry(0.09, 0.08, 0.3, 8), std(0x2a1a14, 0.8), [x, 0.15, z]);
  // quills: each on a pivot at the skin; flat = lying back along the body
  const R = rng(soft ? 1021 : 102);
  const quills = [];
  const shaftM = std(soft ? 0xf4ece0 : 0xf2ead8, 0.5);
  const tipM = std(0x1a1410, 0.5);
  const bandM = std(0x1a1410, 0.6);
  for (let i = 0; i < 150; i++) {
    const u = R() * 2 - 1, a = R() * Math.PI * 2;
    const r = Math.sqrt(1 - u * u);
    const n = V(r * Math.cos(a), Math.abs(u) * 0.9 + 0.1, r * Math.sin(a)).normalize();
    if (n.x > 0.45 || n.y < 0.15) continue;
    const piv = new THREE.Group();
    piv.position.set(n.x * 0.55 * 1.3, 0.55 + n.y * 0.55 * 0.85, n.z * 0.55 * 0.95);
    root.add(piv);
    const len = 0.5 + R() * 0.45;
    const q = new THREE.Group();
    piv.add(q);
    add(q, new THREE.CylinderGeometry(0.012, 0.022, len * 0.75, 6), shaftM, [0, len * 0.375, 0], [0, 0, 0], [1, 1, 1], false);
    add(q, new THREE.CylinderGeometry(0.023, 0.023, len * 0.08, 6), bandM, [0, len * 0.45, 0], [0, 0, 0], [1, 1, 1], false);
    add(q, new THREE.ConeGeometry(0.013, len * 0.25, 6), tipM, [0, len * 0.875, 0], [0, 0, 0], [1, 1, 1], false);
    const flat = V(-1, 0.25 + 0.15 * n.y, n.z * 0.6).normalize();
    quills.push({ piv, q, n, flat, ph: R() * 6, len });
  }
  const cHard = new THREE.Color(0xf2ead8), cSoft = new THREE.Color(0xf6c8b8), cTip = new THREE.Color(0x1a1410);
  const qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), up = V(0, 1, 0);
  // raise 0..1, rattle 0..1, soft 0..1 (quills droop and go pale), walk 0..1
  const set = (t, { raise = 0, rattle = 0, softK = 0, walk = 0 } = {}) => {
    quills.forEach((Q) => {
      qa.setFromUnitVectors(up, Q.flat);
      qb.setFromUnitVectors(up, Q.n);
      Q.piv.quaternion.slerpQuaternions(qa, qb, raise * (1 - 0.6 * softK));
      Q.q.rotation.set(rattle * 0.12 * Math.sin(t * 40 + Q.ph), 0, softK * 0.5 * Math.sin(t * 2 + Q.ph) + rattle * 0.12 * Math.cos(t * 37 + Q.ph));
      Q.q.scale.set(1, 1 - 0.5 * softK, 1);
    });
    shaftM.color.copy(cHard).lerp(cSoft, softK);
    tipM.color.copy(cTip).lerp(cSoft, softK);
    root.position.y = walk * 0.04 * Math.abs(Math.sin(t * 8));
    head.rotation.z = 0.08 * Math.sin(t * 3) * (1 - raise);
  };
  set(0);
  return { root, head, set, quills };
}

// a few loose quills that fly from the porcupine and stick in the enemy
function makeLoose(scene, n = 6) {
  const shaftM = std(0xf2ead8, 0.5), tipM = std(0x1a1410, 0.5);
  return Array.from({ length: n }, () => {
    const g = new THREE.Group();
    add(g, new THREE.CylinderGeometry(0.012, 0.022, 0.6, 6), shaftM, [0, 0, 0], [0, 0, Math.PI / 2], [1, 1, 1], false);
    add(g, new THREE.ConeGeometry(0.013, 0.2, 6), tipM, [0.4, 0, 0], [0, 0, -Math.PI / 2], [1, 1, 1], false);
    g.visible = false;
    scene.add(g);
    return g;
  });
}

export function buildForest() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x9ad8a0, 0xf0ffe0, -0.2, 0.6, 300);
  scene.add(sky);
  scene.fog = new THREE.Fog(0xc8e8c0, 16, 55);
  scene.add(new THREE.HemisphereLight(0xfff8e0, 0x3a5a2a, 1.3));
  const sun = new THREE.DirectionalLight(0xfff0c8, 2.0);
  sun.position.set(5, 14, 9);
  scene.add(sun);
  const R = rng(1020);
  add(scene, new THREE.PlaneGeometry(200, 200), std(0x6a8a3a, 0.95), [0, 0, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  add(scene, new THREE.PlaneGeometry(2.4, 40), std(0xa08a5a, 0.95), [1.0, 0.01, 0], [-Math.PI / 2, 0, 0.15], [1, 1, 1], false);
  for (let i = 0; i < 24; i++) {
    const x = (R() - 0.5) * 36, z = -3 - R() * 22;
    const tr = makeTree(R, { scale: 2.2 + R() * 1.2, leaf: [0x2f6e3a, 0x3c7a42, 0x24603a] });
    tr.position.set(x, 0, z);
    scene.add(tr);
  }
  for (let i = 0; i < 8; i++) add(scene, new THREE.CylinderGeometry(0.3, 0.4, 14, 10), std(0x5a4030, 0.9), [(R() < 0.5 ? -1 : 1) * (3.5 + R() * 6), 7, -1.5 - R() * 6]);
  const fern = std(0x3f8a3a, 0.7, { side: THREE.DoubleSide });
  for (let i = 0; i < 18; i++) {
    const g = new THREE.Group();
    g.position.set((R() < 0.5 ? -1 : 1) * (2.6 + R() * 5), 0, -0.5 - R() * 4);
    for (let k = 0; k < 6; k++) add(g, new THREE.PlaneGeometry(0.25, 1.1), fern, [0, 0.4, 0], [0.6, (k / 6) * Math.PI * 2, 0], [1, 1, 1], false);
    scene.add(g);
  }
  // fallen log behind the porcupine
  add(scene, new THREE.CylinderGeometry(0.35, 0.4, 3.2, 14), std(0x6a4a30, 0.9), [PORC.x - 0.6, 0.35, PORC.z - 1.3], [0, 0.3, Math.PI / 2]);
  add(scene, new THREE.CircleGeometry(0.33, 16), std(0xc8a070, 0.8), [PORC.x + 1.0, 0.35, PORC.z - 1.8], [0, Math.PI / 2 + 0.3, 0], [1, 1, 1], false);
  const shadowM = new THREE.MeshBasicMaterial({ color: 0x1a2a10, transparent: true, opacity: 0.22, depthWrite: false });
  for (let i = 0; i < 10; i++) add(scene, new THREE.CircleGeometry(0.6 + R() * 0.9, 16), shadowM, [(R() - 0.5) * 12, 0.02, 3 - R() * 8], [-Math.PI / 2, 0, 0], [1.4, 1, 1], false);
  const aff = makeAffan();
  scene.add(aff.root);
  const porc = makePorcupine();
  porc.root.position.copy(PORC);
  porc.root.scale.setScalar(0.8);
  scene.add(porc.root);
  const baby = makePorcupine({ soft: true });
  baby.root.visible = false;
  scene.add(baby.root);
  const cat = makeCat(WILDCAT, { seed: 102 });
  cat.root.visible = false;
  scene.add(cat.root);
  const loose = makeLoose(scene);
  return { scene, sky, aff, porc, baby, cat, loose };
}

// one hair turning into a quill
export function buildHair() {
  const st = makeStage({ top: 0xfff0d8, bot: 0xf0c890, floor: null });
  st.scene.background = new THREE.Color(0xf6e2c0);
  const g = new THREE.Group();
  st.scene.add(g);
  const N = 22;
  const segM = std(0x6a4a32, 0.6);
  const segs = Array.from({ length: N }, () => add(g, new THREE.CylinderGeometry(1, 1, 1, 10), segM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false));
  const tip = add(g, new THREE.ConeGeometry(1, 1, 12), std(0x1a1410, 0.4), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  const band = add(g, new THREE.CylinderGeometry(1, 1, 1, 12), std(0x1a1410, 0.6), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  const col = new THREE.Color(), c0 = new THREE.Color(0x6a4a32), c1 = new THREE.Color(0xf2ead8);
  // k 0 = soft wavy hair, 1 = hard sharp quill
  const set = (t, k) => {
    const L = 4.2, wave = (1 - k) * 0.35;
    const pts = [];
    for (let i = 0; i <= N; i++) {
      const s = i / N;
      pts.push(V(wave * Math.sin(s * 9 + t * 2.5) * s, -2.0 + s * L, wave * 0.5 * Math.cos(s * 7 + t * 2)));
    }
    const r = 0.03 + 0.11 * k;
    segs.forEach((m, i) => {
      const a = pts[i], b = pts[i + 1];
      m.position.copy(a).add(b).multiplyScalar(0.5);
      m.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize());
      const taper = 1 - 0.4 * (i / N);
      m.scale.set(r * taper, a.distanceTo(b) * 1.02, r * taper);
    });
    col.copy(c0).lerp(c1, k);
    segM.color.copy(col);
    tip.visible = band.visible = k > 0.05;
    tip.position.copy(pts[N]).add(V(0, 0.35 * k, 0));
    tip.scale.set(r * 0.6, 0.7 * k + 0.01, r * 0.6);
    band.position.copy(pts[Math.round(N * 0.6)]);
    band.scale.set(r * 1.02, 0.35, r * 1.02);
  };
  set(0, 0);
  return { ...st, set, hair: g };
}
