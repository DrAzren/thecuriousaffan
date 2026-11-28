// Episode 080 sets:
//  - the elephant sanctuary: grass, a pond, trees, a wooden fence, Affan, and an
//    Asian elephant whose trunk is a chain of spheres that bends between poses
//    (hanging, curled to the mouth, raised, reaching forward, over the back) and
//    can suck up and spray water, carry a log or pick a small fruit;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng, lerp } from '../../shared/core.js';
import { makeAffan } from '../../shared/affan.js';
import { add, glow, makeTree } from '../../shared/props.js';
import { std, gradientSky } from '../../shared/epkit.js';
import { RoundedBoxGeometry } from '../005-bulan-ikut-kereta/worlds.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const A_POND = V(4.6, 0, 6.0);
export const ELE = V(-1.0, 0, -0.5);
export const ELE_S = 2.4;

// trunk poses (head-local control points)
const TP = {
  down: [V(0.62, -0.18, 0), V(1.0, -0.95, 0), V(1.15, -1.75, 0), V(1.3, -2.6, 0)],
  curl: [V(0.62, -0.18, 0), V(1.05, -0.8, 0), V(0.95, -1.3, 0.1), V(0.55, -0.72, 0.15)],
  up: [V(0.62, -0.18, 0), V(1.2, 0.2, 0), V(1.45, 1.0, 0), V(1.25, 1.75, 0)],
  reach: [V(0.62, -0.18, 0), V(1.3, -0.6, 0), V(1.9, -1.35, 0), V(2.5, -1.9, 0)],
  back: [V(0.62, -0.18, 0), V(0.95, 0.6, 0), V(0.45, 1.45, 0.1), V(-0.4, 1.75, 0.2)],
};
export function makeElephant() {
  const g = new THREE.Group();
  const grey = std(0x9aa0ac, 0.75, { emissive: 0x15161a, emissiveIntensity: 0.25 });
  add(g, new THREE.SphereGeometry(1, 32, 20), grey, [0, 2.0, 0], [0, 0, 0], [1.9, 1.25, 1.2]);
  for (const [x, z] of [[1.1, 0.6], [1.1, -0.6], [-1.1, 0.6], [-1.1, -0.6]]) {
    add(g, new THREE.CylinderGeometry(0.36, 0.4, 1.6, 16), grey, [x, 0.8, z]);
    add(g, new THREE.CylinderGeometry(0.42, 0.42, 0.12, 16), std(0xd8d4cc, 0.6), [x, 0.06, z]);
  }
  const head = new THREE.Group();
  head.position.set(2.0, 2.7, 0);
  g.add(head);
  add(head, new THREE.SphereGeometry(0.85, 28, 20), grey, [0, 0, 0], [1, 1.05, 0.95]);
  add(head, new THREE.SphereGeometry(0.45, 20, 14), grey, [0.1, 0.55, 0.3]);
  add(head, new THREE.SphereGeometry(0.45, 20, 14), grey, [0.1, 0.55, -0.3]);
  for (const s of [-1, 1]) {
    add(head, new THREE.SphereGeometry(1, 24, 16), std(0x8f95a2, 0.8), [-0.35, 0.0, s * 0.78], [0, s * 0.3, 0], [0.55, 0.7, 0.1]);
    add(head, new THREE.SphereGeometry(0.09, 12, 10), std(0x141418, 0.3), [0.6, 0.22, s * 0.52]);
    add(head, new THREE.SphereGeometry(0.03, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), [0.66, 0.26, s * 0.57], [0, 0, 0], [1, 1, 1], false);
  }
  // mouth (under the trunk)
  add(head, new THREE.SphereGeometry(0.22, 14, 10), std(0x6a4a52, 0.6), [0.55, -0.6, 0], [0, 0, 0], [1, 0.5, 1]);
  const tail = new THREE.CatmullRomCurve3([V(-1.85, 2.2, 0), V(-2.1, 1.7, 0), V(-2.15, 1.2, 0)]);
  for (let i = 0; i <= 8; i++) add(g, new THREE.SphereGeometry(lerp(0.07, 0.04, i / 8), 10, 8), grey, tail.getPoint(i / 8).toArray());
  // the trunk: a chain of spheres along a curve that blends between poses
  const N = 22;
  const segs = Array.from({ length: N + 1 }, (_, i) => add(head, new THREE.SphereGeometry(lerp(0.33, 0.13, i / N), 16, 12), grey, [0, 0, 0]));
  // muscle rings (light up for "puluhan ribu otot")
  const ringM = new THREE.MeshBasicMaterial({ color: 0xff5a6a, transparent: true, opacity: 0, toneMapped: false });
  const rings = Array.from({ length: 12 }, (_, i) => add(head, new THREE.TorusGeometry(lerp(0.33, 0.14, (i + 1) / 13), 0.025, 6, 20), ringM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false));
  // water inside the trunk (blue fill) and the tip
  const waterM = new THREE.MeshBasicMaterial({ color: 0x5fb8ff, transparent: true, opacity: 0.85, toneMapped: false });
  const water = Array.from({ length: N + 1 }, (_, i) => add(head, new THREE.SphereGeometry(lerp(0.2, 0.08, i / N), 10, 8), waterM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false));
  const curve = new THREE.CatmullRomCurve3(TP.down.map((p) => p.clone()));
  const pts = curve.points;
  // set the trunk: pose a -> b with blend k; wave adds a gentle sway; fill 0..1 water level
  function setTrunk(t, a, b, k, { wave = 1, fill = 0, rings: rk = 0 } = {}) {
    const A = TP[a], Bp = TP[b];
    for (let i = 0; i < 4; i++) {
      pts[i].copy(A[i]).lerp(Bp[i], k);
      if (i > 1) pts[i].z += 0.08 * wave * Math.sin(t * 2 + i);
    }
    curve.updateArcLengths && curve.updateArcLengths();
    segs.forEach((s, i) => s.position.copy(curve.getPoint(i / N)));
    water.forEach((w, i) => {
      w.visible = fill > 0.02 && i / N > 1 - fill;
      w.position.copy(segs[i].position);
    });
    ringM.opacity = rk;
    rings.forEach((r, i) => {
      const u = (i + 1) / 13;
      const p = curve.getPoint(u), d = curve.getTangent(u);
      r.position.copy(p);
      r.quaternion.setFromUnitVectors(V(0, 0, 1), d);
    });
  }
  setTrunk(0, 'down', 'down', 0);
  const tipLocal = () => segs[N].position.clone();
  const tipDir = () => curve.getTangent(1);
  g.userData = { head, setTrunk, tipLocal, tipDir, segs };
  return g;
}

