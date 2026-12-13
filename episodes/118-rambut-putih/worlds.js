// Episode 118 sets:
//  - makeAtuk(): Affan's grandpa in the v1 toy style (built from makeAffan()
//    the same way makeMama() is): white hair, eyebrows and moustache, a black
//    songkok, gold glasses, a maroon baju Melayu with gold buttons, a blue and
//    gold songket samping and brown capal; exported for later episodes;
//  - the Episode 052 park with Atuk standing beside Affan (they hug for the tip);
//  - the hair strand: a magnified see-through hair with shingled cuticle
//    rings, filled with little brown melanin granules;
//  - the scalp: a cutaway of the skin with a hair root (follicle, bulb and
//    papilla), star-shaped pigment cells round the bulb sending brown granules
//    into the growing hair; the hair grows up and out of the skin, dark while
//    the cells work, white once they are gone;
//  - the ruler: one hair growing beside a big centimetre ruler, with a desk
//    calendar whose pages flip over;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glow } from '../../shared/props.js';
import { std, makeStage, canvasTex } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { makeAffan, AFFAN } from '../../shared/affan.js';
import { RoundedBoxGeometry } from '../005-bulan-ikut-kereta/worlds.js';
import { park, A_PK } from '../_lib/b3sets.js';

export { A_PK };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (x) => Math.max(0, Math.min(1, x));
const lerp = (a, b, k) => a + (b - a) * k;

