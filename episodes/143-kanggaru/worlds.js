// Episode 143 sets:
//  - the Episode 052 park, where Affan asks his question (and hugs Mama, the
//    v1 makeMama() from Episode 038, for the tip);
//  - the Australian outback: red earth, a big red rock far away, gum trees
//    with pale trunks, spiky grass tufts and a warm sun, with a toy-like
//    low-poly mother kangaroo (long feet, thick tail, tall ears) and a joey
//    that can peek out of her pouch;
//  - a close-up "macro" set on the mother's soft fur: the newborn joey (pink,
//    no fur, eyes shut, about as big as a bean) beside a red bean, and the
//    pouch opening it crawls into;
//  - inside the pouch: a warm, glowing round room with a little teat where the
//    joey drinks milk and grows from pink and tiny into a furry joey.
import * as THREE from 'three';
import { add, glow, glowTex } from '../../shared/props.js';
import { std, gradientSky, taper } from '../../shared/epkit.js';
import { rng, lerp, clamp } from '../../shared/core.js';
import { park, A_PK } from '../_lib/b3sets.js';
import { makeMama } from '../038-bawang-menangis/worlds.js';

export { A_PK };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

export const MAMA_P = V(A_PK.x + 1.32, 0, A_PK.z);
export function buildPark143() {
  const w = park();
  const mama = makeMama();
  mama.root.position.copy(MAMA_P);
  mama.root.scale.setScalar(0.62);
  mama.root.visible = false;
  w.scene.add(mama.root);
  return { ...w, mama };
}

const FUR = 0xc8804a, CREAM = 0xf2d6aa, PINK = 0xf4a2aa, PINK2 = 0xffc4c4, DARK = 0x2a1a14;

// ------------------------------------------------------------- kangaroo head
function rooHead(parent, fur, inner, eyeR = 0.04) {
  const head = new THREE.Group();
  parent.add(head);
  const furM = std(fur, 0.8);
  add(head, new THREE.SphereGeometry(1, 24, 18), furM, [0, 0, 0], [0, 0, 0], [0.22, 0.23, 0.24]);
  add(head, new THREE.SphereGeometry(1, 20, 14), furM, [0, -0.07, 0.19], [0.15, 0, 0], [0.13, 0.12, 0.2]);
  add(head, new THREE.SphereGeometry(1, 16, 12), std(inner, 0.8), [0, -0.12, 0.2], [0, 0, 0], [0.1, 0.06, 0.15], false);
  add(head, new THREE.SphereGeometry(0.045, 12, 8), std(DARK, 0.3), [0, -0.04, 0.38], [0, 0, 0], [1.2, 0.8, 0.8], false);
  const eyes = [];
  for (const s of [-1, 1]) {
    const e = new THREE.Group();
    e.position.set(s * 0.1, 0.05, 0.17);
    head.add(e);
    add(e, new THREE.SphereGeometry(eyeR, 14, 10), std(DARK, 0.2), [0, 0, 0], [0, 0, 0], [1, 1.15, 0.8], false);
    add(e, new THREE.SphereGeometry(eyeR * 0.35, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), [-eyeR * 0.3, eyeR * 0.4, eyeR * 0.7], [0, 0, 0], [1, 1, 1], false);
    eyes.push(e);
  }
  const ears = [];
  for (const s of [-1, 1]) {
    const ear = new THREE.Group();
    ear.position.set(s * 0.1, 0.16, -0.04);
    ear.rotation.set(-0.15, 0, -s * 0.3);
    head.add(ear);
    add(ear, new THREE.ConeGeometry(0.08, 0.32, 14), furM, [0, 0.16, 0], [0, 0, 0], [1, 1, 0.5]);
    add(ear, new THREE.ConeGeometry(0.055, 0.24, 12), std(PINK, 0.7), [0, 0.15, 0.025], [0, 0, 0], [1, 1, 0.3], false);
    ears.push(ear);
  }
  return { head, eyes, ears };
}

