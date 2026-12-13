// Episode 122 sets:
//  - the Episode 052 park with a twisty branch growing out of the hibiscus
//    bush; a cute low-poly chameleon (sesumpah) on it that can change colour
//    smoothly from green to yellow, orange and red, and a second chameleon
//    for the "chat";
//  - the skin cell: a slice of green skin on top, a see-through cell below it
//    packed with a lattice of tiny glittering crystals that can sit close
//    together or spread apart; a beam of white light comes in and bounces off
//    the crystals as green, or as yellow, orange and red when they spread;
//    a little chameleon in the corner turns the same colour;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glow } from '../../shared/props.js';
import { std, gradientSky, taper } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { park, A_PK } from '../_lib/b3sets.js';

export { A_PK };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// ------------------------------------------------------------- colours
// k: 0 green (calm) -> 0.33 yellow -> 0.66 orange -> 1 red (excited)
const STOPS = [0x3cc44a, 0xffd23a, 0xff8a2a, 0xe8402a].map((c) => new THREE.Color(c));
export function skinColor(k, out = new THREE.Color()) {
  const x = Math.max(0, Math.min(0.9999, k)) * 3;
  const i = Math.floor(x);
  return out.copy(STOPS[i]).lerp(STOPS[i + 1], x - i);
}
export const HEX = { hijau: '#3cc44a', kuning: '#ffd23a', oren: '#ff8a2a', merah: '#e8402a' };

