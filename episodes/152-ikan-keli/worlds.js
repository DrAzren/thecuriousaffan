// Episode 152 sets:
//  - the Episode 052 park, with a small muddy pond (stone rim, reeds, lily
//    pads) beside Affan;
//  - the murky pond underwater: brown-green water that can thicken until you
//    can hardly see, a soft mud bottom with stones and water weeds, floating
//    specks of mud, a worm and fish pellets on the bottom that can light up;
//  - the keli (catfish): a long dark grey body with a pale belly, a broad flat
//    head, little eyes, a wide mouth, long low fins and a round tail; eight
//    whiskers (two long ones at the corners of the mouth, two on the nose and
//    four under the chin) made of bendy joints so they wave and sweep along the
//    bottom; little taste dots along the whiskers, and more taste dots that can
//    spread over the whole body from the whiskers to the tail; "taste" specks
//    drift from the food to the whiskers;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glowTex } from '../../shared/props.js';
import { std } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { park, A_PK } from '../_lib/b3sets.js';

export { A_PK };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (x) => Math.max(0, Math.min(1, x));
const dot = (color, size, opacity = 1) => {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, opacity, depthWrite: false }));
  s.scale.set(size, size, 1);
  return s;
};

// ------------------------------------------------------------- park + pond
export const POND = V(A_PK.x + 2.3, 0, A_PK.z + 1.0);
export function buildPark152() {
  const w = park();
  const s = w.scene;
  const g = new THREE.Group();
  g.position.copy(POND);
  s.add(g);
  add(g, new THREE.CircleGeometry(1.25, 40), std(0x7a6a3a, 0.15, { metalness: 0.1, emissive: 0x2a2010, emissiveIntensity: 0.3 }), [0, 0.06, 0], [-Math.PI / 2, 0, 0], [1, 0.75, 1], false);
  const R = rng(152);
  const stoneM = [std(0x9a9a92, 0.9), std(0xb8b2a4, 0.9), std(0x857f74, 0.9)];
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2;
    add(g, new THREE.SphereGeometry(0.2 + R() * 0.08, 10, 8), stoneM[i % 3], [Math.cos(a) * 1.3, 0.08, Math.sin(a) * 0.98], [0, R() * 3, 0], [1.2, 0.6, 1]);
  }
  for (const [x, z, r] of [[-0.4, 0.2, 0.22], [0.35, -0.3, 0.18], [0.6, 0.35, 0.15]]) {
    add(g, new THREE.CircleGeometry(r, 20, 0.3, Math.PI * 2 - 0.6), std(0x4ab84a, 0.6, { side: THREE.DoubleSide }), [x, 0.075, z], [-Math.PI / 2, 0, R() * 3], [1, 1, 1], false);
  }
  const reedM = std(0x5a9a3a, 0.8);
  for (let i = 0; i < 9; i++) {
    const a = -0.6 + i * 0.16;
    const x = Math.cos(a) * 1.05 + 0.2, z = -Math.abs(Math.sin(a)) * 0.6 - 0.45;
    add(g, new THREE.CylinderGeometry(0.02, 0.03, 1.0 + R() * 0.6, 6), reedM, [x, 0.55, z], [(R() - 0.5) * 0.2, 0, (R() - 0.5) * 0.25]);
    if (i % 3 === 0) add(g, new THREE.CapsuleGeometry(0.05, 0.2, 4, 8), std(0x7a4a2a, 0.8), [x, 1.2, z]);
  }
  return w;
}

