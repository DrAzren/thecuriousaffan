// Episode 087 sets:
//  - an orangutan: shaggy orange-brown fur, a tan face, long arms with elbows
//    (pose with shoulder/elbow angles), short legs; works as mother or baby;
//  - the rainforest at dusk: Affan on the forest floor below a very tall tree
//    with a leafy nest high up; more nests in the other trees pop in for
//    "a new nest almost every day";
//  - the nest close-up up in the canopy: branches bent down into a base,
//    twigs and leaves woven into a soft mattress, a leaf roof in the rain,
//    a baby orangutan copying its mother;
//  - the map: Borneo and Sumatra (with the Malay Peninsula) on a blue sea;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng } from '../../shared/core.js';
import { add, makeTree } from '../../shared/props.js';
import { std, gradientSky } from '../../shared/epkit.js';
import { makeAffan } from '../../shared/affan.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const A_FR = V(1.3, 0, 2.2); // Affan on the forest floor
export const TREE = V(-1.6, 0, -5); // the tall tree
export const NEST = V(-1.6, 10.8, -4.1); // its nest, high up

// --------------------------------------------------------------- orangutan
export function makeOrangutan({ fur = 0xc8602a } = {}) {
  const root = new THREE.Group();
  const furM = std(fur, 0.95, { flatShading: true });
  const skin = std(0xe0a274, 0.7);
  const dark = std(0x8a5a3a, 0.7);
  add(root, new THREE.IcosahedronGeometry(0.8, 2), furM, [0, 1.25, 0], [0, 0, 0], [1.0, 1.1, 0.85]);
  add(root, new THREE.SphereGeometry(0.5, 20, 16), std(0xd88a50, 0.9), [0, 1.2, 0.42], [0, 0, 0], [1, 1.2, 0.5]);
  const head = new THREE.Group();
  head.position.set(0, 2.25, 0.05);
  root.add(head);
  add(head, new THREE.IcosahedronGeometry(0.56, 2), furM, [0, 0.15, -0.05]);
  add(head, new THREE.SphereGeometry(0.44, 24, 18), skin, [0, 0.08, 0.3], [0, 0, 0], [1, 0.95, 0.55]);
  add(head, new THREE.SphereGeometry(0.27, 20, 14), std(0xeab688, 0.7), [0, -0.12, 0.52], [0, 0, 0], [1.1, 0.8, 0.7]);
  for (const s of [-1, 1]) {
    add(head, new THREE.SphereGeometry(0.085, 14, 10), new THREE.MeshBasicMaterial({ color: 0xffffff }), [s * 0.15, 0.18, 0.5]);
    add(head, new THREE.SphereGeometry(0.05, 12, 8), new THREE.MeshBasicMaterial({ color: 0x2a1a10 }), [s * 0.15, 0.18, 0.57]);
    add(head, new THREE.SphereGeometry(0.025, 8, 6), dark, [s * 0.05, -0.04, 0.7]);
    add(head, new THREE.SphereGeometry(0.11, 12, 10), skin, [s * 0.52, 0.12, 0.05], [0, 0, 0], [0.5, 1, 1]);
  }
  const mouth = add(head, new THREE.TorusGeometry(0.1, 0.022, 6, 16, Math.PI), dark, [0, -0.2, 0.68], [0, 0, Math.PI]);
  const arm = (s) => {
    const sh = new THREE.Group();
    sh.position.set(s * 0.72, 1.85, 0);
    root.add(sh);
    add(sh, new THREE.CapsuleGeometry(0.17, 0.75, 6, 12), furM, [0, -0.5, 0]);
    const el = new THREE.Group();
    el.position.set(0, -1.0, 0);
    sh.add(el);
    add(el, new THREE.CapsuleGeometry(0.15, 0.7, 6, 12), furM, [0, -0.45, 0]);
    add(el, new THREE.SphereGeometry(0.17, 14, 10), dark, [0, -0.95, 0.02], [0, 0, 0], [1, 1.2, 0.8]);
    return { sh, el };
  };
  const arms = { L: arm(1), R: arm(-1) };
  for (const s of [-1, 1]) {
    add(root, new THREE.CapsuleGeometry(0.2, 0.55, 6, 12), furM, [s * 0.42, 0.45, 0.45], [Math.PI / 2 - 0.2, 0, s * 0.3]);
    add(root, new THREE.SphereGeometry(0.17, 12, 10), dark, [s * 0.55, 0.32, 0.95], [0, 0, 0], [1, 0.7, 1.3]);
  }
  // pose: armL/armR {x: forward(-)/back(+), z: out, el: elbow bend (-)}, headYaw, headPitch, smile
  const pose = (p = {}) => {
    const L = p.armL ?? {}, R = p.armR ?? {};
    arms.L.sh.rotation.set(L.x ?? 0, 0, L.z ?? 0.15, 'XZY');
    arms.L.el.rotation.set(L.el ?? -0.2, 0, 0);
    arms.R.sh.rotation.set(R.x ?? 0, 0, -(R.z ?? 0.15), 'XZY');
    arms.R.el.rotation.set(R.el ?? -0.2, 0, 0);
    head.rotation.set(p.headPitch ?? 0, p.headYaw ?? 0, 0);
    mouth.scale.set(1, p.smile ?? 1, 1);
    root.position.y = root.userData.y0 + (p.bob ?? 0);
  };
  root.userData.y0 = 0;
  pose();
  return { root, head, arms, pose };
}

