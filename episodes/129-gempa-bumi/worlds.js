// Episode 129 sets:
//  - the Episode 031 living room (Kakak hidden) with Affan, a TV on a low
//    cabinet showing a news report ("BERITA") of the ground shaking under
//    little houses, and a sturdy wooden table Affan hides under for the tip;
//  - the Earth in space with its crust broken into big plates (PLAT) that lift
//    apart a little, showing the glowing hot inside between them;
//  - two plates up close: two thick slabs of ground (grass, little houses and
//    trees on top, layers of rock on the sides) pushing past each other along
//    a jagged crack, grinding with sparks and getting stuck while red stress
//    builds, then suddenly jerking: shock rings spread out and the houses on
//    top shake;
//  - Kundasang (Episode 049) with Gunung Kinabalu shaking;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { rng } from '../../shared/core.js';
import { add, glow, makeTree } from '../../shared/props.js';
import { std, makeStage, canvasTex } from '../../shared/epkit.js';
import { buildLivingRoom } from '../031-geletek-diri-sendiri/worlds.js';
import { earthTex } from '../053-siang-malam/worlds.js';
import { makeArrow } from '../113-roket/worlds.js';
import { buildKundasang } from '../049-gunung-kinabalu/worlds.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (x) => Math.max(0, Math.min(1, x));

// ------------------------------------------------------------- a toy house
export function makeHouse129(wall = 0xfff0d8, roof = 0xe85a3a, s = 1) {
  const g = new THREE.Group();
  add(g, new THREE.BoxGeometry(0.8 * s, 0.6 * s, 0.7 * s), std(wall, 0.7), [0, 0.3 * s, 0]);
  add(g, new THREE.ConeGeometry(0.66 * s, 0.45 * s, 4), std(roof, 0.6), [0, 0.82 * s, 0], [0, Math.PI / 4, 0], [1, 1, 0.9]);
  add(g, new THREE.BoxGeometry(0.18 * s, 0.32 * s, 0.02), std(0x8a5a3a, 0.6), [0, 0.16 * s, 0.36 * s]);
  add(g, new THREE.BoxGeometry(0.16 * s, 0.14 * s, 0.02), std(0x9fd8ff, 0.3), [0.24 * s, 0.38 * s, 0.36 * s]);
  return g;
}