// ------------------------------------------------------------- the chameleon
// ~1.1 long along +x (head at +x), standing on a branch at y = 0.
export function makeChameleon() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const skin = std(0x3cc44a, 0.45, { emissive: 0x000000, emissiveIntensity: 0.25 });
  const spotM = std(0x9af06a, 0.45);
  const dark = std(0x1a2a1a, 0.4);
  // body: tall and thin
  add(body, new THREE.SphereGeometry(1, 24, 18), skin, [0, 0.34, 0], [0, 0, -0.08], [0.46, 0.3, 0.19]);
  // back crest
  for (let i = 0; i < 7; i++) add(body, new THREE.ConeGeometry(0.035, 0.08, 6), skin, [-0.3 + i * 0.1, 0.64 - Math.abs(i - 3) * 0.012, 0], [0, 0, 0.0], [1, 1, 0.6]);
  // side spots / stripe
  for (const s of [-1, 1]) {
    for (let i = 0; i < 4; i++) add(body, new THREE.SphereGeometry(0.05, 12, 8), spotM, [-0.24 + i * 0.15, 0.36 + 0.04 * Math.sin(i * 2), s * 0.155], [0, s * 0.3, 0], [1.1, 0.8, 0.3]);
    add(body, new THREE.CapsuleGeometry(0.025, 0.55, 4, 10), spotM, [0.02, 0.24, s * 0.155], [0, 0, Math.PI / 2 - 0.08], [1, 1, 0.6]);
  }
  // head with a casque
  const head = new THREE.Group();
  head.position.set(0.44, 0.4, 0);
  body.add(head);
  add(head, new THREE.SphereGeometry(1, 20, 16), skin, [0.08, 0, 0], [0, 0, -0.1], [0.22, 0.17, 0.15]);
  add(head, new THREE.ConeGeometry(0.13, 0.28, 4), skin, [-0.04, 0.14, 0], [0, 0, 0.7], [1, 1, 0.55]);
  add(head, new THREE.ConeGeometry(0.1, 0.16, 12), skin, [0.27, -0.03, 0], [0, 0, -Math.PI / 2], [1, 1, 0.8]); // snout
  // mouth line (smile)
  add(head, new THREE.TorusGeometry(0.13, 0.008, 6, 20, 1.6), dark, [0.12, -0.03, 0], [0, 0, -2.6], [1, 1, 1], false);
  // turret eyes
  const eyes = [-1, 1].map((s) => {
    const eye = new THREE.Group();
    eye.position.set(0.11, 0.04, s * 0.12);
    head.add(eye);
    add(eye, new THREE.SphereGeometry(0.085, 16, 12), skin, [0, 0, 0], [0, 0, 0], [1, 1, 1]);
    const look = new THREE.Group();
    eye.add(look);
    add(look, new THREE.SphereGeometry(0.05, 12, 10), std(0xffffff, 0.3), [0, 0, s * 0.062], [0, 0, 0], [1, 1, 0.5], false);
    add(look, new THREE.SphereGeometry(0.03, 10, 8), std(0x111111, 0.2), [0.005, 0, s * 0.084], [0, 0, 0], [1, 1, 0.5], false);
    add(look, new THREE.SphereGeometry(0.011, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), [0.018, 0.016, s * 0.098], [0, 0, 0], [1, 1, 1], false);
    return { eye, look, s };
  });
  // legs: shoulder/hip -> elbow -> mitten foot on the branch
  const legM = skin;
  const legs = [[0.24, 1], [0.24, -1], [-0.22, 1], [-0.22, -1]].map(([x, s]) => {
    const g = new THREE.Group();
    g.position.set(x, 0.26, s * 0.13);
    body.add(g);
    add(g, new THREE.CapsuleGeometry(0.035, 0.12, 4, 8), legM, [0.03, -0.06, s * 0.03], [0.5 * s, 0, 0.5], [1, 1, 1]);
    add(g, new THREE.CapsuleGeometry(0.03, 0.12, 4, 8), legM, [0.06, -0.17, s * 0.05], [-0.3 * s, 0, -0.3], [1, 1, 1]);
    add(g, new THREE.SphereGeometry(0.045, 10, 8), legM, [0.08, -0.26, s * 0.03], [0, 0, 0], [1.2, 0.7, 1.3]);
    return g;
  });
  // curled tail
  const pts = [];
  for (let i = 0; i <= 40; i++) {
    const u = i / 40;
    if (u < 0.35) pts.push(V(-0.4 - u * 0.9, 0.32 - u * 0.4, 0));
    else {
      const a = (u - 0.35) / 0.65 * Math.PI * 1.7;
      const r = 0.2 * (1 - (u - 0.35) * 0.9);
      pts.push(V(-0.72 - Math.sin(a) * r, 0.0 - r + Math.cos(a) * r - (u - 0.35) * 0.1, 0));
    }
  }
  taper(body, new THREE.CatmullRomCurve3(pts), 0.085, 0.022, skin, 36, 1);
  const set = (t, { k = 0, look = 0, nod = 0 } = {}) => {
    skinColor(k, skin.color);
    skin.emissive.copy(skin.color).multiplyScalar(0.35);
    spotM.color.copy(skin.color).lerp(new THREE.Color(0xffffe0), 0.3);
    body.position.y = 0.01 * Math.sin(t * 2);
    head.rotation.z = 0.08 * nod * Math.sin(t * 9) + 0.04 * Math.sin(t * 1.3);
    eyes.forEach((e, i) => {
      e.look.rotation.set(0, (0.6 * Math.sin(t * 0.9 + i * 2.3) + look) * e.s * 0.6, 0.3 * Math.sin(t * 0.7 + i));
    });
  };
  set(0);
  return { root, body, head, set, skin };
}

