// Episode 074 sets:
//  - a kampung yard: grass, trees, a wooden fence, a little coop with a straw
//    nest where a hen sits on her eggs; Affan watching (and later holding a
//    chick in his hands);
//  - the egg stage: a giant egg cut in half showing the white, the yolk and a
//    tiny spot that grows into a curled-up chick over 21 days;
//  - hatching: an egg that cracks while a chick with an egg tooth pokes out;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng } from '../../shared/core.js';
import { makeAffan } from '../../shared/affan.js';
import { add, glow, makeTree } from '../../shared/props.js';
import { std, makeStage, gradientSky } from '../../shared/epkit.js';
import { RoundedBoxGeometry } from '../005-bulan-ikut-kereta/worlds.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const NEST = V(-1.2, 0, -0.6);
export const A_YARD = V(1.0, 0, 1.0);

// a hen, facing +x
export function makeHen() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const fe = std(0xb8682a, 0.6);
  add(body, new THREE.SphereGeometry(0.6, 24, 16), fe, [0, 0.62, 0], [0, 0, 0.15], [1.25, 0.95, 0.95]);
  add(body, new THREE.SphereGeometry(0.42, 20, 14), std(0xd88a3a, 0.6), [0.32, 0.55, 0], [0, 0, 0], [1, 0.9, 0.85]);
  for (let i = 0; i < 4; i++) add(body, new THREE.ConeGeometry(0.14, 0.6, 8), std(i % 2 ? 0x2a2a2a : 0x6a3a1a, 0.5), [-0.72, 0.95 + i * 0.06, (i - 1.5) * 0.08], [0, 0, 0.9 + i * 0.12], [1, 1, 0.5]);
  for (const s of [-1, 1]) add(body, new THREE.SphereGeometry(0.34, 16, 10), std(0x9a5420, 0.6), [-0.05, 0.68, s * 0.5], [0, 0, 0.3], [1.2, 0.7, 0.35]);
  const head = new THREE.Group();
  head.position.set(0.62, 1.15, 0);
  body.add(head);
  add(head, new THREE.SphereGeometry(0.26, 18, 12), std(0xd88a3a, 0.6), [0, 0, 0]);
  for (let i = 0; i < 3; i++) add(head, new THREE.SphereGeometry(0.08, 10, 8), std(0xe0262a, 0.5), [-0.08 + i * 0.09, 0.26 - Math.abs(i - 1) * 0.03, 0]);
  add(head, new THREE.ConeGeometry(0.07, 0.18, 10), std(0xffc23a, 0.4), [0.3, -0.02, 0], [0, 0, -Math.PI / 2]);
  add(head, new THREE.SphereGeometry(0.06, 10, 8), std(0xe0262a, 0.5), [0.2, -0.17, 0], [0, 0, 0], [0.8, 1.3, 0.6]);
  for (const s of [-1, 1]) {
    add(head, new THREE.SphereGeometry(0.05, 10, 8), std(0xffffff, 0.3), [0.14, 0.06, s * 0.18], [0, 0, 0], [1, 1, 0.6], false);
    add(head, new THREE.SphereGeometry(0.03, 8, 6), std(0x101010, 0.3), [0.17, 0.06, s * 0.2], [0, 0, 0], [1, 1, 0.6], false);
  }
  const legs = new THREE.Group();
  root.add(legs);
  for (const s of [-1, 1]) add(legs, new THREE.CylinderGeometry(0.035, 0.035, 0.3, 8), std(0xffb02a, 0.5), [0.05, 0.15, s * 0.16]);
  return { root, body, head, legs };
}

