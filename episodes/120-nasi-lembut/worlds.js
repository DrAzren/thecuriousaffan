// Episode 120 sets:
//  - the Episode 038 kitchen (onion, knife and tears hidden) with Mama behind
//    the island and Affan standing in front of it; on the island a bowl of
//    hard raw rice (beras) and a steaming bowl of soft cooked rice (nasi);
//    a plate of rice and a spoon for Affan to finish for the tip;
//  - the rice grain: one big grain of rice cut open, its cut face packed with
//    little starch granules (kanji); water drops fly in, the granules soak
//    them up and swell, and the grain grows;
//  - the pot: a see-through pot of water on a stove with a blue flame, rice
//    grains tumbling in the bubbling water and steam rising;
//  - the comparison: a raw grain beside a grain that cooks, grows bigger and
//    turns soft and fluffy (it squishes when pressed);
//  - the cups: one measuring cup of raw rice and three cups filling with
//    cooked rice, the third almost full;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glow } from '../../shared/props.js';
import { std, makeStage } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { buildKitchen, ISLAND_TOP } from '../038-bawang-menangis/worlds.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (x) => Math.max(0, Math.min(1, x));
const lerp = (a, b, k) => a + (b - a) * k;

const RAW = 0xf4ecd8, COOKED = 0xffffff;
// a single rice grain mesh (long rounded grain), length ~2r along x
function grainGeo(r = 0.05) {
  const g = new THREE.SphereGeometry(r, 14, 10);
  g.scale(2.1, 0.85, 0.85);
  return g;
}
const rawM = () => new THREE.MeshPhysicalMaterial({ color: RAW, roughness: 0.25, transparent: true, opacity: 0.85, clearcoat: 0.6 });
const cookedM = () => std(COOKED, 0.75, { emissive: 0xfff8f0, emissiveIntensity: 0.12 });

// a mound of grains (raw or cooked) as an instanced mesh inside a bowl of radius R
function grainMound(n, R, h, r, mat, seed) {
  const Rn = rng(seed);
  const im = new THREE.InstancedMesh(grainGeo(r), mat, n);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  const base = [];
  for (let i = 0; i < n; i++) {
    const a = Rn() * Math.PI * 2, d = Math.sqrt(Rn()) * R;
    const y = h * (1 - (d / R) ** 2) * (0.6 + 0.4 * Rn());
    e.set(Rn() * 3, Rn() * 6, Rn() * 3);
    q.setFromEuler(e);
    const p = V(Math.cos(a) * d, y, Math.sin(a) * d);
    base.push({ p, q: q.clone() });
    m4.compose(p, q, V(1, 1, 1));
    im.setMatrixAt(i, m4);
  }
  im.userData.base = base;
  return im;
}
function jiggle(im, t, k, s = 1) {
  const m4 = new THREE.Matrix4();
  im.userData.base.forEach(({ p, q }, i) => {
    const j = k * 0.03 * Math.max(0, Math.sin(t * 22 + i * 1.3));
    m4.compose(p.clone().add(V(0, j, 0)), q, V(s, s, s));
    im.setMatrixAt(i, m4);
  });
  im.instanceMatrix.needsUpdate = true;
}
function makeBowl(R = 0.36, col = 0x5ab0ff) {
  const g = new THREE.Group();
  const pts = [];
  for (let i = 0; i <= 12; i++) {
    const a = (i / 12) * Math.PI * 0.5;
    pts.push(new THREE.Vector2(0.25 * R + Math.sin(a) * R * 0.78, (1 - Math.cos(a)) * R * 0.7));
  }
  add(g, new THREE.LatheGeometry(pts, 36), std(col, 0.35, { side: THREE.DoubleSide }), [0, 0, 0]);
  add(g, new THREE.CylinderGeometry(R * 0.3, R * 0.34, 0.04, 24), std(col, 0.35), [0, 0.02, 0]);
  return g;
}

