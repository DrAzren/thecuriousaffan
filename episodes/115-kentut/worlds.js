// Episode 115 sets:
//  - the Episode 052 park, where Affan lets out a loud one: a soft
//    yellow-green puff cloud billows out behind him;
//  - the see-through body: a friendly ghost-body with a smiling face, the
//    food pipe, the stomach, the coiled small intestine and the large
//    intestine framing it down to the bottom; food bits, drink drops and
//    little air bubbles travel from a floating burger and glass, into the
//    mouth and down to the tummy; later yellow-green gas bubbles fill the gut
//    and are pushed along to the bottom, where they puff out as a cloud;
//  - inside the gut: a pink half-tube lined with soft villi where friendly
//    good germs munch on food bits and breathe out gas bubbles;
//  - the puff counter: fifteen little smiling puff clouds popping up one by
//    one on a bright stage;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glow } from '../../shared/props.js';
import { std, gradientSky, makeStage } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { park, A_PK } from '../_lib/b3sets.js';

export { A_PK };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp01 = (x) => Math.min(1, Math.max(0, x));
const sstep = (a, b, x) => {
  const k = clamp01((x - a) / (b - a));
  return k * k * (3 - 2 * k);
};

// ------------------------------------------------------------- puff cloud
// a soft cartoon gas cloud; set(k, t, o) grows it (k 0..1) and fades it (o)
export function makePuff({ color = 0xc8ea5a, face = false, n = 9, seed = 115 } = {}) {
  const g = new THREE.Group();
  const R = rng(seed);
  const m = std(color, 0.55, { emissive: color, emissiveIntensity: 0.28, transparent: true, opacity: 0.9 });
  const balls = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + R() * 0.4;
    const r = i === 0 ? 0 : 0.42 + R() * 0.12;
    const p = V(Math.cos(a) * r, Math.sin(a) * r * 0.7, (R() - 0.5) * 0.3);
    const s = i === 0 ? 0.55 : 0.3 + R() * 0.14;
    const b = add(g, new THREE.SphereGeometry(1, 20, 14), m, p.toArray(), [0, 0, 0], [s, s, s], false);
    b.userData = { p, s, ph: R() * 6 };
    balls.push(b);
  }
  let eyes = [];
  if (face) {
    const white = std(0xffffff, 0.3), dark = new THREE.MeshBasicMaterial({ color: 0x20243a });
    for (const sx of [-1, 1]) {
      add(g, new THREE.SphereGeometry(0.1, 12, 10), white, [sx * 0.17, 0.1, 0.5], [0, 0, 0], [1, 1, 0.6], false);
      eyes.push(add(g, new THREE.SphereGeometry(0.055, 10, 8), dark, [sx * 0.17, 0.1, 0.56], [0, 0, 0], [1, 1, 0.6], false));
    }
    add(g, new THREE.TorusGeometry(0.1, 0.025, 8, 16, Math.PI), dark, [0, -0.06, 0.53], [0, 0, Math.PI], [1, 1, 1], false);
    for (const sx of [-1, 1]) add(g, new THREE.CircleGeometry(0.06, 16), new THREE.MeshBasicMaterial({ color: 0xff8a9a, transparent: true, opacity: 0.6 }), [sx * 0.3, -0.04, 0.5], [0, 0, 0], [1, 1, 1], false);
  }
  const set = (k, t = 0, o = 1) => {
    g.visible = k > 0.01 && o > 0.01;
    m.opacity = 0.9 * o;
    balls.forEach((b) => {
      const { p, s, ph } = b.userData;
      const w = 1 + 0.06 * Math.sin(t * 5 + ph);
      const kk = clamp01(k * 1.3 - (p.length() > 0 ? 0.3 * (p.length() / 0.55) : 0));
      b.position.copy(p).multiplyScalar(0.6 + 0.4 * k);
      b.scale.setScalar(Math.max(0.001, s * kk * w));
    });
  };
  set(1);
  return { g, set, m };
}

// ------------------------------------------------------------- park
export function buildPark115() {
  const w = park();
  const puff = makePuff({ n: 11 });
  w.scene.add(puff.g);
  puff.set(0);
  return { ...w, puff };
}