// ------------------------------------------------------------- Atuk
export const ATUK = { baju: 0x9a2f4a, hair: 0xf2f2ee, frame: 0xc8973a, songkok: 0x1c1c24, samping: 0x26306a, gold: 0xe8b84a, capal: 0x7a4a2a, tash: 0xf6f6f2 };
// Feet at y = 0, faces +z, same rig and pose() as Affan (about 3.8 units tall
// at scale 1; use root.scale ~1.65x Affan's so he stands a bit taller than Mama).
export function makeAtuk() {
  const k = makeAffan();
  const swap = [
    [AFFAN.navy, ATUK.baju], [AFFAN.shirt, ATUK.baju], [AFFAN.peach, ATUK.baju], [AFFAN.white, ATUK.baju], [0xe57454, ATUK.baju],
    [AFFAN.pants, ATUK.baju], [AFFAN.hair, ATUK.hair], [AFFAN.hairHi, 0xffffff], [AFFAN.frame, ATUK.frame], [AFFAN.shoe, ATUK.capal],
  ];
  const near = (c, hex) => {
    const d = new THREE.Color(hex);
    return Math.abs(c.r - d.r) + Math.abs(c.g - d.g) + Math.abs(c.b - d.b) < 0.01;
  };
  const head = k.parts.head;
  const done = new Set();
  k.root.traverse((o) => {
    if (!o.isMesh || !o.material || !o.material.color) return;
    // the fringe strands go under the songkok
    if (o.parent === head && near(o.material.color, AFFAN.hair) && Math.abs(o.scale.x - 0.15) < 1e-3) o.visible = false;
    if (done.has(o.material)) return;
    done.add(o.material);
    for (const [from, to] of swap) {
      if (!near(o.material.color, from)) continue;
      o.material.color.setHex(to);
      if (o.material.emissive) o.material.emissive.setHex(to === ATUK.hair || to === 0xffffff ? 0x303030 : 0x1a0610);
      break;
    }
  });
  head.scale.setScalar(0.86);
  // songkok: a black velvet oval drum with a flat top
  const velvet = std(ATUK.songkok, 0.9, { emissive: 0x0a0a12, emissiveIntensity: 0.3 });
  add(head, new THREE.CylinderGeometry(0.8, 0.84, 0.52, 40), velvet, [0, 0.68, -0.02], [-0.06, 0, 0], [1, 1, 0.97]);
  add(head, new THREE.CylinderGeometry(0.845, 0.845, 0.05, 40, 1, true), std(0x34343e, 0.7), [0, 0.45, -0.02], [-0.06, 0, 0], [1, 1, 0.97]);
  // white moustache
  const tash = std(ATUK.tash, 0.8, { emissive: 0x303030, emissiveIntensity: 0.3 });
  for (const s of [-1, 1]) add(head, new THREE.SphereGeometry(1, 20, 14), tash, [0.13 * s, -0.28, 0.79], [0, 0.25 * s, -0.32 * s], [0.17, 0.065, 0.08]);
  // smile lines (soft wrinkles) at the eye corners and on the forehead
  const lineM = std(0xc07a58, 0.7);
  for (const s of [-1, 1]) for (const d of [-0.05, 0.05]) add(head, new THREE.CapsuleGeometry(0.012, 0.07, 3, 6), lineM, [0.53 * s, -0.04 + d, 0.6], [0, 0.6 * s, 0.5 * s + d * 6 * s], [1, 1, 1], false);
  for (const y of [0.37, 0.42]) add(head, new THREE.TorusGeometry(0.42, 0.01, 4, 24, 1.2), lineM, [0, y - 0.43, 0.38], [-0.1, 0, Math.PI / 2 - 0.6], [1, 1, 1], false);
  // baju Melayu: gold buttons down the front and a songket samping round the hips
  const torso = k.parts.torso;
  const goldM = std(ATUK.gold, 0.3, { metalness: 0.6, emissive: 0x3a2a00, emissiveIntensity: 0.3 });
  for (const y of [0.95, 0.78, 0.61]) add(torso, new THREE.SphereGeometry(0.045, 12, 8), goldM, [0, y, 0.5]);
  const songket = canvasTex(512, 256, (g, w, h) => {
    g.fillStyle = '#26306a';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = '#e8b84a';
    g.lineWidth = 6;
    for (let x = 0; x < w; x += 64) {
      g.beginPath();
      g.moveTo(x + 32, 70);
      g.lineTo(x + 64, 128);
      g.lineTo(x + 32, 186);
      g.lineTo(x, 128);
      g.closePath();
      g.stroke();
      g.fillStyle = '#e8b84a';
      g.fillRect(x + 28, 124, 8, 8);
    }
    g.fillRect(0, 18, w, 14);
    g.fillRect(0, h - 32, w, 14);
  });
  songket.wrapS = THREE.RepeatWrapping;
  songket.repeat.set(2, 1);
  add(k.parts.body, new THREE.CylinderGeometry(0.6, 0.68, 0.62, 36, 1, true), std(0xffffff, 0.7, { map: songket, side: THREE.DoubleSide }), [0, 0.74, 0]);
  k.root.name = 'Atuk';
  return k;
}

// ------------------------------------------------------------- park with Atuk
export const ATUK_SCALE = 0.92;
export const A_ATUK = A_PK.clone().add(V(-1.15, 0, -0.35));
export function buildPark118() {
  const w = park();
  w.bush.position.set(A_PK.x - 2.9, 0, A_PK.z - 1.3);
  const atuk = makeAtuk();
  atuk.root.scale.setScalar(ATUK_SCALE);
  atuk.root.position.copy(A_ATUK);
  w.scene.add(atuk.root);
  const atukHead = () => atuk.parts.head.getWorldPosition(V());
  return { ...w, atuk, atukHead };
}

