// Episode 081 sets:
//  - the Episode 038 kitchen with Mama and Affan (on his stool) and a durian on
//    the island that splits open to show its yellow pulp, plus a glass of water;
//  - the smell stage: a giant pulp lobe giving off tiny coloured smell
//    molecules, and three smell "friends": an onion, a cheese wedge, a fruit;
//  - the forest: a durian tree, a fallen durian, the Episode 080 elephant that
//    follows the smell, and a sapling growing from a carried seed;
//  - the signs stage: a hotel door and a bus, each with a "no durians" sign;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng } from '../../shared/core.js';
import { add, glow, makeTree } from '../../shared/props.js';
import { std, gradientSky, makeStage, canvasTex } from '../../shared/epkit.js';
import { RoundedBoxGeometry } from '../005-bulan-ikut-kereta/worlds.js';
import { buildKitchen, ISLAND_TOP, AFF_POS, MAMA_POS, AFF_SCALE } from '../038-bawang-menangis/worlds.js';
import { makeElephant } from '../080-belalai-gajah/worlds.js';
import { makeBus } from '../072-haiwan-terbesar-terkecil/worlds.js';

export { ISLAND_TOP, AFF_POS, MAMA_POS, AFF_SCALE };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// --------------------------------------------------------------- durian
// a spiky green-brown fruit; open 0..1 splits it into two halves showing pulp
export function makeDurian(s = 1) {
  const g = new THREE.Group();
  const husk = std(0x8a9a3a, 0.8, { emissive: 0x1a2008, emissiveIntensity: 0.2 });
  const spikeM = std(0x7a8a30, 0.7);
  const pulpM = std(0xffd84a, 0.5, { emissive: 0x6a5010, emissiveIntensity: 0.25 });
  const halves = [-1, 1].map((side) => {
    const h = new THREE.Group();
    g.add(h);
    const shell = add(h, new THREE.SphereGeometry(1, 32, 24, side > 0 ? Math.PI / 2 : -Math.PI / 2, Math.PI), husk, [0, 0, 0], [0, 0, 0], [1, 1.15, 1]);
    shell.material.side = THREE.DoubleSide;
    const R = rng(side > 0 ? 81 : 82);
    for (let i = 0; i < 70; i++) {
      const u = R(), v = R();
      const th = (side > 0 ? -Math.PI / 2 : Math.PI / 2) + u * Math.PI, ph = Math.acos(2 * v - 1);
      const n = V(Math.sin(ph) * Math.cos(th), Math.cos(ph) * 1.15, Math.sin(ph) * Math.sin(th));
      const m = add(h, new THREE.ConeGeometry(0.09, 0.26, 6), spikeM, n.clone().multiplyScalar(1.0).toArray(), [0, 0, 0], [1, 1, 1]);
      m.quaternion.setFromUnitVectors(V(0, 1, 0), n.clone().normalize());
    }
    // pulp lobes on the cut face (plane x = 0 for the halves after the split)
    for (let i = 0; i < 3; i++) add(h, new THREE.SphereGeometry(0.33, 18, 14), pulpM, [-side * 0.1, 0.55 - i * 0.5, 0], [0, 0, 0], [0.55, 1.1, 0.75]);
    add(h, new THREE.CircleGeometry(0.98, 32), std(0xf6f0d0, 0.8, { side: THREE.DoubleSide }), [side * 0.02, 0, 0], [0, side * Math.PI / 2, 0], [1, 1.15, 1]);
    h.userData.side = side;
    return h;
  });
  add(g, new THREE.CylinderGeometry(0.06, 0.08, 0.4, 8), std(0x6a5a30, 0.7), [0, 1.3, 0]);
  g.scale.setScalar(s);
  g.userData.setOpen = (k) => {
    halves.forEach((h) => {
      const sd = h.userData.side;
      h.position.set(sd * 0.75 * k, 0, 0);
      h.rotation.set(0, sd * 1.25 * k, 0);
    });
  };
  g.userData.setOpen(0);
  return g;
}