// ------------------------------------------------------------- TV news
function drawNews(x, W, H, t, shake) {
  const gr = x.createLinearGradient(0, 0, 0, H);
  gr.addColorStop(0, '#8fd0ff');
  gr.addColorStop(1, '#dff2ff');
  x.fillStyle = gr;
  x.fillRect(0, 0, W, H);
  const sx = shake * 9 * Math.sin(t * 47), sy = shake * 6 * Math.sin(t * 61 + 1);
  x.save();
  x.translate(sx, sy);
  // hills and ground
  x.fillStyle = '#7ccc5a';
  x.beginPath();
  x.moveTo(-20, 230);
  x.quadraticCurveTo(160, 170, 330, 215);
  x.quadraticCurveTo(500, 180, 680, 220);
  x.lineTo(680, 400);
  x.lineTo(-20, 400);
  x.fill();
  x.fillStyle = '#c8925a';
  x.fillRect(-20, 300, 700, 100);
  // houses
  const houses = [[90, '#fff0d8', '#e85a3a'], [230, '#ffe08a', '#3a8ae8'], [400, '#ffd0e0', '#7a5cf0'], [540, '#e0f4ff', '#e85a3a']];
  houses.forEach(([hx, wc, rc], i) => {
    const a = shake * 0.12 * Math.sin(t * 30 + i * 2);
    x.save();
    x.translate(hx, 270);
    x.rotate(a);
    x.fillStyle = wc;
    x.fillRect(-42, -60, 84, 60);
    x.fillStyle = rc;
    x.beginPath();
    x.moveTo(-54, -58);
    x.lineTo(0, -102);
    x.lineTo(54, -58);
    x.fill();
    x.fillStyle = '#8a5a3a';
    x.fillRect(-10, -34, 20, 34);
    x.fillStyle = '#9fd8ff';
    x.fillRect(16, -48, 16, 14);
    x.restore();
  });
  // crack in the ground
  if (shake > 0.05) {
    x.strokeStyle = '#3a2a1a';
    x.lineWidth = 7;
    x.beginPath();
    const pts = [[300, 300], [320, 318], [304, 334], [330, 352], [312, 372], [336, 400]];
    pts.forEach(([px, py], i) => (i ? x.lineTo(px, py) : x.moveTo(px, py)));
    x.stroke();
    // shake lines
    x.strokeStyle = 'rgba(255,255,255,0.9)';
    x.lineWidth = 5;
    for (const [lx, ly] of [[40, 200], [600, 190], [160, 150], [480, 140]]) {
      x.beginPath();
      x.moveTo(lx, ly);
      x.lineTo(lx + 10, ly - 12);
      x.moveTo(lx + 18, ly);
      x.lineTo(lx + 28, ly - 12);
      x.stroke();
    }
  }
  x.restore();
  // BERITA label and ticker
  x.fillStyle = '#e8283a';
  x.beginPath();
  x.roundRect(18, 16, 150, 50, 10);
  x.fill();
  x.fillStyle = '#ffffff';
  x.font = '800 34px "Baloo 2", sans-serif';
  x.textBaseline = 'middle';
  x.fillText('BERITA', 34, 43);
  x.fillStyle = 'rgba(20,30,60,0.85)';
  x.fillRect(0, H - 52, W, 52);
  x.fillStyle = '#ffcf33';
  x.fillRect(0, H - 52, 120, 52);
  x.fillStyle = '#1a1a2a';
  x.font = '800 26px "Baloo 2", sans-serif';
  x.fillText('TERKINI', 14, H - 25);
  x.fillStyle = '#ffffff';
  x.fillText('TANAH BERGEGAR KUAT!', 140, H - 25);
  // a red LIVE dot
  x.fillStyle = (Math.floor(t * 2) % 2) ? '#ff3040' : '#ff8090';
  x.beginPath();
  x.arc(W - 40, 40, 12, 0, Math.PI * 2);
  x.fill();
}
function makeNewsTV(w = 2.8) {
  const g = new THREE.Group();
  const h = w * 0.58;
  const frame = std(0x1b1f2a, 0.35);
  add(g, new RoundedBoxGeometry(w, h, 0.14, 3, 0.04), frame, [0, 0, 0]);
  const c = document.createElement('canvas');
  c.width = 640;
  c.height = 360;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  add(g, new THREE.PlaneGeometry(w * 0.94, h * 0.88), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), [0, 0, 0.072], [0, 0, 0], [1, 1, 1], false);
  add(g, new THREE.CylinderGeometry(0.06, 0.08, 0.3, 12), frame, [0, -h / 2 - 0.12, -0.02]);
  add(g, new RoundedBoxGeometry(0.9, 0.05, 0.36, 2, 0.02), frame, [0, -h / 2 - 0.27, -0.02]);
  let last = '';
  const draw = (t, shake) => {
    const key = t.toFixed(3) + '|' + shake.toFixed(3);
    if (key === last) return;
    last = key;
    drawNews(c.getContext('2d'), c.width, c.height, t, shake);
    tex.needsUpdate = true;
  };
  draw(0, 0);
  return { g, draw, h };
}

