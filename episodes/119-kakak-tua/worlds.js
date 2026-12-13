// Episode 119 sets:
//  - makeParrot(): a toy parrot (round body, white face patch with a black
//    eye, hooked beak with a hinged lower jaw and a thick round tongue,
//    two-tone wings, a long tail and gripping toes); MACAW (scarlet macaw)
//    and GREY (African grey with a red tail) colourings, plus a few jungle ones;
//  - the Episode 031 living room with Affan and a scarlet macaw on a wooden
//    T-perch with a food cup;
//  - the jungle tree: a big tree with two long branches and a flock of
//    parrots perched along them, background trees, leaves and light shafts;
//  - the beak close-up: a big parrot head on a soft stage, beak open, the
//    tongue moving to shape sounds;
//  - Alex's table: an African grey on a perch with picture cards (colours,
//    shapes and numbers) laid out in front;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glow, makeTree } from '../../shared/props.js';
import { std, makeStage, gradientSky, canvasTex } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { RoundedBoxGeometry } from '../005-bulan-ikut-kereta/worlds.js';
import { buildLivingRoom } from '../031-geletek-diri-sendiri/worlds.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (x) => Math.max(0, Math.min(1, x));

// ------------------------------------------------------------- parrot
export const MACAW = { body: 0xe8282e, head: 0xe8282e, face: 0xfff6f0, wing: 0xffcf2a, wing2: 0x2a6ae8, tail: 0xe8282e, tail2: 0x2a6ae8, beak: 0xf4ecd8, beakTip: 0x2a2a30 };
export const GREY = { body: 0x9aa2ac, head: 0xaab2bc, face: 0xe8ecf0, wing: 0x8a929c, wing2: 0x6a727c, tail: 0xe0242a, tail2: 0xc81a20, beak: 0x24242a, beakTip: 0x24242a };
export const BLUEGOLD = { body: 0xffc02a, head: 0x2a8ae8, face: 0xfff6f0, wing: 0x2a8ae8, wing2: 0x1a5ac8, tail: 0x2a8ae8, tail2: 0x1a5ac8, beak: 0x2a2a30, beakTip: 0x2a2a30 };
export const GREENP = { body: 0x3ac84a, head: 0x3ac84a, face: 0xfff6f0, wing: 0x2aa83a, wing2: 0x2a6ae8, tail: 0x3ac84a, tail2: 0xe8282e, beak: 0xf4ecd8, beakTip: 0x2a2a30 };
export const SUNP = { body: 0xffa82a, head: 0xffd02a, face: 0xfff6f0, wing: 0x3ac84a, wing2: 0x2a6ae8, tail: 0x3ac84a, tail2: 0x2a6ae8, beak: 0x2a2a30, beakTip: 0x2a2a30 };
// origin at the feet, faces +z, about 1.2 tall at scale 1
export function makeParrot(C = MACAW) {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const bodyM = std(C.body, 0.5, { emissive: C.body, emissiveIntensity: 0.06 });
  add(body, new THREE.SphereGeometry(0.3, 24, 18), bodyM, [0, 0.46, 0], [0.18, 0, 0], [0.92, 1.35, 0.88]);
  // tail: two long tapered feathers pointing down and back
  const tail = new THREE.Group();
  tail.position.set(0, 0.2, -0.16);
  body.add(tail);
  add(tail, new THREE.ConeGeometry(0.12, 0.85, 12), std(C.tail, 0.5), [0, -0.38, -0.12], [Math.PI - 0.35, 0, 0], [1, 1, 0.45]);
  add(tail, new THREE.ConeGeometry(0.08, 0.7, 10), std(C.tail2, 0.5), [0, -0.3, -0.06], [Math.PI - 0.3, 0, 0], [1.4, 1, 0.4]);
  // wings
  const wings = [-1, 1].map((s) => {
    const w = new THREE.Group();
    w.position.set(s * 0.25, 0.68, -0.03);
    body.add(w);
    add(w, new THREE.SphereGeometry(0.2, 18, 12), std(C.wing, 0.5), [s * 0.03, -0.12, 0], [0.2, 0, 0], [0.38, 1.0, 0.85]);
    add(w, new THREE.SphereGeometry(0.2, 18, 12), std(C.wing2, 0.5), [s * 0.02, -0.36, -0.06], [0.35, 0, 0], [0.32, 1.1, 0.65]);
    return { w, s };
  });
  // feet gripping the perch
  const toeM = std(0x5a5a62, 0.6);
  for (const s of [-1, 1]) for (const z of [0.07, -0.05]) add(body, new THREE.CapsuleGeometry(0.03, 0.08, 4, 8), toeM, [s * 0.09, 0.03, z], [Math.PI / 2, 0, 0]);
  // head
  const head = new THREE.Group();
  head.position.set(0, 0.92, 0.06);
  body.add(head);
  add(head, new THREE.SphereGeometry(0.22, 24, 18), std(C.head, 0.5, { emissive: C.head, emissiveIntensity: 0.06 }), [0, 0, 0], [0, 0, 0], [0.95, 1, 1]);
  const faceM = std(C.face, 0.7);
  for (const s of [-1, 1]) {
    add(head, new THREE.SphereGeometry(0.1, 16, 12), faceM, [s * 0.12, -0.01, 0.1], [0, s * 0.6, 0], [0.5, 0.75, 0.8]);
    add(head, new THREE.SphereGeometry(0.038, 12, 10), std(0x101014, 0.25), [s * 0.165, 0.02, 0.12], [0, 0, 0], [0.6, 1, 1]);
    add(head, new THREE.SphereGeometry(0.012, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), [s * 0.185, 0.035, 0.135], [0, 0, 0], [1, 1, 1], false);
  }
  // upper beak: a rounded block that hooks down at the tip
  const beakM = std(C.beak, 0.35);
  add(head, new THREE.SphereGeometry(0.1, 18, 14), beakM, [0, 0.0, 0.2], [0.3, 0, 0], [0.72, 0.82, 1.0]);
  add(head, new THREE.ConeGeometry(0.05, 0.14, 12), std(C.beakTip, 0.35), [0, -0.08, 0.27], [Math.PI - 0.45, 0, 0], [1, 1, 0.8]);
  // mouth inside, lower jaw on a hinge, and the thick round tongue
  add(head, new THREE.SphereGeometry(0.07, 14, 10), std(0x7a2a34, 0.7), [0, -0.075, 0.13], [0, 0, 0], [0.8, 0.55, 1.0]);
  const jaw = new THREE.Group();
  jaw.position.set(0, -0.07, 0.1);
  head.add(jaw);
  add(jaw, new THREE.SphereGeometry(0.07, 16, 12), std(C.beakTip === C.beak ? C.beak : 0x3a3a42, 0.4), [0, -0.045, 0.08], [0, 0, 0], [0.85, 0.6, 1.1]);
  const tongue = new THREE.Group();
  tongue.position.set(0, 0.0, 0.03);
  jaw.add(tongue);
  const tongueM = std(0x9a6a7a, 0.4, { emissive: 0x3a1020, emissiveIntensity: 0.25 });
  add(tongue, new THREE.SphereGeometry(0.042, 16, 12), tongueM, [0, -0.012, 0.05], [0, 0, 0], [1, 0.75, 1.2]);
  // set(t, { talk 0..1 (jaw open), tongue -1..1 (tongue position), bob, tilt, turn, flap })
  const set = (t, { talk = 0, gape = 0, tongue: tg = 0, bob = 0, tilt = 0, turn = 0, flap = 0, lean = 0 } = {}) => {
    jaw.rotation.x = 0.6 * clamp(talk) + gape;
    tongue.position.set(0, 0.006 + 0.01 * tg, 0.04 + 0.012 * tg);
    tongue.rotation.x = -0.35 * tg;
    tongue.scale.set(1.15 + 0.1 * Math.abs(tg), 1.15 - 0.1 * tg, 1.15);
    head.rotation.set(0.2 * bob, turn, tilt);
    body.rotation.x = lean;
    body.position.y = 0.02 * bob;
    wings.forEach(({ w, s }) => (w.rotation.z = s * flap * (0.6 + 0.6 * Math.sin(t * 18))));
    tail.rotation.x = 0.05 * Math.sin(t * 2);
  };
  set(0);
  return { root, body, head, jaw, tongue, set, headAt: () => head.getWorldPosition(V()), beakAt: () => head.localToWorld(V(0, -0.06, 0.28)) };
}