// ------------------------------------------------------------- kitchen
export const DURIAN_AT = V(0.75, ISLAND_TOP + 0.36, -0.75);
export function buildKitchen81() {
  const w = buildKitchen();
  for (const k of ['knife', 'onion', 'coldOnion']) if (w[k]) w[k].visible = false;
  w.shine.visible = false;
  w.pieces && w.pieces.forEach && w.pieces.forEach((p) => (p.visible = false));
  if (w.pieces && w.pieces.isObject3D) w.pieces.visible = false;
  w.tears.forEach((d) => (d.visible = false));
  const durian = makeDurian(0.32);
  durian.position.copy(DURIAN_AT);
  w.scene.add(durian);
  add(w.scene, new THREE.CylinderGeometry(0.42, 0.36, 0.05, 32), std(0xffffff, 0.3), [DURIAN_AT.x, ISLAND_TOP + 0.03, DURIAN_AT.z]);
  const glass = new THREE.Group();
  add(glass, new THREE.CylinderGeometry(0.09, 0.08, 0.26, 18), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.35 }), [0, 0, 0]);
  add(glass, new THREE.CylinderGeometry(0.08, 0.07, 0.2, 18), new THREE.MeshStandardMaterial({ color: 0x9fd8ff, roughness: 0.1, transparent: true, opacity: 0.8 }), [0, -0.02, 0]);
  w.scene.add(glass);
  return { ...w, durian, glass };
}

// ------------------------------------------------------------ smell stage
function makeOnion() {
  const g = new THREE.Group();
  add(g, new THREE.SphereGeometry(0.6, 24, 18), std(0xa05ab8, 0.5), [0, 0, 0], [0, 0, 0], [1, 0.9, 1]);
  add(g, new THREE.ConeGeometry(0.2, 0.5, 12), std(0x8a4aa0, 0.5), [0, 0.65, 0]);
  return g;
}
function makeCheese() {
  const g = new THREE.Group();
  const sh = new THREE.Shape();
  sh.moveTo(0, 0);
  sh.lineTo(1.2, 0);
  sh.lineTo(0, 0.8);
  sh.closePath();
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.6, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 2 });
  geo.translate(-0.4, -0.3, -0.3);
  add(g, geo, std(0xffd84a, 0.6), [0, 0, 0]);
  for (const [x, y] of [[0.0, -0.05], [0.3, -0.15], [-0.2, 0.15]]) add(g, new THREE.SphereGeometry(0.09, 12, 10), std(0xd8a820, 0.6), [x, y, 0.32]);
  return g;
}
function makePeach() {
  const g = new THREE.Group();
  add(g, new THREE.SphereGeometry(0.55, 24, 18), std(0xff9ab8, 0.5, { emissive: 0x401020, emissiveIntensity: 0.2 }), [0, 0, 0]);
  add(g, new THREE.SphereGeometry(0.25, 14, 10), std(0x5fc46a, 0.6), [0.25, 0.55, 0], [0, 0, 0.6], [1.2, 0.3, 0.6]);
  return g;
}
export function buildSmell() {
  const st = makeStage({ top: 0xfff4c0, bot: 0xfff8e8, floor: null });
  const s = st.scene;
  const big = makeDurian(2.4);
  big.position.set(0, 3.0, -1);
  s.add(big);
  big.userData.setOpen(1);
  const R = rng(811);
  const cols = [0xa05ab8, 0xffd84a, 0xff9ab8, 0x5fe08a, 0x6cc6ff];
  const mols = Array.from({ length: 30 }, (_, i) => {
    const m = new THREE.Group();
    const c = cols[i % cols.length];
    add(m, new THREE.SphereGeometry(0.12, 12, 10), std(c, 0.3, { emissive: c, emissiveIntensity: 0.4 }), [-0.08, 0, 0], [0, 0, 0], [1, 1, 1], false);
    add(m, new THREE.SphereGeometry(0.09, 12, 10), std(0xffffff, 0.3), [0.1, 0.05, 0], [0, 0, 0], [1, 1, 1], false);
    m.userData = { x: (R() - 0.5) * 3, z: 1.2 + R() * 1.2, ph: R(), sp: 0.15 + R() * 0.12 };
    s.add(m);
    return m;
  });
  const friends = [makeOnion(), makeCheese(), makePeach()];
  friends.forEach((f) => s.add(f));
  // on: molecule stream 0..1; f: [onion, cheese, peach] pop 0..1
  function set(t, on, f = [0, 0, 0]) {
    mols.forEach((m) => {
      const u = m.userData;
      const life = (t * u.sp + u.ph) % 1;
      m.visible = on > 0.02;
      m.position.set(u.x + Math.sin(t * 2 + u.ph * 9) * 0.3, 2.6 + life * 8, u.z);
      m.rotation.set(t + u.ph, t * 1.3, 0);
      m.scale.setScalar(on * (1 - 0.6 * life) * 1.4);
    });
    friends.forEach((fr, i) => {
      fr.visible = f[i] > 0.01;
      fr.position.set(-2.4 + i * 2.4, 7.2 + 0.15 * Math.sin(t * 2 + i), 1.5);
      fr.rotation.y = t * 0.8 + i;
      fr.scale.setScalar(Math.max(0.001, f[i]));
    });
  }
  set(0, 0);
  return { ...st, big, set };
}