// ------------------------------------------------------------- mother kangaroo
// feet at y = 0, faces +z, about 2.5 tall
export function makeKangaroo() {
  const root = new THREE.Group();
  const furM = std(FUR, 0.8);
  const creamM = std(CREAM, 0.85);
  for (const s of [-1, 1]) {
    add(root, new THREE.CapsuleGeometry(0.1, 0.55, 6, 12), furM, [s * 0.25, 0.09, 0.22], [Math.PI / 2, 0, 0], [1, 1, 0.8]);
    add(root, new THREE.SphereGeometry(1, 20, 14), furM, [s * 0.27, 0.5, -0.05], [0, 0, 0], [0.28, 0.42, 0.42]);
  }
  const body = new THREE.Group();
  root.add(body);
  add(body, new THREE.SphereGeometry(1, 28, 20), furM, [0, 1.15, 0], [0.18, 0, 0], [0.5, 0.78, 0.48]);
  add(body, new THREE.SphereGeometry(1, 24, 18), creamM, [0, 1.12, 0.12], [0.18, 0, 0], [0.4, 0.64, 0.4]);
  // pouch: a soft bulge low on the belly with an opening at the top
  const pouch = new THREE.Group();
  pouch.position.set(0, 0.92, 0.36);
  body.add(pouch);
  add(pouch, new THREE.SphereGeometry(1, 24, 18), std(0xe2b47e, 0.85), [0, 0, 0], [0, 0, 0], [0.42, 0.32, 0.36]);
  add(pouch, new THREE.TorusGeometry(1, 0.13, 10, 32), std(0xf4d2a4, 0.85), [0, 0.2, 0.12], [-1.0, 0, 0], [0.3, 0.24, 0.22]);
  add(pouch, new THREE.CircleGeometry(1, 28), std(0x3a1e12, 0.9), [0, 0.2, 0.11], [-1.0, 0, 0], [0.29, 0.22, 1], false);
  const pGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffb040, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
  pGlow.position.set(0, 0.25, 0.2);
  pGlow.scale.set(1.1, 0.8, 1);
  pouch.add(pGlow);
  // chest, arms
  add(body, new THREE.SphereGeometry(1, 20, 14), furM, [0, 1.72, 0.1], [0, 0, 0], [0.3, 0.36, 0.3]);
  for (const s of [-1, 1]) {
    const arm = new THREE.Group();
    arm.position.set(s * 0.2, 1.62, 0.28);
    arm.rotation.set(-0.7, 0, s * 0.15);
    body.add(arm);
    add(arm, new THREE.CapsuleGeometry(0.055, 0.26, 6, 10), furM, [0, -0.15, 0]);
    add(arm, new THREE.SphereGeometry(0.065, 10, 8), std(0x8a5030, 0.8), [0, -0.32, 0.02]);
  }
  // tail
  const tail = new THREE.Group();
  root.add(tail);
  taper(tail, new THREE.CatmullRomCurve3([V(0, 0.72, -0.3), V(0, 0.4, -0.75), V(0, 0.14, -1.2), V(0, 0.08, -1.55)]), 0.2, 0.06, furM, 20);
  // head
  const neck = new THREE.Group();
  neck.position.set(0, 1.95, 0.14);
  body.add(neck);
  const h = rooHead(neck, FUR, CREAM);
  h.head.position.set(0, 0.14, 0.05);
  // the joey that peeks out of the pouch
  const joey = makeJoey(0xe0a46a);
  joey.set(1);
  joey.root.scale.setScalar(0.55);
  pouch.add(joey.root);
  const set = (t, { peek = 0, glowK = 0, look = 0, nod = 0 } = {}) => {
    body.rotation.x = 0.03 * Math.sin(t * 1.6);
    neck.rotation.set(0.1 * nod + 0.04 * Math.sin(t * 1.1), look, 0.05 * Math.sin(t * 0.8));
    h.ears[0].rotation.z = 0.3 + 0.12 * Math.max(0, Math.sin(t * 2.3)) ** 8;
    h.ears[1].rotation.z = -0.3 - 0.12 * Math.max(0, Math.sin(t * 1.7 + 1)) ** 8;
    joey.root.visible = peek > 0.01;
    joey.root.position.set(0, lerp(-0.45, 0.03, peek), 0.1);
    joey.root.rotation.set(0.05, 0.25 * Math.sin(t * 0.9), 0.08 * Math.sin(t * 1.3));
    joey.blink(t);
    pGlow.material.opacity = 0.9 * glowK;
    pGlow.scale.set(1.1 + 0.08 * Math.sin(t * 3), 0.8, 1);
    root.updateMatrixWorld(true);
  };
  return { root, body, pouch, joey, head: h.head, set, pouchTop: () => pouch.localToWorld(V(0, 0.22, 0.1)), joeyHead: () => joey.head.getWorldPosition(V()) };
}

