// Episode 142 sets:
//  - the Episode 052 park, where Affan asks his question;
//  - the Episode 048 plane in the open sky (climbing and coming down) and the
//    Episode 048 cabin with Affan in a window seat;
//  - a cut-away model of the ear, seen from the front: a peach slab of "head"
//    with the outer ear on the left, the ear canal running in to the pink
//    eardrum, the small air space (middle ear) behind it, and a thin tube that
//    runs down from that air space to a space at the back of the nose. Air is
//    shown as little blue dots; the eardrum is a soft strip that can bow in;
//    the tube can be squeezed shut or opened (and glow).
import * as THREE from 'three';
import { add, glowTex } from '../../shared/props.js';
import { std, gradientSky } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { park, A_PK } from '../_lib/b3sets.js';
import { buildCabin, buildSkyWorld, A_CB } from '../048-kapal-terbang/worlds.js';

export { A_PK, A_CB };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

export function buildPark142() {
  return park();
}
export function buildCabin142() {
  return buildCabin();
}
export function buildSky142() {
  const w = buildSkyWorld();
  Object.values(w.arrows).forEach((a) => (a.g.visible = false));
  w.lines.forEach((l) => (l.visible = false));
  return w;
}

// ------------------------------------------------------------- the ear model
// Model space: x to the right (into the head), y up, front face at z = FZ.
export const FZ = 0.3;
export const DRUM_X = -0.7; // eardrum line
export const DRUM = [0.2, 1.4]; // eardrum y range
export const CH = { x0: -0.62, x1: 0.75, y0: -0.15, y1: 1.75 }; // middle-ear air space
export const CANAL = { x0: -3.0, x1: -0.76, y0: 0.35, y1: 1.25 };
export const NOSE = { x: 1.15, y: -1.95, rx: 0.85, ry: 0.5 }; // back of the nose
// the tube from the bottom of the air space down to the back of the nose
export const TUBE = new THREE.CatmullRomCurve3([V(0.42, -0.05, 0), V(0.58, -0.45, 0), V(0.8, -0.9, 0), V(0.98, -1.28, 0), V(1.08, -1.55, 0)]);

function roundRect(x0, y0, x1, y1, r) {
  const s = new THREE.Shape();
  s.moveTo(x0 + r, y0);
  s.lineTo(x1 - r, y0);
  s.quadraticCurveTo(x1, y0, x1, y0 + r);
  s.lineTo(x1, y1 - r);
  s.quadraticCurveTo(x1, y1, x1 - r, y1);
  s.lineTo(x0 + r, y1);
  s.quadraticCurveTo(x0, y1, x0, y1 - r);
  s.lineTo(x0, y0 + r);
  s.quadraticCurveTo(x0, y0, x0 + r, y0);
  return s;
}

