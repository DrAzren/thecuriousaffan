// "Why Do Floods Happen?" (YouTube 16:9 episode L01) sets:
//  - Atuk's kampung: a wooden Malay house on stilts with a front staircase and
//    verandah, coconut palms, heavy rain, and brown floodwater that rises up
//    the stilts and stairs (a slipper floats away); it can clear to sunshine;
//  - the studio: a bright round stage for Affan's talk-to-camera bits, the
//    guess, the quiz, the emergency bag and the cloud-vs-elephants balance;
//  - the water cycle (Episode 083) with a tiny Affan riding a vapour bubble;
//  - the monsoon map: Peninsular Malaysia, Sumatra, Borneo and the South China
//    Sea with dark rain clouds blown in from the north-east;
//  - the cloud close-up (Episode 083) with tiny Affan on the big drop;
//  - the ground lab: a soil block that soaks up rain like a sponge until it is
//    full, next to a concrete town block with a road and a blocked drain;
//  - the river valley: a river in its channel that rises and spills over the
//    banks onto the fields and houses, with the sea and its tide at the mouth;
//  - the experiment table: a sponge, a plate and a cup that pours water.
import * as THREE from 'three';
import { rng, lerp, clamp } from '../../shared/core.js';
import { add, glow, makeTree, makeHouse } from '../../shared/props.js';
import { std, gradientSky, makeStage, canvasTex } from '../../shared/epkit.js';
import { makeAffan } from '../../shared/affan.js';
import { buildCycle, buildDroplets, CLOUD_AT } from '../083-hujan/worlds.js';
import { makeElephant, makeBalance } from '../072-haiwan-terbesar-terkecil/worlds.js';
import { makeFlow } from '../077-lampu-menyala/worlds.js';

export { CLOUD_AT };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

function makePalm(R, h = 7) {
  const g = new THREE.Group();
  const trunk = std(0x8a6a48, 0.9);
  const n = Math.round(h / 0.78);
  for (let i = 0; i < n; i++) add(g, new THREE.CylinderGeometry(0.16, 0.19, 0.8, 8), trunk, [Math.sin(i * 0.2) * 0.3, 0.4 + i * 0.78, 0], [0, 0, -0.06]);
  const lm = std(0x3f9a3a, 0.7, { side: THREE.DoubleSide });
  for (let k = 0; k < 7; k++) {
    const p = new THREE.Group();
    p.position.set(Math.sin(n * 0.2) * 0.3, 0.4 + n * 0.78, 0);
    p.rotation.y = (k / 7) * Math.PI * 2 + R();
    g.add(p);
    for (let j = 0; j < 3; j++) add(p, new THREE.SphereGeometry(1, 10, 6), lm, [0.55 + j * 0.8, -0.12 - j * j * 0.16, 0], [0, 0, -0.25 - j * 0.3], [0.48, 0.05, 0.26 - j * 0.05], false);
  }
  return g;
}

// falling rain streaks in a box; returns set(t, strength)
function makeRain(scene, { n = 300, x0 = -10, x1 = 10, z0 = -10, z1 = 6, top = 10, len = 0.55, seed = 7, color = 0xcfe0ff } = {}) {
  const R = rng(seed);
  const rm = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.55, depthWrite: false, fog: false });
  const drops = Array.from({ length: n }, () => {
    const m = add(scene, new THREE.PlaneGeometry(0.025, len), rm, [0, 0, 0], [0, 0, 0.12], [1, 1, 1], false);
    m.userData = { x: lerp(x0, x1, R()), z: lerp(z0, z1, R()), ph: R(), sp: 1.5 + R() * 0.6 };
    return m;
  });
  return (t, r, floor = 0) => {
    rm.opacity = 0.6 * r;
    drops.forEach((m) => {
      const u = m.userData;
      const ph = (t * u.sp + u.ph) % 1;
      m.visible = r > 0.02;
      m.position.set(u.x - ph * 0.6, top - ph * (top - floor), u.z);
    });
  };
}