// a leafy nest of sticks
function makeNest(R, r = 0.9) {
  const g = new THREE.Group();
  add(g, new THREE.TorusGeometry(r, r * 0.38, 10, 24), std(0x7a5a32, 0.95, { flatShading: true }), [0, 0, 0], [Math.PI / 2, 0, 0], [1, 1, 0.6]);
  add(g, new THREE.CylinderGeometry(r, r * 0.6, 0.3, 20), std(0x6a4a2a, 0.95), [0, -0.1, 0]);
  const leaf = std(0x3f8a3a, 0.7, { flatShading: true });
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    add(g, new THREE.IcosahedronGeometry(r * 0.32, 0), leaf, [Math.cos(a) * r * 1.05, 0.12 + R() * 0.15, Math.sin(a) * r * 1.05], [R(), R(), R()]);
  }
  return g;
}

// ------------------------------------------------------------------ forest
export function buildForest() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x7aa8e0, 0xffd8a8, -0.1, 0.6, 300);
  scene.add(sky);
  scene.fog = new THREE.Fog(0xc8d8b8, 30, 90);
  scene.add(new THREE.HemisphereLight(0xfff0d8, 0x4a6a2a, 1.3));
  const sun = new THREE.DirectionalLight(0xffd8a0, 2.0);
  sun.position.set(8, 12, 10);
  scene.add(sun);
  const R = rng(87);
  add(scene, new THREE.PlaneGeometry(200, 200), std(0x5a8a3a, 0.95), [0, 0, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  const leafCols = [0x2f6e3a, 0x3c8448, 0x27603a];
  // the tall tree
  const bark = std(0x6a4a32, 0.9, { flatShading: true });
  add(scene, new THREE.CylinderGeometry(0.5, 0.85, 14, 10), bark, [TREE.x, 7, TREE.z]);
  for (const [a, y, l] of [[0.6, 9.5, 2.6], [2.4, 10.2, 2.4], [4.0, 8.8, 2.2], [5.4, 11.4, 2.0]]) {
    const b = add(scene, new THREE.CylinderGeometry(0.12, 0.22, l, 8), bark, [TREE.x + Math.cos(a) * l * 0.45, y + 0.5, TREE.z + Math.sin(a) * l * 0.45], [0, -a, 0.9]);
    b.rotation.order = 'YZX';
  }
  const crownM = leafCols.map((c) => std(c, 0.8, { flatShading: true }));
  for (let i = 0; i < 16; i++) {
    const a = R() * Math.PI * 2, rr = 1.5 + R() * 2.5;
    add(scene, new THREE.IcosahedronGeometry(1.4 + R() * 1.2, 1), crownM[i % 3], [TREE.x + Math.cos(a) * rr, 13.2 + R() * 3, TREE.z + Math.sin(a) * rr - 0.6]);
  }
  const nest = makeNest(R, 0.95);
  nest.position.copy(NEST);
  scene.add(nest);
  // other trees, each with an older nest that can pop in
  const nests = [];
  const SPOTS = [[-4.6, -9], [3.4, -10.5], [-3.2, -15], [4.6, -16], [0.9, -19.5], [-6.0, -21]];
  for (let i = 0; i < 14; i++) {
    const side = i % 2 ? 1 : -1;
    const [x, z] = i < 6 ? SPOTS[i] : [side * (6 + R() * 8), -6 - R() * 14];
    const sc = 3.2 + R() * 1.6;
    const tr = makeTree(R, { scale: sc, leaf: leafCols });
    tr.position.set(x, 0, z);
    scene.add(tr);
    if (i < 6) {
      const n = makeNest(R, 0.8);
      const box = new THREE.Box3().setFromObject(tr);
      n.position.set(x, box.max.y * 0.5, z + 0.8);
      n.userData.s = 1.4;
      n.scale.setScalar(0.001);
      scene.add(n);
      nests.push(n);
    }
  }
  // ferns and bushes
  for (let i = 0; i < 40; i++) {
    const x = (R() - 0.5) * 30, z = 4 - R() * 22;
    if (Math.abs(x - A_FR.x) < 1.6 && Math.abs(z - A_FR.z) < 2) continue;
    add(scene, new THREE.IcosahedronGeometry(0.4 + R() * 0.6, 0), crownM[i % 3], [x, 0.2, z], [R(), R(), R()], [1, 0.6, 1]);
  }
  const ou = makeOrangutan();
  ou.root.scale.setScalar(0.55);
  scene.add(ou.root);
  const aff = makeAffan();
  scene.add(aff.root);
  const setNests = (k) => nests.forEach((n, i) => n.scale.setScalar(Math.max(0.001, 1.4 * Math.min(1, k * nests.length - i))));
  setNests(0);
  return { scene, sky, aff, ou, nest, nests, setNests };
}

// ------------------------------------------------------- nest in the canopy
export function buildNest() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x8ac8f0, 0xe8f4d8, -0.2, 0.6, 300);
  scene.add(sky);
  scene.fog = new THREE.Fog(0xc8e0c0, 12, 40);
  const hemi = new THREE.HemisphereLight(0xffffff, 0x5a7a3a, 1.4);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff0d0, 2.0);
  sun.position.set(5, 10, 8);
  scene.add(sun);
  const R = rng(871);
  const bark = std(0x6a4a32, 0.9, { flatShading: true });
  add(scene, new THREE.CylinderGeometry(0.55, 0.7, 14, 10), bark, [0, -7.2, -0.3]);
  const leafCols = [0x2f6e3a, 0x3c8448, 0x4a9a50];
  const crownM = leafCols.map((c) => std(c, 0.8, { flatShading: true }));
  for (let i = 0; i < 26; i++) {
    const a = R() * Math.PI * 2, rr = 4 + R() * 6;
    const x = Math.cos(a) * rr, z = Math.sin(a) * rr - 4;
    if (z > -2 && Math.abs(x) < 6) continue;
    add(scene, new THREE.IcosahedronGeometry(1.2 + R() * 1.6, 1), crownM[i % 3], [x, -2 + R() * 7, z]);
  }
  // branches that get bent down into the base
  const twig = std(0x7a5a36, 0.9, { flatShading: true });
  const leafM = std(0x3f9a44, 0.7, { flatShading: true });
  const branches = Array.from({ length: 9 }, (_, i) => {
    const piv = new THREE.Group();
    piv.position.set(0, 0, 0);
    scene.add(piv);
    add(piv, new THREE.CylinderGeometry(0.05, 0.09, 2.1, 7), twig, [1.05, 0, 0], [0, 0, -Math.PI / 2]);
    for (let k = 0; k < 3; k++) add(piv, new THREE.IcosahedronGeometry(0.22, 0), leafM, [1.5 + k * 0.25, 0.1, (R() - 0.5) * 0.3], [R(), R(), R()], [1, 0.5, 1]);
    piv.userData = { a: (i / 9) * Math.PI * 2 + 0.2 };
    return piv;
  });
  // woven mattress and leafy rim
  const mat = add(scene, new THREE.CylinderGeometry(1.35, 1.0, 0.28, 28), std(0x8a6a3e, 0.95, { flatShading: true }), [0, 0.12, 0]);
  const rim = [];
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    rim.push(add(scene, new THREE.SphereGeometry(0.34, 10, 8), leafM, [Math.cos(a) * 1.45, 0.38, Math.sin(a) * 1.45], [0, -a, 0.4], [1.2, 0.35, 0.7]));
  }
  // leaf roof
  const roof = new THREE.Group();
  roof.position.set(0, 3.2, 0.2);
  scene.add(roof);
  const bigLeaf = std(0x3a8a3e, 0.6, { side: THREE.DoubleSide });
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    add(roof, new THREE.SphereGeometry(1, 16, 8), bigLeaf, [Math.cos(a) * 0.9, -0.2 + (i % 2) * 0.1, Math.sin(a) * 0.9], [0.45 * Math.sin(a), 0, -0.45 * Math.cos(a)], [1.2, 0.08, 0.7]);
  }
  add(roof, new THREE.SphereGeometry(1, 16, 8), bigLeaf, [0, 0.1, 0], [0, 0, 0], [1.1, 0.08, 1.1]);
  // rain
  const rainM = new THREE.MeshBasicMaterial({ color: 0xcfe8ff, transparent: true, opacity: 0.6 });
  const drops = Array.from({ length: 160 }, () => {
    const m = add(scene, new THREE.BoxGeometry(0.025, 0.5, 0.025), rainM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.userData = { x: (R() - 0.5) * 12, z: (R() - 0.5) * 8 - 1, ph: R() };
    return m;
  });
  const mom = makeOrangutan();
  mom.root.scale.setScalar(0.8);
  mom.root.userData.y0 = 0.1;
  scene.add(mom.root);
  const baby = makeOrangutan({ fur: 0xd8743a });
  baby.root.scale.setScalar(0.42);
  baby.root.userData.y0 = 0.3;
  baby.root.position.set(1.75, 0.3, 0.55);
  baby.root.rotation.y = -0.9;
  baby.root.visible = false;
  scene.add(baby.root);
  const set = (t, { bend = 1, weave = 1, roofK = 0, rain = 0 } = {}) => {
    branches.forEach((p, i) => {
      p.rotation.set(0, p.userData.a + 0.5 * bend, THREE.MathUtils.lerp(1.0 + 0.1 * Math.sin(i * 2.3), 0.05, bend));
    });
    const w = THREE.MathUtils.clamp(weave, 0, 1);
    mat.scale.set(Math.max(0.001, w), Math.max(0.001, w), Math.max(0.001, w));
    rim.forEach((r, i) => (r.visible = w * rim.length > i));
    roof.scale.setScalar(Math.max(0.001, roofK));
    roof.visible = roofK > 0.01;
    drops.forEach((d) => {
      d.visible = rain > 0;
      const u = (t * 1.6 + d.userData.ph) % 1;
      d.position.set(d.userData.x, 7 - u * 9, d.userData.z);
    });
    rainM.opacity = 0.6 * rain;
    hemi.intensity = 1.4 - 0.5 * rain;
    sun.intensity = 2.0 - 1.2 * rain;
  };
  set(0);
  return { scene, sky, mom, baby, set, roof };
}

