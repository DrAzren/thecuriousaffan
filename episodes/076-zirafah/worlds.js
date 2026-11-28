// Episode 076 sets:
//  - the zoo: grass, a wooden fence, flat-topped acacia trees, a tall giraffe
//    (patterned coat, ossicones, a long purple tongue), a little deer that
//    cannot reach the high leaves, a "JANGAN BERI MAKAN HAIWAN" sign, Affan;
//  - an X-ray mode for the giraffe: see-through body with its seven long neck
//    bones;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng, lerp } from '../../shared/core.js';
import { makeAffan } from '../../shared/affan.js';
import { add, glow } from '../../shared/props.js';
import { std, gradientSky, canvasTex, taper } from '../../shared/epkit.js';
import { RoundedBoxGeometry } from '../005-bulan-ikut-kereta/worlds.js';

export const A_ZOO = new THREE.Vector3(3.2, 0, 6.0);
export const GIR = new THREE.Vector3(-1.5, 0, -1.0);
export const TREE = new THREE.Vector3(6.9, 0, -2.8);

const patchTex = () => canvasTex(512, 512, (g, w, h) => {
  g.fillStyle = '#f6e2b0';
  g.fillRect(0, 0, w, h);
  const R = rng(76);
  for (let y = 0; y < 9; y++) for (let x = 0; x < 9; x++) {
    const cx = x * 58 + (y % 2) * 29 + (R() - 0.5) * 14, cy = y * 58 + (R() - 0.5) * 14;
    g.fillStyle = ['#b8682a', '#a85a22', '#c47434'][Math.floor(R() * 3)];
    g.beginPath();
    const n = 6;
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2 + R() * 0.3, r = 20 + R() * 7;
      if (k === 0) g.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      else g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    }
    g.closePath();
    g.fill();
  }
});