// ------------------------------------------------------------- the keli
// faces +x, about 2.6 long at scale 1, origin at the middle of the body.
// The body is one smooth mesh that bends as it swims.
function makeBarbel(len, n, mat, budM) {
  const root = new THREE.Group();
  const joints = [];
  const buds = [];
  let parent = root;
  const seg = len / n;
  for (let i = 0; i < n; i++) {
    const j = new THREE.Group();
    if (i > 0) j.position.y = seg;
    parent.add(j);
    const r = 0.032 * (1 - (i / n) * 0.6);
    add(j, new THREE.CylinderGeometry(r * 0.82, r, seg * 1.02, 8), mat, [0, seg / 2, 0], [0, 0, 0], [1, 1, 1], false);
    add(j, new THREE.SphereGeometry(r * 0.82, 8, 6), mat, [0, seg, 0], [0, 0, 0], [1, 1, 1], false);
    buds.push(add(j, new THREE.SphereGeometry(r * 0.7, 8, 6), budM, [r * 0.7, seg * 0.5, r * 0.4], [0, 0, 0], [1, 1, 1], false));
    joints.push(j);
    parent = j;
  }
  const tip = () => joints[n - 1].localToWorld(V(0, seg, 0));
  return { root, joints, buds, tip };
}

const X0 = -1.55, X1 = 1.05;
const lerpS = (pts, u) => {
  for (let i = 1; i < pts.length; i++) {
    if (u <= pts[i][0]) {
      const [a, va] = pts[i - 1], [b, vb] = pts[i];
      const k = (u - a) / (b - a);
      const s = k * k * (3 - 2 * k);
      return va + (vb - va) * s;
    }
  }
  return pts[pts.length - 1][1];
};
const RZ = [[0, 0.06], [0.25, 0.17], [0.55, 0.33], [0.78, 0.46], [0.9, 0.47], [1, 0.36]];
const RY = [[0, 0.07], [0.25, 0.2], [0.5, 0.33], [0.72, 0.3], [0.88, 0.24], [1, 0.17]];
const endF = (u) => Math.sqrt(clamp(u / 0.02)) * Math.sqrt(clamp((1 - u) / 0.07));