// ------------------------------------------------------------- joey
// origin at the belly centre, faces +z. set(k): 0 = newborn (pink, no fur,
// eyes shut, tiny hind legs and ears), 1 = furry joey.
export function makeJoey(furHex = FUR) {
  const root = new THREE.Group();
  const skin = std(PINK, 0.8, { emissive: 0x5a1a20, emissiveIntensity: 0.15 });
  const belly = std(PINK2, 0.8, { emissive: 0x5a1a20, emissiveIntensity: 0.12 });
  const cF = new THREE.Color(furHex), cP = new THREE.Color(PINK), cC = new THREE.Color(CREAM), cP2 = new THREE.Color(PINK2);
  add(root, new THREE.SphereGeometry(1, 24, 18), skin, [0, 0, 0], [0.25, 0, 0], [0.42, 0.5, 0.4]);
  add(root, new THREE.SphereGeometry(1, 20, 14), belly, [0, -0.02, 0.13], [0.25, 0, 0], [0.32, 0.4, 0.3]);
  const head = new THREE.Group();
  head.position.set(0, 0.55, 0.12);
  root.add(head);
  add(head, new THREE.SphereGeometry(1, 22, 16), skin, [0, 0, 0], [0, 0, 0], [0.3, 0.3, 0.3]);
  add(head, new THREE.SphereGeometry(1, 18, 12), skin, [0, -0.07, 0.24], [0.1, 0, 0], [0.16, 0.14, 0.22]);
  add(head, new THREE.SphereGeometry(0.05, 12, 8), std(DARK, 0.3), [0, -0.04, 0.45], [0, 0, 0], [1.2, 0.8, 0.8], false);
  const open = [], shut = [];
  for (const s of [-1, 1]) {
    const e = new THREE.Group();
    e.position.set(s * 0.13, 0.06, 0.24);
    head.add(e);
    add(e, new THREE.SphereGeometry(0.065, 14, 10), std(DARK, 0.2), [0, 0, 0], [0, 0, 0], [1, 1.1, 0.7], false);
    add(e, new THREE.SphereGeometry(0.024, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), [-0.02, 0.03, 0.04], [0, 0, 0], [1, 1, 1], false);
    open.push(e);
    shut.push(add(head, new THREE.BoxGeometry(0.1, 0.018, 0.02), std(0x7a3038, 0.5), [s * 0.13, 0.05, 0.27], [0, 0, s * 0.15], [1, 1, 1], false));
  }
  const ears = [];
  for (const s of [-1, 1]) {
    const ear = new THREE.Group();
    ear.position.set(s * 0.13, 0.22, -0.03);
    ear.rotation.set(-0.1, 0, -s * 0.35);
    head.add(ear);
    add(ear, new THREE.ConeGeometry(0.1, 0.36, 14), skin, [0, 0.18, 0], [0, 0, 0], [1, 1, 0.5]);
    add(ear, new THREE.ConeGeometry(0.065, 0.26, 12), std(PINK, 0.7), [0, 0.17, 0.03], [0, 0, 0], [1, 1, 0.3], false);
    ears.push(ear);
  }
  const arms = [];
  for (const s of [-1, 1]) {
    const a = new THREE.Group();
    a.position.set(s * 0.17, 0.22, 0.26);
    root.add(a);
    add(a, new THREE.CapsuleGeometry(0.055, 0.2, 6, 10), skin, [0, -0.12, 0.04], [0.5, 0, 0]);
    add(a, new THREE.SphereGeometry(0.06, 10, 8), skin, [0, -0.24, 0.1]);
    arms.push(a);
  }
  const legs = new THREE.Group();
  root.add(legs);
  for (const s of [-1, 1]) {
    add(legs, new THREE.SphereGeometry(1, 14, 10), skin, [s * 0.24, -0.3, 0.02], [0, 0, 0], [0.17, 0.22, 0.24]);
    add(legs, new THREE.CapsuleGeometry(0.06, 0.26, 6, 10), skin, [s * 0.22, -0.48, 0.16], [Math.PI / 2, 0, 0], [1, 1, 0.8]);
  }
  const tail = new THREE.Group();
  root.add(tail);
  taper(tail, new THREE.CatmullRomCurve3([V(0, -0.25, -0.3), V(0, -0.42, -0.6), V(0, -0.5, -0.9)]), 0.11, 0.04, skin, 12);
  let K = 1;
  const set = (k) => {
    K = clamp(k);
    skin.color.copy(cP).lerp(cF, K);
    skin.emissiveIntensity = 0.15 * (1 - K);
    belly.color.copy(cP2).lerp(cC, K);
    belly.emissiveIntensity = 0.12 * (1 - K);
    ears.forEach((e) => e.scale.setScalar(lerp(0.15, 1, K)));
    legs.scale.setScalar(lerp(0.55, 1, K));
    tail.scale.setScalar(lerp(0.4, 1, K));
    head.scale.setScalar(lerp(1.08, 1, K));
  };
  const blink = (t, seed = 3) => {
    const ph = (t + seed * 0.77) % 3.4;
    const b = ph < 0.15 ? Math.sin((ph / 0.15) * Math.PI) : 0;
    open.forEach((e) => {
      e.visible = K > 0.5;
      e.scale.y = 1 - 0.9 * b;
    });
    shut.forEach((s) => (s.visible = K <= 0.5));
  };
  // newborn crawl: the front arms reach and pull in turn
  const crawl = (t, k = 1) => {
    arms.forEach((a, i) => a.rotation.set(-0.6 * k * Math.max(0, Math.sin(t * 7 + i * Math.PI)), 0, 0));
    root.rotation.z = 0.06 * k * Math.sin(t * 7);
  };
  set(1);
  return { root, head, arms, set, blink, crawl };
}

