// Episode 117 sets:
//  - the Episode 052 park with a green rubbish bin by Affan and a crumpled
//    paper ball for him to throw in (the tip);
//  - space: the Earth (Episode 053 map) among the stars, with a striped play
//    ball floating by for "bulat macam bola", a tiny space station to show
//    how big the Earth is, purple gravity rings that keep pulling inwards,
//    a see-through Earth with a glowing centre, rocks and lumps of soil being
//    pulled in along arrows that point to the centre from every direction
//    (all the same size), a lumpy blob of rock that is squeezed into a ball
//    and turns into the Earth, and the spinning Earth that bulges a little
//    at the equator (gently exaggerated) inside a white perfect circle, with
//    a glowing band round the middle and a curved spin arrow;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glow, makeStars } from '../../shared/props.js';
import { std } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { park, A_PK, makeBall } from '../_lib/b3sets.js';
import { earthTex } from '../053-siang-malam/worlds.js';
import { makeArrow } from '../113-roket/worlds.js';
import { makeStation } from '../114-angkasawan/worlds.js';

export { A_PK };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp01 = (x) => Math.min(1, Math.max(0, x));

// ------------------------------------------------------------- park
export const BIN_OFF = V(-1.05, 0, 0.55);
export function buildPark117() {
  const w = park();
  const bin = new THREE.Group();
  bin.position.copy(A_PK).add(BIN_OFF);
  w.scene.add(bin);
  const green = std(0x2fae5a, 0.5);
  add(bin, new THREE.CylinderGeometry(0.42, 0.34, 1.05, 28, 1, true), std(0x2fae5a, 0.5, { side: THREE.DoubleSide }), [0, 0.525, 0]);
  add(bin, new THREE.CylinderGeometry(0.34, 0.34, 0.04, 28), std(0x1f7a3e, 0.7), [0, 0.03, 0]);
  add(bin, new THREE.TorusGeometry(0.42, 0.04, 10, 32), std(0x1f7a3e, 0.5), [0, 1.05, 0], [Math.PI / 2, 0, 0]);
  add(bin, new THREE.CylinderGeometry(0.425, 0.4, 0.12, 28, 1, true), std(0xffffff, 0.5), [0, 0.78, 0]);
  // a little white recycling-style badge
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#ffffff';
  g.beginPath();
  g.arc(64, 64, 60, 0, Math.PI * 2);
  g.fill();
  g.font = 'bold 88px sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = '#2fae5a';
  g.fillText('♻', 64, 70);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  add(bin, new THREE.PlaneGeometry(0.34, 0.34), new THREE.MeshBasicMaterial({ map: tex, transparent: true }), [0, 0.45, 0.39], [-0.08, 0, 0], [1, 1, 1], false);
  void green;
  // crumpled paper ball
  const geo = new THREE.IcosahedronGeometry(0.11, 1);
  const R = rng(1171);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const k = 0.8 + R() * 0.35;
    p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, p.getZ(i) * k);
  }
  geo.computeVertexNormals();
  const paper = add(w.scene, geo, std(0xf4f4ee, 0.85, { flatShading: true }), [0, 0, 0]);
  paper.visible = false;
  return { ...w, bin, paper };
}

// ------------------------------------------------------------- space
function spaceScene() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x03061a);
  const s1 = makeStars(1400, 300, 117);
  const s2 = makeStars(1400, 300, 217);
  s2.rotation.x = Math.PI;
  scene.add(s1, s2);
  scene.add(new THREE.AmbientLight(0x8a9aca, 1.1));
  scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x203050, 0.9));
  const sun = new THREE.DirectionalLight(0xfff4e0, 2.6);
  sun.position.set(-10, 14, 20);
  scene.add(sun);
  return { scene, stars: [s1, s2] };
}

// a lumpy rock or clod of soil
function makeChunk(i, R) {
  const geo = new THREE.DodecahedronGeometry(0.28 + R() * 0.16, 0);
  const cols = [0x8a7a6a, 0xa0683a, 0x7a6a5a, 0xb8875a, 0x6a8a4a];
  return new THREE.Mesh(geo, std(cols[i % cols.length], 0.85, { flatShading: true }));
}