// ---------------------------------------------------------------- forest
export const TREE_AT = V(-3, 0, -2), FALLEN = V(0.4, 0.35, 0.6), SPROUT = V(14, 0, 1);
export function buildForest() {
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xcfe4c8, 30, 110);
  const sky = gradientSky(0x6fb0e0, 0xe0f0d8, -0.2, 0.6, 300);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xfff6e0, 0x5a7a4a, 1.4));
  const key = new THREE.DirectionalLight(0xfff0d8, 2.3);
  key.position.set(-8, 18, 12);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -20, right: 20, top: 16, bottom: -4, far: 70 });
  key.shadow.bias = -0.0004;
  scene.add(key);
  add(scene, new THREE.PlaneGeometry(300, 300), std(0x6aa84a, 0.95), [0, 0, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false).receiveShadow = true;
  const R = rng(812);
  for (let i = 0; i < 34; i++) {
    const tr = makeTree(R, { scale: 1.2 + R() * 1.0, leaf: [0x2f7e45, 0x3c9452, 0x27713c] });
    tr.position.set(-30 + R() * 60, 0, -10 - R() * 20);
    scene.add(tr);
  }
  // the durian tree: a tall trunk with fruit hanging
  const tree = new THREE.Group();
  tree.position.copy(TREE_AT);
  scene.add(tree);
  add(tree, new THREE.CylinderGeometry(0.45, 0.7, 12, 14), std(0x6b4a32, 0.8), [0, 6, 0]);
  for (let i = 0; i < 10; i++) add(tree, new THREE.SphereGeometry(2 + R() * 1.2, 16, 12), std([0x3c8a40, 0x2f7a3a, 0x4a9a48][i % 3], 0.85), [(R() - 0.5) * 6, 11 + R() * 3, (R() - 0.5) * 4]);
  for (let i = 0; i < 5; i++) {
    const d = makeDurian(0.35);
    d.position.set((R() - 0.5) * 4, 9.6 - R(), 1.5 + R());
    tree.add(d);
  }
  const fallen = makeDurian(0.35);
  fallen.position.copy(FALLEN);
  fallen.rotation.z = 0.8;
  scene.add(fallen);
  const ele = makeElephant();
  ele.scale.setScalar(2.0);
  scene.add(ele);
  // smell waves (green arcs) and the sapling
  const sapling = new THREE.Group();
  sapling.position.copy(SPROUT);
  scene.add(sapling);
  add(sapling, new THREE.CylinderGeometry(0.05, 0.07, 1.2, 8), std(0x6b8a3a, 0.7), [0, 0.6, 0]);
  for (const s of [-1, 1]) add(sapling, new THREE.SphereGeometry(0.3, 12, 8), std(0x5fc46a, 0.7), [s * 0.25, 1.15, 0], [0, 0, s * 0.6], [1.3, 0.4, 0.8]);
  add(scene, new THREE.SphereGeometry(0.45, 16, 10), std(0x5a3a22, 0.95), [SPROUT.x, 0, SPROUT.z], [0, 0, 0], [1.4, 0.3, 1.2]);
  return { scene, sky, ele, fallen, sapling, tree };
}