// ------------------------------------------------------------- outback
function makeGum(R, s = 1) {
  const g = new THREE.Group();
  const bark = std(0xece4d4, 0.8);
  add(g, new THREE.CylinderGeometry(0.18, 0.3, 4, 8), bark, [0, 2, 0], [0, 0, 0.06]);
  add(g, new THREE.CylinderGeometry(0.09, 0.14, 2, 6), bark, [0.6, 3.6, 0], [0, 0, -0.6]);
  add(g, new THREE.CylinderGeometry(0.08, 0.13, 1.8, 6), bark, [-0.5, 3.8, 0.1], [0.2, 0, 0.55]);
  const leaf = [0x8aa860, 0x7a9a58, 0x9ab870];
  for (let i = 0; i < 9; i++) {
    const a = R() * Math.PI * 2, r = 0.6 + R() * 1.2;
    add(g, new THREE.IcosahedronGeometry(0.8 + R() * 0.5, 0), std(leaf[i % 3], 0.8, { flatShading: true }), [Math.cos(a) * r, 4.3 + R() * 1.3, Math.sin(a) * r * 0.7], [R(), R(), R()], [1.3, 0.75, 1.1]);
  }
  g.scale.setScalar(s);
  return g;
}
function makeTuft(R, s = 1) {
  const g = new THREE.Group();
  const m = std([0xc8b860, 0xb8a850, 0xd4c470][Math.floor(R() * 3)], 0.8, { flatShading: true });
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    add(g, new THREE.ConeGeometry(0.05, 0.7 + R() * 0.4, 4), m, [Math.cos(a) * 0.1, 0.35, Math.sin(a) * 0.1], [Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5], [1, 1, 1], false);
  }
  g.scale.setScalar(s);
  return g;
}
export function buildOutback() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x4a9ef0, 0xffd8a8, -0.15, 0.55, 300);
  scene.add(sky);
  scene.fog = new THREE.Fog(0xf6c890, 40, 160);
  scene.add(new THREE.HemisphereLight(0xfff4e0, 0xb06a3a, 1.4));
  const sun = new THREE.DirectionalLight(0xfff0d0, 2.4);
  sun.position.set(-6, 12, 9);
  scene.add(sun);
  const disc = glow(0xfff2a0, 16, 0.9);
  disc.position.set(18, 26, -80);
  scene.add(disc);
  add(scene, new THREE.PlaneGeometry(400, 400), std(0xd47a40, 0.95), [0, 0, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  const R = rng(143);
  for (let i = 0; i < 30; i++) add(scene, new THREE.CircleGeometry(1 + R() * 3, 16), std([0xc86a34, 0xe08a50, 0xbf6a3a][i % 3], 0.95), [(R() - 0.5) * 50, 0.01 + i * 0.001, -R() * 40 + 6], [-Math.PI / 2, 0, 0], [1, 0.6, 1], false);
  // the big red rock far away
  const rock = add(scene, new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), std(0xc0502a, 0.9), [-10, -0.5, -90], [0, 0, 0], [26, 9, 10], false);
  rock.material.fog = true;
  for (const [x, z, s] of [[-6.5, -6, 1.1], [7, -9, 1.3], [-12, -16, 1.4], [13, -20, 1.2], [3.5, -26, 1.0], [-3, -32, 1.3]]) {
    const g = makeGum(R, s);
    g.position.set(x, 0, z);
    g.rotation.y = R() * 6;
    scene.add(g);
  }
  for (let i = 0; i < 40; i++) {
    const g = makeTuft(R, 0.6 + R() * 0.7);
    let x = (R() - 0.5) * 26, z = 4 - R() * 26;
    if (Math.abs(x) < 2.2 && z > -2.5) x += 3.5 * Math.sign(x || 1);
    g.position.set(x, 0, z);
    scene.add(g);
  }
  for (let i = 0; i < 14; i++) add(scene, new THREE.DodecahedronGeometry(0.2 + R() * 0.35, 0), std(0xa85a34, 0.9, { flatShading: true }), [(R() - 0.5) * 22, 0.1, 3 - R() * 18], [R(), R(), R()], [1, 0.6, 1]);
  const roo = makeKangaroo();
  roo.root.rotation.y = 0.35;
  scene.add(roo.root);
  return { scene, sky, roo };
}