// a speech bubble (SVG) for the overlay
export function speechSVG(text, col = '#ff4d5e', w = 300, fs = 70) {
  return `<svg width="${w}" height="190" viewBox="0 0 ${w} 190"><path d="M34 10 H${w - 34} Q${w - 10} 10 ${w - 10} 34 V106 Q${w - 10} 130 ${w - 34} 130 H${w / 2 - 10} L${w / 2 - 54} 180 L${w / 2 - 48} 130 H34 Q10 130 10 106 V34 Q10 10 34 10 Z" fill="#ffffff" stroke="${col}" stroke-width="10" stroke-linejoin="round"/><text x="${w / 2}" y="${fs > 60 ? 96 : 92}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${fs}" fill="${col}">${text}</text></svg>`;
}

// ------------------------------------------------------------- perch
function makePerch(h = 1.45) {
  const g = new THREE.Group();
  const wood = std(0xa8743a, 0.7);
  add(g, new THREE.CylinderGeometry(0.45, 0.5, 0.08, 24), std(0x7a5030, 0.7), [0, 0.04, 0]);
  add(g, new THREE.CylinderGeometry(0.05, 0.06, h, 10), wood, [0, h / 2, 0]);
  add(g, new THREE.CylinderGeometry(0.045, 0.045, 0.9, 10), wood, [0, h, 0], [0, 0, Math.PI / 2]);
  add(g, new THREE.CylinderGeometry(0.12, 0.09, 0.12, 16), std(0x2f9bff, 0.4), [0.38, h + 0.08, 0]);
  for (let i = 0; i < 5; i++) add(g, new THREE.SphereGeometry(0.025, 8, 6), std(0xf2c860, 0.6), [0.34 + (i % 3) * 0.035, h + 0.14, (i - 2) * 0.02]);
  return g;
}