// ------------------------------------------------------------------ kampung
export const STILT = 1.7; // floor height of the house
export const HOUSE_AT = V(0, 0, -3);
export const KP_SCALE = 0.58; // Affan is a child next to Atuk's house
export const slipAt = (k) => V(0.9 + k * 4.2, 0, 2.4 + k * 3.2);
export const A_KP = V(0.35, STILT + 0.12, -1.3); // Affan on the verandah, above the stairs
export function buildKampung() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x5a6f8a, 0xb8c4d0, -0.2, 0.6, 300);
  scene.add(sky);
  scene.fog = new THREE.Fog(0xa8b4c0, 18, 70);
  const hemi = new THREE.HemisphereLight(0xdfe8f4, 0x5a6a4a, 1.2);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xfff0d8, 1.4);
  key.position.set(-8, 14, 10);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12 });
  key.shadow.bias = -0.0005;
  scene.add(key);
  const R = rng(1001);
  const ground = add(scene, new THREE.PlaneGeometry(200, 200), std(0x5f8a45, 0.95), [0, 0, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  ground.receiveShadow = true;
  // a sandy path to the stairs
  add(scene, new THREE.PlaneGeometry(1.6, 10), std(0xb89a6a, 0.95), [0.35, 0.01, 4.5], [-Math.PI / 2, 0, 0], [1, 1, 1], false).receiveShadow = true;

  // ---- the house on stilts
  const house = new THREE.Group();
  house.position.copy(HOUSE_AT);
  scene.add(house);
  const wood = std(0x9a6a3c, 0.85), woodD = std(0x6e4826, 0.85), woodL = std(0xc89a62, 0.85);
  const HW = 7, HD = 5.2, WH = 2.5;
  for (const x of [-3.3, -1.1, 1.1, 3.3]) for (const z of [-2.4, 0, 2.4]) add(house, new THREE.CylinderGeometry(0.13, 0.15, STILT, 10), woodD, [x, STILT / 2, z]);
  add(house, new THREE.BoxGeometry(HW + 0.3, 0.2, HD + 0.3), woodD, [0, STILT, 0]);
  // plank walls: alternating light/dark boards
  const walls = new THREE.Group();
  walls.position.y = STILT + 0.1;
  house.add(walls);
  for (let i = 0; i < 24; i++) {
    const x = -HW / 2 + (i + 0.5) * (HW / 24);
    add(walls, new THREE.BoxGeometry(HW / 24 - 0.01, WH, 0.08), i % 2 ? wood : woodL, [x, WH / 2, -HD / 2]);
  }
  for (const s of [-1, 1]) for (let i = 0; i < 18; i++) {
    const z = -HD / 2 + (i + 0.5) * (HD / 18);
    add(walls, new THREE.BoxGeometry(0.08, WH, HD / 18 - 0.01), i % 2 ? wood : woodL, [s * HW / 2, WH / 2, z]);
  }
  // front wall set back behind the verandah (z = 0.6), with a door and windows
  const FZ = 0.6;
  for (let i = 0; i < 24; i++) {
    const x = -HW / 2 + (i + 0.5) * (HW / 24);
    if (Math.abs(x) < 0.55) continue; // door gap
    if (Math.abs(Math.abs(x) - 2.2) < 0.55) {
      add(walls, new THREE.BoxGeometry(HW / 24 - 0.01, 0.9, 0.08), i % 2 ? wood : woodL, [x, 0.45, FZ]);
      add(walls, new THREE.BoxGeometry(HW / 24 - 0.01, 0.45, 0.08), i % 2 ? wood : woodL, [x, WH - 0.22, FZ]);
      continue;
    }
    add(walls, new THREE.BoxGeometry(HW / 24 - 0.01, WH, 0.08), i % 2 ? wood : woodL, [x, WH / 2, FZ]);
  }
  const winM = new THREE.MeshBasicMaterial({ color: 0xffd98a });
  for (const x of [-2.2, 2.2]) {
    add(walls, new THREE.PlaneGeometry(1.0, 1.15), winM, [x, 1.47, FZ - 0.05], [0, 0, 0], [1, 1, 1], false);
    for (const s of [-1, 1]) add(walls, new THREE.BoxGeometry(0.5, 1.15, 0.05), std(0x3f7a9a, 0.6), [x + s * 0.78, 1.47, FZ + 0.1], [0, s * 0.5, 0]);
  }
  add(walls, new THREE.PlaneGeometry(1.0, 2.1), std(0x4a2e18, 0.8), [0, 1.05, FZ - 0.05], [0, 0, 0], [1, 1, 1], false);
  // verandah floor, railing and posts
  add(house, new THREE.BoxGeometry(HW + 0.3, 0.12, HD / 2 - FZ + 0.3), woodL, [0, STILT + 0.06, (HD / 2 + FZ) / 2 + 0.1]);
  for (const x of [-3.3, -1.1, 1.1, 3.3]) add(house, new THREE.CylinderGeometry(0.09, 0.09, WH, 8), woodD, [x, STILT + WH / 2, HD / 2]);
  for (const s of [-1, 1]) {
    add(house, new THREE.BoxGeometry(2.6, 0.08, 0.08), woodD, [s * 2.2, STILT + 0.85, HD / 2]);
    for (let i = 0; i < 9; i++) add(house, new THREE.BoxGeometry(0.06, 0.75, 0.06), woodL, [s * (1.0 + i * 0.29), STILT + 0.47, HD / 2]);
  }
  // gable roof of zinc
  const roofM = std(0x8a3a2a, 0.55, { metalness: 0.2 });
  const RW = HD + 1.6, RL = HW + 1.2, RH = 1.9, top = STILT + 0.1 + WH;
  for (const s of [-1, 1]) {
    const slope = Math.hypot(RW / 2, RH);
    add(house, new THREE.BoxGeometry(RL, 0.1, slope), roofM, [0, top + RH / 2, s * RW / 4], [s * Math.atan2(RH, RW / 2), 0, 0]);
  }
  const gable = new THREE.Shape([new THREE.Vector2(-HD / 2 - 0.1, 0), new THREE.Vector2(HD / 2 + 0.1, 0), new THREE.Vector2(0, RH - 0.05)]);
  for (const s of [-1, 1]) add(house, new THREE.ShapeGeometry(gable), std(0xe8d8b0, 0.8, { side: THREE.DoubleSide }), [s * HW / 2, top, 0], [0, Math.PI / 2, 0]);
  // the staircase: 7 steps from the ground to the verandah
  const STEPS = 7;
  const stairs = new THREE.Group();
  stairs.position.set(0.35, 0, HD / 2 + 0.1);
  house.add(stairs);
  for (let i = 0; i < STEPS; i++) {
    const y = ((i + 1) / STEPS) * STILT;
    add(stairs, new THREE.BoxGeometry(1.2, 0.08, 0.36), woodL, [0, y - 0.04, (STEPS - i) * 0.34 - 0.1]);
  }
  for (const s of [-1, 1]) {
    const len = Math.hypot(STILT, STEPS * 0.34);
    add(stairs, new THREE.BoxGeometry(0.08, 0.14, len), woodD, [s * 0.62, STILT / 2, STEPS * 0.17 + 0.05], [Math.atan2(STILT, STEPS * 0.34), 0, 0]);
  }
  // palms, banana-ish bushes and trees round the house
  for (const [x, z, h] of [[-7.5, -1, 7], [6.5, -4.5, 8], [9, 2.5, 6.5], [-10, -7, 8], [-5.5, 5.5, 6]]) {
    const p = makePalm(R, h);
    p.position.set(x, 0, z);
    scene.add(p);
  }
  for (let i = 0; i < 8; i++) {
    const tr = makeTree(R, { scale: 1.3 + R() * 0.6 });
    tr.position.set(-20 + i * 6 + R() * 2, 0, -16 - R() * 6);
    scene.add(tr);
  }
  // ---- floodwater: a brown sheet that rises; ripples and a floating slipper
  const waterM = std(0x8a7a52, 0.15, { metalness: 0.1, transparent: true, opacity: 0.92, emissive: 0x2a2010, emissiveIntensity: 0.15 });
  const water = add(scene, new THREE.PlaneGeometry(200, 200, 1, 1), waterM, [0, -0.3, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  water.receiveShadow = true;
  const ripM = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false });
  const ripples = Array.from({ length: 22 }, () => {
    const m = add(scene, new THREE.RingGeometry(0.05, 0.08, 24), ripM.clone(), [0, 0, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
    m.userData = { x: -7 + R() * 14, z: -1 + R() * 9, ph: R() };
    return m;
  });
  const slipper = new THREE.Group();
  add(slipper, new THREE.CapsuleGeometry(0.11, 0.22, 4, 10), std(0x2f9bff, 0.5), [0, 0, 0], [Math.PI / 2, 0, 0], [1.2, 1, 0.25]);
  add(slipper, new THREE.TorusGeometry(0.09, 0.022, 6, 14, Math.PI), std(0xffffff, 0.5), [0, 0.03, -0.04], [0, 0, 0]);
  slipper.scale.setScalar(2.2);
  scene.add(slipper);
  const rain = makeRain(scene, { n: 420, x0: -10, x1: 10, z0: -6, z1: 10, top: 11, seed: 11 });
  // splash drops on the water
  const daySky = [new THREE.Color(0x5aa8f0), new THREE.Color(0xfff2dc)];
  const stormSky = [new THREE.Color(0x5a6f8a), new THREE.Color(0xb8c4d0)];
  const aff = makeAffan();
  aff.root.scale.setScalar(KP_SCALE);
  scene.add(aff.root);
  // level: water height (m); rain 0..1; sun 0..1 (clears the storm); slip: slipper drift 0..1
  function set(t, { level = -0.3, rain: r = 1, sun = 0, slip = -1 } = {}) {
    water.position.y = level;
    water.visible = level > -0.25;
    rain(t, r, Math.max(0, level));
    sky.material.uniforms.top.value.copy(stormSky[0]).lerp(daySky[0], sun);
    sky.material.uniforms.bot.value.copy(stormSky[1]).lerp(daySky[1], sun);
    scene.fog.color.setHex(0xa8b4c0).lerp(new THREE.Color(0xe0f0ff), sun);
    hemi.intensity = 1.2 + 0.4 * sun;
    key.intensity = 1.4 + 1.0 * sun;
    ripples.forEach((m) => {
      const u = m.userData;
      const ph = (t * 1.4 + u.ph) % 1;
      m.visible = water.visible && r > 0.05;
      m.position.set(u.x, level + 0.01, u.z);
      m.scale.setScalar(1 + ph * 5);
      m.material.opacity = 0.5 * r * (1 - ph);
    });
    slipper.visible = slip >= 0 && water.visible;
    if (slipper.visible) {
      const sp = slipAt(slip);
      slipper.position.set(sp.x + Math.sin(t * 1.3) * 0.08, level + 0.05 + Math.sin(t * 2.4) * 0.02, sp.z);
      slipper.rotation.set(0, t * 0.6, Math.sin(t * 2) * 0.1);
    }
  }
  set(0);
  return { scene, sky, set, aff, house, water };
}

// ------------------------------------------------------------------ studio
export const A_ST = V(0, 0, 0);
export function buildStudio() {
  const st = makeStage({ top: 0x7fc8ff, bot: 0xfff4e0, floor: 0xbfe0f0, radius: 14, shadow: 14 });
  const R = rng(1002);
  // little clouds and raindrops floating round the stage as decoration
  const cm = std(0xffffff, 0.9, { emissive: 0xffffff, emissiveIntensity: 0.2 });
  const clouds = [];
  for (const [x, y, z, s] of [[-7, 6, -6, 1.2], [6.5, 7, -7, 1.4], [-3, 8.5, -10, 1.0], [9, 4.5, -5, 0.9]]) {
    const c = new THREE.Group();
    for (let i = 0; i < 5; i++) add(c, new THREE.SphereGeometry(0.8 + R() * 0.4, 16, 12), cm, [(i - 2) * 0.7, R() * 0.4, R() * 0.3], [0, 0, 0], [1.2, 0.85, 1], false);
    c.position.set(x, y, z);
    c.userData.y = y;
    c.scale.setScalar(s);
    st.scene.add(c);
    clouds.push(c);
  }
  const aff = makeAffan();
  st.scene.add(aff.root);
  // ---- the emergency bag and what goes in it
  const bag = new THREE.Group();
  bag.position.set(2.2, 0, 0.3);
  st.scene.add(bag);
  const bagM = std(0xff5c3a, 0.6);
  add(bag, new THREE.BoxGeometry(0.9, 1.0, 0.5), bagM, [0, 0.5, 0]);
  add(bag, new THREE.SphereGeometry(0.46, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), bagM, [0, 1.0, 0], [0, 0, 0], [1, 0.5, 0.55]);
  add(bag, new THREE.BoxGeometry(0.6, 0.4, 0.12), std(0xff8a5a, 0.6), [0, 0.35, 0.3]);
  add(bag, new THREE.TorusGeometry(0.16, 0.035, 8, 16, Math.PI), std(0x30384a, 0.5), [0, 1.2, 0]);
  const items = [];
  const torch = new THREE.Group();
  add(torch, new THREE.CylinderGeometry(0.07, 0.07, 0.42, 16), std(0x30384a, 0.4), [0, 0, 0], [0, 0, Math.PI / 2]);
  add(torch, new THREE.CylinderGeometry(0.12, 0.08, 0.14, 16), std(0xffcf33, 0.4), [0.26, 0, 0], [0, 0, Math.PI / 2]);
  const bottle = new THREE.Group();
  add(bottle, new THREE.CylinderGeometry(0.1, 0.1, 0.42, 16), std(0x8fd0ff, 0.1, { transparent: true, opacity: 0.8 }), [0, 0, 0]);
  add(bottle, new THREE.CylinderGeometry(0.05, 0.05, 0.08, 12), std(0x2f6fff, 0.4), [0, 0.25, 0]);
  const med = new THREE.Group();
  add(med, new THREE.BoxGeometry(0.4, 0.3, 0.16), std(0xffffff, 0.5), [0, 0, 0]);
  add(med, new THREE.BoxGeometry(0.2, 0.06, 0.17), std(0xff4d5e, 0.5), [0, 0, 0]);
  add(med, new THREE.BoxGeometry(0.06, 0.2, 0.17), std(0xff4d5e, 0.5), [0, 0, 0]);
  const shirt = new THREE.Group();
  add(shirt, new THREE.BoxGeometry(0.46, 0.1, 0.36), std(0x4fbf6a, 0.8), [0, 0, 0]);
  add(shirt, new THREE.BoxGeometry(0.46, 0.08, 0.36), std(0xffcf33, 0.8), [0, 0.09, 0]);
  for (const it of [torch, bottle, med, shirt]) {
    st.scene.add(it);
    items.push(it);
  }
  // ---- the balance: a cloud against elephants
  const bal = makeBalance(10, 2.4, 7.5, 0x2f9bff);
  bal.position.set(0, 0, -2);
  st.scene.add(bal);
  const bigCloud = new THREE.Group();
  for (let i = 0; i < 9; i++) add(bigCloud, new THREE.SphereGeometry(0.75 + R() * 0.35, 18, 12), cm, [(i - 4) * 0.42, 0.5 + R() * 0.5 + (i % 2) * 0.3, R() * 0.4 - 0.2], [0, 0, 0], [1.2, 0.85, 1], false);
  st.scene.add(bigCloud);
  const eles = [];
  for (let i = 0; i < 3; i++) {
    const e = makeElephant();
    e.scale.setScalar(0.32);
    st.scene.add(e);
    eles.push(e);
  }
  // bagK 0..1 (bag visible), items: 0..4 items popped out; balK 0..1, tilt
  function set(t, { bagK = 0, items: n = 0, balK = 0, eleK = 0, tilt = 0 } = {}) {
    clouds.forEach((c, i) => {
      c.position.y = c.userData.y + Math.sin(t * 0.6 + i) * 0.3;
    });
    bag.visible = bagK > 0.01;
    bag.scale.setScalar(Math.max(0.01, bagK));
    items.forEach((it, i) => {
      const k = clamp(n - i);
      it.visible = bag.visible && k > 0.01;
      const end = V(1.15 + i * 0.8, 1.75 + (i % 2) * 0.25, 0.55);
      const st0 = V(2.2, 1.1, 0.3);
      const p = st0.clone().lerp(end, k);
      p.y += Math.sin(k * Math.PI) * 0.6 + Math.sin(t * 2 + i) * 0.04 * k;
      it.position.copy(p);
      it.rotation.set(0.3 * Math.sin(t + i), t * 0.5 + i, 0);
      it.scale.setScalar(0.5 + 0.9 * k);
    });
    bal.visible = balK > 0.01;
    bigCloud.visible = bal.visible;
    eles.forEach((e) => (e.visible = bal.visible));
    if (!bal.visible) return;
    bal.scale.setScalar(balK);
    bal.userData.set(tilt);
    const [pl, pr] = bal.userData.pans;
    const pw = (pan) => pan.getWorldPosition(V()).add(V(0, 0.08 * balK, 0));
    bal.updateMatrixWorld(true);
    bigCloud.position.copy(pw(pl));
    bigCloud.scale.setScalar(balK);
    eles.forEach((e, i) => {
      const p = pw(pr);
      const k = clamp(eleK * 3 - i);
      e.visible = k > 0.01;
      e.position.copy(p).add(V((i - 1) * 1.1 * balK, (1 - k) * 3, (i % 2 ? 0.35 : -0.3) * balK));
      e.scale.setScalar(0.5 * balK * Math.max(0.01, k));
      e.rotation.y = -0.4 + i * 0.3;
    });
  }
  set(0);
  return { ...st, set, aff, bag, bal };
}

// ------------------------------------------------------------- water cycle
// the Episode 083 cycle world, plus a tiny Affan riding a glowing bubble
export function buildCycle2() {
  const w = buildCycle();
  const rider = new THREE.Group();
  w.scene.add(rider);
  const bubM = new THREE.MeshStandardMaterial({ color: 0xbfe8ff, roughness: 0.05, transparent: true, opacity: 0.45, emissive: 0x6ab8ff, emissiveIntensity: 0.4, depthWrite: false });
  const bub = add(rider, new THREE.SphereGeometry(0.62, 32, 24), bubM, [0, 0.55, 0], [0, 0, 0], [1, 1, 1], false);
  const halo = glow(0xbfe8ff, 2.4, 0.5);
  halo.position.y = 0.55;
  rider.add(halo);
  const aff = makeAffan();
  aff.root.scale.setScalar(0.32);
  rider.add(aff.root);
  void bub;
  return { ...w, rider, aff };
}

// ------------------------------------------------------------ monsoon map
// the map lies flat in the x-z plane: x = east, -z = north; 1 unit = 1 degree
export const MAP_C = { lon: 106, lat: 5 };
export const geo = (lon, lat, y = 0) => V(lon - MAP_C.lon, y, -(lat - MAP_C.lat));
const PEN = [[100.1, 6.4], [100.35, 5.6], [100.4, 4.9], [100.7, 4.1], [101.0, 3.3], [101.3, 2.85], [101.9, 2.35], [102.5, 1.95], [103.3, 1.42], [103.6, 1.3], [104.25, 1.4], [104.1, 2.0], [103.6, 2.6], [103.4, 3.4], [103.42, 4.05], [103.5, 4.6], [103.05, 5.35], [102.6, 5.85], [102.1, 6.22], [101.6, 5.9], [101.1, 5.7], [100.7, 6.3]];
const MAINLAND = [[97, 17], [98.4, 10.0], [98.3, 8.5], [98.8, 7.9], [99.8, 6.6], [100.1, 6.4], [100.7, 6.3], [101.1, 5.7], [101.6, 5.9], [102.1, 6.22], [101.4, 6.9], [100.5, 7.4], [100.0, 8.5], [99.2, 9.3], [99.2, 10.5], [99.9, 12.5], [100.5, 13.5], [101.5, 12.6], [102.5, 12.0], [103.5, 10.5], [104.8, 8.7], [105.2, 9.3], [106.5, 10.4], [107.6, 11.0], [109.2, 11.6], [109.4, 13.0], [108.8, 15.5], [107.0, 17.5], [104, 18], [100, 18]];
const SUMATRA = [[95.3, 5.6], [97.5, 5.2], [98.7, 3.8], [100.4, 2.2], [101.5, 1.6], [103.7, 0.0], [104.5, -1.5], [106.0, -3.0], [105.8, -5.8], [104.5, -5.9], [102.3, -4.0], [100.4, -1.2], [98.8, 1.6], [97.5, 2.9], [96.2, 4.6]];
const BORNEO = [[109.0, 1.6], [109.6, 2.0], [111.0, 1.7], [111.4, 2.7], [113.0, 3.2], [114.0, 4.6], [115.4, 5.3], [116.1, 6.0], [116.8, 7.0], [117.6, 6.4], [118.3, 5.8], [119.2, 5.2], [118.3, 4.4], [117.7, 3.2], [117.9, 1.9], [119.0, 0.9], [117.5, 0.0], [117.2, -1.0], [116.5, -2.5], [116.0, -3.6], [114.6, -4.0], [113.0, -3.2], [111.7, -3.0], [110.2, -2.9], [110.1, -1.7], [109.4, -0.6], [109.0, 0.5]];
const MY_BORNEO = [[109.6, 2.0], [111.0, 1.7], [111.4, 2.7], [113.0, 3.2], [114.0, 4.6], [115.4, 5.3], [116.1, 6.0], [116.8, 7.0], [117.6, 6.4], [118.3, 5.8], [119.2, 5.2], [118.3, 4.4], [117.6, 4.2], [116.5, 4.3], [115.5, 4.0], [115.0, 2.5], [114.2, 1.4], [113.0, 1.2], [112.0, 1.4], [111.0, 1.0], [110.0, 0.9], [109.6, 1.5]];
export const MAP_LON = [88, 128], MAP_LAT = [-8, 18];
export function buildMonsoon() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x8fc8f0, 0xe8f4ff, -0.2, 0.6, 300);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8090a0, 1.5));
  const key = new THREE.DirectionalLight(0xfff4e8, 1.6);
  key.position.set(-6, 20, 10);
  scene.add(key);
  const [L0, L1] = MAP_LON, [B0, B1] = MAP_LAT;
  const pxd = 64; // pixels per degree
  const tex = canvasTex((L1 - L0) * pxd, (B1 - B0) * pxd, (g, w, h) => {
    const P = ([lon, lat]) => [(lon - L0) * pxd, (B1 - lat) * pxd];
    const grd = g.createLinearGradient(0, 0, w, h);
    grd.addColorStop(0, '#3a9ae8');
    grd.addColorStop(1, '#2a7ad0');
    g.fillStyle = grd;
    g.fillRect(0, 0, w, h);
    const poly = (pts, fill, stroke) => {
      g.beginPath();
      pts.forEach((p, i) => (i ? g.lineTo(...P(p)) : g.moveTo(...P(p))));
      g.closePath();
      g.fillStyle = fill;
      g.fill();
      if (stroke) {
        g.lineWidth = 8;
        g.strokeStyle = stroke;
        g.lineJoin = 'round';
        g.stroke();
      }
    };
    // pale shallow-water rims
    g.save();
    g.filter = 'blur(10px)';
    for (const p of [MAINLAND, SUMATRA, BORNEO, PEN]) poly(p, 'rgba(160,220,255,0.6)', 'rgba(160,220,255,0.6)');
    g.restore();
    poly(MAINLAND, '#a8c88a', '#f4ecd0');
    poly(SUMATRA, '#a8c88a', '#f4ecd0');
    poly(BORNEO, '#a8c88a', '#f4ecd0');
    poly(PEN, '#4fbf4a', '#fff6d0');
    poly(MY_BORNEO, '#4fbf4a', null);
  });
  const W = L1 - L0, Hh = B1 - B0;
  const map = add(scene, new THREE.PlaneGeometry(W, Hh), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }), geo((L0 + L1) / 2, (B0 + B1) / 2).toArray(), [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  void map;
  add(scene, new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ color: 0x2a7ad0, roughness: 0.9 }), [0, -0.02, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  // dark rain clouds that drift in from the north-east over the sea
  const R = rng(1003);
  const cloudM = std(0x6a7488, 0.9, { emissive: 0x20242c, emissiveIntensity: 0.2, transparent: true, opacity: 1 });
  const clouds = Array.from({ length: 7 }, (_, i) => {
    const c = new THREE.Group();
    for (let k = 0; k < 6; k++) add(c, new THREE.SphereGeometry(0.7 + R() * 0.4, 16, 10), cloudM, [(k - 2.5) * 0.55, R() * 0.35, (R() - 0.5) * 0.6], [0, 0, 0], [1.1, 0.7, 1], false);
    // start positions spread over the South China Sea; end over the east coast
    c.userData = {
      from: geo(112 + R() * 5, 9.5 + R() * 4, 2.2 + R() * 0.6),
      to: geo(102.6 + R() * 1.6, 2.8 + (i / 6) * 3.6, 1.9 + R() * 0.3),
      ph: R(),
    };
    scene.add(c);
    return c;
  });
  const rain = makeRain(scene, { n: 260, x0: geo(101.8, 0).x, x1: geo(104.6, 0).x, z0: geo(0, 6.6).z, z1: geo(0, 2.4).z, top: 1.9, len: 0.25, seed: 1004, color: 0x9fd0ff });
  // wind arrows along the map, from the north-east
  const arrows = [[113, 12.5], [115, 10], [111, 9.5], [113.5, 7.5]].map(([lon, lat]) => {
    const arrowM = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, depthWrite: false });
    const g = new THREE.Group();
    add(g, new THREE.BoxGeometry(1.6, 0.05, 0.22), arrowM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    add(g, new THREE.ConeGeometry(0.34, 0.6, 3), arrowM, [-1.05, 0, 0], [0, 0, Math.PI / 2], [1, 1, 0.2], false);
    g.position.copy(geo(lon, lat, 0.6));
    const dir = geo(103.5, 5.5, 0.6).sub(g.position).normalize();
    g.rotation.y = Math.atan2(dir.z, -dir.x); // point towards the east coast
    g.userData = { base: g.position.clone(), dir };
    scene.add(g);
    return g;
  });
  // blow 0..1 (clouds travel in); dark 0..1; rain 0..1; wind 0..1
  function set(t, { blow = 0, dark = 0.5, rain: r = 0, wind = 0, cloudK = 1 } = {}) {
    cloudM.color.setHex(0xf4f6fa).lerp(new THREE.Color(0x5a6476), dark);
    clouds.forEach((c, i) => {
      const u = c.userData;
      const k = clamp(blow * 1.2 - u.ph * 0.2);
      c.position.copy(u.from).lerp(u.to, k);
      c.position.y += Math.sin(t * 0.8 + i) * 0.06;
      c.visible = cloudK > 0.01;
      c.scale.setScalar(Math.max(0.01, cloudK) * (0.9 + 0.3 * k));
    });
    rain(t, r, 0.02);
    arrows.forEach((a, i) => {
      a.visible = wind > 0.01;
      const ph = (t * 0.5 + i * 0.27) % 1;
      a.position.copy(a.userData.base).addScaledVector(a.userData.dir, ph * 2.2);
      a.children.forEach((m) => (m.material.opacity = 0.9 * wind * Math.sin(ph * Math.PI)));
    });
  }
  set(0);
  return { scene, sky, set };
}