// ---------------------------------------------------------------- giraffe
// faces +x; feet at y 0; about 15 units tall to the ossicones.
export const NECK_A = new THREE.Vector3(2.0, 8.0, 0), NECK_B = new THREE.Vector3(4.2, 13.6, 0);
export function makeGiraffe() {
  const g = new THREE.Group();
  const tex = patchTex();
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  const coat = std(0xffffff, 0.75, { map: tex, transparent: true, opacity: 1 });
  const coatN = coat.clone();
  coatN.map = tex.clone();
  coatN.map.repeat.set(1.5, 1.5);
  coatN.map.needsUpdate = true;
  const hoof = std(0x3a2a20, 0.6);
  const mats = [coat, coatN];
  add(g, new THREE.SphereGeometry(1, 40, 28), coat, [0, 7.0, 0], [0, 0, -0.12], [2.7, 1.45, 1.25]);
  const legs = [];
  for (const [x, z] of [[1.7, 0.6], [1.7, -0.6], [-1.8, 0.6], [-1.8, -0.6]]) {
    const leg = new THREE.Group();
    leg.position.set(x, 6.4, z);
    g.add(leg);
    add(leg, new THREE.CylinderGeometry(0.26, 0.2, 6.2, 14), coat, [0, -3.1, 0]);
    add(leg, new THREE.CylinderGeometry(0.24, 0.26, 0.35, 12), hoof, [0, -6.25, 0]);
    legs.push(leg);
  }
  const neckCurve = new THREE.CatmullRomCurve3([NECK_A, new THREE.Vector3(2.8, 10.0, 0), new THREE.Vector3(3.6, 12.0, 0), NECK_B]);
  const neck = new THREE.Group();
  g.add(neck);
  taper(neck, neckCurve, 0.95, 0.5, coatN, 26);
  // mane
  for (let i = 0; i < 14; i++) {
    const p = neckCurve.getPoint(0.05 + i * 0.065);
    add(neck, new THREE.BoxGeometry(0.18, 0.45, 0.12), std(0x8a4a1a, 0.8), [p.x - 0.55 + i * 0.01, p.y + 0.2, 0], [0, 0, 0.55]);
  }
  const head = new THREE.Group();
  head.position.set(4.6, 14.2, 0);
  g.add(head);
  add(head, new THREE.SphereGeometry(0.62, 28, 20), coatN, [0, 0, 0], [1.0, 0.85, 0.8]);
  add(head, new THREE.CapsuleGeometry(0.38, 0.9, 8, 16), coatN, [0.75, -0.25, 0], [0, 0, Math.PI / 2 + 0.35]);
  add(head, new THREE.SphereGeometry(0.36, 20, 14), std(0xd8b48a, 0.7), [1.25, -0.42, 0], [0, 0, 0], [1, 0.8, 1]);
  for (const s of [-1, 1]) {
    add(head, new THREE.CylinderGeometry(0.07, 0.09, 0.6, 10), std(0xb8682a, 0.7), [-0.15, 0.75, s * 0.22], [s * 0.15, 0, 0.15]);
    add(head, new THREE.SphereGeometry(0.13, 12, 10), std(0x3a2416, 0.7), [-0.2, 1.08, s * 0.26]);
    add(head, new THREE.SphereGeometry(0.3, 14, 10), coatN, [-0.35, 0.35, s * 0.55], [0, 0, 0.4], [1.2, 0.5, 0.35]);
    add(head, new THREE.SphereGeometry(0.13, 14, 10), std(0x141418, 0.2), [0.35, 0.15, s * 0.42]);
    add(head, new THREE.SphereGeometry(0.04, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), [0.4, 0.2, s * 0.53], [0, 0, 0], [1, 1, 1], false);
  }
  // the long purple tongue (extends forward)
  const tongue = new THREE.Group();
  tongue.position.set(1.4, -0.62, 0);
  head.add(tongue);
  const tm = add(tongue, new THREE.CapsuleGeometry(0.12, 1, 8, 12), std(0x4a2a6a, 0.4, { emissive: 0x200a30, emissiveIntensity: 0.3 }), [0.5, 0, 0], [0, 0, Math.PI / 2]);
  // tail
  add(g, new THREE.CylinderGeometry(0.06, 0.04, 2.2, 8), coat, [-2.75, 6.4, 0], [0, 0, -0.25]);
  add(g, new THREE.SphereGeometry(0.18, 10, 8), std(0x3a2416, 0.8), [-3.05, 5.3, 0], [0, 0, 0], [1, 1.8, 1]);
  // X-ray: seven long neck bones
  const bones = [];
  const boneM = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
  for (let i = 0; i < 7; i++) {
    const a = neckCurve.getPoint(i / 7 + 0.01), b = neckCurve.getPoint((i + 1) / 7 - 0.01);
    const d = b.clone().sub(a);
    const m = add(g, new THREE.CapsuleGeometry(0.3, d.length() - 0.5, 6, 12), boneM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.position.copy(a).add(b).multiplyScalar(0.5);
    m.position.z = 0.0;
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    m.visible = false;
    m.renderOrder = 5;
    bones.push(m);
  }
  g.userData = { head, neck, legs, tongue, tm, bones, mats, neckCurve };
  // tongue length (units); xray 0..1
  g.userData.set = (t, { tongue: L = 0, xray = 0, chew = 0 } = {}) => {
    tongue.visible = L > 0.05;
    tm.scale.set(1, Math.max(0.05, L), 1);
    tm.position.x = (L * 1.0 + 0.24) / 2;
    tongue.rotation.z = -0.25 + 0.15 * Math.sin(t * 3);
    mats.forEach((m) => {
      m.opacity = 1 - 0.82 * xray;
      m.depthWrite = xray < 0.5;
    });
    bones.forEach((b) => (b.visible = xray > 0.5));
    head.rotation.z = 0.05 * Math.sin(t * 1.3) + 0.08 * chew * Math.sin(t * 9);
  };
  return g;
}

// a little deer (kijang) that cannot reach the high leaves
function makeDeer() {
  const g = new THREE.Group();
  const fur = std(0xb87a44, 0.8);
  add(g, new THREE.SphereGeometry(1, 24, 16), fur, [0, 1.6, 0], [0, 0, 0], [1.1, 0.55, 0.5]);
  for (const [x, z] of [[0.75, 0.25], [0.75, -0.25], [-0.75, 0.25], [-0.75, -0.25]]) add(g, new THREE.CylinderGeometry(0.08, 0.06, 1.3, 8), fur, [x, 0.65, z]);
  add(g, new THREE.CylinderGeometry(0.18, 0.24, 0.9, 10), fur, [1.0, 2.15, 0], [0, 0, -0.5]);
  const h = new THREE.Group();
  h.position.set(1.3, 2.6, 0);
  g.add(h);
  add(h, new THREE.SphereGeometry(0.3, 16, 12), fur, [0, 0, 0], [1.3, 0.9, 0.9]);
  for (const s of [-1, 1]) {
    add(h, new THREE.SphereGeometry(0.06, 8, 6), std(0x141418, 0.2), [0.2, 0.08, s * 0.22]);
    add(h, new THREE.SphereGeometry(0.18, 10, 8), fur, [-0.15, 0.25, s * 0.25], [0, 0, 0.5], [1.2, 0.5, 0.3]);
  }
  add(h, new THREE.SphereGeometry(0.08, 8, 6), std(0x2a1a10, 0.4), [0.42, -0.02, 0]);
  return g;
}

function makeAcacia(R) {
  const g = new THREE.Group();
  const bark = std(0x6b4a32, 0.8);
  const trunk = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.3, 5, 0), new THREE.Vector3(-0.2, 10, 0), new THREE.Vector3(0.2, 13.2, 0)]);
  add(g, new THREE.TubeGeometry(trunk, 30, 0.45, 10, false), bark, [0, 0, 0]);
  for (const s of [-1, 1]) add(g, new THREE.CylinderGeometry(0.15, 0.25, 4, 8), bark, [s * 1.4, 12.2, 0], [0, 0, -s * 0.9]);
  const leaves = [];
  const lm = [std(0x4f9a3a, 0.8), std(0x5fae44, 0.8), std(0x3f8a32, 0.8)];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const r = 1.2 + R() * 2.4;
    leaves.push(add(g, new THREE.SphereGeometry(1.1 + R() * 0.5, 14, 10), lm[i % 3], [Math.cos(a) * r, 13.4 + R() * 0.6, Math.sin(a) * r * 0.7], [0, 0, 0], [1.4, 0.45, 1.1]));
  }
  return { g, leaves };
}