// ------------------------------------------------------------- living room
export const A_LR = V(1.3, 0, 1.4);
export const TV_AT = V(-3.0, 0, 0.9);
export const TABLE_AT = V(0.6, 0, 1.9);
export const TABLE_H = 2.95;
export function buildRoom129() {
  const w = buildLivingRoom();
  w.kak.root.visible = false;
  const s = w.scene;
  // TV on a low cabinet, turned towards Affan
  const stand = new THREE.Group();
  stand.position.copy(TV_AT);
  stand.rotation.y = 0.75;
  s.add(stand);
  add(stand, new RoundedBoxGeometry(3.2, 1.0, 1.0, 3, 0.06), std(0xc8925a, 0.6), [0, 0.5, 0]);
  for (const x of [-0.8, 0.8]) add(stand, new THREE.BoxGeometry(1.3, 0.6, 0.02), std(0xb07a4a, 0.6), [x, 0.5, 0.51]);
  const tv = makeNewsTV(2.8);
  tv.g.position.set(0, 1.0 + 0.27 + tv.h / 2 + 0.03, 0);
  stand.add(tv.g);
  // a sturdy wooden table (shown for the tip)
  const table = new THREE.Group();
  table.position.copy(TABLE_AT);
  s.add(table);
  const wood = std(0xa86a3a, 0.55);
  add(table, new RoundedBoxGeometry(3.6, 0.22, 2.4, 3, 0.06), wood, [0, TABLE_H - 0.11, 0]);
  for (const [x, z] of [[-1.6, -1.0], [1.6, -1.0], [-1.6, 1.0], [1.6, 1.0]]) add(table, new THREE.BoxGeometry(0.22, TABLE_H - 0.22, 0.22), std(0x8a5230, 0.6), [x, (TABLE_H - 0.22) / 2, z]);
  add(table, new THREE.CylinderGeometry(0.25, 0.2, 0.3, 20), std(0xffffff, 0.3), [0.9, TABLE_H + 0.15, 0.3]);
  add(table, new THREE.SphereGeometry(0.2, 14, 10), std(0xff8a3d, 0.5), [-0.8, TABLE_H + 0.18, -0.2]);
  table.visible = false;
  return { ...w, tv, table, stand };
}