// ------------------------------------------------------------- kitchen
export const A_KT = V(0.95, 0, 0.15);
export const BOWL_RAW = V(-0.45, ISLAND_TOP, -0.75), BOWL_NASI = V(0.3, ISLAND_TOP, -0.75);
export function buildKitchen120() {
  const k = buildKitchen();
  for (const o of [k.onion, k.coldOnion, k.knife, k.shine, ...(k.pieces || []), ...(k.tears || [])]) if (o) o.visible = false;
  k.aff.root.scale.setScalar(0.6);
  const s = k.scene;
  // two bowls on the island
  const b1 = makeBowl(0.34, 0x5ab0ff);
  b1.position.copy(BOWL_RAW);
  s.add(b1);
  const raw = grainMound(260, 0.25, 0.18, 0.028, rawM(), 120);
  raw.position.set(0, 0.13, 0);
  b1.add(raw);
  const b2 = makeBowl(0.34, 0xff8a5a);
  b2.position.copy(BOWL_NASI);
  s.add(b2);
  const nasiG = new THREE.Group();
  nasiG.position.set(0, 0.13, 0);
  b2.add(nasiG);
  const nasi = grainMound(200, 0.23, 0.22, 0.042, cookedM(), 121);
  nasiG.add(nasi);
  add(nasiG, new THREE.SphereGeometry(0.27, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), std(0xfbfaf6, 0.85), [0, -0.02, 0], [0, 0, 0], [0.92, 0.7, 0.92]);
  // steam over the nasi
  const steam = Array.from({ length: 7 }, (_, i) => {
    const g = glow(0xffffff, 0.35, 0);
    g.userData.ph = i / 7;
    s.add(g);
    return g;
  });
  // plate and spoon for the tip (held by Affan)
  const plate = new THREE.Group();
  add(plate, new THREE.CylinderGeometry(0.22, 0.16, 0.035, 32), std(0xffffff, 0.3), [0, 0, 0]);
  add(plate, new THREE.TorusGeometry(0.2, 0.012, 6, 32), std(0x5ab0ff, 0.4), [0, 0.018, 0], [Math.PI / 2, 0, 0]);
  const plateRice = new THREE.Group();
  plate.add(plateRice);
  add(plateRice, new THREE.SphereGeometry(0.13, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), cookedM(), [0, 0.015, 0], [0, 0, 0], [1, 0.6, 1]);
  for (let i = 0; i < 12; i++) add(plateRice, grainGeo(0.018), cookedM(), [Math.cos(i * 2.4) * 0.1 * Math.sqrt((i + 1) / 12), 0.03 + 0.04 * (1 - (i + 1) / 12), Math.sin(i * 2.4) * 0.1 * Math.sqrt((i + 1) / 12)], [i, i * 2, 0]);
  plate.visible = false;
  s.add(plate);
  const spoon = new THREE.Group();
  add(spoon, new THREE.CylinderGeometry(0.012, 0.012, 0.22, 8), std(0xc8ccd4, 0.25, { metalness: 0.7 }), [0, 0.11, 0]);
  add(spoon, new THREE.SphereGeometry(0.04, 12, 8), std(0xc8ccd4, 0.25, { metalness: 0.7 }), [0, 0.24, 0], [0, 0, 0], [1, 0.35, 1.3]);
  const bite = add(spoon, new THREE.SphereGeometry(0.03, 10, 8), cookedM(), [0, 0.255, 0], [0, 0, 0], [1, 0.6, 1.2]);
  spoon.visible = false;
  s.add(spoon);
  const set = (t, { tap = 0, squish = 0, steamK = 1 } = {}) => {
    jiggle(raw, t, tap);
    const sq = squish * Math.max(0, Math.sin(t * 7));
    nasiG.scale.set(1 + 0.12 * sq, 1 - 0.22 * sq, 1 + 0.12 * sq);
    steam.forEach((g) => {
      const u = (t * 0.4 + g.userData.ph) % 1;
      g.position.copy(BOWL_NASI).add(V(0.12 * Math.sin(t * 1.3 + g.userData.ph * 9), 0.35 + u * 0.8, 0.06 * Math.cos(t + g.userData.ph * 7)));
      g.material.opacity = 0.5 * steamK * Math.sin(Math.PI * u);
    });
  };
  set(0);
  return { ...k, set, raw, nasiG, plate, plateRice, spoon, bite, bowlRaw: b1, bowlNasi: b2 };
}