export function buildEar142() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0xfff0e6, 0xffb8c6, -0.3, 0.7);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xfff6ee, 0xc07080, 1.4));
  const key = new THREE.DirectionalLight(0xfff4ec, 1.6);
  key.position.set(3, 6, 10);
  scene.add(key);
  const R = rng(142);
  // soft floating dots behind
  for (let i = 0; i < 26; i++) {
    add(scene, new THREE.SphereGeometry(0.15 + R() * 0.35, 14, 10), std([0xffffff, 0xffd6e0, 0xffe9c8][i % 3], 0.6, { transparent: true, opacity: 0.75 }), [(R() - 0.5) * 16, (R() - 0.5) * 14, -4 - R() * 6], [0, 0, 0], [1, 1, 1], false);
  }
  const model = new THREE.Group();
  scene.add(model);
  // head slab (front face at z = FZ)
  const slab = roundRect(-2.55, -2.7, 2.35, 2.35, 0.9);
  const sGeo = new THREE.ExtrudeGeometry(slab, { depth: 0.5, bevelEnabled: true, bevelThickness: 0.1, bevelSize: 0.1, bevelSegments: 3 });
  add(model, sGeo, std(0xffcfb0, 0.75), [0, 0, FZ - 0.6], [0, 0, 0], [1, 1, 1], false);
  // outer ear on the left: a curled flap
  const pin = new THREE.Shape();
  pin.moveTo(-2.4, 0.15);
  pin.bezierCurveTo(-3.4, -0.4, -3.6, 1.0, -3.3, 1.9);
  pin.bezierCurveTo(-3.0, 2.8, -2.2, 2.7, -2.1, 2.1);
  pin.lineTo(-2.4, 0.15);
  add(model, new THREE.ExtrudeGeometry(pin, { depth: 0.45, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.12, bevelSegments: 3 }), std(0xffc4a2, 0.7), [0, 0, FZ - 0.55], [0, 0, 0], [1, 1, 1], false);
  add(model, new THREE.TorusGeometry(0.55, 0.09, 10, 30, Math.PI * 1.3), std(0xf2a888, 0.7), [-2.85, 1.65, FZ + 0.05], [0, 0, 1.0], [1, 1.3, 0.6], false);
  // cavities painted on the front face
  const cav = new THREE.MeshStandardMaterial({ color: 0xc84a6a, roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
  const flat = (shape, z = 0.004) => add(model, new THREE.ShapeGeometry(shape, 24), cav, [0, 0, FZ + z], [0, 0, 0], [1, 1, 1], false);
  flat(roundRect(CANAL.x0, CANAL.y0, CANAL.x1, CANAL.y1, 0.2), 0.035);
  flat(roundRect(CH.x0, CH.y0, CH.x1, CH.y1, 0.35));
  const ns = new THREE.Shape();
  ns.absellipse(NOSE.x, NOSE.y, NOSE.rx, NOSE.ry, 0, Math.PI * 2);
  flat(ns);
  // inner rims (slightly darker) give the cavities depth
  const rimMat = new THREE.MeshBasicMaterial({ color: 0x9a2f4e, transparent: true, opacity: 0.35 });
  add(model, new THREE.PlaneGeometry(CANAL.x1 - CANAL.x0, 0.07), rimMat, [(CANAL.x0 + CANAL.x1) / 2, CANAL.y1 - 0.04, FZ + 0.04], [0, 0, 0], [1, 1, 1], false);
  add(model, new THREE.PlaneGeometry(CH.x1 - CH.x0 - 0.5, 0.07), rimMat, [(CH.x0 + CH.x1) / 2, CH.y1 - 0.04, FZ + 0.006], [0, 0, 0], [1, 1, 1], false);
  // the inner ear (a little snail shape) to the right of the air space, for looks
  const sn = std(0xf7b8c8, 0.6);
  [[0.42, 0.075], [0.27, 0.07], [0.13, 0.065]].forEach(([r, w], i) => add(model, new THREE.TorusGeometry(r, w, 10, 36, Math.PI * (1.6 - i * 0.2)), sn, [1.62 + i * 0.05, 1.05 - i * 0.03, FZ + 0.03], [0, 0, i * 0.9], [1, 1, 0.5], false));
  // tube: a chain of flat discs (radius set per frame) plus a glow chain
  const tubeN = 34;
  const disc = new THREE.CircleGeometry(1, 20);
  const tubeDiscs = Array.from({ length: tubeN }, (_, i) => {
    const m = add(model, disc, cav, [0, 0, FZ + 0.005], [0, 0, 0], [0.1, 0.1, 1], false);
    m.position.copy(TUBE.getPoint(i / (tubeN - 1))).setZ(FZ + 0.005);
    return m;
  });
  // the closed tube shows as a pinched seam
  const seamMat = new THREE.MeshBasicMaterial({ color: 0x8a2442 });
  const seam = Array.from({ length: tubeN }, (_, i) => {
    const m = add(model, disc, seamMat, [0, 0, FZ + 0.008], [0, 0, 0], [0.035, 0.035, 1], false);
    m.position.copy(TUBE.getPoint(i / (tubeN - 1))).setZ(FZ + 0.008);
    return m;
  });
  const glowMat = new THREE.SpriteMaterial({ map: glowTex, color: 0xffe14a, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  const tubeGlow = Array.from({ length: 16 }, (_, i) => {
    const s = new THREE.Sprite(glowMat);
    s.position.copy(TUBE.getPoint(i / 15)).setZ(FZ + 0.1);
    s.scale.setScalar(0.7);
    model.add(s);
    return s;
  });
  // eardrum: a soft pink strip whose middle can bow sideways
  const dGeo = new THREE.BoxGeometry(0.11, DRUM[1] - DRUM[0], 0.12, 1, 20, 1);
  const dBase = dGeo.attributes.position.array.slice();
  const drum = add(model, dGeo, std(0xff5f98, 0.35, { emissive: 0xff3d80, emissiveIntensity: 0.45 }), [DRUM_X, (DRUM[0] + DRUM[1]) / 2, FZ + 0.07], [0, 0, 0], [1, 1, 1], false);
  const drumGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xff6aa8, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
  drumGlow.position.set(DRUM_X, (DRUM[0] + DRUM[1]) / 2, FZ + 0.2);
  drumGlow.scale.set(1.2, 1.8, 1);
  model.add(drumGlow);
  const H2 = (DRUM[1] - DRUM[0]) / 2;
  const setDrum = (bow) => {
    const p = dGeo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const y = dBase[i * 3 + 1] / H2;
      p.setX(i, dBase[i * 3] + bow * (1 - y * y));
    }
    p.needsUpdate = true;
    dGeo.computeVertexNormals();
  };
  // air dots
  const dotGeo = new THREE.SphereGeometry(0.065, 12, 8);
  const outMat = new THREE.MeshBasicMaterial({ color: 0x3aa8ff });
  const inMat = new THREE.MeshBasicMaterial({ color: 0x3aa8ff });
  const mkDots = (n, mat, box) => Array.from({ length: n }, () => {
    const m = add(model, dotGeo, mat, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.userData = { u: R(), v: R(), ph: R() * 6.28, sp: 0.6 + R() * 0.8, box };
    m.visible = false;
    return m;
  });
  const outDots = mkDots(44, outMat, [CANAL.x0 + 0.15, CANAL.x1 - 0.08, CANAL.y0 + 0.1, CANAL.y1 - 0.1]);
  const inDots = mkDots(30, inMat, [CH.x0 + 0.12, CH.x1 - 0.12, CH.y0 + 0.12, CH.y1 - 0.12]);
  const noseDots = mkDots(22, inMat, [NOSE.x - NOSE.rx * 0.7, NOSE.x + NOSE.rx * 0.7, NOSE.y - NOSE.ry * 0.6, NOSE.y + NOSE.ry * 0.6]);
  const tubeDots = Array.from({ length: 10 }, () => {
    const m = add(model, dotGeo, inMat, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.visible = false;
    return m;
  });
  // POP ring around the eardrum
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false });
  const ring = add(model, new THREE.RingGeometry(0.9, 1, 40), ringMat, [DRUM_X, (DRUM[0] + DRUM[1]) / 2, FZ + 0.15], [0, 0, 0], [1, 1, 1], false);

  const placeDots = (dots, n, t, shift = 0) => {
    dots.forEach((d, i) => {
      d.visible = i < n;
      if (!d.visible) return;
      const { u, v, ph, sp, box } = d.userData;
      const x0 = box[0] + shift;
      const uu = 0.05 + 0.9 * u + 0.04 * Math.sin(t * sp * 2 + ph);
      const x = x0 + (box[1] - x0) * uu;
      const y = box[2] + (box[3] - box[2]) * (0.5 + (v - 0.5) * 0.98 + 0.03 * Math.cos(t * sp * 2.6 + ph));
      d.position.set(x, y, FZ + 0.09);
    });
  };
  // nOut / nIn: air dots outside (canal) / inside (air space); bow: eardrum bow
  // (+ = pushed in); open: tube 0..1; flow: 0..1 air moving up the tube;
  // glow: tube highlight; pop: POP ring 0..1; drumHi: eardrum glow
  const set = (t, { nOut = 16, nIn = 16, nNose = 0, bow = 0, open = 0, flow = -1, glow = 0, pop = 0, drumHi = 0 } = {}) => {
    const sh = Math.max(0, bow) * 0.6; // outer dots crowd towards the drum when it is pushed
    placeDots(outDots, nOut, t, sh);
    placeDots(inDots, nIn, t);
    placeDots(noseDots, nNose, t);
    setDrum(bow * 0.22);
    drumGlow.material.opacity = 0.8 * drumHi;
    tubeDiscs.forEach((d, i) => {
      const u = i / (tubeN - 1);
      const r = 0.035 + (0.1 + 0.03 * Math.sin(u * 3.14)) * open;
      d.scale.set(r, r, 1);
    });
    seam.forEach((s) => (s.visible = open < 0.35));
    tubeGlow.forEach((g, i) => {
      const u = i / 15;
      g.material.opacity = 1;
      g.scale.setScalar(glow * (0.55 + 0.25 * Math.sin(t * 6 - u * 9)));
      g.visible = glow > 0.01;
    });
    glowMat.opacity = 0.9 * glow;
    tubeDots.forEach((d, i) => {
      if (flow < 0 || open < 0.3) {
        d.visible = false;
        return;
      }
      const u = 1 - ((flow * 1.6 + i / tubeDots.length) % 1);
      d.visible = true;
      d.position.copy(TUBE.getPoint(u)).setZ(FZ + 0.1);
    });
    ring.material.opacity = pop > 0 && pop < 1 ? 0.9 * (1 - pop) : 0;
    ring.scale.setScalar(0.4 + 1.4 * pop);
    model.updateMatrixWorld(true);
  };
  set(0);
  const at = (x, y) => model.localToWorld(V(x, y, FZ + 0.1));
  return { scene, sky, model, set, at, drumPos: () => at(DRUM_X, (DRUM[0] + DRUM[1]) / 2), chPos: () => at((CH.x0 + CH.x1) / 2, (CH.y0 + CH.y1) / 2), nosePos: () => at(NOSE.x, NOSE.y), tubePos: (u = 0.5) => model.localToWorld(TUBE.getPoint(u).setZ(FZ + 0.1)) };
}