// a fluffy chick, facing +x
export function makeChick(tooth = false) {
  const root = new THREE.Group();
  const y = std(0xffd84a, 0.8, { emissive: 0x403000, emissiveIntensity: 0.15 });
  add(root, new THREE.SphereGeometry(0.3, 20, 14), y, [0, 0.3, 0], [0, 0, 0], [1.1, 1, 1]);
  const head = new THREE.Group();
  head.position.set(0.18, 0.62, 0);
  root.add(head);
  add(head, new THREE.SphereGeometry(0.2, 18, 12), y, [0, 0, 0]);
  add(head, new THREE.ConeGeometry(0.05, 0.12, 10), std(0xff9a2a, 0.4), [0.22, -0.02, 0], [0, 0, -Math.PI / 2]);
  const egg = add(head, new THREE.ConeGeometry(0.02, 0.04, 8), std(0xffffff, 0.3), [0.25, 0.02, 0], [0, 0, -Math.PI / 2], [1, 1, 1], false);
  egg.visible = tooth;
  for (const s of [-1, 1]) {
    add(head, new THREE.SphereGeometry(0.045, 10, 8), std(0x101010, 0.3), [0.12, 0.06, s * 0.13], [0, 0, 0], [1, 1, 0.6], false);
    add(head, new THREE.SphereGeometry(0.015, 6, 4), std(0xffffff, 0.3), [0.14, 0.08, s * 0.15], [0, 0, 0], [1, 1, 1], false);
    add(root, new THREE.SphereGeometry(0.14, 12, 8), y, [-0.02, 0.34, s * 0.27], [0, 0, 0.4], [1.2, 0.5, 0.4]);
    add(root, new THREE.CylinderGeometry(0.02, 0.02, 0.12, 6), std(0xff9a2a, 0.5), [0.02, 0.04, s * 0.1]);
  }
  return { root, head, tooth: egg };
}

// ------------------------------------------------------------------- yard
export function buildYard() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x7ac0f4, 0xfff4e0, -0.2, 0.6, 300);
  scene.add(sky);
  scene.fog = new THREE.Fog(0xe8f4ff, 30, 90);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x6a8a4a, 1.3));
  const sun = new THREE.DirectionalLight(0xfff0d8, 2.2);
  sun.position.set(6, 12, 8);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  scene.add(sun);
  const R = rng(74);
  add(scene, new THREE.PlaneGeometry(200, 200), std(0x8ac05a, 0.95), [0, 0, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false).receiveShadow = true;
  for (let i = 0; i < 12; i++) {
    const tr = makeTree(R, { scale: 1.4 + R() * 0.8 });
    tr.position.set((R() - 0.5) * 30, 0, -9 - R() * 12);
    scene.add(tr);
  }
  // fence
  const wood = std(0xb08050, 0.8);
  for (let i = 0; i < 14; i++) add(scene, new THREE.BoxGeometry(0.14, 1.1, 0.1), wood, [-7 + i * 1.1, 0.55, -4.2]);
  for (const y of [0.4, 0.85]) add(scene, new THREE.BoxGeometry(15.5, 0.1, 0.08), wood, [0.15, y, -4.15]);
  // coop
  const coop = new THREE.Group();
  coop.position.set(NEST.x - 0.4, 0, NEST.z - 1.6);
  scene.add(coop);
  add(coop, new RoundedBoxGeometry(2.6, 1.8, 1.6, 2, 0.05), std(0xc88a50, 0.8), [0, 0.9, 0]);
  add(coop, new THREE.ConeGeometry(1.95, 0.9, 4), std(0xb8402a, 0.7), [0, 2.25, 0], [0, Math.PI / 4, 0], [1, 1, 0.65]);
  add(coop, new THREE.BoxGeometry(0.7, 0.8, 0.05), std(0x4a2a1a, 0.8), [0.4, 0.5, 0.81]);
  // straw nest
  const straw = std(0xe8c05a, 0.9);
  add(scene, new THREE.TorusGeometry(0.62, 0.22, 10, 24), straw, [NEST.x, 0.18, NEST.z], [Math.PI / 2, 0, 0]);
  add(scene, new THREE.CylinderGeometry(0.62, 0.5, 0.15, 24), straw, [NEST.x, 0.08, NEST.z]);
  const eggs = [];
  for (let i = 0; i < 3; i++) {
    const e = add(scene, new THREE.SphereGeometry(0.15, 16, 12), std(0xf6e8d4, 0.4), [NEST.x - 0.2 + i * 0.2, 0.26, NEST.z + (i % 2) * 0.12], [0, 0, 0.3], [1, 1.3, 1]);
    eggs.push(e);
  }
  const hen = makeHen();
  hen.root.position.set(NEST.x, 0.1, NEST.z);
  hen.root.rotation.y = 0.6;
  scene.add(hen.root);
  const chick = makeChick();
  chick.root.scale.setScalar(0.45);
  chick.root.visible = false;
  scene.add(chick.root);
  const aff = makeAffan();
  aff.root.scale.setScalar(0.55);
  scene.add(aff.root);
  return { scene, sky, hen, eggs, chick, aff };
}