// ------------------------------------------------------------- macro set on the fur
export const POUCH_Z = -5.2;
export function makeBean() {
  const g = new THREE.Group();
  const geo = new THREE.SphereGeometry(1, 32, 20);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    p.setZ(i, p.getZ(i) - 0.5 * (1 - x * x));
  }
  geo.computeVertexNormals();
  add(g, geo, std(0xa8402e, 0.35, { emissive: 0x300808, emissiveIntensity: 0.15 }), [0, -0.05, 0], [0, 0, 0], [0.55, 0.3, 0.34]);
  add(g, new THREE.SphereGeometry(0.08, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5 }), [-0.22, 0.2, -0.05], [0, 0, 0], [2, 0.5, 0.6], false);
  add(g, new THREE.SphereGeometry(0.05, 10, 8), std(0xf4e6d0, 0.6), [0, 0.0, 0.17], [0, 0, 0], [1.6, 1, 0.6], false); // the little white 'eye' of the bean
  return g;
}
export function buildMacro() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0xffe6c8, 0xf0b884, -0.2, 0.6, 200);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xfff6e8, 0xb07a50, 1.5));
  const key = new THREE.DirectionalLight(0xfff0dc, 1.8);
  key.position.set(-3, 8, 6);
  scene.add(key);
  const furCol = 0xeccaa0;
  add(scene, new THREE.PlaneGeometry(60, 60), std(furCol, 0.95), [0, 0, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  // fur tufts (one instanced mesh)
  const R = rng(1431);
  const tuftGeo = new THREE.ConeGeometry(0.05, 0.38, 5);
  tuftGeo.translate(0, 0.19, 0);
  const n = 1800;
  const tufts = new THREE.InstancedMesh(tuftGeo, std(0xe6c296, 0.9), n);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  let k = 0;
  for (let i = 0; i < n * 3 && k < n; i++) {
    const x = (R() - 0.5) * 16, z = 4 - R() * 13;
    if (Math.abs(x) < 1.0 && z > POUCH_Z && z < 2.6) continue; // the joey's path
    if (Math.abs(x - 0) < 2.8 && Math.abs(z) < 1.2) continue; // around the joey and the bean
    e.set((R() - 0.5) * 0.7, R() * 6, (R() - 0.5) * 0.7);
    q.setFromEuler(e);
    const s = 0.6 + R() * 0.9;
    m.compose(V(x, 0, z), q, V(s, s, s));
    tufts.setMatrixAt(k++, m);
  }
  tufts.count = k;
  scene.add(tufts);
  // the pouch opening: a soft wall with a dark oval doorway and a puffy lip
  const wall = new THREE.Group();
  wall.position.set(0, 0, POUCH_Z);
  scene.add(wall);
  add(wall, new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), std(0xe8c090, 0.9), [0, 0, -1.5], [0, 0, 0], [7, 4.2, 2.2], false);
  add(wall, new THREE.CircleGeometry(1, 40), std(0x3a1e12, 0.95), [0, 1.25, 0.62], [-0.2, 0, 0], [1.35, 0.95, 1], false);
  add(wall, new THREE.TorusGeometry(1, 0.16, 12, 40), std(0xf2d0a2, 0.85), [0, 1.25, 0.66], [-0.2, 0, 0], [1.4, 1.0, 1]);
  const inGlow = glow(0xffa040, 2.2, 0);
  inGlow.position.set(0, 1.2, 0.5);
  wall.add(inGlow);
  const joey = makeJoey();
  joey.set(0);
  scene.add(joey.root);
  const bean = makeBean();
  scene.add(bean);
  return { scene, sky, joey, bean, wall, inGlow, tufts };
}