// ------------------------------------------------------------- the big grain, cut open
export const GL = 2.4, GH = 1.0; // half-length and half-height of the big grain
export function buildGrain() {
  const st = makeStage({ top: 0xfff6dc, bot: 0xffe8c8, floor: null });
  const scene = st.scene;
  const R = rng(1200);
  const g = new THREE.Group();
  g.rotation.z = 1.38;
  scene.add(g);
  // back half of the grain (the front is cut away)
  const shellM = new THREE.MeshPhysicalMaterial({ color: 0xf6eed8, roughness: 0.3, clearcoat: 0.5, side: THREE.DoubleSide });
  const back = add(g, new THREE.SphereGeometry(1, 48, 32, Math.PI, Math.PI), shellM, [0, 0, 0], [0, 0, 0], [GL, GH, 0.9], false);
  // the front half, which slides off to show the inside
  const frontM = new THREE.MeshPhysicalMaterial({ color: 0xf6eed8, roughness: 0.25, clearcoat: 0.6, transparent: true, opacity: 1 });
  const front = add(g, new THREE.SphereGeometry(1, 48, 32, 0, Math.PI), frontM, [0, 0, 0], [0, 0, 0], [GL, GH, 0.9], false);
  // the cut face
  const faceM = std(0xf2e2c0, 0.6);
  const face = add(g, new THREE.CircleGeometry(1, 64), faceM, [0, 0, 0.0], [0, 0, 0], [GL * 0.995, GH * 0.995, 1], false);
  // starch granules packed on the face (hexagonal grid)
  const gr = [];
  const SP = 0.2;
  for (let row = -6; row <= 6; row++) {
    for (let col = -14; col <= 14; col++) {
      const x = col * SP + (row % 2 ? SP / 2 : 0), y = row * SP * 0.87;
      if ((x / (GL - 0.12)) ** 2 + (y / (GH - 0.1)) ** 2 > 1) continue;
      const m = add(g, new THREE.IcosahedronGeometry(0.095, 1), std(0xfff4d8, 0.5, { emissive: 0x3a2a10, emissiveIntensity: 0.06, flatShading: true }), [x, y, 0.04], [R() * 3, R() * 3, 0], [1, 1, 0.6], false);
      m.userData = { x, y, d: R() };
      gr.push(m);
    }
  }
  // water drops
  const dropM = new THREE.MeshPhysicalMaterial({ color: 0x5ab8ff, roughness: 0.05, transparent: true, opacity: 0.85, clearcoat: 1, emissive: 0x1a4a90, emissiveIntensity: 0.3 });
  const drops = Array.from({ length: 36 }, (_, i) => {
    const d = add(scene, new THREE.SphereGeometry(0.07, 12, 10), dropM, [0, 0, 0], [0, 0, 0], [1, 1.25, 1], false);
    d.userData = { to: gr[Math.floor(R() * gr.length)], a: R() * Math.PI * 2, ph: R() };
    return d;
  });
  const glowR = glow(0xffe08a, 4.5, 0);
  glowR.position.set(0, 0, 0.2);
  scene.add(glowR);
  // cut 0..1 (front slides away), show 0..1 (granules appear), hi 0..1, water 0..1, swell 0..1
  const set = (t, { cut = 0, show = 0, hi = 0, water = 0, swell = 0, shake = 0 } = {}) => {
    const sw = 1 + 0.55 * swell;
    g.scale.setScalar(1 + 0.25 * swell);
    g.position.x = shake * 0.05 * Math.sin(t * 40);
    front.position.set(0, 1.6 * cut, 2.4 * cut);
    front.rotation.x = -0.9 * cut;
    frontM.opacity = 1 - clamp((cut - 0.5) * 2);
    front.visible = cut < 0.99;
    gr.forEach((m) => {
      const k = clamp(show * 1.6 - m.userData.d * 0.6);
      const s = Math.max(0.001, k) * lerp(1, sw * 1.25, swell) * (1 + 0.05 * Math.sin(t * 3 + m.userData.d * 9) * swell);
      m.scale.set(s, s, 0.6 * s);
      m.visible = k > 0.01;
      m.position.set(m.userData.x * (1 + 0.0 * swell), m.userData.y, 0.04);
      m.material.color.setHex(0xfff4d8).lerp(new THREE.Color(0xe8f6ff), swell);
      m.material.emissiveIntensity = 0.06 + 0.4 * hi * (0.6 + 0.4 * Math.sin(t * 6));
    });
    faceM.color.setHex(0xf2e2c0).lerp(new THREE.Color(0xdff0ff), swell * 0.6);
    g.updateMatrixWorld(true);
    drops.forEach((d) => {
      const u = (t * 0.55 + d.userData.ph) % 1;
      const end = d.userData.to.getWorldPosition(V()).add(V(0, 0, 0.08));
      const start = end.clone().add(V(Math.cos(d.userData.a) * 1.4, Math.sin(d.userData.a) * 1.1 + 0.6, 2.4));
      d.position.copy(start).lerp(end, u);
      d.visible = water > 0.02;
      d.scale.set(water * (1 - u * 0.7), 1.25 * water * (1 - u * 0.7), water * (1 - u * 0.7));
    });
    glowR.material.opacity = 0.35 * hi;
  };
  set(0);
  void back;
  return { ...st, g, set, granule: (i) => gr[i] };
}