// -------------------------------------------------------------- egg stage
export function buildEgg() {
  const st = makeStage({ top: 0xfff4e0, bot: 0xfffaf2, floor: null });
  const s = st.scene;
  const shell = add(s, new THREE.SphereGeometry(2.4, 48, 32, 0, Math.PI), std(0xf6e8d4, 0.45, { side: THREE.DoubleSide }), [0, 0, 0], [0, Math.PI, 0], [1, 1.3, 1]);
  const white = add(s, new THREE.CircleGeometry(2.3, 48), std(0xfff8ee, 0.3, { transparent: true, opacity: 0.9 }), [0, 0, 0.01], [0, 0, 0], [1, 1.3, 1], false);
  const yolk = add(s, new THREE.SphereGeometry(1.0, 32, 24), std(0xffc21a, 0.35, { emissive: 0x402000, emissiveIntensity: 0.2 }), [0, -0.3, 0.2], [0, 0, 0], [1, 1, 0.4]);
  const spot = add(s, new THREE.SphereGeometry(0.12, 16, 12), std(0xe0503a, 0.4), [0.2, 0.45, 0.6]);
  const embryo = makeChick();
  embryo.root.position.set(0.1, 0.0, 0.7);
  embryo.root.rotation.set(0, 0, 0.9);
  s.add(embryo.root);
  const warm = Array.from({ length: 6 }, (_, i) => {
    const g = glow(0xffa83a, 2.4, 0);
    g.userData = { a: (i / 6) * Math.PI * 2 };
    s.add(g);
    return g;
  });
  // grow 0..1: the spot becomes a chick, yolk shrinks; heat 0..1 warm glow
  const set = (t, grow, heat = 0) => {
    spot.visible = grow < 0.25;
    spot.scale.setScalar(1 + grow * 4);
    embryo.root.visible = grow >= 0.2;
    embryo.root.scale.setScalar(0.4 + 1.7 * Math.max(0, grow - 0.2) / 0.8);
    yolk.scale.set(1 - 0.6 * grow, 1 - 0.6 * grow, 0.4);
    warm.forEach((g) => {
      const u = g.userData;
      g.position.set(Math.cos(u.a + t * 0.6) * 2.9, Math.sin(u.a + t * 0.6) * 3.4, 0.4);
      g.material.opacity = 0.7 * heat;
    });
  };
  set(0, 0);
  return { ...st, set, shell, yolk, spot, embryo };
}

// ------------------------------------------------------------- hatching
export function buildHatch() {
  const st = makeStage({ top: 0xfff0c8, bot: 0xfffaf0, floor: 0xe8c05a, radius: 6 });
  const s = st.scene;
  const R = rng(741);
  const shellM = std(0xf6e8d4, 0.45, { side: THREE.DoubleSide });
  const bottom = add(s, new THREE.SphereGeometry(1, 40, 24, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), shellM, [0, 1.3, 0], [0, 0, 0], [1.2, 1.5, 1.2]);
  const top = add(s, new THREE.SphereGeometry(1, 40, 24, 0, Math.PI * 2, 0, Math.PI / 2), shellM, [0, 1.3, 0], [0, 0, 0], [1.2, 1.5, 1.2]);
  // zig-zag crack line around the middle
  const pts = [];
  for (let i = 0; i <= 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    pts.push(V(Math.cos(a) * 1.21, 1.3 + (i % 2 ? 0.12 : -0.08), Math.sin(a) * 1.21));
  }
  const crack = add(s, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 120, 0.03, 6, true), std(0x5a3a2a, 0.6), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  const chick = makeChick(true);
  chick.root.scale.setScalar(2.2);
  chick.root.position.set(0, 0.6, 0);
  chick.root.rotation.y = -Math.PI / 2 + 0.4;
  s.add(chick.root);
  // crack 0..1 (line grows), pop 0..1 (top lifts off), out 0..1 (chick rises)
  const set = (t, { crackK = 0, pop = 0, out = 0, peck = 0 } = {}) => {
    crack.visible = crackK > 0.02;
    crack.material.opacity = 1;
    crack.scale.set(1, 1, 1);
    crack.geometry.setDrawRange(0, Math.floor(crack.geometry.index.count * crackK / 6) * 6);
    top.position.set(0.8 * pop, 1.3 + 1.8 * pop, 0.3 * pop);
    top.rotation.set(0, 0, -1.2 * pop);
    chick.root.position.y = 0.4 + 0.6 * out;
    chick.head.rotation.z = -0.4 * peck * Math.max(0, Math.sin(t * 14));
    bottom.rotation.z = 0.05 * Math.sin(t * 20) * crackK * (1 - pop);
  };
  set(0);
  return { ...st, set, chick };
}