export const ER = 3.0;
export function buildSpace117() {
  const sp = spaceScene();
  const { scene } = sp;
  const earthM = new THREE.MeshStandardMaterial({ map: earthTex(), roughness: 0.8, transparent: true, opacity: 1 });
  const earth = add(scene, new THREE.SphereGeometry(ER, 64, 40), earthM, [0, 0, 0], [0.25, 0, 0], [1, 1, 1], false);
  const atmoM = new THREE.MeshBasicMaterial({ color: 0x6ab8ff, transparent: true, opacity: 0.18, side: THREE.BackSide, depthWrite: false });
  const atmo = add(scene, new THREE.SphereGeometry(ER * 1.05, 48, 32), atmoM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  // the centre of the Earth
  const core = new THREE.Group();
  scene.add(core);
  add(core, new THREE.SphereGeometry(0.35, 24, 16), new THREE.MeshBasicMaterial({ color: 0xffd23a }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  const coreGlow = glow(0xff8a3d, 2.6, 0.9);
  core.add(coreGlow);
  core.renderOrder = 9;
  // play ball
  const ball = makeBall(0.8);
  scene.add(ball);
  // a tiny space station for size
  const station = makeStation();
  station.scale.setScalar(0.22);
  scene.add(station);
  // gravity rings pulling inwards
  const ringM = Array.from({ length: 3 }, () => new THREE.MeshBasicMaterial({ color: 0xb08aff, transparent: true, opacity: 0, depthWrite: false }));
  const rings = ringM.map((m) => add(scene, new THREE.TorusGeometry(1, 0.025, 8, 120), m, [0, 0, 0], [0, 0, 0], [1, 1, 1], false));
  // arrows from all round, pointing at the centre
  const NA = 12;
  const arrows = Array.from({ length: NA }, (_, i) => {
    const a = makeArrow(0xff4d5e);
    scene.add(a.g);
    return a;
  });
  const dirs = arrows.map((_, i) => {
    const a = (i / NA) * Math.PI * 2 + 0.26;
    return V(Math.cos(a), Math.sin(a), 0);
  });
  // rocks and soil being pulled in
  const R = rng(1172);
  const chunks = Array.from({ length: 22 }, (_, i) => {
    const m = makeChunk(i, R);
    scene.add(m);
    const a = (i / 22) * Math.PI * 2 + R() * 0.2;
    const d = V(Math.cos(a), Math.sin(a), (R() - 0.5) * 0.9).normalize();
    return { m, d, r0: ER + 1.6 + R() * 1.4, spin: V(R() * 2, R() * 2, R()) };
  });
  // the lumpy blob that becomes round
  const blobGeo = new THREE.IcosahedronGeometry(ER, 5);
  const bp = blobGeo.attributes.position;
  const base = bp.array.slice();
  const bump = new Float32Array(bp.count);
  const cA = new THREE.Color(0x8a6a4a), cB = new THREE.Color(0xa88a6a), cC = new THREE.Color(0x6a5a4a);
  const cols = new Float32Array(bp.count * 3);
  for (let i = 0; i < bp.count; i++) {
    const x = base[i * 3] / ER, y = base[i * 3 + 1] / ER, z = base[i * 3 + 2] / ER;
    bump[i] = 0.55 * Math.sin(x * 2.1 + 1.3) * Math.cos(y * 1.7 - 0.4) + 0.35 * Math.sin(z * 3.3 + x * 1.1) + 0.25 * Math.sin(y * 5.1 + z * 2.3) + 0.15 * Math.cos(x * 7.0 - y * 4.0);
    const c = cA.clone().lerp(cB, 0.5 + 0.5 * Math.sin(x * 6 + z * 4)).lerp(cC, 0.3 + 0.3 * Math.cos(y * 7));
    cols.set([c.r, c.g, c.b], i * 3);
  }
  blobGeo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  const blobM = std(0xffffff, 0.9, { vertexColors: true, flatShading: true, transparent: true, opacity: 1 });
  const blob = add(scene, blobGeo, blobM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  // equator band, perfect circle, spin arrow
  const bandM = new THREE.MeshBasicMaterial({ color: 0xffd23a, transparent: true, opacity: 0, depthWrite: false });
  const band = add(scene, new THREE.TorusGeometry(ER * 1.0, 0.07, 10, 140), bandM, [0, 0, 0], [Math.PI / 2, 0, 0], [1, 1, 1], false);
  const circM = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, depthTest: false });
  const circle = add(scene, new THREE.TorusGeometry(ER, 0.03, 8, 160), circM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  circle.renderOrder = 8;
  const spinM = new THREE.MeshBasicMaterial({ color: 0x3fd0ff, transparent: true, opacity: 0, depthWrite: false });
  const spin = new THREE.Group();
  scene.add(spin);
  add(spin, new THREE.TorusGeometry(1.3, 0.08, 10, 60, Math.PI * 1.5), spinM, [0, 0, 0], [Math.PI / 2, 0, 0], [1, 1, 1], false);
  add(spin, new THREE.ConeGeometry(0.22, 0.45, 16), spinM, [1.3, 0, -0.05], [0, 0, 0], [1, 1, 1], false).rotation.set(Math.PI / 2, 0, 0);
  add(spin, new THREE.CylinderGeometry(0.04, 0.04, 2 * ER + 1.4, 10), spinM, [0, -ER - 0.4, 0], [0, 0, 0], [1, 1, 1], false);
  const up = V(0, 1, 0);

  // set(t, opts)
  //  rot: Earth turn (radians), see: Earth opacity, earthK: Earth scale-in,
  //  ballK, stationK, ringK (gravity rings), coreK, arrowK, arrowR (arrow radius),
  //  pull (0 rocks far .. 1 landed), chunkK, lump (blob lumpiness), blobK,
  //  bulge (0..1), bandK, circleK, spinK
  const set = (t, o = {}) => {
    const { rot = 0, see = 1, earthK = 1, ballK = 0, ballAt = V(3.8, -3.4, 1.5), stationK = 0, stationAt = V(2.1, 2.45, 1.0), ringK = 0, coreK = 0, arrowK = 0, arrowR = ER + 1.4, pull = 0, chunkK = 0, lump = 0, blobK = 0, bulge = 0, bandK = 0, circleK = 0, spinK = 0, tilt = 0.25 } = o;
    earth.visible = earthK > 0.01;
    earth.rotation.set(tilt, rot, 0);
    earth.scale.set((1 + 0.075 * bulge) * earthK, (1 - 0.06 * bulge) * earthK, (1 + 0.075 * bulge) * earthK);
    earthM.opacity = see;
    earthM.depthWrite = see > 0.99;
    atmo.visible = earth.visible;
    atmo.scale.copy(earth.scale);
    atmoM.opacity = 0.18 * see;
    core.visible = coreK > 0.01;
    core.scale.setScalar(Math.max(0.01, coreK * (1 + 0.1 * Math.sin(t * 6))));
    ball.visible = ballK > 0.01;
    ball.position.copy(ballAt);
    ball.scale.setScalar(Math.max(0.01, ballK));
    ball.rotation.set(0.4, t * 1.2, 0.2);
    station.visible = stationK > 0.01;
    station.position.copy(stationAt);
    station.rotation.set(0.3, t * 0.2, 0.2);
    rings.forEach((r, i) => {
      const u = (t * 0.45 + i / 3) % 1;
      const s = ER * (2.1 - 1.05 * u);
      r.scale.setScalar(s);
      ringM[i].opacity = ringK * Math.sin(Math.PI * u) * 0.9;
      r.visible = ringK > 0.01;
    });
    arrows.forEach((a, i) => {
      const d = dirs[i];
      const pulse = 0.12 * Math.sin(t * 5);
      a.g.position.copy(d).multiplyScalar(arrowR + 1.1 - pulse);
      a.g.quaternion.setFromUnitVectors(up, d.clone().negate());
      a.g.scale.setScalar(1.15);
      a.m.opacity = arrowK;
      a.g.visible = arrowK > 0.01;
    });
    chunks.forEach((c, i) => {
      const k = clamp01(pull * 1.25 - (i % 5) * 0.05);
      const r = c.r0 + (ER * (lump > 0 ? 1.0 : 1.02) - c.r0) * k;
      c.m.position.copy(c.d).multiplyScalar(r);
      c.m.rotation.set(c.spin.x * t, c.spin.y * t, c.spin.z * t);
      c.m.visible = chunkK > 0.01;
      c.m.scale.setScalar(Math.max(0.01, chunkK));
    });
    blob.visible = blobK > 0.01;
    blobM.opacity = blobK;
    blobM.depthWrite = blobK > 0.99;
    for (let i = 0; i < bp.count; i++) {
      const f = 1 + lump * bump[i];
      bp.setXYZ(i, base[i * 3] * f, base[i * 3 + 1] * f, base[i * 3 + 2] * f);
    }
    bp.needsUpdate = true;
    blobGeo.computeVertexNormals();
    blob.rotation.set(0.3, t * 0.25, 0.1);
    band.scale.set(earth.scale.x * 1.01, earth.scale.z * 1.01, 1);
    bandM.opacity = bandK * (0.75 + 0.25 * Math.sin(t * 5));
    band.visible = bandK > 0.01;
    circM.opacity = 0.9 * circleK;
    circle.visible = circleK > 0.01;
    spin.position.set(0, ER * (1 - 0.06 * bulge) + 0.35, 0);
    spin.rotation.y = -t * 1.5;
    spinM.opacity = spinK;
    spin.visible = spinK > 0.01;
    sp.stars.forEach((s) => (s.material.uniforms.uTime.value = t));
  };
  set(0);
  return { scene, set, earth, chunk: (i) => chunks[i].m.position.clone() };
}