// ------------------------------------------------------------- pot on the stove
export function buildPot() {
  const st = makeStage({ top: 0xffe8d0, bot: 0xfff6ec, floor: 0xf2c8a0, radius: 7 });
  const scene = st.scene;
  const R = rng(1201);
  // stove
  add(scene, new THREE.BoxGeometry(3.6, 1.0, 2.6), std(0xe8ecf2, 0.4), [0, 0.5, 0]);
  add(scene, new THREE.BoxGeometry(3.6, 0.06, 2.6), std(0x2a2e38, 0.4), [0, 1.03, 0]);
  for (const x of [-1.0, 0.0, 1.0]) add(scene, new THREE.CylinderGeometry(0.1, 0.1, 0.1, 16), std(0x2a2e38, 0.5), [x, 0.6, 1.32], [Math.PI / 2, 0, 0]);
  // blue flame ring
  const flameM = new THREE.MeshBasicMaterial({ color: 0x3a8aff, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false });
  const flames = Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2;
    const f = add(scene, new THREE.ConeGeometry(0.06, 0.25, 8), flameM, [Math.cos(a) * 0.55, 1.18, Math.sin(a) * 0.55], [0, 0, 0], [1, 1, 1], false);
    f.userData.ph = i;
    return f;
  });
  const fg = glow(0x5aa0ff, 1.8, 0.5);
  fg.position.set(0, 1.15, 0);
  scene.add(fg);
  // see-through pot
  const potM = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.25, depthWrite: false, side: THREE.DoubleSide, clearcoat: 1 });
  const pot = add(scene, new THREE.CylinderGeometry(1.0, 0.95, 1.5, 48, 1, true), potM, [0, 1.95, 0], [0, 0, 0], [1, 1, 1], false);
  pot.renderOrder = 8;
  add(scene, new THREE.CylinderGeometry(0.95, 0.95, 0.04, 48), std(0x9aa4b4, 0.3, { metalness: 0.6 }), [0, 1.22, 0]);
  add(scene, new THREE.TorusGeometry(1.0, 0.04, 8, 48), std(0x9aa4b4, 0.3, { metalness: 0.6 }), [0, 2.7, 0], [Math.PI / 2, 0, 0]);
  for (const s of [-1, 1]) add(scene, new THREE.BoxGeometry(0.35, 0.08, 0.14), std(0x2a2e38, 0.5), [s * 1.15, 2.55, 0]);
  const waterM = new THREE.MeshPhysicalMaterial({ color: 0x7ac8ff, roughness: 0.1, transparent: true, opacity: 0.4, depthWrite: false });
  const water = add(scene, new THREE.CylinderGeometry(0.94, 0.92, 1.1, 48), waterM, [0, 1.8, 0], [0, 0, 0], [1, 1, 1], false);
  water.renderOrder = 6;
  // rice grains tumbling in the water
  const grains = Array.from({ length: 70 }, () => {
    const m = add(scene, grainGeo(0.06), rawM(), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.userData = { a: R() * Math.PI * 2, r: 0.2 + R() * 0.6, ph: R(), sp: 0.5 + R() * 0.5 };
    return m;
  });
  const bubM = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.6, clearcoat: 1 });
  const bubs = Array.from({ length: 40 }, () => {
    const m = add(scene, new THREE.SphereGeometry(0.05, 10, 8), bubM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.userData = { a: R() * Math.PI * 2, r: R() * 0.8, ph: R(), s: 0.6 + R() * 0.9 };
    return m;
  });
  const steam = Array.from({ length: 10 }, (_, i) => {
    const g = glow(0xffffff, 0.9, 0);
    g.userData.ph = i / 10;
    g.userData.x = (R() - 0.5) * 1.2;
    scene.add(g);
    return g;
  });
  const set = (t, { boil = 1 } = {}) => {
    flames.forEach((f) => f.scale.set(1, 0.8 + 0.3 * Math.sin(t * 20 + f.userData.ph), 1));
    grains.forEach((m) => {
      const d = m.userData;
      const u = (t * 0.25 * d.sp * boil + d.ph) % 1;
      // rolling convection loop: up in the middle, down at the sides
      const ang = u * Math.PI * 2;
      const rr = 0.45 + 0.35 * Math.cos(ang);
      m.position.set(Math.cos(d.a) * rr * d.r * 1.4, 1.75 + 0.42 * Math.sin(ang), Math.sin(d.a) * rr * d.r * 1.4);
      m.rotation.set(t * d.sp * 2, d.a, t * d.sp);
      m.material.color.setHex(RAW);
    });
    bubs.forEach((m) => {
      const d = m.userData;
      const u = (t * 0.6 * d.s + d.ph) % 1;
      m.position.set(Math.cos(d.a) * d.r, 1.3 + u * 1.05, Math.sin(d.a) * d.r);
      m.scale.setScalar(boil * (0.5 + u));
      m.visible = boil > 0.02;
    });
    steam.forEach((g) => {
      const u = (t * 0.35 + g.userData.ph) % 1;
      g.position.set(g.userData.x + 0.2 * Math.sin(t + g.userData.ph * 8), 2.6 + u * 1.6, 0.2);
      g.material.opacity = 0.55 * boil * Math.sin(Math.PI * u);
    });
  };
  set(0);
  return { ...st, set };
}