// ----------------------------------------------------------------- signs
function noDurianTex(label) {
  return canvasTex(512, 640, (g, w, h) => {
    g.fillStyle = '#ffffff';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = '#17256b';
    g.lineWidth = 14;
    g.strokeRect(7, 7, w - 14, h - 14);
    // durian drawing
    g.fillStyle = '#8a9a3a';
    g.beginPath();
    g.ellipse(w / 2, 270, 120, 140, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#6a7a28';
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * Math.PI * 2;
      const x = w / 2 + Math.cos(a) * 125, y = 270 + Math.sin(a) * 145;
      g.beginPath();
      g.moveTo(x + Math.cos(a) * 26, y + Math.sin(a) * 26);
      g.lineTo(x + Math.cos(a + 1.6) * 14, y + Math.sin(a + 1.6) * 14);
      g.lineTo(x - Math.cos(a + 1.6) * 14, y - Math.sin(a + 1.6) * 14);
      g.fill();
    }
    g.strokeStyle = '#e8303a';
    g.lineWidth = 34;
    g.beginPath();
    g.arc(w / 2, 270, 200, 0, Math.PI * 2);
    g.stroke();
    g.beginPath();
    g.moveTo(w / 2 - 140, 130);
    g.lineTo(w / 2 + 140, 410);
    g.stroke();
    g.fillStyle = '#17256b';
    g.font = '800 64px "Baloo 2", sans-serif';
    g.textAlign = 'center';
    g.fillText(label, w / 2, 560);
  });
}
export function buildSigns() {
  const st = makeStage({ top: 0xbfe0ff, bot: 0xfff4e0, floor: 0xd8d4cc, radius: 14 });
  const s = st.scene;
  // a hotel entrance
  const hotel = new THREE.Group();
  hotel.position.set(-4.2, 0, -2);
  s.add(hotel);
  add(hotel, new RoundedBoxGeometry(6, 9, 2, 2, 0.1), std(0xf0e6d8, 0.6), [0, 4.5, -1]);
  const hs = canvasTex(512, 128, (g, w, h) => {
    g.fillStyle = '#17256b';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#ffcf33';
    g.font = '800 90px "Baloo 2", sans-serif';
    g.textAlign = 'center';
    g.fillText('HOTEL', w / 2, 98);
  });
  add(hotel, new THREE.PlaneGeometry(3.2, 0.8), new THREE.MeshBasicMaterial({ map: hs }), [0, 7.6, 0.02], [0, 0, 0], [1, 1, 1], false);
  add(hotel, new THREE.PlaneGeometry(2.4, 3.6), std(0x8fd0ff, 0.2, { emissive: 0x2a4a6a, emissiveIntensity: 0.3 }), [0, 1.8, 0.02], [0, 0, 0], [1, 1, 1], false);
  add(hotel, new THREE.PlaneGeometry(1.4, 1.75), new THREE.MeshBasicMaterial({ map: noDurianTex('HOTEL') }), [2.2, 2.6, 0.05], [0, 0, 0], [1, 1, 1], false);
  const bus = makeBus(1);
  bus.position.set(4.5, 0, 1.5);
  bus.rotation.y = -Math.PI / 2 + 0.25;
  bus.scale.setScalar(0.8);
  s.add(bus);
  const sticker = add(bus, new THREE.PlaneGeometry(1.2, 1.5), new THREE.MeshBasicMaterial({ map: noDurianTex('BAS') }), [3.6, 2.0, 1.28], [0, 0, 0], [1, 1, 1], false);
  return { ...st, hotel, bus, sticker };
}
void glow;