// ------------------------------------------------------------- germs
// a friendly good germ: round or rod-shaped, big eyes, a munching mouth
export function makeGerm(col = 0x5fd06a, rod = false) {
  const g = new THREE.Group();
  const m = std(col, 0.45, { emissive: col, emissiveIntensity: 0.18 });
  if (rod) add(g, new THREE.CapsuleGeometry(0.22, 0.4, 8, 16), m, [0, 0, 0], [0, 0, Math.PI / 2], [1, 1, 1], false);
  else {
    add(g, new THREE.SphereGeometry(0.3, 20, 16), m, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      add(g, new THREE.SphereGeometry(0.075, 8, 6), m, [Math.cos(a) * 0.3, Math.sin(a) * 0.3, -0.05], [0, 0, 0], [1, 1, 1], false);
    }
  }
  const white = std(0xffffff, 0.3), dark = new THREE.MeshBasicMaterial({ color: 0x15151c });
  for (const sx of [-1, 1]) {
    add(g, new THREE.SphereGeometry(0.085, 12, 10), white, [sx * 0.1, 0.08, 0.24], [0, 0, 0], [1, 1, 0.7], false);
    add(g, new THREE.SphereGeometry(0.045, 10, 8), dark, [sx * 0.1, 0.08, 0.3], [0, 0, 0], [1, 1, 0.6], false);
  }
  const mouth = add(g, new THREE.SphereGeometry(0.07, 12, 10), new THREE.MeshBasicMaterial({ color: 0x7a1a2a }), [0, -0.08, 0.27], [0, 0, 0], [1, 0.4, 0.4], false);
  const smile = add(g, new THREE.TorusGeometry(0.06, 0.016, 6, 14, Math.PI), dark, [0, -0.06, 0.29], [0, 0, Math.PI], [1, 1, 1], false);
  const set = (t, { munch = 0 } = {}) => {
    const o = munch * (0.5 + 0.5 * Math.sin(t * 14));
    mouth.visible = munch > 0.05;
    smile.visible = !mouth.visible;
    mouth.scale.set(1, 0.3 + 1.0 * o, 0.5);
  };
  set(0);
  return { g, set };
}

// food bits for the gut and the tummy
const FOOD_COLS = [0xfff6e0, 0xff9a3d, 0x6ad04a, 0xffd84a, 0xd8703a];
function makeBit(i, s = 1) {
  const c = FOOD_COLS[i % FOOD_COLS.length];
  const geo = i % 3 === 0 ? new THREE.BoxGeometry(0.2, 0.2, 0.2) : i % 3 === 1 ? new THREE.SphereGeometry(0.12, 12, 10) : new THREE.DodecahedronGeometry(0.13, 0);
  const m = new THREE.Mesh(geo, std(c, 0.6, { flatShading: i % 3 === 2 }));
  m.scale.setScalar(s);
  return m;
}
function makeBubble(col, r = 0.15, opacity = 0.75) {
  const g = new THREE.Group();
  const m = new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.08, transparent: true, opacity, clearcoat: 1, emissive: col, emissiveIntensity: 0.3, depthWrite: false });
  add(g, new THREE.SphereGeometry(r, 20, 14), m, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  add(g, new THREE.SphereGeometry(r * 0.25, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 }), [-r * 0.4, r * 0.4, r * 0.75], [0, 0, 0], [1, 0.7, 0.4], false);
  g.renderOrder = 5;
  return g;
}