// ------------------------------------------------------------- raw grain vs cooked grain
export function buildCompare() {
  const st = makeStage({ top: 0xe6f4ff, bot: 0xfff6e6, floor: 0xffd8a8, radius: 6 });
  const scene = st.scene;
  // a wooden board
  add(scene, new THREE.BoxGeometry(5.0, 0.2, 2.4), std(0xd8a46a, 0.7), [0, 0.1, 0]);
  const L = 0.32; // grain unit
  const RX = -0.8, CX = 0.8;
  const mk = (mat) => {
    const g = new THREE.Group();
    const m = add(g, new THREE.SphereGeometry(L, 32, 20), mat, [0, 0, 0], [0, 0, 0], [2.3, 0.95, 0.95]);
    return { g, m };
  };
  const rawG = mk(rawM());
  rawG.g.position.set(RX, 0.2 + L * 0.95, 0);
  rawG.g.rotation.y = 1.3;
  scene.add(rawG.g);
  const cookM = new THREE.MeshPhysicalMaterial({ color: RAW, roughness: 0.3, transparent: true, opacity: 0.85, clearcoat: 0.5 });
  const ck = mk(cookM);
  ck.g.rotation.y = -1.3 + Math.PI;
  scene.add(ck.g);
  // ghost outline of the starting size
  const ghost = add(scene, new THREE.SphereGeometry(L, 32, 20), new THREE.MeshBasicMaterial({ color: 0x2f9bff, wireframe: true, transparent: true, opacity: 0.35 }), [CX, 0.2 + L * 0.95, 0], [0, -1.3 + Math.PI, 0], [2.3, 0.95, 0.95], false);
  // a finger-like spoon that presses the cooked grain
  const spoon = new THREE.Group();
  add(spoon, new THREE.CylinderGeometry(0.04, 0.04, 0.7, 10), std(0xc8ccd4, 0.25, { metalness: 0.7 }), [0, 0.35, 0]);
  add(spoon, new THREE.SphereGeometry(0.2, 16, 10), std(0xc8ccd4, 0.25, { metalness: 0.7 }), [0, 0, 0], [0, 0, 0], [1, 0.3, 1.3]);
  scene.add(spoon);
  const RAWC = new THREE.Color(RAW), WHITE = new THREE.Color(0xffffff);
  const set = (t, { grow = 0, press = 0 } = {}) => {
    const s = 1 + 0.45 * grow;
    const p = press * Math.max(0, Math.sin(t * 6));
    ck.g.scale.set(s * (1 + 0.15 * p), s * (1 - 0.3 * p), s * (1 + 0.15 * p));
    ck.g.position.set(CX, 0.2 + L * 0.95 * s * (1 - 0.3 * p), 0);
    cookM.color.copy(RAWC).lerp(WHITE, grow);
    cookM.opacity = lerp(0.85, 1, grow);
    cookM.roughness = lerp(0.3, 0.8, grow);
    ghost.visible = grow > 0.05;
    spoon.visible = press > 0.01;
    spoon.position.set(CX, 0.2 + L * 0.95 * 2 * s * (1 - 0.3 * p) + 0.06 + 0.8 * (1 - press), 0.05);
  };
  set(0);
  return { ...st, set, rawAt: () => rawG.g.position.clone(), cookAt: () => ck.g.position.clone() };
}