// ------------------------------------------------------------- living room
export const A_LR = V(0.6, 0, 0.8);
export const PERCH = V(-0.4, 0, 0.6), PERCH_H = 1.15;
export function buildRoom119() {
  const w = buildLivingRoom();
  w.kak.root.visible = false;
  w.aff.root.scale.setScalar(0.6);
  const perch = makePerch(PERCH_H);
  perch.position.copy(PERCH);
  w.scene.add(perch);
  const parrot = makeParrot(MACAW);
  parrot.root.scale.setScalar(0.62);
  parrot.root.position.copy(PERCH).add(V(0, PERCH_H + 0.03, 0));
  parrot.root.rotation.y = 0.55;
  w.scene.add(parrot.root);
  // a piece of apple for the tip
  const treat = new THREE.Group();
  add(treat, new THREE.SphereGeometry(0.07, 14, 10, 0, Math.PI), std(0xfff4d8, 0.6), [0, 0, 0], [0, 0, 0], [1, 1, 1]);
  add(treat, new THREE.SphereGeometry(0.071, 14, 10, Math.PI, Math.PI), std(0xe8302a, 0.4), [0, 0, 0], [0, 0, 0], [1, 1, 1]);
  treat.visible = false;
  w.scene.add(treat);
  return { ...w, perch, parrot, treat };
}