// ------------------------------------------------------------- the plates
// the Earth's crust split into big pieces (Voronoi on the sphere); the pieces
// lift apart and show the glowing hot inside between them.
export const EARTH_R = 3;
export function buildPlates129() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0c1a46);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x404a70, 1.1));
  const key = new THREE.DirectionalLight(0xfff6e8, 2.2);
  key.position.set(-6, 6, 10);
  scene.add(key);
  const R = rng(129);
  for (let i = 0; i < 70; i++) {
    const g = glow(0xffffff, 0.15 + R() * 0.3, 0.6 + R() * 0.4);
    g.position.set((R() - 0.5) * 40, (R() - 0.5) * 60, -20 - R() * 10);
    scene.add(g);
  }
  const earth = new THREE.Group();
  scene.add(earth);
  const mantle = add(earth, new THREE.SphereGeometry(EARTH_R * 0.97, 48, 32), std(0xff6a1a, 0.5, { emissive: 0xff4a00, emissiveIntensity: 0.9 }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  void mantle;
  const hot = glow(0xff8a2a, EARTH_R * 3.2, 0);
  earth.add(hot);
  // plate centres
  const N = 9;
  const centres = [];
  for (let i = 0; i < N; i++) {
    const y = 1 - (2 * (i + 0.5)) / N;
    const r = Math.sqrt(1 - y * y), a = i * 2.39996 + 0.4;
    centres.push(V(Math.cos(a) * r, y, Math.sin(a) * r).normalize());
  }
  const base = new THREE.SphereGeometry(EARTH_R, 128, 80).toNonIndexed();
  const P = base.attributes.position, UV = base.attributes.uv;
  const buckets = centres.map(() => ({ p: [], uv: [] }));
  const c = V(0, 0, 0), a = V(0, 0, 0);
  const wig = (v) => 0.07 * Math.sin(v.x * 7 + v.y * 3) * Math.cos(v.z * 6 - v.y * 4) + 0.04 * Math.sin(v.y * 13 + v.x * 5);
  for (let i = 0; i < P.count; i += 3) {
    c.set(0, 0, 0);
    for (let k = 0; k < 3; k++) c.add(a.fromBufferAttribute(P, i + k));
    c.normalize();
    let best = 0, bd = -9;
    centres.forEach((q, j) => {
      const d = c.dot(q) + wig(c.clone().add(q));
      if (d > bd) { bd = d; best = j; }
    });
    for (let k = 0; k < 3; k++) {
      buckets[best].p.push(P.getX(i + k), P.getY(i + k), P.getZ(i + k));
      buckets[best].uv.push(UV.getX(i + k), UV.getY(i + k));
    }
  }
  const tex = earthTex();
  const TINT = [0xffffff, 0xfff0d8, 0xe8f4ff, 0xfff8e0, 0xf0ffe8, 0xffeef4, 0xeef0ff, 0xfffae8, 0xf0fff8];
  const plates = buckets.map((b, j) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(b.uv, 2));
    g.computeVertexNormals();
    const m = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8, color: TINT[j], emissive: 0xffd040, emissiveIntensity: 0 });
    const mesh = new THREE.Mesh(g, m);
    earth.add(mesh);
    return { mesh, m, dir: centres[j] };
  });
  const atm = add(scene, new THREE.SphereGeometry(EARTH_R * 1.08, 48, 32), new THREE.MeshBasicMaterial({ color: 0x6ab8ff, transparent: true, opacity: 0.16, side: THREE.BackSide, depthWrite: false }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  // sep 0..1 plates lift apart; hi: index of a plate to light up
  const set = (t, { sep = 0, spin = 0.12, hi = -1, hiK = 0 } = {}) => {
    earth.rotation.set(0.35, -0.6 + t * spin, 0);
    plates.forEach((p, j) => {
      p.mesh.position.copy(p.dir).multiplyScalar(0.32 * sep);
      p.m.emissiveIntensity = j === hi ? 0.35 * hiK * (0.7 + 0.3 * Math.sin(t * 6)) : 0;
    });
    hot.material.opacity = 0.35 * sep;
    atm.visible = sep < 0.05;
  };
  set(0);
  const plateAt = (j) => {
    earth.updateMatrixWorld(true);
    return plates[j].mesh.localToWorld(plates[j].dir.clone().multiplyScalar(EARTH_R * 1.02));
  };
  return { scene, earth, plates, set, plateAt };
}

// ------------------------------------------------------------- the fault
// two slabs side by side along x (crack at x = 0) that slide along z
function strataTex() {
  return canvasTex(256, 256, (g, w) => {
    const bands = ['#7a4a2a', '#c8823a', '#a86a3a', '#e0a050', '#8a5a3a', '#d89a4a'];
    bands.forEach((c, i) => {
      g.fillStyle = c;
      g.fillRect(0, (i * w) / bands.length, w, w / bands.length + 1);
    });
    g.fillStyle = 'rgba(255,255,255,0.15)';
    for (let i = 0; i < 40; i++) g.fillRect((i * 53) % w, (i * 37) % w, 6, 4);
  });
}
export const SLAB = { w: 3.2, h: 1.6, d: 6.0 };
export function buildFault129() {
  const st = makeStage({ top: 0x8fd0ff, bot: 0xfff4e0, floor: null, shadow: 8 });
  const s = st.scene;
  const R = rng(1291);
  const side = std(0xffffff, 0.85, { map: strataTex() });
  const grass = std(0x7ccc5a, 0.9);
  const slabs = [-1, 1].map((sx) => {
    const g = new THREE.Group();
    s.add(g);
    // body: material per face (+x, -x, +y, -y, +z, -z)
    add(g, new THREE.BoxGeometry(SLAB.w, SLAB.h, SLAB.d), [side, side, grass, side, side, side], [sx * (SLAB.w / 2 + 0.02), -SLAB.h / 2, 0]);
    // jagged teeth along the crack
    for (let i = 0; i < 9; i++) {
      const z = -SLAB.d / 2 + 0.35 + i * 0.66 + (sx > 0 ? 0.33 : 0);
      add(g, new THREE.ConeGeometry(0.22, 0.34, 4), side, [sx * 0.04 - sx * 0.12, -SLAB.h / 2 + (R() - 0.5) * 0.8, z], [0, 0, sx * Math.PI / 2], [1, 1, 1.4]);
    }
    // houses and trees on top
    const houses = [];
    const spots = sx < 0 ? [[-1.0, -1.6], [-2.2, 0.4], [-1.1, 1.8]] : [[1.2, -1.2], [2.3, 1.0], [1.0, 2.2]];
    spots.forEach(([x, z], i) => {
      const h = makeHouse129([0xfff0d8, 0xffe08a, 0xe0f4ff][i], [0xe85a3a, 0x3a8ae8, 0x7a5cf0][i], 0.9);
      h.position.set(x, 0, z);
      h.rotation.y = (R() - 0.5) * 0.6;
      g.add(h);
      houses.push(h);
    });
    for (let i = 0; i < 3; i++) {
      const tr = makeTree(R, { scale: 0.32, toy: true, leaf: [0x3fa04a, 0x4ab050] });
      tr.position.set(sx * (0.6 + R() * 2.2), 0, -2.6 + i * 2.2 + R() * 0.4);
      g.add(tr);
    }
    // a road across the crack shows how far it has moved
    add(g, new THREE.BoxGeometry(SLAB.w, 0.02, 0.5), std(0x5a5e6a, 0.7), [sx * (SLAB.w / 2 + 0.02), 0.012, 0.2], [0, 0, 0], [1, 1, 1], false);
    add(g, new THREE.BoxGeometry(SLAB.w * 0.9, 0.025, 0.06), std(0xffffff, 0.5), [sx * (SLAB.w / 2 + 0.02), 0.02, 0.2], [0, 0, 0], [1, 1, 1], false);
    // push arrow on the side of each slab
    const arr = makeArrow(sx < 0 ? 0x2f9bff : 0xff8a3d);
    arr.g.rotation.x = sx < 0 ? Math.PI / 2 : -Math.PI / 2; // left slab moves +z, right slab -z
    arr.g.position.set(sx * 1.7, 0.9, sx < 0 ? -1.6 : 1.6);
    arr.g.scale.setScalar(1.3);
    g.add(arr.g);
    return { g, sx, houses, arr };
  });
  // sparks and stress glow along the crack
  const sparks = Array.from({ length: 14 }, (_, i) => {
    const g = glow([0xffe060, 0xffffff, 0xff9a2a][i % 3], 0.4, 0);
    g.userData = { z: -2.6 + (i / 13) * 5.2, ph: R() * 6 };
    s.add(g);
    return g;
  });
  const stress = add(s, new THREE.BoxGeometry(0.12, SLAB.h * 0.95, SLAB.d * 0.95), new THREE.MeshBasicMaterial({ color: 0xff3a2a, transparent: true, opacity: 0, depthWrite: false }), [0, -SLAB.h / 2, 0], [0, 0, 0], [1, 1, 1], false);
  const strip = add(s, new THREE.BoxGeometry(0.28, 0.02, SLAB.d * 0.98), new THREE.MeshBasicMaterial({ color: 0xff3a2a, transparent: true, opacity: 0, depthWrite: false }), [0, 0.04, 0], [0, 0, 0], [1, 1, 1], false);
  // the focus deep in the crack and the shock rings on top
  const focus = glow(0xffe060, 2.2, 0);
  focus.position.set(0, -SLAB.h * 0.6, 0.2);
  s.add(focus);
  const rings = Array.from({ length: 4 }, () => {
    const m = add(s, new THREE.RingGeometry(0.9, 1.0, 64), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }), [0, 0.06, 0.2], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
    return m;
  });
  const DUST_MAP = glow(0xffffff, 1, 1).material.map;
  const dust = Array.from({ length: 12 }, (_, i) => {
    const g = new THREE.Sprite(new THREE.SpriteMaterial({ map: DUST_MAP, color: 0xd8b890, transparent: true, opacity: 0, depthWrite: false }));
    g.userData = { z: -2.8 + (i / 11) * 5.6, ph: R() * 6 };
    s.add(g);
    return g;
  });
  // slide: how far the slabs have moved (each moves +-slide/2 along z)
  // grind 0..1 jitter + sparks; stressK 0..1; jerk 0..1 (time since snap, 0 before);
  // quake 0..1 shaking of the houses; arrows 0..1
  const set = (t, { slide = 0, grind = 0, stressK = 0, quake = 0, rings: rk = -1, arrows = 1 } = {}) => {
    slabs.forEach((sl) => {
      const j = grind * 0.03 * Math.sin(t * 40 + sl.sx);
      sl.g.position.set(0, 0, -sl.sx * (slide / 2) + j);
      sl.g.position.y = quake * 0.05 * Math.sin(t * 37 + sl.sx * 2);
      sl.g.position.x = quake * 0.04 * Math.sin(t * 29 + sl.sx);
      sl.houses.forEach((h, i) => {
        h.rotation.z = quake * 0.18 * Math.sin(t * 31 + i * 1.7);
        h.rotation.x = quake * 0.12 * Math.sin(t * 27 + i * 2.3);
        h.position.y = quake * 0.05 * Math.abs(Math.sin(t * 25 + i));
      });
      sl.arr.m.opacity = arrows * (0.85 + 0.15 * stressK * Math.sin(t * 10));
      sl.arr.g.scale.setScalar(1.3 + 0.4 * stressK);
    });
    sparks.forEach((g) => {
      const u = g.userData;
      g.position.set(0.08 * Math.sin(t * 20 + u.ph), 0.15 + 0.3 * Math.abs(Math.sin(t * 9 + u.ph)), u.z);
      g.material.opacity = grind * Math.max(0, Math.sin(t * 14 + u.ph));
      g.scale.setScalar(0.7 + 0.8 * Math.abs(Math.sin(t * 11 + u.ph)));
    });
    stress.material.opacity = 0.55 * stressK * (0.7 + 0.3 * Math.sin(t * 9));
    strip.material.opacity = 0.8 * stressK * (0.7 + 0.3 * Math.sin(t * 9));
    focus.material.opacity = rk >= 0 ? Math.max(0, 1 - rk * 0.6) : 0;
    rings.forEach((m, i) => {
      const u = rk - i * 0.3;
      m.visible = u > 0 && u < 2;
      const r = 0.4 + u * 3.2;
      m.scale.set(r, r, 1);
      m.material.opacity = 0.9 * Math.max(0, 1 - u / 2);
    });
    dust.forEach((g) => {
      const u = g.userData;
      g.position.set(0.2 * Math.sin(u.ph), 0.2 + 0.5 * quake * Math.abs(Math.sin(t * 2 + u.ph)), u.z);
      g.scale.setScalar(1.0 + 0.8 * quake);
      g.material.opacity = 0.5 * quake;
    });
  };
  set(0);
  return { ...st, slabs, set };
}