// ------------------------------------------------------------------ map
const S = 0.42;
const ll = (pts) => pts.map(([lon, lat]) => new THREE.Vector2((lon - 108) * S, (lat - 1) * S));
const SUMATRA = ll([[95.3, 5.6], [97.5, 5.2], [100.3, 2.2], [104.0, -1.0], [106.0, -3.0], [105.8, -5.9], [104.5, -5.9], [102.3, -4.0], [100.5, -1.5], [98.7, 1.7], [96.0, 3.5]]);
const BORNEO = ll([[109.0, 1.5], [109.6, 2.0], [111.0, 2.0], [113.0, 3.2], [115.4, 5.0], [116.8, 7.0], [117.7, 6.0], [119.3, 5.2], [118.0, 4.4], [118.5, 1.0], [117.5, 0.5], [116.5, -2.5], [116.0, -4.0], [114.6, -3.8], [111.5, -3.0], [110.2, -2.9], [109.6, -1.0]]);
const PENINSULA = ll([[98.3, 11.5], [106.5, 11.5], [105.2, 9.0], [102.6, 8.2], [101.3, 6.9], [102.3, 6.2], [103.4, 4.5], [103.5, 2.7], [104.3, 1.4], [103.4, 1.3], [101.3, 2.8], [100.3, 4.2], [100.1, 6.4], [99.3, 7.6], [98.5, 9.0]]);
const JAVA = ll([[105.2, -5.9], [106.8, -6.0], [110.5, -6.8], [114.5, -7.6], [114.4, -8.6], [110.5, -8.2], [106.4, -7.4], [105.3, -6.8]]);
const inside = (pts, x, y) => {
  let c = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    if ((pts[i].y > y) !== (pts[j].y > y) && x < ((pts[j].x - pts[i].x) * (y - pts[i].y)) / (pts[j].y - pts[i].y) + pts[i].x) c = !c;
  }
  return c;
};
export const MAP_AT = { borneo: V((114 - 108) * S, 0.4, -(1 - 1) * S), sumatra: V((101.2 - 108) * S, 0.4, -(0.5 - 1) * S) };