// ------------------------------------------------------------- jungle tree with a flock
export function buildJungleTree() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x9ad8ff, 0xe8ffd8, -0.2, 0.6, 300);
  scene.add(sky);
  scene.fog = new THREE.Fog(0xcfeec8, 14, 48);
  scene.add(new THREE.HemisphereLight(0xfff8e0, 0x4a6a3a, 1.35));
  const sun = new THREE.DirectionalLight(0xfff0c8, 2.2);
  sun.position.set(6, 14, 8);
  scene.add(sun);
  const R = rng(119);
  add(scene, new THREE.PlaneGeometry(200, 200), std(0x5a9a3a, 0.95), [0, 0, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  for (let i = 0; i < 24; i++) {
    const tr = makeTree(R, { scale: 2.2 + R() * 1.6, leaf: [0x2f8a3a, 0x3c9a42, 0x24703a] });
    tr.position.set((R() - 0.5) * 40, 0, -6 - R() * 24);
    scene.add(tr);
  }
  // the big tree: trunk on the right, two long branches across, leafy clumps above
  const bark = std(0x7a5232, 0.9);
  add(scene, new THREE.CylinderGeometry(0.45, 0.65, 12, 12), bark, [2.6, 6, -0.6]);
  const branches = [
    { a: V(2.4, 5.4, -0.4), b: V(-3.0, 5.8, -0.2) },
    { a: V(2.4, 3.3, -0.4), b: V(-2.6, 3.0, 0.0) },
  ];
  branches.forEach(({ a, b }) => {
    const len = a.distanceTo(b);
    const m = add(scene, new THREE.CylinderGeometry(0.1, 0.2, len, 10), bark, [0, 0, 0]);
    m.position.copy(a).add(b).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(V(0, 1, 0), a.clone().sub(b).normalize());
  });
  const leafM = [std(0x2f9a3a, 0.8, { flatShading: true }), std(0x46b04a, 0.8, { flatShading: true }), std(0x258a32, 0.8, { flatShading: true })];
  for (let i = 0; i < 16; i++) add(scene, new THREE.IcosahedronGeometry(0.9 + R() * 0.7, 1), leafM[i % 3], [-3.8 + R() * 7.5, 7.6 + R() * 1.8, -1.9 + R() * 1.0]);
  const shaftM = new THREE.MeshBasicMaterial({ color: 0xfff8d0, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  for (let i = 0; i < 6; i++) add(scene, new THREE.PlaneGeometry(0.8 + R() * 1.0, 20), shaftM, [(R() - 0.5) * 12, 8, -3 - R() * 4], [0, 0, 0.25], [1, 1, 1], false);
  // the flock
  const spots = [[0, 0.78, 0.2], [0, 0.5, -0.25], [0, 0.22, 0.25], [1, 0.8, 0.3], [1, 0.5, -0.2], [1, 0.2, 0.2]];
  const cols = [MACAW, BLUEGOLD, GREENP, SUNP, MACAW, BLUEGOLD];
  const flock = spots.map(([bi, u, yaw], i) => {
    const p = makeParrot(cols[i]);
    p.root.scale.setScalar(1.1);
    const { a, b } = branches[bi];
    const at = a.clone().lerp(b, u);
    p.root.position.copy(at).add(V(0, 0.15, 0.12));
    p.root.rotation.y = yaw;
    scene.add(p.root);
    return p;
  });
  return { scene, sky, flock };
}

// ------------------------------------------------------------- beak close-up
export function buildBeak() {
  const st = makeStage({ top: 0xffe8f0, bot: 0xfff8e8, floor: null });
  const p = makeParrot(MACAW);
  p.root.scale.setScalar(5);
  p.root.position.set(0, -4.6, 0);
  p.root.rotation.y = 0.0;
  st.scene.add(p.root);
  const ring = glow(0xffe08a, 1.6, 0);
  st.scene.add(ring);
  return { ...st, p, ring };
}

// ------------------------------------------------------------- Alex's table
export function buildAlex() {
  const st = makeStage({ top: 0xd8ecff, bot: 0xfff6e8, floor: 0xe8d8c0, radius: 8 });
  const scene = st.scene;
  // table
  add(scene, new RoundedBoxGeometry(5.2, 0.2, 2.6, 3, 0.06), std(0xc8905a, 0.6), [0, 1.2, 0]);
  for (const [x, z] of [[-2.3, -1.0], [2.3, -1.0], [-2.3, 1.0], [2.3, 1.0]]) add(scene, new THREE.CylinderGeometry(0.08, 0.08, 1.1, 10), std(0xa8743a, 0.6), [x, 0.55, z]);
  const perch = makePerch(0.9);
  perch.position.set(0, 1.3, -0.5);
  scene.add(perch);
  const alex = makeParrot(GREY);
  alex.root.scale.setScalar(1.25);
  alex.root.position.set(0, 1.3 + 0.93, -0.5);
  scene.add(alex.root);
  // picture cards: colours, shapes and numbers
  const card = (draw) => canvasTex(256, 320, (g, w, h) => {
    g.fillStyle = '#ffffff';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = '#d8dce8';
    g.lineWidth = 12;
    g.strokeRect(6, 6, w - 12, h - 12);
    draw(g, w, h);
  });
  const shapes = [
    (g, w, h) => { g.fillStyle = '#ff4d5e'; g.fillRect(58, 90, 140, 140); },
    (g, w, h) => { g.fillStyle = '#2f9bff'; g.beginPath(); g.moveTo(128, 70); g.lineTo(210, 240); g.lineTo(46, 240); g.closePath(); g.fill(); },
    (g, w, h) => { g.fillStyle = '#2fbf5f'; g.beginPath(); g.arc(128, 160, 80, 0, Math.PI * 2); g.fill(); },
    (g, w, h) => { g.fillStyle = '#7a5cf0'; g.font = 'bold 200px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('3', 128, 170); },
    (g, w, h) => { g.fillStyle = '#ffcf33'; g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 40 : 95, a = (i / 10) * Math.PI * 2 - Math.PI / 2; g.lineTo(128 + Math.cos(a) * r, 165 + Math.sin(a) * r); } g.closePath(); g.fill(); },
  ];
  const cards = shapes.map((d, i) => {
    const m = add(scene, new THREE.BoxGeometry(0.62, 0.02, 0.78), [std(0xffffff, 0.6), std(0xffffff, 0.6), std(0xffffff, 0.6, { map: card(d) }), std(0xffffff, 0.6), std(0xffffff, 0.6), std(0xffffff, 0.6)], [(i - 2) * 0.82, 1.32, 0.65], [0, (i - 2) * -0.08, 0]);
    m.userData.i = i;
    return m;
  });
  const set = (t, { cardsK = 1, talk = 0 } = {}) => {
    alex.set(t, { talk, bob: 0.4 * Math.sin(t * 2.2), turn: 0.25 * Math.sin(t * 0.9), tilt: 0.1 * Math.sin(t * 1.3) });
    cards.forEach((c) => {
      const k = clamp(cardsK * 5 - c.userData.i);
      c.visible = k > 0.01;
      c.position.y = 1.32 + (1 - k) * 0.4;
      c.scale.setScalar(Math.max(0.01, k));
    });
  };
  set(0);
  return { ...st, alex, set, cards };
}