// ------------------------------------------------------------- park + branch
export const PERCH = V(A_PK.x - 1.15, 2.35, A_PK.z + 0.55);
export function buildPark122() {
  const w = park();
  const s = w.scene;
  const bark = std(0x7a5232, 0.8);
  const leafM = std(0x3a9a42, 0.7);
  // a twisty branch out of the bush, flat where the chameleon sits
  const pts = [V(A_PK.x - 1.9, 0.9, A_PK.z - 0.5), V(A_PK.x - 1.95, 1.7, A_PK.z - 0.1), V(A_PK.x - 1.75, 2.25, A_PK.z + 0.35), PERCH.clone().add(V(-0.35, -0.04, 0)), PERCH.clone().add(V(0.5, -0.02, 0)), PERCH.clone().add(V(0.95, 0.12, -0.05))];
  const curve = new THREE.CatmullRomCurve3(pts);
  add(s, new THREE.TubeGeometry(curve, 60, 0.065, 10, false), bark, [0, 0, 0]);
  add(s, new THREE.SphereGeometry(0.065, 10, 8), bark, pts[pts.length - 1].toArray());
  // a few leaves on the branch
  const R = rng(122);
  for (let i = 0; i < 6; i++) {
    const p = curve.getPoint(0.35 + i * 0.12);
    add(s, new THREE.SphereGeometry(0.16, 10, 8), leafM, p.clone().add(V((R() - 0.5) * 0.2, 0.12, (R() - 0.5) * 0.3)).toArray(), [R(), R(), R()], [1, 0.35, 0.6]);
  }
  const cham = makeChameleon();
  cham.root.scale.setScalar(0.55);
  cham.root.position.copy(PERCH).add(V(0, 0.07, 0));
  cham.root.rotation.y = 0.35;
  s.add(cham.root);
  // a friend for the chat, on the far end of the branch, facing back
  const cham2 = makeChameleon();
  cham2.root.scale.setScalar(0.5);
  cham2.root.position.copy(PERCH).add(V(0.9, 0.17, -0.05));
  cham2.root.rotation.y = Math.PI - 0.25;
  cham2.root.visible = false;
  s.add(cham2.root);
  return { ...w, cham, cham2, branch: curve };
}