export function buildSanctuary() {
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xd8ecd8, 40, 130);
  const sky = gradientSky(0x6fb8f0, 0xeaf6ea, -0.2, 0.6, 300);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xfff6e0, 0x6a8a5a, 1.4));
  const key = new THREE.DirectionalLight(0xfff0d8, 2.4);
  key.position.set(-8, 18, 12);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -14, right: 14, top: 14, bottom: -4, far: 60 });
  key.shadow.bias = -0.0004;
  scene.add(key);
  add(scene, new THREE.PlaneGeometry(300, 300), std(0x7ab85a, 0.95), [0, 0, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false).receiveShadow = true;
  // the pond in front of the elephant
  const pond = add(scene, new THREE.CircleGeometry(4.2, 48), new THREE.MeshStandardMaterial({ color: 0x3f9ae0, roughness: 0.15, emissive: 0x0a2a50, emissiveIntensity: 0.3 }), [ELE.x + 8.5, 0.02, ELE.z + 1.4], [-Math.PI / 2, 0, 0], [1.3, 1, 1], false);
  add(scene, new THREE.RingGeometry(4.2, 4.6, 48), std(0x9a8060, 0.9), [ELE.x + 8.5, 0.025, ELE.z + 1.4], [-Math.PI / 2, 0, 0], [1.3, 1, 1], false);
  const R = rng(80);
  for (let i = 0; i < 26; i++) {
    const tr = makeTree(R, { scale: 1.2 + R() * 0.8, leaf: [0x2f7e45, 0x3c9452, 0x27713c] });
    tr.position.set(-26 + R() * 52, 0, -12 - R() * 16);
    scene.add(tr);
  }
  for (let i = 0; i < 12; i++) add(scene, new THREE.SphereGeometry(0.8 + R() * 0.9, 14, 10), std(0x4f9a3a, 0.85), [-16 + R() * 32, 0.5, -8 - R() * 4], [0, 0, 0], [1.3, 0.8, 1]);
  const wood = std(0xa8703e, 0.7);
  for (let i = 0; i < 12; i++) add(scene, new THREE.CylinderGeometry(0.12, 0.12, 2.0, 8), wood, [-3 + i * 1.3, 1.0, 5.0]);
  for (const y of [0.8, 1.6]) add(scene, new RoundedBoxGeometry(15, 0.14, 0.12, 2, 0.04), wood, [4.2, y, 5.0]);
  const ele = makeElephant();
  ele.scale.setScalar(ELE_S);
  ele.position.copy(ELE);
  ele.rotation.y = -0.25;
  scene.add(ele);
  // a log and a small fruit
  const log = new THREE.Group();
  add(log, new THREE.CylinderGeometry(0.22, 0.22, 2.4, 14), std(0x8a5a32, 0.8), [0, 0, 0], [0, 0, Math.PI / 2]);
  for (const s of [-1, 1]) add(log, new THREE.CircleGeometry(0.22, 14), std(0xd8a868, 0.8), [s * 1.2, 0, 0], [0, s * Math.PI / 2, 0]);
  scene.add(log);
  const fruit = add(scene, new THREE.SphereGeometry(0.12, 14, 10), std(0xff4d3a, 0.4), [0, 0, 0]);
  // water spray particles
  const spray = Array.from({ length: 40 }, () => {
    const s = glow(0xbfe6ff, 0.45, 0);
    scene.add(s);
    return s;
  });
  const aff = makeAffan();
  scene.add(aff.root);
  return { scene, sky, ele, log, fruit, spray, aff, pond };
}