export function makeKeli() {
  const root = new THREE.Group();
  const NX = 64, NR = 36;
  const pos = [], col = [], idx = [], base = [];
  const cTop = new THREE.Color(0x6e6560), cBel = new THREE.Color(0xf0e6d2);
  for (let i = 0; i <= NX; i++) {
    const u = i / NX, x = X0 + u * (X1 - X0);
    const rz = lerpS(RZ, u) * endF(u), ry = lerpS(RY, u) * endF(u);
    for (let j = 0; j <= NR; j++) {
      const a = (j / NR) * Math.PI * 2;
      const sy = Math.sin(a), cz = Math.cos(a);
      const y = sy > 0 ? sy * ry : sy * ry * 0.8;
      pos.push(x, y, cz * rz);
      base.push(x, y, cz * rz);
      const k = clamp((-sy + 0.05) * 2.2);
      const c = cTop.clone().lerp(cBel, k);
      col.push(c.r, c.g, c.b);
    }
  }
  for (let i = 0; i < NX; i++) for (let j = 0; j < NR; j++) {
    const a = i * (NR + 1) + j, b = a + NR + 1;
    idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const body = add(root, geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45, emissive: 0x141010, emissiveIntensity: 0.4 }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  // long low fins (dorsal and anal) as bending strips, and the round tail
  const finM = std(0x5e5654, 0.5, { side: THREE.DoubleSide, transparent: true, opacity: 0.93 });
  const strip = (u0, u1, h, top) => {
    const n = 24, p = [], ix = [], b = [];
    for (let i = 0; i <= n; i++) {
      const u = u0 + (i / n) * (u1 - u0), x = X0 + u * (X1 - X0);
      const ry = lerpS(RY, u) * endF(u);
      const hh = h * Math.sin(Math.min(1, (i / n) * 1.3) * Math.PI * 0.5) * (top ? 1 : 1) * Math.min(1, (n - i) / 4 + 0.3);
      const y0 = top ? ry * 0.9 : -ry * 0.75, y1 = top ? y0 + hh : y0 - hh;
      p.push(x, y0, 0, x, y1, 0);
      b.push(x, y0, 0, x, y1, 0);
    }
    for (let i = 0; i < n; i++) ix.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    g.setIndex(ix);
    g.computeVertexNormals();
    const m = add(root, g, finM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    return { m, g, b };
  };
  const fins = [strip(0.06, 0.62, 0.17, true), strip(0.06, 0.5, 0.15, false)];
  const tail = new THREE.Group();
  root.add(tail);
  add(tail, new THREE.CircleGeometry(0.3, 28, Math.PI / 2, Math.PI), finM, [0.02, 0, 0], [0, 0, 0], [1, 1, 1], false);
  // head parts
  const head = new THREE.Group();
  root.add(head);
  add(head, new THREE.TorusGeometry(0.3, 0.028, 8, 24, Math.PI * 0.62), std(0x2a1a1a, 0.6), [0.95, -0.06, 0], [Math.PI / 2, 0, -Math.PI * 0.31], [0.35, 1, 1], false);
  for (const s of [-1, 1]) {
    add(head, new THREE.SphereGeometry(0.075, 14, 10), std(0xffffff, 0.3), [0.72, 0.19, s * 0.34], [0, 0, 0], [1, 1, 0.8], false);
    add(head, new THREE.SphereGeometry(0.046, 10, 8), new THREE.MeshBasicMaterial({ color: 0x101010 }), [0.75, 0.2, s * 0.385], [0, 0, 0], [1, 1, 0.7], false);
    add(head, new THREE.SphereGeometry(0.015, 6, 4), new THREE.MeshBasicMaterial({ color: 0xffffff }), [0.77, 0.22, s * 0.41], [0, 0, 0], [1, 1, 1], false);
    // pectoral fins
    add(head, new THREE.CircleGeometry(0.2, 16, 0, Math.PI), finM, [0.45, -0.17, s * 0.4], [-s * 1.2, s * 0.5, -0.4], [1.3, 0.7, 1], false);
  }
  // whiskers
  const barbM = std(0x3e3838, 0.5);
  const budM = std(0xfff066, 0.4, { emissive: 0xffd000, emissiveIntensity: 1 });
  const spec = [];
  for (const s of [-1, 1]) {
    spec.push({ at: V(0.98, -0.04, s * 0.27), yaw: s * 0.75, pitch: 0.12, len: 1.55, n: 11, back: 0.085, droop: 0.02, side: s, long: true });
    spec.push({ at: V(0.98, 0.12, s * 0.12), yaw: s * 0.35, pitch: 0.55, len: 0.38, n: 5, back: 0.14, droop: -0.02, side: s });
    spec.push({ at: V(0.92, -0.16, s * 0.08), yaw: s * 0.25, pitch: -0.3, len: 0.42, n: 5, back: 0.06, droop: 0.06, side: s });
    spec.push({ at: V(0.86, -0.17, s * 0.2), yaw: s * 0.6, pitch: -0.3, len: 0.38, n: 5, back: 0.08, droop: 0.06, side: s });
  }
  const barbels = spec.map((b) => {
    const bb = makeBarbel(b.len, b.n, barbM, budM);
    const bs = new THREE.Group();
    bs.position.copy(b.at);
    head.add(bs);
    bs.add(bb.root);
    return { ...bb, ...b, base: bs };
  });
  const allBuds = barbels.flatMap((b) => b.buds);
  // taste dots over the whole body
  const bodyBudM = std(0xfff066, 0.4, { emissive: 0xffd000, emissiveIntensity: 0.9 });
  const R = rng(1521);
  const bodyDots = [];
  for (let i = 0; i < 90; i++) {
    const u = 0.05 + R() * 0.88, a = (R() - 0.5) * Math.PI * 1.7 + (R() < 0.5 ? 0 : Math.PI);
    const rz = lerpS(RZ, u) * endF(u), ry = lerpS(RY, u) * endF(u);
    const sy = Math.sin(a);
    const d = add(root, new THREE.SphereGeometry(0.03, 8, 6), bodyBudM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    d.userData = { u, x: X0 + u * (X1 - X0), y: (sy > 0 ? sy * ry : sy * ry * 0.8) * 1.02, z: Math.cos(a) * rz * 1.02 };
    bodyDots.push(d);
  }
  let amp = 0, ph = 0;
  const dz = (x) => {
    const u = (x - X0) / (X1 - X0);
    return amp * Math.pow(1 - u, 1.6) * Math.sin(ph - (1 - u) * 4.2);
  };
  const deform = (attr, b) => {
    for (let i = 0; i < attr.count; i++) attr.setZ(i, b[i * 3 + 2] + dz(b[i * 3]));
    attr.needsUpdate = true;
  };
  // swim 0..1 body wave; sweep 0..1 whiskers sweep along the bottom; taste 0..1 whisker dots glow;
  // bodyU 0..1 how far the body dots have spread (whiskers -> tail); bodyK 0..1 body dots shown
  const set = (t, { swim = 0.5, sweep = 0, taste = 0, bodyU = 0, bodyK = 0 } = {}) => {
    amp = 0.22 * swim;
    ph = t * 4;
    deform(geo.attributes.position, base);
    geo.computeVertexNormals();
    fins.forEach((f) => deform(f.g.attributes.position, f.b));
    const hx = 0.6;
    head.position.set(0, 0, dz(hx));
    head.rotation.y = -(dz(hx + 0.05) - dz(hx - 0.05)) / 0.1;
    tail.position.set(X0 + 0.02, 0, dz(X0 + 0.02));
    tail.rotation.y = -(dz(X0 + 0.12) - dz(X0 + 0.02)) / 0.1 * 1.4;
    barbels.forEach((b, j) => {
      const sw = sweep * (b.long ? 1 : 0.4);
      const swing = b.long ? 0.45 * sw * Math.sin(t * 2.6) : 0;
      b.base.rotation.set(0, -(b.yaw + swing * b.side * 0 + swing), -Math.PI / 2 + b.pitch - (b.long ? 0.55 * sweep : 0), 'YXZ');
      b.joints.forEach((jn, i) => {
        if (i === 0) return;
        const w = 0.05 * Math.sin(t * 2.2 + i * 0.6 + j) * (1 - 0.6 * sweep);
        jn.rotation.x = b.side * (b.back * (1 - 0.4 * sw) + w);
        jn.rotation.z = -(b.droop + (b.long ? 0.05 * sweep : 0));
      });
    });
    budM.emissiveIntensity = 1.4 * taste;
    allBuds.forEach((d) => {
      d.visible = taste > 0.03;
      d.scale.setScalar(0.4 + 0.8 * taste);
    });
    bodyDots.forEach((d) => {
      const u = d.userData;
      const k = clamp((bodyU * 1.12 - (1 - u.u)) * 7) * bodyK;
      d.visible = k > 0.02;
      d.scale.setScalar(0.3 + 0.9 * k);
      d.position.set(u.x, u.y, u.z + dz(u.x));
    });
  };
  set(0);
  const mouth = () => head.localToWorld(V(1.0, -0.06, 0));
  const tipL = () => barbels[0].tip();
  const tipR = () => barbels[4].tip();
  const tailAt = () => tail.localToWorld(V(-0.2, 0, 0));
  return { root, head, set, mouth, tipL, tipR, tailAt, barbels };
}

// ------------------------------------------------------------- worm and pellets
function makeWorm() {
  const g = new THREE.Group();
  const m = std(0xff7a9a, 0.4, { emissive: 0xff2a6a, emissiveIntensity: 0 });
  const pts = [];
  for (let i = 0; i < 7; i++) pts.push(V(i * 0.11 - 0.33, 0.05 + 0.02 * Math.sin(i), 0.05 * Math.sin(i * 1.3)));
  const curve = new THREE.CatmullRomCurve3(pts);
  add(g, new THREE.TubeGeometry(curve, 30, 0.045, 10), m, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  for (const p of [pts[0], pts[6]]) add(g, new THREE.SphereGeometry(0.045, 10, 8), m, p.toArray(), [0, 0, 0], [1, 1, 1], false);
  for (let i = 1; i < 6; i++) add(g, new THREE.TorusGeometry(0.047, 0.008, 6, 12), std(0xe8506a, 0.5), pts[i].toArray(), [0, Math.PI / 2, 0], [1, 1, 1], false);
  return { g, m };
}

// ------------------------------------------------------------- murky pond (underwater)
export const FLOOR_Y = 0;
export function buildPondWater() {
  const scene = new THREE.Scene();
  const MURK = new THREE.Color(0x6a7a4a);
  scene.background = MURK.clone();
  scene.fog = new THREE.Fog(MURK.clone(), 4, 26);
  const hemi = new THREE.HemisphereLight(0xe8f0c8, 0x4a3a20, 1.5);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xfff4c8, 2.2);
  key.position.set(2, 10, 6);
  scene.add(key);
  // mud bottom
  const floorG = new THREE.PlaneGeometry(40, 30, 80, 60);
  const p = floorG.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i);
    p.setZ(i, 0.08 * Math.sin(x * 1.3 + y * 0.7) + 0.06 * Math.sin(x * 2.9 - y * 1.9));
  }
  floorG.computeVertexNormals();
  add(scene, floorG, std(0x6a5232, 0.95), [0, FLOOR_Y, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  const R = rng(1522);
  const stoneM = [std(0x7a7466, 0.9), std(0x8a8270, 0.9), std(0x5a5448, 0.9)];
  for (let i = 0; i < 26; i++) {
    const x = (R() - 0.5) * 18, z = -6 + R() * 8;
    if (Math.abs(x) < 2.5 && z > -2) continue;
    add(scene, new THREE.SphereGeometry(0.2 + R() * 0.35, 10, 8), stoneM[i % 3], [x, 0.05, z], [0, R() * 3, 0], [1.3, 0.6, 1]);
  }
  // water weeds
  const weedM = [std(0x4a8a3a, 0.8), std(0x5aa04a, 0.8), std(0x3a7030, 0.8)];
  const weeds = [];
  for (let i = 0; i < 18; i++) {
    const x = (R() < 0.5 ? -1 : 1) * (2.6 + R() * 6), z = -5 + R() * 5;
    const grp = new THREE.Group();
    grp.position.set(x, 0, z);
    scene.add(grp);
    const h = 1.2 + R() * 2.2;
    add(grp, new THREE.CapsuleGeometry(0.07, h, 4, 8), weedM[i % 3], [0, h / 2, 0], [0, 0, 0], [1.6, 1, 0.5]);
    weeds.push({ grp, ph: R() * 6 });
  }
  // the water surface far above with sun ripples
  add(scene, new THREE.PlaneGeometry(60, 40), new THREE.MeshBasicMaterial({ color: 0xc8d8a0, transparent: true, opacity: 0.55, side: THREE.DoubleSide, fog: false }), [0, 6.5, -4], [Math.PI / 2, 0, 0], [1, 1, 1], false);
  // floating specks of mud
  const specks = Array.from({ length: 90 }, () => {
    const s = dot(0x8a6a3a, 0.12 + R() * 0.18, 0.7);
    s.userData = { p: V((R() - 0.5) * 12, 0.2 + R() * 4.5, -4 + R() * 7), ph: R() * 6, sp: 0.2 + R() * 0.3 };
    scene.add(s);
    return s;
  });
  // the keli
  const keli = makeKeli();
  scene.add(keli.root);
  // food: a worm and three pellets on the bottom
  const worm = makeWorm();
  scene.add(worm.g);
  const pelM = std(0xc88a3a, 0.6, { emissive: 0xff8a20, emissiveIntensity: 0 });
  const pellets = [V(0.2, 0.08, 0.35), V(0.45, 0.08, 0.1), V(0.3, 0.08, -0.2)].map((q) => add(scene, new THREE.SphereGeometry(0.08, 12, 10), pelM, q.toArray(), [0, 0, 0], [1, 0.8, 1], false));
  const foodGlow = dot(0xffd040, 1.4, 0);
  scene.add(foodGlow);
  // taste specks drifting from the food
  const smell = Array.from({ length: 26 }, () => {
    const s = dot(0x9aff6a, 0.16 + R() * 0.1, 0);
    s.userData = { ph: R(), a: R() * Math.PI * 2, r: R() };
    s.renderOrder = 8;
    scene.add(s);
    return s;
  });
  const murk = scene.fog;
  const bg = scene.background;
  // murk 0..1 thickens the water; dark 0..1 dims the light; foodK 0..1 food shown; glow 0..1 food lights up;
  // smellK 0..1 taste specks drift from the food towards `to`
  const set = (t, { murkK = 0.3, dark = 0, foodAt = V(3, 0, 0.3), foodK = 0, wormK = 0, glow = 0, smellK = 0, to = V(0, 0.4, 0), mudUp = 0 } = {}) => {
    const c = new THREE.Color(0x6a7a4a).lerp(new THREE.Color(0x5a4a2a), murkK * 0.6).multiplyScalar(1 - 0.75 * dark);
    bg.copy(c);
    murk.color.copy(c);
    murk.near = 3 - 2.5 * murkK;
    murk.far = 30 - 19 * murkK;
    hemi.intensity = 1.5 * (1 - 0.6 * dark);
    key.intensity = 2.2 * (1 - 0.7 * dark);
    weeds.forEach((w, i) => (w.grp.rotation.z = 0.08 * Math.sin(t * 0.9 + w.ph)));
    specks.forEach((s, i) => {
      const u = s.userData;
      s.position.copy(u.p).add(V(0.3 * Math.sin(t * u.sp + u.ph), 0.2 * Math.sin(t * u.sp * 1.3 + u.ph) + mudUp * ((t * 0.3 + u.ph) % 1) * 0.6, 0));
      s.material.opacity = (0.35 + 0.55 * murkK) * (1 - 0.4 * dark);
      s.scale.setScalar((0.12 + (i % 5) * 0.04) * (1 + 1.2 * murkK));
    });
    worm.g.position.copy(foodAt);
    worm.g.visible = wormK > 0.01;
    worm.g.rotation.y = 0.3 + 0.1 * Math.sin(t * 3);
    worm.m.emissiveIntensity = 1.2 * glow;
    pellets.forEach((q, i) => {
      q.visible = foodK > 0.01;
      q.position.set(foodAt.x + [-0.2, 0.15, 0.05][i], 0.08, foodAt.z + [0.35, 0.1, -0.25][i]);
    });
    pelM.emissiveIntensity = 1.0 * glow;
    foodGlow.position.copy(foodAt).add(V(0, 0.15, 0));
    foodGlow.material.opacity = 0.9 * glow;
    smell.forEach((s) => {
      const u = s.userData;
      const k = (t * 0.35 + u.ph) % 1;
      const p = foodAt.clone().add(V(0, 0.15, 0)).lerp(to, k).add(V(0.25 * Math.sin(u.a + t), 0.25 * Math.sin(k * Math.PI) * (0.5 + u.r), 0.3 * Math.cos(u.a + t * 0.7)));
      s.position.copy(p);
      s.material.opacity = 0.9 * smellK * Math.sin(k * Math.PI);
      s.visible = smellK > 0.01;
    });
  };
  set(0);
  return { scene, keli, set };
}