// ------------------------------------------------------------- the skin cell
export function buildCell() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x8a9aff, 0x2ab8a0, -0.4, 0.7);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x5a7a8a, 1.6));
  const key = new THREE.DirectionalLight(0xffffff, 1.8);
  key.position.set(-4, 8, 8);
  scene.add(key);
  const R = rng(1220);
  for (let i = 0; i < 12; i++) {
    const b = glow([0xffffff, 0xe8fff0, 0xfff8d8][i % 3], 2 + R() * 3, 0.25);
    b.position.set((R() - 0.5) * 18, R() * 16 - 6, -10 - R() * 6);
    scene.add(b);
  }
  // skin slice on top (bumpy), tinted with the colour
  const skinM = std(0x3cc44a, 0.5, { emissive: 0x000000 });
  const slab = new THREE.Group();
  slab.position.set(0, 3.45, -0.4);
  scene.add(slab);
  add(slab, new THREE.BoxGeometry(9, 0.45, 1.6), skinM, [0, 0, 0]);
  for (let i = 0; i < 16; i++) add(slab, new THREE.SphereGeometry(0.3, 14, 10), skinM, [-4.2 + i * 0.56, 0.2, 0.2 + (i % 2) * 0.3], [0, 0, 0], [1, 0.55, 1]);
  // the cell: a see-through rounded blob with a membrane and a nucleus
  const cell = new THREE.Group();
  scene.add(cell);
  const cellM = new THREE.MeshPhysicalMaterial({ color: 0xf0fbff, roughness: 0.15, transparent: true, opacity: 0.35, clearcoat: 1, depthWrite: false });
  const memM = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.BackSide, transparent: true, opacity: 0.8, depthWrite: false });
  add(cell, new THREE.SphereGeometry(1, 48, 32), cellM, [0, 0, 0], [0, 0, 0], [2.25, 1.3, 0.6], false);
  add(cell, new THREE.SphereGeometry(1, 48, 32), memM, [0, 0, 0], [0, 0, 0], [2.33, 1.38, 0.64], false).renderOrder = -1;
  add(cell, new THREE.SphereGeometry(0.3, 24, 16), std(0xb88af0, 0.4, { transparent: true, opacity: 0.8 }), [-1.55, -0.75, -0.2], [0, 0, 0], [1, 0.8, 0.6], false);
  cell.position.set(0, 1.75, -0.4);
  // the crystal lattice: one layer facing us
  const crysM = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, metalness: 0.1, iridescence: 1, iridescenceIOR: 1.8, emissive: 0x9ae8ff, emissiveIntensity: 0.45, clearcoat: 1 });
  const NX = 6, NY = 4;
  const crystals = [];
  for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) {
    const m = add(cell, new THREE.OctahedronGeometry(0.17, 0), crysM, [0, 0, 0], [R() * 0.6, R() * 3, R() * 0.6], [1, 1.3, 1], false);
    m.userData.ij = [i - (NX - 1) / 2, j - (NY - 1) / 2];
    m.userData.spin = R() * 1.5 + 0.5;
    crystals.push(m);
  }
  // light beams: in from the upper left, out to the upper right
  const HIT = V(0, 2.5, 0.5);
  const beam = (col, w = 0.08) => {
    const g = new THREE.Group();
    const m = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.95, depthWrite: false });
    const core = add(g, new THREE.CylinderGeometry(w, w, 1, 12), m, [0, 0.5, 0], [0, 0, 0], [1, 1, 1], false);
    const outer = add(g, new THREE.CylinderGeometry(w * 2.4, w * 2.4, 1, 16), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.3, depthWrite: false }), [0, 0.5, 0], [0, 0, 0], [1, 1, 1], false);
    const tip = add(g, new THREE.ConeGeometry(w * 3, w * 5, 16), new THREE.MeshBasicMaterial({ color: col }), [0, 1, 0], [0, 0, 0], [1, 1, 1], false);
    g.renderOrder = 5;
    scene.add(g);
    return { g, m, outer, tip, core };
  };
  const inB = beam(0xfffbe8);
  const outB = beam(0x3cc44a, 0.1);
  const IN_FROM = V(-1.9, 5.7, 0.5), OUT_TO = V(1.9, 5.7, 0.5);
  const hitGlow = glow(0xffffff, 1.4, 0);
  hitGlow.position.copy(HIT);
  scene.add(hitGlow);
  const sunG = glow(0xfff2b0, 1.8, 0);
  sunG.position.copy(IN_FROM);
  scene.add(sunG);
  // aim a beam from a to b, drawn to fraction k
  const aim = (b, a, c, k) => {
    const d = c.clone().sub(a);
    const len = d.length() * Math.max(0.001, k);
    b.g.position.copy(a);
    b.g.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
    b.core.scale.y = b.outer.scale.y = len;
    b.core.position.y = b.outer.position.y = len / 2;
    b.tip.position.y = len;
    b.g.visible = k > 0.01;
  };
  // a little chameleon in the corner that shows the colour
  const mini = makeChameleon();
  mini.root.scale.setScalar(1.0);
  mini.root.position.set(1.55, 4.45, 0.2);
  mini.root.rotation.y = -0.5;
  scene.add(mini.root);
  const miniBranch = add(scene, new THREE.CylinderGeometry(0.05, 0.05, 1.8, 10), std(0x7a5232, 0.8), [1.55, 4.43, 0.2], [0, -0.5, Math.PI / 2], [1, 1, 1]);
  // spread: 0 close together (calm), 1 spread apart (excited)
  const set = (t, { spread = 0, k = 0, inK = 0, outK = 0, cellK = 1, miniK = 1 } = {}) => {
    const gap = 0.42 + 0.2 * spread;
    cell.scale.set(1 + 0.1 * spread, 1 + 0.1 * spread, 1).multiplyScalar(Math.max(0.001, cellK));
    crystals.forEach((m) => {
      const [i, j] = m.userData.ij;
      m.position.set(i * gap, j * gap * 0.95 - 0.05, 0.1);
      m.rotation.y = t * m.userData.spin;
    });
    crysM.emissiveIntensity = 0.4 + 0.15 * Math.sin(t * 5);
    const col = skinColor(k);
    skinM.color.copy(col);
    skinM.emissive.copy(col).multiplyScalar(0.2);
    aim(inB, IN_FROM, HIT, inK);
    aim(outB, HIT, OUT_TO, outK);
    for (const mm of [outB.m, outB.outer.material, outB.tip.material]) mm.color.copy(col);
    hitGlow.material.opacity = inK > 0.95 ? 0.9 : 0;
    sunG.material.opacity = inK > 0.01 ? 0.9 : 0;
    mini.root.visible = miniK > 0.01;
    miniBranch.visible = miniK > 0.01;
    mini.set(t, { k });
  };
  set(0);
  return { scene, sky, set, cell, slab, crystals, mini, hit: () => HIT.clone(), outTo: () => OUT_TO.clone(), inFrom: () => IN_FROM.clone() };
}