// ------------------------------------------------------------- inside the pouch
// The joey faces +x towards a soft wall with the teat; seen side-on from +z.
export const TEAT = V(0.55, 0.55, -0.8);
export function buildPouch() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x4a2212);
  scene.add(new THREE.HemisphereLight(0xffe4b8, 0x8a4a28, 1.3));
  const warm = new THREE.PointLight(0xffb060, 25, 10, 1.5);
  warm.position.set(-0.6, 1.8, 1.4);
  scene.add(warm);
  const key = new THREE.DirectionalLight(0xfff0d8, 0.9);
  key.position.set(-2, 5, 5);
  scene.add(key);
  // the round fur room
  add(scene, new THREE.SphereGeometry(3.0, 48, 32), std(0xe0a870, 0.95, { side: THREE.BackSide, emissive: 0x6a3414, emissiveIntensity: 0.35 }), [-0.3, 1.6, -0.8], [0, 0, 0], [1.25, 1, 1], false);
  // soft belly wall with the teat
  add(scene, new THREE.SphereGeometry(1.0, 32, 24), std(0xf0c898, 0.9), [TEAT.x + 0.95, TEAT.y, TEAT.z], [0, 0, 0], [1, 1.9, 1.3], false);
  const teat = add(scene, new THREE.SphereGeometry(0.11, 16, 12), std(0xf08a9a, 0.5), [TEAT.x + 0.05, TEAT.y, TEAT.z], [0, 0, 0], [1.3, 0.9, 0.9], false);
  // the opening at the top lets warm light in
  const top = glow(0xffe0a0, 3.0, 0.7);
  top.position.set(-0.3, 4.2, -0.6);
  scene.add(top);
  const milkM = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const milk = Array.from({ length: 6 }, () => add(scene, new THREE.SphereGeometry(0.035, 10, 8), milkM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false));
  const glowS = glow(0xffa850, 5, 0);
  glowS.position.set(-0.6, 0.6, -0.4);
  scene.add(glowS);
  const joey = makeJoey();
  scene.add(joey.root);
  const set = (t, { grow = 0, drink = 0, cosy = 0 } = {}) => {
    joey.set(grow);
    const s = lerp(0.62, 1.25, grow);
    joey.root.scale.setScalar(s);
    joey.root.rotation.set(0, Math.PI / 2, 0.12 * (1 - grow));
    // mouth (head-local 0, -0.07, 0.45) just at the teat; the joey hangs on it while small
    joey.root.position.set(TEAT.x - (0.12 + 0.57) * s - 0.04, TEAT.y - 0.48 * s, TEAT.z);
    joey.root.position.y -= 0.35 * grow;
    joey.root.position.x -= 0.35 * grow;
    joey.head.rotation.set(0.04 * Math.sin(t * 1.5), 0, 0);
    joey.blink(t, 5);
    joey.crawl(t, 0);
    const mouth = joey.head.localToWorld(V(0, -0.08, 0.42));
    const tp = teat.position.clone().add(V(-0.08, 0, 0));
    milk.forEach((d, i) => {
      const u = (t * 1.6 + i / milk.length) % 1;
      d.visible = drink > 0.05;
      d.position.copy(tp).lerp(mouth, u).add(V(0, 0.03 * Math.sin(u * Math.PI), 0.05));
      d.scale.setScalar(drink * (1 - 0.4 * u));
    });
    glowS.material.opacity = 0.6 * cosy;
    scene.updateMatrixWorld(true);
  };
  set(0);
  return { scene, joey, teat, set, center: () => joey.root.position.clone() };
}