// ------------------------------------------------------------- measuring cups
export function buildCups() {
  const st = makeStage({ top: 0xe8f6ff, bot: 0xfff4e4, floor: 0xffe0b0, radius: 7 });
  const scene = st.scene;
  add(scene, new THREE.BoxGeometry(4.4, 0.2, 3.6), std(0xf2c18f, 0.6), [0, 0.1, -0.3]);
  const cupM = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide, clearcoat: 1 });
  const CR = 0.45, CH = 0.9;
  const cup = (x, col) => {
    const g = new THREE.Group();
    g.position.set(x, 0.2, 0);
    scene.add(g);
    const shell = add(g, new THREE.CylinderGeometry(CR, CR * 0.9, CH, 40, 1, true), cupM, [0, CH / 2, 0], [0, 0, 0], [1, 1, 1], false);
    shell.renderOrder = 8;
    add(g, new THREE.CylinderGeometry(CR * 0.9, CR * 0.9, 0.03, 40), std(col, 0.4), [0, 0.015, 0]);
    add(g, new THREE.TorusGeometry(CR, 0.03, 8, 40), std(col, 0.4), [0, CH, 0], [Math.PI / 2, 0, 0]);
    add(g, new THREE.BoxGeometry(0.6, 0.08, 0.14), std(col, 0.4), [CR + 0.3, CH - 0.05, 0]);
    // the rice inside: a column plus a rounded top
    const fill = new THREE.Group();
    g.add(fill);
    return { g, fill };
  };
  // the raw cup stands on a little step at the back; the three cooked cups in front
  add(scene, new THREE.BoxGeometry(1.5, 0.6, 1.2), std(0xffd166, 0.6), [0, 0.5, -1.3]);
  const rawCup = cup(0, 0x2f9bff);
  rawCup.g.position.set(0, 0.8, -1.3);
  const rawMat = std(0xf0e4c8, 0.5, { emissive: 0x3a2a10, emissiveIntensity: 0.08 });
  add(rawCup.fill, new THREE.CylinderGeometry(CR * 0.94, CR * 0.88, CH * 0.92, 40), rawMat, [0, CH * 0.46, 0]);
  const R = rng(1203);
  for (let i = 0; i < 40; i++) {
    const a = R() * Math.PI * 2, d = Math.sqrt(R()) * CR * 0.85;
    add(rawCup.fill, grainGeo(0.035), rawM(), [Math.cos(a) * d, CH * 0.92 + 0.01, Math.sin(a) * d], [0, R() * 6, 0], [1, 1, 1], false);
  }
  const nasiM = std(0xffffff, 0.8, { emissive: 0xfff8f0, emissiveIntensity: 0.12 });
  const cooked = [-1.25, 0, 1.25].map((x) => {
    const c = cup(0, 0xff8a5a);
    c.g.position.set(x, 0.2, 0.45);
    c.g.rotation.y = Math.PI / 2; // handle to the back
    const col = add(c.fill, new THREE.CylinderGeometry(CR * 0.94, CR * 0.88, 1, 40), nasiM, [0, 0, 0]);
    const top = new THREE.Group();
    c.fill.add(top);
    add(top, new THREE.SphereGeometry(CR * 0.94, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), nasiM, [0, 0, 0], [0, 0, 0], [1, 0.32, 1]);
    for (let i = 0; i < 26; i++) {
      const a = R() * Math.PI * 2, d = Math.sqrt(R()) * CR * 0.8;
      add(top, grainGeo(0.05), nasiM, [Math.cos(a) * d, 0.04 + 0.13 * (1 - d / CR), Math.sin(a) * d], [R() * 3, R() * 6, 0], [1, 1, 1], false);
    }
    return { ...c, col, top };
  });
  // arrow from the raw cup down to the cooked cups
  const arrow = new THREE.Group();
  arrow.position.set(0.95, 1.3, -0.9);
  scene.add(arrow);
  const arM = std(0xff8a3d, 0.4);
  add(arrow, new THREE.CylinderGeometry(0.07, 0.07, 0.5, 10), arM, [0, 0, 0], [0, 0, 0]);
  add(arrow, new THREE.ConeGeometry(0.16, 0.26, 12), arM, [0, -0.36, 0], [Math.PI, 0, 0]);
  arrow.rotation.set(-0.5, 0, 0.35);
  // f: fill levels 0..1 for the three cooked cups
  const set = (t, { f = [0, 0, 0], arrowK = 0 } = {}) => {
    cooked.forEach((c, i) => {
      const h = Math.max(0.001, f[i]) * CH * 0.86;
      c.col.scale.set(1, h, 1);
      c.col.position.y = h / 2 + 0.01;
      c.top.position.y = h + 0.01;
      c.fill.visible = f[i] > 0.01;
    });
    arrow.scale.setScalar(Math.max(0.001, arrowK));
    arrow.position.y = 1.3 - 0.06 * Math.abs(Math.sin(t * 5)) * arrowK;
  };
  set(0);
  return { ...st, set, rawCupAt: () => rawCup.g.position.clone(), cupAt: (i) => cooked[i].g.position.clone() };
}