export function buildMap() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x8ad0ff, 0xeaf6ff, -0.2, 0.6, 300);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x6a8aa0, 1.5));
  const sun = new THREE.DirectionalLight(0xffffff, 1.6);
  sun.position.set(-4, 12, 8);
  scene.add(sun);
  add(scene, new THREE.PlaneGeometry(80, 80), std(0x4aa8e8, 0.4), [0, 0, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  const R = rng(872);
  const land = (pts, col, h = 0.3) => {
    const geo = new THREE.ExtrudeGeometry(new THREE.Shape(pts), { depth: h, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 2 });
    return add(scene, geo, std(col, 0.85), [0, 0, 0], [-Math.PI / 2, 0, 0]);
  };
  const isl = { sumatra: land(SUMATRA, 0x5aba5a), borneo: land(BORNEO, 0x5aba5a) };
  land(PENINSULA, 0xc8c8a0, 0.2);
  land(JAVA, 0xc8c8a0, 0.2);
  const treeM = std(0x2f7a3a, 0.8, { flatShading: true });
  for (const pts of [SUMATRA, BORNEO]) {
    let n = 0;
    const xs = pts.map((p) => p.x), ys = pts.map((p) => p.y);
    while (n < 40) {
      const x = Math.min(...xs) + R() * (Math.max(...xs) - Math.min(...xs));
      const y = Math.min(...ys) + R() * (Math.max(...ys) - Math.min(...ys));
      if (!inside(pts, x, y)) continue;
      add(scene, new THREE.ConeGeometry(0.12, 0.38, 6), treeM, [x, 0.55, -y]);
      n++;
    }
  }
  const apes = ['borneo', 'sumatra'].map((k) => {
    const o = makeOrangutan();
    o.root.scale.setScalar(0.42);
    o.root.position.copy(MAP_AT[k]);
    o.root.userData.y0 = 0.4;
    scene.add(o.root);
    return o;
  });
  return { scene, sky, isl, apes };
}