export function buildZoo() {
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xcfe8ff, 40, 120);
  const sky = gradientSky(0x5fb0f0, 0xe8f4ff, -0.2, 0.6, 300);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xfff6e0, 0x7a9a5a, 1.4));
  const key = new THREE.DirectionalLight(0xfff0d8, 2.4);
  key.position.set(-8, 18, 12);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -16, right: 16, top: 20, bottom: -4, far: 60 });
  key.shadow.bias = -0.0004;
  scene.add(key);
  add(scene, new THREE.PlaneGeometry(300, 300), std(0x8fc46a, 0.95), [0, 0, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false).receiveShadow = true;
  add(scene, new THREE.CircleGeometry(9, 48), std(0xd8c08a, 0.95), [0, 0.01, -1], [-Math.PI / 2, 0, 0], [1.4, 1, 1], false).receiveShadow = true;
  const R = rng(760);
  // distant hills and bushes
  for (const [x, z, r] of [[-30, -60, 22], [10, -70, 28], [40, -55, 18]]) add(scene, new THREE.SphereGeometry(r, 32, 16), std(0x7ab85a, 0.9), [x, -r * 0.6, z], [0, 0, 0], [1.5, 1, 1], false);
  for (let i = 0; i < 14; i++) add(scene, new THREE.SphereGeometry(0.8 + R() * 0.8, 14, 10), std(0x4f9a3a, 0.85), [-14 + R() * 28, 0.5, -10 - R() * 8], [0, 0, 0], [1.3, 0.8, 1]);
  // acacia trees
  const tree = makeAcacia(R);
  tree.g.position.copy(TREE);
  scene.add(tree.g);
  const t2 = makeAcacia(R);
  t2.g.position.set(-9, 0, -7);
  t2.g.scale.setScalar(0.8);
  scene.add(t2.g);
  // wooden fence in front
  const wood = std(0xa8703e, 0.7);
  for (let i = 0; i < 13; i++) add(scene, new THREE.CylinderGeometry(0.12, 0.12, 2.0, 8), wood, [-7 + i * 1.3, 1.0, 4.6]);
  for (const y of [0.8, 1.6]) add(scene, new RoundedBoxGeometry(16, 0.14, 0.12, 2, 0.04), wood, [0.8, y, 4.6]);
  // a sign
  const sign = new THREE.Group();
  sign.position.set(0.6, 0, 5.2);
  scene.add(sign);
  add(sign, new THREE.CylinderGeometry(0.1, 0.1, 3.2, 8), wood, [0, 1.6, 0]);
  const st = canvasTex(512, 256, (g, w, h) => {
    g.fillStyle = '#ffffff';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = '#e8384a';
    g.lineWidth = 16;
    g.strokeRect(8, 8, w - 16, h - 16);
    g.fillStyle = '#17256b';
    g.font = '800 56px "Baloo 2", sans-serif';
    g.textAlign = 'center';
    g.fillText('JANGAN BERI', w / 2, 110);
    g.fillText('MAKAN HAIWAN', w / 2, 180);
  });
  add(sign, new RoundedBoxGeometry(2.4, 1.2, 0.1, 2, 0.04), wood, [0, 3.0, 0]);
  add(sign, new THREE.PlaneGeometry(2.25, 1.1), new THREE.MeshBasicMaterial({ map: st }), [0, 3.0, 0.06], [0, 0, 0], [1, 1, 1], false);
  const gir = makeGiraffe();
  gir.position.copy(GIR);
  scene.add(gir);
  const deer = makeDeer();
  deer.position.set(TREE.x - 3.4, 0, TREE.z + 1.2);
  deer.rotation.y = -0.2;
  scene.add(deer);
  const aff = makeAffan();
  scene.add(aff.root);
  return { scene, sky, gir, deer, aff, tree, sign };
}