// ------------------------------------------------------------- Kinabalu
export function buildKinabalu129() {
  const w = buildKundasang();
  w.aff.root.visible = false;
  let mt = null;
  w.scene.traverse((o) => {
    if (o.isMesh && o.geometry && o.geometry.attributes.color && o.position.z < -150) mt = o;
  });
  const base = mt.position.clone();
  // shock rings on the ground towards the mountain
  const rings = Array.from({ length: 4 }, () => add(w.scene, new THREE.RingGeometry(0.92, 1.0, 96), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, fog: false }), [base.x, 6, base.z + 40], [-Math.PI / 2, 0, 0], [1, 1, 1], false));
  const set = (t, { shake = 0, rk = -1 } = {}) => {
    mt.position.set(base.x + shake * 1.4 * Math.sin(t * 31), base.y + shake * 0.8 * Math.sin(t * 43 + 1), base.z);
    mt.rotation.z = shake * 0.012 * Math.sin(t * 23);
    w.ring.position.set(shake * 0.8 * Math.sin(t * 29 + 2), shake * 0.5 * Math.sin(t * 37), 0);
    rings.forEach((m, i) => {
      const u = rk - i * 0.35;
      m.visible = u > 0 && u < 2;
      const r = 10 + u * 60;
      m.scale.set(r, r, 1);
      m.material.opacity = 0.7 * Math.max(0, 1 - u / 2);
    });
  };
  set(0);
  return { ...w, set, mt };
}