// ------------------------------------------------------------- the see-through body
export const MOUTH = V(0, 6.5, 1.3);
export const STOMACH = V(0.95, 2.85, 0.35);
export const EXIT = V(0, -2.25, -0.1);
export function buildBody115() {
  const scene = new THREE.Scene();
  scene.add(gradientSky(0x6a8cff, 0xfff0f6, -0.4, 0.6, 300));
  scene.add(new THREE.HemisphereLight(0xffffff, 0xd0b0d8, 1.5));
  const key = new THREE.DirectionalLight(0xffffff, 1.5);
  key.position.set(4, 8, 10);
  scene.add(key);
  // ghost body with a friendly face
  const ghostM = std(0xffd8c0, 0.6, { transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide });
  const lineM = std(0xffb89a, 0.6, { transparent: true, opacity: 0.55, depthWrite: false, side: THREE.BackSide });
  const body = new THREE.Group();
  scene.add(body);
  for (const [geo, pos, sc] of [
    [new THREE.CapsuleGeometry(2.2, 3.4, 10, 28), [0, 1.9, 0], [1, 1, 0.6]],
    [new THREE.SphereGeometry(1.4, 32, 24), [0, 7.0, 0], [1, 1, 0.95]],
    [new THREE.CylinderGeometry(0.55, 0.65, 1.1, 24, 1, true), [0, 5.55, 0], [1, 1, 1]],
    [new THREE.CapsuleGeometry(0.75, 2.0, 8, 18), [-1.05, -2.6, 0], [1, 1, 0.8]],
    [new THREE.CapsuleGeometry(0.75, 2.0, 8, 18), [1.05, -2.6, 0], [1, 1, 0.8]],
  ]) {
    add(body, geo, ghostM, pos, [0, 0, 0], sc, false).renderOrder = 1;
    add(body, geo, lineM, pos, [0, 0, 0], sc.map((v) => v * 1.02), false).renderOrder = 0;
  }
  for (const sx of [-1, 1]) add(body, new THREE.CapsuleGeometry(0.5, 2.6, 8, 16), ghostM, [sx * 2.65, 2.6, 0], [0, 0, sx * 0.25], [1, 1, 0.8], false).renderOrder = 1;
  const face = new THREE.Group();
  face.position.set(0, 7.0, 0);
  scene.add(face);
  const white = std(0xffffff, 0.3), dark = new THREE.MeshBasicMaterial({ color: 0x2a2030 });
  for (const sx of [-1, 1]) {
    add(face, new THREE.SphereGeometry(0.2, 16, 12), white, [sx * 0.45, 0.22, 1.22], [0, 0, 0], [1, 1.1, 0.5], false);
    add(face, new THREE.SphereGeometry(0.11, 12, 10), dark, [sx * 0.45, 0.2, 1.32], [0, 0, 0], [1, 1, 0.5], false);
    add(face, new THREE.CircleGeometry(0.16, 20), new THREE.MeshBasicMaterial({ color: 0xff8a9a, transparent: true, opacity: 0.5 }), [sx * 0.78, -0.2, 1.12], [0, sx * 0.5, 0], [1, 1, 1], false);
  }
  const mouthO = add(face, new THREE.SphereGeometry(0.22, 16, 12), new THREE.MeshBasicMaterial({ color: 0x8a2a3a }), [0, -0.5, 1.22], [0, 0, 0], [1, 0.6, 0.4], false);
  const mouthS = add(face, new THREE.TorusGeometry(0.22, 0.05, 8, 20, Math.PI), dark, [0, -0.4, 1.28], [0, 0, Math.PI], [1, 1, 1], false);

  // food pipe
  const pipeCurve = new THREE.CatmullRomCurve3([V(0, 6.45, 0.9), V(0, 6.1, 0.35), V(0, 5.2, 0.25), V(0.08, 4.3, 0.25), V(0.3, 3.6, 0.3), V(0.6, 3.25, 0.35)]);
  const pipeM = std(0xff9aac, 0.5, { transparent: true, opacity: 0.55, depthWrite: false });
  add(scene, new THREE.TubeGeometry(pipeCurve, 40, 0.22, 14), pipeM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false).renderOrder = 2;
  // stomach
  const stomM = std(0xffa07a, 0.5, { transparent: true, opacity: 0.55, depthWrite: false, emissive: 0x5a2010, emissiveIntensity: 0.15 });
  const stomach = add(scene, new THREE.SphereGeometry(0.95, 28, 20), stomM, STOMACH.toArray(), [0, 0, 0.55], [1.05, 0.72, 0.6], false);
  stomach.renderOrder = 2;
  // small intestine: a snaking tube
  const si = [V(1.0, 2.2, 0.35), V(0.2, 1.7, 0.4)];
  const rows = [1.3, 0.85, 0.4, -0.05, -0.5];
  rows.forEach((y, i) => {
    const s = i % 2 ? 1 : -1;
    si.push(V(-s * 0.85, y, 0.42), V(s * 0.85, y, 0.42));
  });
  si.push(V(-0.6, -0.85, 0.4), V(-1.35, -0.8, 0.35));
  const siCurve = new THREE.CatmullRomCurve3(si, false, 'catmullrom', 0.35);
  const smallM = std(0xff7a98, 0.45, { emissive: 0x5a1020, emissiveIntensity: 0.15, transparent: true, opacity: 0.85 });
  add(scene, new THREE.TubeGeometry(siCurve, 160, 0.17, 12), smallM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false).renderOrder = 2;
  // large intestine: up the right, across, down the left, to the bottom
  const colonCurve = new THREE.CatmullRomCurve3([V(-1.4, -0.95, 0.3), V(-1.55, 0.2, 0.3), V(-1.5, 1.6, 0.3), V(-1.0, 2.0, 0.3), V(0.0, 1.95, 0.45), V(1.0, 2.0, 0.3), V(1.55, 1.5, 0.3), V(1.6, 0.2, 0.3), V(1.4, -0.9, 0.3), V(0.7, -1.25, 0.3), V(0.1, -1.5, 0.2), V(0, -1.95, 0.05)], false, 'catmullrom', 0.4);
  const colonM = std(0xffb27a, 0.5, { emissive: 0x5a2a08, emissiveIntensity: 0.12, transparent: true, opacity: 0.8 });
  add(scene, new THREE.TubeGeometry(colonCurve, 120, 0.32, 14), colonM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false).renderOrder = 2;

  // burger and glass floating by the face
  const burger = new THREE.Group();
  scene.add(burger);
  add(burger, new THREE.SphereGeometry(0.55, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2), std(0xe8a050, 0.6), [0, 0.18, 0], [0, 0, 0], [1, 0.75, 1]);
  add(burger, new THREE.CylinderGeometry(0.58, 0.58, 0.08, 24), std(0x5ac83a, 0.6), [0, 0.12, 0]);
  add(burger, new THREE.CylinderGeometry(0.56, 0.56, 0.18, 24), std(0x7a3a1a, 0.7), [0, 0.0, 0]);
  add(burger, new THREE.CylinderGeometry(0.6, 0.6, 0.06, 4), std(0xffd23a, 0.5), [0, 0.1, 0], [0, 0.4, 0]);
  add(burger, new THREE.CylinderGeometry(0.55, 0.5, 0.2, 24), std(0xe8a050, 0.6), [0, -0.18, 0]);
  const glass = new THREE.Group();
  scene.add(glass);
  add(glass, new THREE.CylinderGeometry(0.36, 0.3, 1.0, 24, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  add(glass, new THREE.CylinderGeometry(0.33, 0.3, 0.75, 24), std(0x4ab0ff, 0.2, { transparent: true, opacity: 0.8, emissive: 0x1a5aa0, emissiveIntensity: 0.25 }), [0, -0.12, 0], [0, 0, 0], [1, 1, 1], false);
  add(glass, new THREE.CylinderGeometry(0.035, 0.035, 1.3, 8), std(0xff4d6e, 0.5), [0.1, 0.3, 0], [0, 0, 0.3], [1, 1, 1], false);

  // things travelling to the tummy: food bits, drink drops and air bubbles
  const R = rng(1151);
  const items = [];
  const mk = (kind, at, from) => {
    const o = kind === 'food' ? makeBit(items.length, 1.25) : kind === 'drink' ? makeBubble(0x3a9aff, 0.14, 0.9) : makeBubble(0xdff6ff, 0.2, 0.75);
    scene.add(o);
    const home = STOMACH.clone().add(V((R() - 0.5) * 1.1, (R() - 0.5) * 0.6, 0.15 + (R() - 0.5) * 0.2));
    if (kind === 'air') home.y += 0.25;
    const pts = [from.clone(), MOUTH.clone().add(V(0, 0, 0.3)), ...pipeCurve.points.slice(1), home];
    items.push({ o, kind, at, curve: new THREE.CatmullRomCurve3(pts), ph: R() * 6 });
  };
  const BURGER = V(-1.45, 5.5, 2.1), GLASS = V(1.5, 5.5, 2.1);
  for (let i = 0; i < 7; i++) mk('food', 0.25 * i, BURGER);
  for (let i = 0; i < 6; i++) mk('drink', 0.25 * i, GLASS);
  for (let i = 0; i < 7; i++) mk('air', 0.16 * i, V((R() - 0.5) * 2.4, 5.6 + R() * 1.0, 2.4));

  // gas bubbles in the gut
  const gas = [];
  for (let i = 0; i < 22; i++) {
    const b = makeBubble(0xd8f050, 0.16 + (i % 3) * 0.05, 0.85);
    scene.add(b);
    gas.push({ b, u0: i < 8 ? -1 - i : 0.04 + (i - 8) * 0.055, s0: (i * 0.37) % 1, ph: i * 1.3 });
  }
  // the puff out of the bottom
  const puff = makePuff({ n: 12, seed: 1152 });
  puff.g.position.copy(EXIT).add(V(1.3, -0.2, -2.6));
  puff.g.scale.setScalar(1.9);
  scene.add(puff.g);
  const push = makeArrowPath(scene, colonCurve);

  const set = (t, { burgerK = 0, glassK = 0, eat = -1, drink = -1, air = -1, gasN = 0, gasPush = 0, puffK = 0, arrowK = 0, glowGut = 0 } = {}) => {
    // props
    burger.visible = burgerK > 0.01;
    burger.position.copy(BURGER).add(V(0, 0.08 * Math.sin(t * 2), 0));
    burger.scale.setScalar(Math.max(0.01, burgerK));
    burger.rotation.set(0.3, t * 0.4, 0.1);
    glass.visible = glassK > 0.01;
    glass.position.copy(GLASS).add(V(0, 0.08 * Math.sin(t * 2 + 1), 0));
    glass.scale.setScalar(Math.max(0.01, glassK));
    glass.rotation.set(0.2, 0, -0.25);
    // mouth opens while things go in
    let open = 0;
    items.forEach((it) => {
      const start = it.kind === 'food' ? eat : it.kind === 'drink' ? drink : air;
      const u = start < 0 ? -1 : (t - start - it.at) / 1.6;
      it.o.visible = u > 0;
      if (u <= 0) return;
      const k = clamp01(u);
      const p = it.curve.getPoint(sstep(0, 1, k));
      if (k >= 1) p.add(V(0.05 * Math.sin(t * 2 + it.ph), 0.05 * Math.sin(t * 2.6 + it.ph), 0));
      it.o.position.copy(p);
      it.o.rotation.set(t + it.ph, t * 0.7, 0);
      if (k > 0.15 && k < 0.4) open = 1;
    });
    mouthO.visible = open > 0;
    mouthS.visible = !mouthO.visible;
    // gas bubbles: appear one by one (gasN), then get pushed to the bottom
    gas.forEach((g, i) => {
      const show = gasN * gas.length > i;
      let u;
      if (g.u0 < 0) {
        // these start in the small intestine and move into the colon
        const su = 0.2 + ((-g.u0 - 1) / 8) * 0.75;
        u = -1 + su;
      } else u = g.u0;
      const pushed = u + gasPush * (1.25 - (u < 0 ? -0.3 : 0));
      let p;
      if (pushed < 0) p = siCurve.getPoint(clamp01(pushed + 1));
      else if (pushed <= 1) p = colonCurve.getPoint(pushed);
      else p = EXIT.clone().add(V(0, -0.6 * (pushed - 1) * 4, -0.5 * (pushed - 1) * 4));
      p.z += 0.35;
      g.b.position.copy(p).add(V(0.04 * Math.sin(t * 3 + g.ph), 0.04 * Math.sin(t * 2.4 + g.ph), 0));
      const grow = sstep(i / gas.length, i / gas.length + 0.08, gasN);
      g.b.visible = show && pushed < 1.15;
      g.b.scale.setScalar(Math.max(0.01, grow * (1 + 0.1 * Math.sin(t * 6 + g.ph)) * (pushed > 1 ? clamp01((1.15 - pushed) / 0.15) : 1)));
    });
    smallM.emissiveIntensity = 0.15 + 0.35 * glowGut * (0.5 + 0.5 * Math.sin(t * 6));
    colonM.emissiveIntensity = 0.12 + 0.35 * glowGut * (0.5 + 0.5 * Math.sin(t * 6 + 1));
    puff.set(puffK, t, 1);
    puff.g.rotation.z = 0.1 * Math.sin(t);
    push.set(t, arrowK);
  };
  set(0);
  return { scene, set, gasAt: (i) => gas[i].b.position.clone(), items };
}

// little chevrons that run along the colon to show the push
function makeArrowPath(scene, curve) {
  const m = new THREE.MeshBasicMaterial({ color: 0xff4d5e, transparent: true, opacity: 0, depthWrite: false });
  const shp = new THREE.Shape();
  shp.moveTo(0, 0.22);
  shp.lineTo(0.2, -0.08);
  shp.lineTo(0.08, -0.08);
  shp.lineTo(0, 0.04);
  shp.lineTo(-0.08, -0.08);
  shp.lineTo(-0.2, -0.08);
  shp.closePath();
  const geo = new THREE.ShapeGeometry(shp);
  const ch = Array.from({ length: 9 }, () => {
    const c = new THREE.Mesh(geo, m);
    c.renderOrder = 6;
    scene.add(c);
    return c;
  });
  const up = V(0, 1, 0);
  const set = (t, k) => {
    m.opacity = k;
    ch.forEach((c, i) => {
      c.visible = k > 0.01;
      const u = ((i / ch.length) + t * 0.25) % 1;
      const p = curve.getPoint(u), d = curve.getTangent(u);
      c.position.copy(p).add(V(0, 0, 0.75));
      c.quaternion.setFromUnitVectors(up, V(d.x, d.y, 0).normalize());
      c.scale.setScalar(1.4);
    });
  };
  return { set };
}

// ------------------------------------------------------------- inside the gut
export function buildGut() {
  const scene = new THREE.Scene();
  scene.add(gradientSky(0x9a6ae0, 0xffc8dc, -0.5, 0.6, 300));
  scene.add(new THREE.HemisphereLight(0xfff4f6, 0xc05a78, 1.5));
  const key = new THREE.DirectionalLight(0xffffff, 1.5);
  key.position.set(2, 8, 6);
  scene.add(key);
  const RAD = 2.0, LEN = 16;
  // a half tube (open at the top) along x
  const inner = std(0xff8aa0, 0.55, { side: THREE.DoubleSide, emissive: 0x6a1030, emissiveIntensity: 0.12 });
  add(scene, new THREE.CylinderGeometry(RAD, RAD, LEN, 64, 1, true, Math.PI, Math.PI), inner, [0, 0, 0], [0, 0, Math.PI / 2], [1, 1, 1], false);
  // rim along both lips and rings along the tube
  const rimM = std(0xe8607a, 0.5);
  for (const z of [-RAD, RAD]) add(scene, new THREE.CylinderGeometry(0.1, 0.1, LEN, 12), rimM, [0, 0, z], [0, 0, Math.PI / 2], [1, 1, 1], false);
  // soft villi on the inner wall
  const R = rng(1153);
  const villM = std(0xff7690, 0.5, { emissive: 0x5a1028, emissiveIntensity: 0.1 });
  const villGeo = new THREE.CapsuleGeometry(0.11, 0.3, 4, 10);
  for (let i = 0; i < 200; i++) {
    const x = (R() - 0.5) * (LEN - 0.6);
    const a = Math.PI * (1.08 + R() * 0.84); // around the bottom half
    const p = V(x, Math.sin(a) * (RAD - 0.12), Math.cos(a) * (RAD - 0.12));
    const v = add(scene, villGeo, villM, p.toArray(), [0, 0, 0], [1, 1, 1], false);
    v.quaternion.setFromUnitVectors(V(0, 1, 0), V(0, -p.y, -p.z).normalize());
  }
  // food bits drifting along
  const bits = Array.from({ length: 16 }, (_, i) => {
    const b = makeBit(i, 1.4);
    scene.add(b);
    return { b, x0: -8 + i * 1.05 + R() * 0.4, z: (R() - 0.5) * 1.8, ph: R() * 6 };
  });
  // good germs on the floor of the tube
  const gcols = [0x5fd06a, 0x7a8aff, 0xffa53d, 0x3fc8c0, 0xff7ab8, 0xa8e04a];
  const germs = Array.from({ length: 9 }, (_, i) => {
    const g = makeGerm(gcols[i % gcols.length], i % 3 === 1);
    g.g.scale.setScalar(1.25);
    scene.add(g.g);
    const x = -4.2 + i * 1.05 + (R() - 0.5) * 0.3;
    const z = ((i % 3) - 1) * 0.75;
    const y = -Math.sqrt(Math.max(0, (RAD - 0.35) ** 2 - z * z)) + 0.35;
    return { ...g, base: V(x, y, z), ph: R() * 6 };
  });
  // gas bubbles from the germs
  const gas = [];
  germs.forEach((gm, gi) => {
    for (let k = 0; k < 3; k++) {
      const b = makeBubble(0xd8f050, 0.14 + 0.05 * k, 0.85);
      scene.add(b);
      gas.push({ b, gm, off: k / 3 + gi * 0.13 });
    }
  });
  const set = (t, { flow = 1, munch = 0, eatK = 0, gasK = 0 } = {}) => {
    germs.forEach((g, i) => {
      g.g.position.copy(g.base).add(V(0, 0.06 * Math.sin(t * 3 + g.ph), 0));
      g.g.rotation.set(-0.75, 0.25 * Math.sin(t * 1.3 + g.ph), 0.12 * Math.sin(t * 2 + g.ph));
      g.set(t + i * 0.3, { munch });
    });
    bits.forEach((b, i) => {
      const x = ((b.x0 + flow * t * 0.35 + 8) % 16) - 8;
      const y = -Math.sqrt(Math.max(0, (RAD - 0.3) ** 2 - b.z * b.z)) + 0.32 + 0.05 * Math.sin(t * 2 + b.ph);
      b.b.position.set(x, y + 0.15, b.z * 0.6);
      b.b.rotation.set(t * 0.5 + b.ph, t * 0.3, 0);
      // bits near a germ get nibbled smaller
      let near = 9;
      germs.forEach((g) => (near = Math.min(near, b.b.position.distanceTo(g.g.position))));
      const bite = eatK * clamp01(1.2 - near / 1.4);
      b.b.scale.setScalar(1.4 * Math.max(0.35, 1 - bite * 0.65));
    });
    gas.forEach((g) => {
      const u = (t * 0.45 + g.off) % 1;
      const k = gasK > 0 ? clamp01(gasK * 1.5 - g.off * 0.4) : 0;
      g.b.visible = k > 0.02;
      g.b.position.copy(g.gm.g.position).add(V(0.15 * Math.sin(u * 6 + g.off * 9), 0.35 + u * 2.0, 0.1 - u * 1.3));
      g.b.scale.setScalar(Math.max(0.01, k * (0.5 + 0.6 * u)));
    });
  };
  set(0);
  return { scene, set, germ: (i) => germs[i].g.position.clone() };
}

// ------------------------------------------------------------- the puff counter
export function buildCounter() {
  const st = makeStage({ top: 0x4aa8ff, bot: 0xe8fbff, floor: 0x8ad87a, radius: 9 });
  const puffs = Array.from({ length: 15 }, (_, i) => {
    const p = makePuff({ face: true, n: 8, seed: 1160 + i, color: [0xc8ea5a, 0xa8e070, 0xd8f080][i % 3] });
    st.scene.add(p.g);
    const r = Math.floor(i / 5), c = i % 5;
    p.home = V((c - 2) * 1.05, 3.6 - r * 1.0, 0);
    return p;
  });
  // a smiling sun crossing the sky: one whole day
  const sun = new THREE.Group();
  st.scene.add(sun);
  add(sun, new THREE.SphereGeometry(0.55, 28, 20), std(0xffd23a, 0.4, { emissive: 0xffb000, emissiveIntensity: 0.6 }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  sun.add(glow(0xffe680, 3.2, 0.7));
  for (let k = 0; k < 10; k++) add(sun, new THREE.ConeGeometry(0.1, 0.3, 8), std(0xffc21a, 0.4, { emissive: 0xffa000, emissiveIntensity: 0.5 }), [Math.cos(k * 0.628) * 0.78, Math.sin(k * 0.628) * 0.78, -0.05], [0, 0, k * 0.628 - Math.PI / 2], [1, 1, 1], false);
  const dk = new THREE.MeshBasicMaterial({ color: 0x5a3a10 });
  for (const sx of [-1, 1]) add(sun, new THREE.SphereGeometry(0.06, 10, 8), dk, [sx * 0.18, 0.1, 0.52], [0, 0, 0], [1, 1, 0.5], false);
  add(sun, new THREE.TorusGeometry(0.15, 0.03, 8, 16, Math.PI), dk, [0, -0.08, 0.52], [0, 0, Math.PI], [1, 1, 1], false);
  const set = (t, { n = 0, day = 0 } = {}) => {
    const a = Math.PI * (0.92 - 0.84 * day);
    sun.position.set(Math.cos(a) * 3.0, 3.7 + Math.sin(a) * 1.0, -2.5);
    sun.rotation.z = 0.1 * Math.sin(t * 2);
    puffs.forEach((p, i) => {
      const k = clamp01((n - i) * 1.4);
      p.set(sstep(0, 1, k) * (1 + 0.25 * Math.sin(Math.PI * clamp01(k))), t + i, 1);
      p.g.position.copy(p.home).add(V(0, 0.07 * Math.sin(t * 2.2 + i), 0));
      p.g.rotation.set(0, 0.2 * Math.sin(t + i), 0.08 * Math.sin(t * 1.4 + i));
      p.g.scale.setScalar(0.45);
    });
  };
  set(0);
  return { ...st, set, at: (i) => puffs[i].home.clone() };
}