// ----------------------------------------------------- cloud close-up (083)
export function buildDroplets2() {
  const w = buildDroplets();
  const aff = makeAffan();
  aff.root.scale.setScalar(0.42);
  w.scene.add(aff.root);
  return { ...w, aff };
}

// -------------------------------------------------------------- ground lab
// a cut-away block of soil (left, x < 0) and a block of town (right, x > 0)
export const SOIL_AT = V(-3.2, 0, 0), TOWN_AT = V(3.2, 0, 0);
export const BLOCK = { w: 5, h: 2.2, d: 3 };
export function buildGround() {
  const st = makeStage({ top: 0x9fd0f4, bot: 0xf4f8ff, floor: null, shadow: 12 });
  const { scene } = st;
  const R = rng(1005);
  const { w: BW, h: BH, d: BD } = BLOCK;
  // soil block: layered brown with pebbles; a blue "full" fill rises from the bottom
  const soil = new THREE.Group();
  soil.position.copy(SOIL_AT);
  scene.add(soil);
  add(soil, new THREE.BoxGeometry(BW, BH, BD), std(0x8a5a32, 0.95), [0, -BH / 2, 0]);
  add(soil, new THREE.BoxGeometry(BW + 0.02, 0.5, BD + 0.02), std(0x5a3a1e, 0.95), [0, -BH + 0.25, 0]);
  add(soil, new THREE.BoxGeometry(BW + 0.04, 0.12, BD + 0.04), std(0x5faa45, 0.9), [0, 0.06, 0]);
  for (let i = 0; i < 40; i++) add(soil, new THREE.SphereGeometry(0.05 + R() * 0.08, 8, 6), std(0xb89a7a, 0.8), [(R() - 0.5) * (BW - 0.2), -0.2 - R() * (BH - 0.4), BD / 2 + 0.01], [0, 0, 0], [1, 0.7, 0.4], false);
  for (let i = 0; i < 9; i++) {
    const tr = makeTree(R, { scale: 0.32 + R() * 0.15 });
    tr.position.set((R() - 0.5) * (BW - 0.6), 0.12, (R() - 0.5) * (BD - 0.6));
    soil.add(tr);
  }
  // grass tufts
  for (let i = 0; i < 40; i++) add(soil, new THREE.ConeGeometry(0.04, 0.2, 4), std(0x4a9a3a, 0.8), [(R() - 0.5) * (BW - 0.2), 0.2, (R() - 0.5) * (BD - 0.2)], [0, 0, 0], [1, 1, 1], false);
  const fillM = new THREE.MeshStandardMaterial({ color: 0x3fa0ff, roughness: 0.2, transparent: true, opacity: 0.55, emissive: 0x1a5aa0, emissiveIntensity: 0.3, depthWrite: false });
  const fill = add(soil, new THREE.BoxGeometry(BW + 0.06, 1, BD + 0.06), fillM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  // a sheet of water that runs over the top when the soil is full
  const sheetM = new THREE.MeshStandardMaterial({ color: 0x5fb8ff, roughness: 0.05, transparent: true, opacity: 0.7, emissive: 0x2a6ab0, emissiveIntensity: 0.3, depthWrite: false });
  const sheet = add(soil, new THREE.BoxGeometry(BW, 0.05, BD), sheetM, [0, 0.15, 0], [0, 0, 0], [1, 1, 1], false);
  const soilFlow = makeFlow(scene, new THREE.LineCurve3(V(SOIL_AT.x - BW / 2 + 0.2, 0.22, 0.6), V(SOIL_AT.x + BW / 2 + 0.5, 0.1, 0.6)), 14, 0xdff4ff, 0.35);
  // drops that sink into the soil
  const sinkM = new THREE.MeshBasicMaterial({ color: 0x8fd0ff, transparent: true, opacity: 0.9 });
  const sinks = Array.from({ length: 26 }, () => {
    const m = add(soil, new THREE.SphereGeometry(0.06, 10, 8), sinkM, [0, 0, 0], [0, 0, 0], [1, 1.4, 1], false);
    m.userData = { x: (R() - 0.5) * (BW - 0.4), z: BD / 2 + 0.03, ph: R() };
    return m;
  });
  // town block: concrete, asphalt road with dashes, a drain blocked with rubbish
  const town = new THREE.Group();
  town.position.copy(TOWN_AT);
  scene.add(town);
  add(town, new THREE.BoxGeometry(BW, BH, BD), std(0x9a9a98, 0.9), [0, -BH / 2, 0]);
  add(town, new THREE.BoxGeometry(BW + 0.02, 0.3, BD + 0.02), std(0xb8b8b4, 0.9), [0, -0.15, 0]);
  add(town, new THREE.BoxGeometry(BW + 0.03, 0.06, 1.5), std(0x3a3e48, 0.8), [0, 0.03, 0.2]);
  for (let i = 0; i < 5; i++) add(town, new THREE.BoxGeometry(0.45, 0.01, 0.08), std(0xf4f0e0, 0.6), [-2 + i * 1.0, 0.065, 0.2], [0, 0, 0], [1, 1, 1], false);
  add(town, new THREE.BoxGeometry(BW + 0.03, 0.12, 1.0), std(0xc8c4bc, 0.9), [0, 0.06, -1.0]);
  // little buildings
  const bm = [0xf2e3c6, 0xcfe0e8, 0xf0d9a8, 0xe9c9b5];
  for (let i = 0; i < 4; i++) {
    const h = 0.7 + R() * 0.8;
    add(town, new THREE.BoxGeometry(0.9, h, 0.7), std(bm[i], 0.85), [-1.8 + i * 1.2, 0.12 + h / 2, -1.05]);
    for (let k = 0; k < 2; k++) add(town, new THREE.PlaneGeometry(0.22, 0.18), new THREE.MeshBasicMaterial({ color: 0x5a7aa0 }), [-1.95 + i * 1.2 + k * 0.3, 0.32 + h * 0.5, -0.69], [0, 0, 0], [1, 1, 1], false);
  }
  // drain along the front with a grate and rubbish
  add(town, new THREE.BoxGeometry(BW + 0.03, 0.04, 0.45), std(0x2a2e34, 0.8), [0, 0.02, 1.25]);
  for (let i = 0; i < 10; i++) add(town, new THREE.BoxGeometry(0.04, 0.05, 0.4), std(0x6a6e74, 0.5, { metalness: 0.4 }), [1.0 + i * 0.12, 0.05, 1.25], [0, 0, 0], [1, 1, 1], false);
  const rubbish = new THREE.Group();
  town.add(rubbish);
  const rc = [0xff4d5e, 0xffcf33, 0x2f9bff, 0xffffff, 0x4fbf4a];
  for (let i = 0; i < 9; i++) {
    const m = i % 3 === 0 ? new THREE.CylinderGeometry(0.06, 0.06, 0.24, 10) : new THREE.BoxGeometry(0.18, 0.04, 0.14);
    add(rubbish, m, std(rc[i % 5], 0.6), [1.0 + R() * 1.1, 0.08, 1.15 + R() * 0.2], [R(), R() * 3, R()], [1, 1, 1], false);
  }
  const puddleM = new THREE.MeshStandardMaterial({ color: 0x5fb8ff, roughness: 0.05, transparent: true, opacity: 0.75, emissive: 0x2a6ab0, emissiveIntensity: 0.3, depthWrite: false });
  const puddle = add(town, new THREE.BoxGeometry(BW, 1, BD), puddleM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  const rainS = makeRain(scene, { n: 160, x0: SOIL_AT.x - BW / 2, x1: SOIL_AT.x + BW / 2, z0: -BD / 2, z1: BD / 2, top: 5, len: 0.35, seed: 1006, color: 0x8fc8ff });
  const rainT = makeRain(scene, { n: 160, x0: TOWN_AT.x - BW / 2, x1: TOWN_AT.x + BW / 2, z0: -BD / 2, z1: BD / 2, top: 5, len: 0.35, seed: 1007, color: 0x8fc8ff });
  // rain 0..1 (soil), soak 0..1 (fill), run 0..1 (runoff), townRain, pool 0..1 (water on the town), townK 0..1
  function set(t, { rain = 0, soak = 0, run = 0, townRain = 0, pool = 0, rubbishK = 1 } = {}) {
    rainS(t, rain, 0.15);
    rainT(t, townRain, 0.1 + pool * 0.35);
    const fh = Math.max(0.001, (BH - 0.05) * soak);
    fill.scale.set(1, fh, 1);
    fill.position.y = -BH + fh / 2 + 0.01;
    fill.visible = soak > 0.005;
    sheet.visible = run > 0.01;
    sheet.material.opacity = 0.7 * run;
    soilFlow(t, run, 0.35);
    sinks.forEach((m) => {
      const u = m.userData;
      const ph = (t * 0.7 + u.ph) % 1;
      const depth = 0.05 + ph * (BH - 0.2) * (1 - soak * 0.92);
      m.visible = rain > 0.05 && soak < 0.97;
      m.position.set(u.x, -depth, u.z);
      m.material.opacity = 0.9 * (1 - ph) * rain;
    });
    const ph = Math.max(0.001, 0.4 * pool);
    puddle.scale.set(1, ph, 1);
    puddle.position.y = 0.06 + ph / 2;
    puddle.visible = pool > 0.01;
    rubbish.visible = rubbishK > 0.01;
  }
  set(0);
  return { ...st, set, soil, town };
}

// ------------------------------------------------------------- river valley
// the river runs along x (hills at x < 0, sea at x > 0) in a channel; the
// floodplain on both sides has fields, houses and trees.
export const BANK = 0.9; // channel depth (bank top above the river bed)
export const MOUTH_X = 15;
export function buildRiver() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x6f88a8, 0xd0dae4, -0.2, 0.6, 300);
  scene.add(sky);
  scene.fog = new THREE.Fog(0xc0ccd8, 30, 90);
  const hemi = new THREE.HemisphereLight(0xeef4ff, 0x5a6a4a, 1.3);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xfff0d8, 1.8);
  key.position.set(-6, 16, 12);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20 });
  scene.add(key);
  const R = rng(1008);
  const grass = std(0x6aa84a, 0.95);
  const CW = 3.6; // channel width
  // floodplain on both banks, top at y = BANK
  for (const s of [-1, 1]) {
    const m = add(scene, new THREE.BoxGeometry(60, BANK + 1, 30), grass, [-15 + MOUTH_X / 2 - 7.5, (BANK - 1) / 2, s * (CW / 2 + 15)]);
    m.receiveShadow = true;
  }
  add(scene, new THREE.BoxGeometry(60, 1, CW), std(0x6a5a3a, 0.95), [-15 + MOUTH_X / 2 - 7.5, -0.5, 0]);
  // banks: sandy edges
  for (const s of [-1, 1]) add(scene, new THREE.BoxGeometry(60, 0.08, 0.25), std(0xc8b080, 0.9), [-15 + MOUTH_X / 2 - 7.5, BANK + 0.02, s * (CW / 2 + 0.1)], [0, 0, 0], [1, 1, 1], false);
  // hills upstream
  for (let i = 0; i < 5; i++) add(scene, new THREE.SphereGeometry(8 + R() * 5, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), std(0x4a8a4a, 0.9), [-36 - R() * 6, -1, -18 + i * 9], [0, 0, 0], [1, 0.8, 1], false);
  // sea at the mouth
  const seaM = new THREE.MeshStandardMaterial({ color: 0x2f8be0, roughness: 0.2, emissive: 0x0a2a50, emissiveIntensity: 0.3 });
  const sea = add(scene, new THREE.BoxGeometry(40, 2, 80), seaM, [MOUTH_X + 20, -1, 0], [0, 0, 0], [1, 1, 1], false);
  for (const s of [-1, 1]) add(scene, new THREE.BoxGeometry(2, 0.6, 38.7), std(0xf0d89a, 0.9), [MOUTH_X - 0.6, BANK - 0.5, s * (1.3 + 19.35)]);
  // fields, houses and trees on the floodplain
  for (let i = 0; i < 7; i++) {
    const hs = makeHouse(R, { scale: 0.45, toy: true });
    const near = i >= 5;
    hs.position.set(near ? -16 + (i - 5) * 5 : -12 + i * 4.6 + R(), BANK, near ? 5.5 : -(4.2 + R() * 2.5));
    hs.rotation.y = (R() - 0.5) * 0.6;
    scene.add(hs);
  }
  for (let i = 0; i < 18; i++) {
    const tr = makeTree(R, { scale: 0.6 + R() * 0.4 });
    tr.position.set(-18 + R() * 30, BANK, R() < 0.75 ? -(3.2 + R() * 10) : 14 + R() * 6);
    scene.add(tr);
  }
  for (const [x, z] of [[8, -4], [10, -7], [12, -4.5], [6, -9]]) {
    const p = makePalm(R, 5.5);
    p.position.set(x, BANK, z);
    scene.add(p);
  }
  // river water in the channel (rises), and the flood sheet over the land
  const waterM = new THREE.MeshStandardMaterial({ color: 0x3f8fd8, roughness: 0.12, transparent: true, opacity: 0.94, emissive: 0x0a2a50, emissiveIntensity: 0.3 });
  const river = add(scene, new THREE.BoxGeometry(60, 1, CW + 0.02), waterM, [-15 + MOUTH_X / 2 - 7.5, 0, 0], [0, 0, 0], [1, 1, 1], false);
  const floodM = new THREE.MeshStandardMaterial({ color: 0x8a7a52, roughness: 0.15, transparent: true, opacity: 0.9, emissive: 0x2a2010, emissiveIntensity: 0.15 });
  const flood = add(scene, new THREE.PlaneGeometry(60, 40), floodM, [-15 + MOUTH_X / 2 - 7.5, BANK, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  const flow = makeFlow(scene, new THREE.LineCurve3(V(-20, 0.5, 0), V(MOUTH_X + 1, 0.5, 0)), 30, 0xe8f6ff, 0.45);
  // side streams pouring in (arrows of flowing dots)
  const ins = [[-8, -1], [-2, 1], [4, -1]].map(([x, s]) => makeFlow(scene, new THREE.CatmullRomCurve3([V(x - 1.5, BANK + 0.6, s * 7), V(x - 0.6, BANK + 0.3, s * 3.5), V(x, BANK, s * 1.6), V(x + 0.3, 0.6, s * 0.4)]), 10, 0x9fd8ff, 0.5));
  const rain = makeRain(scene, { n: 360, x0: -16, x1: 14, z0: -10, z1: 8, top: 12, seed: 1009 });
  // level: river surface height (0 = low, BANK = brim, > BANK spills); tide 0..1 (sea up); inflow 0..1
  function set(t, { level = 0.3, tide = 0, inflow = 0, rain: r = 0, speed = 0.08 } = {}) {
    const lv = Math.max(0.05, level);
    river.scale.set(1, lv + 0.5, 1);
    river.position.y = lv - (lv + 0.5) / 2;
    flood.visible = level > BANK + 0.005;
    flood.position.y = Math.max(BANK + 0.01, level);
    const spread = clamp((level - BANK) / 0.35);
    flood.scale.set(1, 0.07 + 0.93 * spread, 1);
    sea.position.y = -1 + 0.6 * tide + Math.sin(t * 1.2) * 0.02;
    flow(t, 1, speed * (1 - 0.6 * tide));
    ins.forEach((f) => f(t, inflow, 0.3));
    rain(t, r, 0);
  }
  set(0);
  return { scene, sky, set, river, sea };
}

// ----------------------------------------------------------- experiment
export const TABLE_Y = 0.95;
export const A_EX = V(-1.25, 0, 0.35);
export const SPONGE_AT = V(-0.2, TABLE_Y, 0.1), PLATE_AT = V(1.3, TABLE_Y, 0.1);
export function buildExperiment() {
  const st = makeStage({ top: 0xffd8a8, bot: 0xfff6e8, floor: 0xf0dcc0, radius: 10, shadow: 6 });
  const { scene } = st;
  // table
  const top = add(scene, new THREE.BoxGeometry(4.4, 0.1, 1.8), std(0xd8a060, 0.7), [0.5, TABLE_Y - 0.05, 0]);
  top.receiveShadow = true;
  for (const [x, z] of [[-1.5, -0.75], [2.5, -0.75], [-1.5, 0.75], [2.5, 0.75]]) add(scene, new THREE.CylinderGeometry(0.05, 0.05, TABLE_Y - 0.1, 10), std(0xa0703a, 0.7), [x, (TABLE_Y - 0.1) / 2, z]);
  // sponge on a tray, plate
  add(scene, new THREE.BoxGeometry(1.2, 0.04, 0.9), std(0xd8e4f0, 0.4), [SPONGE_AT.x, TABLE_Y + 0.02, SPONGE_AT.z]);
  const spongeM = std(0xffd23f, 0.95);
  const sponge = add(scene, new THREE.BoxGeometry(0.8, 0.3, 0.55), spongeM, [SPONGE_AT.x, TABLE_Y + 0.19, SPONGE_AT.z]);
  const pores = std(0xd8a820, 0.95);
  const R = rng(1010);
  for (let i = 0; i < 26; i++) add(sponge, new THREE.SphereGeometry(0.02 + R() * 0.02, 6, 4), pores, [(R() - 0.5) * 0.74, 0.151, (R() - 0.5) * 0.5], [0, 0, 0], [1, 0.3, 1], false);
  const plate = new THREE.Group();
  plate.position.copy(PLATE_AT);
  scene.add(plate);
  add(plate, new THREE.CylinderGeometry(0.5, 0.36, 0.06, 40), std(0xffffff, 0.25), [0, 0.03, 0]);
  add(plate, new THREE.TorusGeometry(0.47, 0.025, 8, 40), std(0x2f9bff, 0.3), [0, 0.06, 0], [Math.PI / 2, 0, 0]);
  // runoff puddles on the table
  const puddleM = new THREE.MeshStandardMaterial({ color: 0x8fd0ff, roughness: 0.05, transparent: true, opacity: 0.7, depthWrite: false });
  const pudS = add(scene, new THREE.CircleGeometry(0.5, 32), puddleM.clone(), [SPONGE_AT.x + 0.15, TABLE_Y + 0.045, SPONGE_AT.z + 0.55], [-Math.PI / 2, 0, 0], [1.4, 0.7, 1], false);
  const pudP = add(scene, new THREE.CircleGeometry(0.5, 32), puddleM.clone(), [PLATE_AT.x + 0.2, TABLE_Y + 0.005, PLATE_AT.z + 0.55], [-Math.PI / 2, 0, 0], [1.4, 0.7, 1], false);
  // cup that tilts and pours a stream
  const cup = new THREE.Group();
  scene.add(cup);
  const cupBody = new THREE.Group();
  cup.add(cupBody);
  add(cupBody, new THREE.CylinderGeometry(0.17, 0.14, 0.38, 28, 1, true), std(0x2f9bff, 0.4, { side: THREE.DoubleSide }), [0, 0, 0]);
  add(cupBody, new THREE.CylinderGeometry(0.14, 0.14, 0.02, 28), std(0x2f9bff, 0.4), [0, -0.18, 0]);
  add(cupBody, new THREE.TorusGeometry(0.1, 0.025, 8, 16, Math.PI), std(0x2f9bff, 0.4), [0.17, 0, 0], [0, 0, -Math.PI / 2]);
  add(cupBody, new THREE.CylinderGeometry(0.155, 0.155, 0.02, 28), std(0x8fd0ff, 0.1), [0, 0.12, 0]);
  const streamM = new THREE.MeshStandardMaterial({ color: 0x8fd0ff, roughness: 0.05, transparent: true, opacity: 0.8, emissive: 0x2a6ab0, emissiveIntensity: 0.25 });
  const stream = add(scene, new THREE.CylinderGeometry(0.035, 0.045, 1, 12), streamM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  const drips = Array.from({ length: 10 }, (_, i) => {
    const m = add(scene, new THREE.SphereGeometry(0.035, 8, 6), streamM, [0, 0, 0], [0, 0, 0], [1, 1.5, 1], false);
    m.userData = { ph: i / 10, x: (R() - 0.5) * 0.5 };
    return m;
  });
  const dryC = new THREE.Color(0xffd23f), wetC = new THREE.Color(0xc89a18);
  const aff = makeAffan();
  scene.add(aff.root);
  // target: 'sponge' | 'plate'; pour 0..1 (tilt + stream); wet 0..1; over 0..1 (water runs off the sponge); plateRun 0..1
  function set(t, { target = 'sponge', cupK = 1, pour = 0, wet = 0, over = 0, plateRun = 0 } = {}) {
    const at = target === 'sponge' ? SPONGE_AT : PLATE_AT;
    const surfY = at.y + (target === 'sponge' ? 0.34 : 0.07);
    cup.visible = cupK > 0.01;
    cup.position.set(at.x - 0.35, surfY + 0.75, at.z);
    cupBody.rotation.z = -pour * 1.9;
    cup.updateMatrixWorld(true);
    const lipW = cupBody.localToWorld(V(0.16, 0.19, 0));
    stream.visible = pour > 0.55;
    if (stream.visible) {
      const h = Math.max(0.05, lipW.y - surfY);
      stream.scale.set(1, h, 1);
      stream.position.set(lipW.x + 0.02, surfY + h / 2, at.z);
    }
    spongeM.color.copy(dryC).lerp(wetC, wet);
    pudS.visible = over > 0.01;
    pudS.scale.set(1.4 * over, 0.7 * over, 1);
    pudS.material.opacity = 0.7;
    pudP.visible = plateRun > 0.01;
    pudP.scale.set(1.6 * plateRun, 0.8 * plateRun, 1);
    drips.forEach((d) => {
      const ph = (t * 1.6 + d.userData.ph) % 1;
      const src = target === 'sponge' ? V(SPONGE_AT.x + 0.4, TABLE_Y + 0.25, SPONGE_AT.z + 0.28) : V(PLATE_AT.x + 0.45, TABLE_Y + 0.06, PLATE_AT.z + 0.1);
      const on = target === 'sponge' ? over : plateRun;
      d.visible = on > 0.05 && pour > 0.5;
      d.position.set(src.x + d.userData.x * 0.4 + ph * 0.25, src.y - ph * 0.2, src.z + ph * 0.35);
    });
  }
  set(0);
  return { ...st, set, aff, sponge, plate, cup };
}
void glow;