// ------------------------------------------------------------- hair strand
const BROWN = [0x4a240e, 0x6a3414, 0x7e4420, 0x3a1c0a];
export function buildStrand() {
  const st = makeStage({ top: 0xfff3dc, bot: 0xffe2c8, floor: null });
  st.scene.background = new THREE.Color(0xfff0dc);
  const R = rng(118);
  const g = new THREE.Group();
  g.rotation.z = -0.62;
  st.scene.add(g);
  const LEN = 18, RAD = 0.85;
  const shaftM = new THREE.MeshPhysicalMaterial({ color: 0xf0dcc0, roughness: 0.35, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.DoubleSide, clearcoat: 0.6 });
  const shaft = add(g, new THREE.CylinderGeometry(RAD, RAD, LEN, 48, 1, true), shaftM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  shaft.renderOrder = 5;
  // cuticle: overlapping scale rings like roof tiles
  const cutM = new THREE.MeshStandardMaterial({ color: 0xe8c8a0, roughness: 0.5, transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide });
  for (let y = -LEN / 2; y < LEN / 2; y += 0.75) add(g, new THREE.CylinderGeometry(RAD + 0.02, RAD + 0.09, 0.5, 48, 1, true), cutM, [0, y, 0], [0, 0, 0.04], [1, 1, 1], false).renderOrder = 6;
  // pale core
  add(g, new THREE.CylinderGeometry(0.16, 0.16, LEN, 16), new THREE.MeshStandardMaterial({ color: 0xfff4e4, transparent: true, opacity: 0.35, depthWrite: false }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  // melanin granules
  const mats = BROWN.map((c) => std(c, 0.55, { emissive: 0x2a1000, emissiveIntensity: 0 }));
  const geo = new THREE.SphereGeometry(0.075, 12, 8);
  const grains = [];
  for (let i = 0; i < 260; i++) {
    const r = 0.25 + R() * 0.5, a = R() * Math.PI * 2, y = (R() - 0.5) * LEN;
    const m = add(g, geo, mats[i % mats.length], [Math.cos(a) * r, y, Math.sin(a) * r], [R() * 0.4, R() * 3, R() * 0.4], [1, 2.4, 1], false);
    m.userData = { s: 0.8 + R() * 0.5, d: R() };
    grains.push(m);
  }
  // one granule we label
  const hero = grains.reduce((b, m) => (Math.abs(m.position.y - 0.6) + Math.abs(m.position.z - 0.6) < Math.abs(b.position.y - 0.6) + Math.abs(b.position.z - 0.6) ? m : b), grains[0]);
  const ring = glow(0xffe08a, 0.9, 0);
  st.scene.add(ring);
  const PALE = new THREE.Color(0xf0dcc0), TINT = new THREE.Color(0xc89060);
  const set = (t, { pig = 0, hi = 0 } = {}) => {
    g.position.y = 0;
    grains.forEach((m) => {
      const k = clamp(pig * 1.6 - m.userData.d * 0.6);
      const s = Math.max(0.001, k * m.userData.s * (1 + 0.08 * Math.sin(t * 4 + m.userData.d * 9)));
      m.scale.set(s, 2.4 * s, s);
      m.visible = k > 0.01;
    });
    mats.forEach((m) => (m.emissiveIntensity = 0.6 * hi * (0.6 + 0.4 * Math.sin(t * 6))));
    shaftM.color.copy(PALE).lerp(TINT, pig);
    g.updateMatrixWorld(true);
    ring.position.copy(hero.getWorldPosition(V()));
    ring.material.opacity = 0.8 * hi;
  };
  set(0);
  return { ...st, g, set, hero: () => hero.getWorldPosition(V()) };
}

// ------------------------------------------------------------- scalp cutaway
export const BULB_Y = -3.0, SKIN_Y = 0;
export function buildScalp() {
  const st = makeStage({ top: 0xcfeaff, bot: 0xfff4ea, floor: null });
  const scene = st.scene;
  const R = rng(1180);
  // skin block: epidermis on top, dermis below; front face is the cut
  const skinTex = canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#ffc9b4';
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 160; i++) {
      g.fillStyle = `rgba(255,${150 + (i % 5) * 12},${150 + (i % 7) * 8},0.35)`;
      g.beginPath();
      g.arc(R() * w, R() * h, 4 + R() * 10, 0, Math.PI * 2);
      g.fill();
    }
  });
  add(scene, new THREE.BoxGeometry(12, 5.6, 3), std(0xffffff, 0.8, { map: skinTex }), [0, -2.8 - 0.42, -1.5]);
  add(scene, new THREE.BoxGeometry(12, 0.42, 3), std(0xf3b898, 0.6), [0, -0.21, -1.5]);
  // little bumps on the skin surface
  for (let i = 0; i < 9; i++) add(scene, new THREE.SphereGeometry(0.3, 12, 8), std(0xf3b898, 0.6), [-5.5 + i * 1.4, 0, -0.8 - R() * 1.2], [0, 0, 0], [1, 0.25, 1]);
  // a couple of other hairs further back
  const darkM = std(0x2a1a10, 0.45);
  const others = [];
  for (const [x, z, tilt] of [[-3.6, -2.0, 0.25], [3.8, -2.2, -0.2], [-1.8, -2.6, 0.1], [2.0, -2.5, -0.15]]) {
    const o = add(scene, new THREE.CylinderGeometry(0.11, 0.12, 6, 10), darkM, [x, 2.6, z], [0, 0, tilt], [1, 1, 1]);
    others.push(o);
  }
  // follicle sleeve (cutaway, see-through) round the hair root
  const foll = add(scene, new THREE.CylinderGeometry(0.5, 0.62, 3.0, 32, 1, true), new THREE.MeshStandardMaterial({ color: 0xff9c8a, roughness: 0.6, transparent: true, opacity: 0.45, depthWrite: false, side: THREE.DoubleSide }), [0, -1.55, 0], [0, 0, 0], [1, 1, 1], false);
  foll.renderOrder = 4;
  // bulb (the root) with the papilla tucked in underneath
  const bulbM = std(0xffd2a8, 0.5);
  add(scene, new THREE.SphereGeometry(0.62, 32, 20), bulbM, [0, BULB_Y - 0.05, 0], [0, 0, 0], [1, 0.9, 1]);
  add(scene, new THREE.SphereGeometry(0.34, 24, 16), std(0xff6a7a, 0.5, { emissive: 0x501020, emissiveIntensity: 0.25 }), [0, BULB_Y - 0.42, 0.15], [0, 0, 0], [1, 0.8, 1]);
  // a little blood vessel feeding the root
  const vessel = new THREE.CatmullRomCurve3([V(-3.5, -4.6, -0.3), V(-1.4, -4.1, 0), V(-0.2, -3.6, 0.2), V(1.3, -4.0, 0), V(3.5, -4.8, -0.3)]);
  add(scene, new THREE.TubeGeometry(vessel, 60, 0.1, 10), std(0xe8404a, 0.5), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  // the growing hair: stacked segments whose colour depends on when they were made
  const SEG = 0.18, NSEG = 52, SPAN = SEG * NSEG;
  const segGeo = new THREE.CylinderGeometry(0.2, 0.2, SEG + 0.005, 16);
  const segs = Array.from({ length: NSEG }, () => {
    const m = add(scene, segGeo, std(0x3a2010, 0.45), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    return m;
  });
  // pigment cells round the top of the bulb: star shapes with arms towards the hair
  const cellM = std(0x8a4a9a, 0.5, { emissive: 0x2a0a30, emissiveIntensity: 0.25 });
  const cells = [];
  const CELL_AT = [[-0.78, BULB_Y + 0.35, 0.3], [0.8, BULB_Y + 0.4, 0.25], [-0.62, BULB_Y - 0.35, 0.5], [0.64, BULB_Y - 0.3, 0.55], [0.0, BULB_Y + 0.25, 0.7]];
  CELL_AT.forEach((p, i) => {
    const c = new THREE.Group();
    c.position.set(...p);
    scene.add(c);
    const m = cellM.clone();
    add(c, new THREE.SphereGeometry(0.2, 16, 12), m, [0, 0, 0]);
    add(c, new THREE.SphereGeometry(0.08, 10, 8), std(0x4a1a5a, 0.5), [0, 0, 0.16]);
    for (let a = 0; a < 5; a++) {
      const ang = (a / 5) * Math.PI * 2 + i;
      add(c, new THREE.CapsuleGeometry(0.045, 0.3, 4, 6), m, [Math.cos(ang) * 0.26, Math.sin(ang) * 0.26, 0], [0, 0, ang - Math.PI / 2]);
    }
    cells.push({ g: c, m, p: V(...p) });
  });
  // granules flowing from each cell into the root
  const granM = std(0x5a2a10, 0.5);
  const grans = Array.from({ length: 30 }, (_, i) => {
    const m = add(scene, new THREE.SphereGeometry(0.06, 8, 6), granM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.userData = { c: i % 5, ph: R() };
    return m;
  });
  const DARK = new THREE.Color(0x2e1a0e), WHITE = new THREE.Color(0xf4f4f0), GREYM = new THREE.Color(0xb8b0b8), PURP = new THREE.Color(0x8a4a9a);
  // set(t, { speed, pigAt(time) -> 0..1, cellsK: how many cells left (0..5), flow })
  const set = (t, { speed = 1.2, pigAt = () => 1, cellsK = 5, flow = 1 } = {}) => {
    const off = (t * speed) % SEG;
    segs.forEach((m, k) => {
      const d = k * SEG + off; // distance from the bulb
      const y = BULB_Y + 0.25 + d;
      m.position.set(0, y, 0);
      const born = t - d / speed;
      m.material.color.copy(WHITE).lerp(DARK, clamp(pigAt(born)));
      m.visible = d < SPAN - SEG;
      // narrow into the bulb at the very bottom
      const s = Math.min(1, 0.75 + d * 0.5);
      m.scale.set(s, 1, s);
    });
    cells.forEach((c, i) => {
      const k = clamp(cellsK - i);
      c.g.visible = k > 0.02 || i === 0;
      const s = i === 0 ? lerp(0.7, 1, clamp(cellsK)) : Math.max(0.001, k);
      c.g.scale.setScalar(s * (1 + 0.05 * Math.sin(t * 3 + i)));
      c.m.color.copy(GREYM).lerp(PURP, clamp(cellsK - i));
      c.g.rotation.z = 0.2 * Math.sin(t * 0.8 + i);
    });
    grans.forEach((m) => {
      const c = cells[m.userData.c];
      const alive = clamp(cellsK - m.userData.c) * flow;
      const u = (t * 0.8 + m.userData.ph) % 1;
      m.visible = alive > 0.3;
      m.position.copy(c.p).lerp(V(0, BULB_Y + 0.3 + u * 0.3, 0.12), u);
      m.scale.setScalar(Math.sin(Math.PI * u) + 0.2);
    });
  };
  set(0);
  return { ...st, set, cells, cellAt: (i) => cells[i].p.clone(), others };
}

// ------------------------------------------------------------- ruler + calendar
export const CM = 2.0; // one centimetre on the ruler
export function buildRuler() {
  const st = makeStage({ top: 0xe6f4ff, bot: 0xfff6e6, floor: 0xffe2b8, radius: 7 });
  const scene = st.scene;
  // scalp patch the hair grows from
  add(scene, new RoundedBoxGeometry(2.0, 0.5, 1.4, 3, 0.2), std(0xf3b898, 0.6), [0, 0.25, 0]);
  // the ruler
  const rulerTex = canvasTex(256, 1024, (g, w, h) => {
    g.fillStyle = '#ffd23a';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#3a2a10';
    const px = h / 4; // 4 cm on the texture
    for (let mm = 0; mm <= 40; mm++) {
      const y = h - mm * (px / 10);
      const L = mm % 10 === 0 ? 120 : mm % 5 === 0 ? 80 : 46;
      g.fillRect(0, y - 3, L, 6);
      if (mm % 10 === 0 && mm > 0 && mm < 40) {
        g.font = 'bold 96px sans-serif';
        g.textAlign = 'right';
        g.textBaseline = 'middle';
        g.fillText(String(mm / 10), w - 24, y);
      }
    }
    g.font = 'bold 54px sans-serif';
    g.textAlign = 'right';
    g.fillText('cm', w - 20, h - 40);
  });
  const ruler = add(scene, new RoundedBoxGeometry(1.0, 4 * CM, 0.16, 2, 0.04), [std(0xe8b820, 0.5), std(0xe8b820, 0.5), std(0xe8b820, 0.5), std(0xe8b820, 0.5), std(0xffffff, 0.5, { map: rulerTex }), std(0xe8b820, 0.5)], [0.95, 0.5 + 2 * CM, -0.1]);
  void ruler;
  // the hair: a dark strand from the scalp, top at 0.5 + h
  const hairM = std(0x2a1a10, 0.4);
  const hair = add(scene, new THREE.CylinderGeometry(0.07, 0.09, 1, 12), hairM, [0, 0.5, 0.05]);
  const tip = add(scene, new THREE.SphereGeometry(0.07, 10, 8), hairM, [0, 0.5, 0.05]);
  // desk calendar
  const cal = new THREE.Group();
  cal.position.set(-1.3, 0, 0.7);
  cal.scale.setScalar(0.85);
  cal.rotation.y = 0.35;
  scene.add(cal);
  add(cal, new RoundedBoxGeometry(1.5, 1.5, 0.12, 2, 0.04), std(0x2f9bff, 0.5), [0, 0.8, -0.1], [-0.15, 0, 0]);
  add(cal, new THREE.BoxGeometry(1.4, 0.1, 0.9), std(0x2f9bff, 0.5), [0, 0.05, 0.2]);
  const pageTex = (n, col) => canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#ffffff';
    g.fillRect(0, 0, w, h);
    g.fillStyle = col;
    g.fillRect(0, 0, w, 70);
    g.fillStyle = '#ffffff';
    g.font = 'bold 46px sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('BULAN', w / 2, 38);
    g.fillStyle = '#333a4a';
    g.font = 'bold 150px sans-serif';
    g.fillText(String(n), w / 2, 160);
  });
  const pages = [[2, '#2fbf5f'], [1, '#ff4d5e']].map(([n, col], i) => {
    const p = new THREE.Group();
    p.position.set(0, 1.5, -0.02 + i * 0.02);
    p.rotation.x = -0.15;
    cal.add(p);
    add(p, new THREE.PlaneGeometry(1.3, 1.3), new THREE.MeshStandardMaterial({ map: pageTex(n, col), roughness: 0.8 }), [0, -0.68, 0], [0, 0, 0], [1, 1, 1], false);
    add(p, new THREE.PlaneGeometry(1.3, 1.3), std(0xf4f4f4, 0.8), [0, -0.68, -0.005], [0, Math.PI, 0], [1, 1, 1], false);
    return p;
  });
  for (const x of [-0.4, 0, 0.4]) add(cal, new THREE.TorusGeometry(0.06, 0.02, 6, 12), std(0xc0c4cc, 0.3, { metalness: 0.6 }), [x, 1.52, 0.0], [0, Math.PI / 2, 0]);
  const set = (t, { h = 1, flip = 0 } = {}) => {
    const L = h * CM;
    hair.scale.set(1, L, 1);
    hair.position.y = 0.5 + L / 2;
    tip.position.y = 0.5 + L;
    hair.rotation.z = 0.02 * Math.sin(t * 1.3);
    pages[1].rotation.x = -0.15 - Math.PI * 0.92 * flip;
    pages[1].visible = flip < 0.5;
  };
  set(0);
  return { ...st, set, tipAt: (h) => V(0, 0.5 + h * CM, 0.05) };
}
