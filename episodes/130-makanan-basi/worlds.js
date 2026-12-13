// Episode 130 sets:
//  - the Episode 038 kitchen (onion, knife and Mama hidden) with Affan
//    standing at the island; a blue bowl of yesterday's rice sits on the
//    counter with green stink lines curling up; the rice can turn
//    greyish-yellow with a slimy shine; a pedal bin with a lid that opens;
//    a magnifying glass that slides over the bowl;
//  - the micro world: giant rice grains and cute rod-shaped bacteria with
//    eyes and a chomping mouth; one bacterium nibbles a grain and splits
//    1 -> 2 -> 4 -> 8;
//  - inside the fridge: frosty blue walls, glass shelves, a covered bowl of
//    rice, milk, an apple and carrots; snowflakes drift and the bacteria
//    curl up cold, slow and sleepy with little "z"s;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add } from '../../shared/props.js';
import { std, makeStage, canvasTex } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { RoundedBoxGeometry } from '../005-bulan-ikut-kereta/worlds.js';
import { buildKitchen, ISLAND_TOP } from '../038-bawang-menangis/worlds.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));

export const A_K = V(1.05, 0, 0.15); // Affan, in front of the island
export const BOWL_AT = V(0.05, ISLAND_TOP, -0.62);
export const BIN_AT = V(-0.85, 0, 0.4);

// ------------------------------------------------------------- stink line
// a wavy green ribbon that rises and fades; set(u) with u = 0..1 its life
function makeStink(color = 0x7ad04a) {
  const pts = [];
  for (let i = 0; i <= 24; i++) {
    const y = i / 24;
    pts.push(V(0.07 * Math.sin(y * Math.PI * 3), y * 0.55, 0));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  const m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9, depthWrite: false });
  const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 48, 0.018, 6, false), m);
  mesh.renderOrder = 6;
  return { mesh, m };
}

// ------------------------------------------------------------- rice bowl
// The bowl (blue, with a white rim stripe) and the rice dome are separate
// groups so the rice can be tipped out. stale 0..1 turns the rice
// greyish-yellow, slime 0..1 adds a wet shine and glossy blobs.
export function makeRiceBowl(r = 0.24, seed = 130) {
  const bowl = new THREE.Group();
  const bowlM = std(0x3fa2ff, 0.35, { side: THREE.DoubleSide });
  add(bowl, new THREE.SphereGeometry(r, 36, 18, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), bowlM, [0, r * 0.95, 0], [0, 0, 0], [1, 0.95, 1]);
  add(bowl, new THREE.TorusGeometry(r, r * 0.05, 8, 40), std(0xffffff, 0.3), [0, r * 0.95, 0], [Math.PI / 2, 0, 0], [1, 1, 1], false);
  add(bowl, new THREE.TorusGeometry(r * 0.92, r * 0.03, 8, 40), std(0xffcf33, 0.4), [0, r * 0.62, 0], [Math.PI / 2, 0, 0], [1, 1.05, 1], false);
  add(bowl, new THREE.CylinderGeometry(r * 0.42, r * 0.48, r * 0.12, 24), bowlM, [0, r * 0.06, 0]);
  const rice = new THREE.Group();
  const fresh = new THREE.Color(0xfdfbf2), staleC = new THREE.Color(0xc9bb6a);
  const riceM = new THREE.MeshPhysicalMaterial({ color: fresh.clone(), roughness: 0.7, clearcoat: 0, clearcoatRoughness: 0.15 });
  add(rice, new THREE.SphereGeometry(r * 0.92, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), riceM, [0, r * 0.9, 0], [0, 0, 0], [1, 0.62, 1]);
  const R = rng(seed);
  const grainG = new THREE.CapsuleGeometry(r * 0.045, r * 0.11, 4, 8);
  for (let i = 0; i < 70; i++) {
    const a = R() * Math.PI * 2, rr = Math.sqrt(R()) * r * 0.86;
    const h = Math.sqrt(Math.max(0, 1 - (rr / (r * 0.92)) ** 2)) * r * 0.92 * 0.62;
    add(rice, grainG, riceM, [Math.cos(a) * rr, r * 0.9 + h + r * 0.01, Math.sin(a) * rr], [R() * 3, R() * 3, R() * 3], [1, 1, 1], false);
  }
  // slime blobs
  const slimeM = new THREE.MeshPhysicalMaterial({ color: 0xd8e88a, roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0, depthWrite: false });
  const blobs = Array.from({ length: 7 }, (_, i) => {
    const a = (i / 7) * Math.PI * 2 + 0.3, rr = r * (0.25 + 0.45 * ((i * 37) % 10) / 10);
    const h = Math.sqrt(Math.max(0, 1 - (rr / (r * 0.92)) ** 2)) * r * 0.92 * 0.62;
    return add(rice, new THREE.SphereGeometry(r * 0.12, 14, 10), slimeM, [Math.cos(a) * rr, r * 0.9 + h, Math.sin(a) * rr], [0, 0, 0], [1.3, 0.45, 1], false);
  });
  const stinks = Array.from({ length: 3 }, (_, i) => {
    const s = makeStink(i === 1 ? 0x9ad84a : 0x6ac03a);
    s.mesh.userData.ph = i / 3;
    s.mesh.userData.x = (i - 1) * r * 0.6;
    bowl.add(s.mesh);
    return s;
  });
  const set = (t, { stale = 0, slime = 0, stink = 0 } = {}) => {
    riceM.color.copy(fresh).lerp(staleC, stale);
    riceM.roughness = 0.7 - 0.6 * slime;
    riceM.clearcoat = slime;
    slimeM.opacity = 0.75 * slime;
    blobs.forEach((b) => (b.visible = slime > 0.02));
    stinks.forEach((s, i) => {
      const u = (t * 0.45 + s.mesh.userData.ph) % 1;
      s.mesh.position.set(s.mesh.userData.x + 0.03 * Math.sin(t * 2 + i), r * 1.35 + u * r * 1.3, 0);
      s.mesh.scale.setScalar((r / 0.24) * (0.8 + 0.4 * u));
      s.m.opacity = 0.9 * stink * Math.sin(Math.PI * u);
      s.mesh.visible = stink > 0.01;
    });
  };
  set(0);
  return { bowl, rice, set, riceM };
}

// ------------------------------------------------------------- bacterium
// a rod-shaped bacterium lying along x, face towards +z
export const BAC_COLS = [0x7ad83a, 0xa05ae0, 0xff9a3d, 0x3fc0e0, 0xff6aa0, 0x5ad8a0];
export function makeBacterium(color = 0x7ad83a, s = 1) {
  const root = new THREE.Group();
  const g = new THREE.Group();
  root.add(g);
  const m = std(color, 0.45, { emissive: color, emissiveIntensity: 0.18 });
  add(g, new THREE.CapsuleGeometry(0.28, 0.55, 8, 20), m, [0, 0, 0], [0, 0, Math.PI / 2], [1, 1, 0.9], false);
  // little bumps
  const dark = std(new THREE.Color(color).multiplyScalar(0.75).getHex(), 0.5);
  for (let i = 0; i < 6; i++) add(g, new THREE.SphereGeometry(0.05, 8, 6), dark, [-0.4 + i * 0.16, 0.2 * (i % 2 ? 1 : -1) * 0.9, 0.14], [0, 0, 0], [1, 1, 0.6], false);
  // tail (flagellum)
  const tailPts = [];
  for (let i = 0; i <= 12; i++) tailPts.push(V(-0.55 - i * 0.05, 0.05 * Math.sin(i * 1.2), 0));
  const tail = add(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(tailPts), 24, 0.02, 5, false), dark, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  // eyes and lids
  const eyeW = std(0xffffff, 0.3), eyeB = new THREE.MeshBasicMaterial({ color: 0x15151c });
  const lidM = m;
  const eyes = [-1, 1].map((sx) => {
    const e = new THREE.Group();
    e.position.set(0.14 + sx * 0.11, 0.07, 0.22);
    g.add(e);
    const ball = add(e, new THREE.SphereGeometry(0.085, 14, 10), eyeW, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    add(e, new THREE.SphereGeometry(0.045, 10, 8), eyeB, [0, -0.005, 0.06], [0, 0, 0], [1, 1, 1], false);
    add(e, new THREE.SphereGeometry(0.016, 6, 4), new THREE.MeshBasicMaterial({ color: 0xffffff }), [0.018, 0.02, 0.1], [0, 0, 0], [1, 1, 1], false);
    const lid = add(e, new THREE.SphereGeometry(0.092, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), lidM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    return { e, ball, lid };
  });
  // mouth: a dark ellipse that opens (chomp) or a smile
  const mouth = add(g, new THREE.SphereGeometry(0.07, 14, 10), new THREE.MeshBasicMaterial({ color: 0x5a1020 }), [0.14, -0.1, 0.235], [0, 0, 0], [1, 0.3, 0.4], false);
  const smile = add(g, new THREE.TorusGeometry(0.06, 0.014, 6, 16, Math.PI), new THREE.MeshBasicMaterial({ color: 0x3a1020 }), [0.14, -0.07, 0.25], [0, 0, Math.PI], [1, 1, 1], false);
  root.scale.setScalar(s);
  // open 0..1 mouth; sleep 0..1 eyes shut; wig = tail wiggle phase
  const set = (t, { open = 0, sleep = 0, wig = 1 } = {}) => {
    mouth.scale.set(1, 0.25 + 1.1 * open, 0.4);
    mouth.visible = open > 0.05;
    smile.visible = open <= 0.05;
    for (const { lid } of eyes) {
      lid.rotation.x = -Math.PI / 2 + Math.PI * sleep;
      lid.visible = sleep > 0.02;
    }
    tail.rotation.y = 0.25 * Math.sin(t * 10 * wig);
    tail.rotation.z = 0.15 * Math.sin(t * 7 * wig);
  };
  set(0);
  return { root, g, set, m };
}

// ------------------------------------------------------------- kitchen
export function buildKitchen130() {
  const k = buildKitchen();
  for (const o of [k.onion, k.coldOnion, k.knife, k.shine, ...(k.pieces || []), ...(k.tears || [])]) if (o) o.visible = false;
  k.mama.root.visible = false;
  k.aff.root.scale.setScalar(0.62);
  const s = k.scene;
  // a little cloth mat under the bowl
  add(s, new RoundedBoxGeometry(0.8, 0.02, 0.6, 2, 0.01), std(0xffb3c8, 0.8), [BOWL_AT.x, ISLAND_TOP + 0.01, BOWL_AT.z]);
  // a spoon next to it
  const spoon = new THREE.Group();
  add(spoon, new THREE.BoxGeometry(0.3, 0.012, 0.03), std(0xd8dde6, 0.2, { metalness: 0.8 }), [0, 0, 0]);
  add(spoon, new THREE.SphereGeometry(0.05, 14, 8), std(0xd8dde6, 0.2, { metalness: 0.8 }), [0.17, 0.005, 0], [0, 0, 0], [1.3, 0.3, 1]);
  spoon.position.set(BOWL_AT.x + 0.38, ISLAND_TOP + 0.03, BOWL_AT.z + 0.12);
  spoon.rotation.y = 0.6;
  s.add(spoon);
  const rb = makeRiceBowl(0.24);
  s.add(rb.bowl, rb.rice);
  // pedal bin
  const bin = new THREE.Group();
  bin.position.copy(BIN_AT);
  s.add(bin);
  const binM = std(0x4abf6a, 0.4);
  add(bin, new THREE.CylinderGeometry(0.36, 0.32, 0.9, 32), binM, [0, 0.45, 0]);
  add(bin, new THREE.CylinderGeometry(0.37, 0.37, 0.05, 32), std(0xe8f0e8, 0.4), [0, 0.88, 0]);
  add(bin, new THREE.CircleGeometry(0.33, 28), std(0x1a2a1a, 0.9), [0, 0.905, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  add(bin, new THREE.BoxGeometry(0.2, 0.04, 0.14), std(0x8a949e, 0.4), [0, 0.03, 0.38]);
  const lid = new THREE.Group();
  lid.position.set(0, 0.91, -0.37);
  bin.add(lid);
  add(lid, new THREE.CylinderGeometry(0.38, 0.38, 0.05, 32), binM, [0, 0.025, 0.37]);
  add(lid, new THREE.TorusGeometry(0.08, 0.02, 6, 16, Math.PI), std(0xffffff, 0.4), [0, 0.06, 0.37]);
  // recycling-like leaf mark on the bin
  add(bin, new THREE.CircleGeometry(0.12, 20), std(0xffffff, 0.5), [0, 0.5, 0.345], [0, 0, 0], [1, 1, 1], false);
  add(bin, new THREE.CircleGeometry(0.07, 3), std(0x4abf6a, 0.5), [0, 0.5, 0.35], [0, 0, 0], [1, 1, 1], false);
  // wall clock (hands spin to show time passing)
  const clock = new THREE.Group();
  clock.position.set(-0.7, 2.75, -4.12);
  s.add(clock);
  add(clock, new THREE.CylinderGeometry(0.42, 0.42, 0.08, 40), std(0xff8a3d, 0.4), [0, 0, 0], [Math.PI / 2, 0, 0]);
  add(clock, new THREE.CircleGeometry(0.36, 40), std(0xffffff, 0.5), [0, 0, 0.045], [0, 0, 0], [1, 1, 1], false);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    add(clock, new THREE.BoxGeometry(0.03, i % 3 ? 0.04 : 0.08, 0.01), std(0x2a2f4a, 0.5), [Math.sin(a) * 0.3, Math.cos(a) * 0.3, 0.05], [0, 0, -a], [1, 1, 1], false);
  }
  const hourH = new THREE.Group(), minH = new THREE.Group();
  hourH.position.z = 0.055;
  minH.position.z = 0.06;
  clock.add(hourH, minH);
  add(hourH, new THREE.BoxGeometry(0.035, 0.18, 0.01), std(0x2a2f4a, 0.5), [0, 0.08, 0], [0, 0, 0], [1, 1, 1], false);
  add(minH, new THREE.BoxGeometry(0.025, 0.27, 0.01), std(0xff4d5e, 0.5), [0, 0.12, 0], [0, 0, 0], [1, 1, 1], false);
  add(clock, new THREE.SphereGeometry(0.03, 10, 8), std(0x2a2f4a, 0.5), [0, 0, 0.07], [0, 0, 0], [1, 1, 1], false);
  // magnifying glass
  const mag = new THREE.Group();
  s.add(mag);
  add(mag, new THREE.TorusGeometry(0.32, 0.035, 12, 48), std(0xffcf33, 0.35), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  const lens = add(mag, new THREE.CircleGeometry(0.31, 40), new THREE.MeshPhysicalMaterial({ color: 0xcfeeff, roughness: 0.05, transparent: true, opacity: 0.25, depthWrite: false }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  lens.renderOrder = 9;
  add(mag, new THREE.CylinderGeometry(0.04, 0.045, 0.45, 12), std(0xff5c5c, 0.5), [0.26, -0.48, 0], [0, 0, 0.55], [1, 1, 1], false);
  mag.visible = false;
  // germ specks in the air (tiny green dots)
  const R = rng(1301);
  const speckM = new THREE.MeshBasicMaterial({ color: 0x8ae04a, transparent: true, opacity: 0 });
  const specks = Array.from({ length: 40 }, () => {
    const m = add(s, new THREE.SphereGeometry(0.022, 8, 6), speckM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.userData = { p: V(0.5 + (R() - 0.5) * 3.2, 0.6 + R() * 1.8, -0.2 + (R() - 0.5) * 1.6), ph: R() * 6 };
    return m;
  });
  // bowl: at (x offset along the island), tip 0..1 tips it towards the bin;
  // throw 0..1 sends the rice in an arc into the bin; lidK opens the bin
  const set = (t, { stale = 0, slime = 0, stink = 0, slide = 0, tip = 0, throwK = 0, lidK = 0, magK = 0, speck = 0, clockT = 0 } = {}) => {
    minH.rotation.z = -clockT * Math.PI * 2 - 0.4;
    hourH.rotation.z = -clockT * Math.PI * 2 / 12 - 2.2;
    const bx = BOWL_AT.x + (-0.55 - BOWL_AT.x) * slide;
    rb.bowl.position.set(bx, ISLAND_TOP + 0.02, BOWL_AT.z);
    rb.bowl.rotation.set(1.1 * tip, 0, 0);
    rb.set(t, { stale, slime, stink: stink * (1 - throwK) });
    // rice follows the bowl, then flies into the bin
    const p0 = rb.bowl.localToWorld(V(0, 0.02, 0));
    const p1 = BIN_AT.clone().add(V(0, 0.7, 0));
    if (throwK <= 0) {
      rb.rice.position.copy(p0);
      rb.rice.rotation.copy(rb.bowl.rotation);
      rb.rice.scale.setScalar(1);
      rb.rice.visible = true;
    } else {
      const u = ease(throwK);
      rb.rice.position.copy(p0).lerp(p1, u).add(V(0, 0.5 * Math.sin(Math.PI * u), 0));
      rb.rice.rotation.set(1.1 * tip + 2.5 * u, 0, 0);
      rb.rice.scale.setScalar(Math.max(0.01, 1 - 0.35 * u));
      rb.rice.visible = throwK < 0.97;
    }
    lid.rotation.x = -1.6 * lidK;
    mag.visible = magK > 0.01;
    mag.position.set(BOWL_AT.x + 0.9 * (1 - magK), ISLAND_TOP + 0.55, BOWL_AT.z + 0.45);
    mag.rotation.set(-0.25, 0.1, 0.1);
    speckM.opacity = 0.9 * speck;
    specks.forEach((m, i) => {
      const u = m.userData;
      m.position.copy(u.p).add(V(0.08 * Math.sin(t * 0.9 + u.ph), 0.06 * Math.sin(t * 1.3 + u.ph * 2), 0.05 * Math.cos(t + u.ph)));
      m.visible = speck > 0.01;
      void i;
    });
  };
  set(0);
  return { ...k, rb, bin, lid, mag, set, bowlPos: () => rb.bowl.position.clone() };
}

// ------------------------------------------------------------- micro world
// Leaves of the split tree sit on a ring; each parent sits at the mean of
// its children, so splitting 1 -> 2 -> 4 -> 8 looks like a burst.
export const MC = V(0, 1.55, 0.4); // the first bacterium
export function buildMicro130() {
  const st = makeStage({ top: 0xfff6e0, bot: 0xffe8c8, floor: null });
  const s = st.scene;
  s.background = new THREE.Color(0xfff1d8);
  const R = rng(1302);
  // soft background dots (out of focus)
  const bgDots = Array.from({ length: 30 }, (_, i) => add(s, new THREE.SphereGeometry(0.15 + R() * 0.35, 16, 12), new THREE.MeshBasicMaterial({ color: [0xffe0b0, 0xfff8e8, 0xf8d8a8][i % 3], transparent: true, opacity: 0.55 }), [(R() - 0.5) * 16, -2 + R() * 9, -5 - R() * 4], [0, 0, 0], [1, 1, 1], false));
  void bgDots;
  // giant rice grains
  const fresh = new THREE.Color(0xfffcf2), staleC = new THREE.Color(0xd8c880);
  const grainM = new THREE.MeshPhysicalMaterial({ color: fresh.clone(), roughness: 0.55, clearcoat: 0.3, sheen: 0.5 });
  const grainG = new THREE.CapsuleGeometry(0.55, 1.5, 10, 28);
  const grains = [
    [0, 0.45, 0, 1.45, 0.1], [-2.6, 0.2, -0.8, 1.2, 0.5], [2.7, 0.3, -0.6, 1.35, -0.4], [-1.7, -0.6, 1.0, 1.7, -0.2], [1.9, -0.7, 1.1, 1.5, 0.3],
    [-3.2, 2.6, -2.2, 1.0, 0.8], [3.0, 3.1, -2.4, -0.8, 0.4], [0.6, 4.0, -3.4, 1.9, 0.2], [-0.8, -1.6, -1.6, 1.3, 0.6],
  ].map(([x, y, z, rz, ry]) => add(s, grainG, grainM, [x, y, z], [0, ry, rz], [1, 1, 0.9]));
  const main = grains[0];
  // crumbs bitten off the main grain
  const crumbM = std(0xfffcf2, 0.5);
  const crumbs = Array.from({ length: 10 }, () => {
    const c = add(s, new THREE.DodecahedronGeometry(0.06 + R() * 0.05, 0), crumbM, [0, 0, 0], [R() * 3, R() * 3, 0], [1, 1, 1], false);
    c.userData = { ph: R(), dx: (R() - 0.5) * 1.2, dy: 0.5 + R() * 0.7 };
    return c;
  });
  // the eight that come from one
  const ring = Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    return MC.clone().add(V(Math.cos(a) * 2.5, Math.sin(a) * 1.75, 0.25 * Math.sin(a * 2)));
  });
  const node = (i, L) => {
    // ancestor of leaf i at level L (0 = root, 3 = leaf)
    const size = 8 >> L, j = Math.floor(i / size);
    if (L === 0) return MC.clone();
    const p = V(0, 0, 0);
    for (let k = j * size; k < (j + 1) * size; k++) p.add(ring[k]);
    return p.multiplyScalar(1 / size).lerp(MC, L === 1 ? 0.25 : 0);
  };
  const tree = Array.from({ length: 8 }, (_, i) => {
    const b = makeBacterium(BAC_COLS[0], 0.95);
    s.add(b.root);
    return b;
  });
  // others wandering around (shown in the first micro shot)
  const roam = Array.from({ length: 7 }, (_, i) => {
    const b = makeBacterium(BAC_COLS[(i + 1) % BAC_COLS.length], 0.75 + 0.2 * R());
    b.root.userData = { p: V((R() - 0.5) * 6.5, -0.8 + R() * 4.6, -0.8 + R() * 1.4), ph: R() * 6, sp: 0.5 + R() * 0.5 };
    s.add(b.root);
    return b;
  });
  // gen 0..3 (1 -> 8), chomp 0..1 mouth chomping, bite 0..1 the grain is eaten,
  // roamK 0..1 extra bacteria, stale 0..1 the grains go off
  const set = (t, { gen = 0, chomp = 0, bite = 0, roamK = 0, stale = 0, treeK = 1 } = {}) => {
    grainM.color.copy(fresh).lerp(staleC, stale);
    main.scale.set(1 - 0.18 * bite, 1 - 0.12 * bite, 0.9);
    const g = Math.max(0, Math.min(3, gen));
    const L = Math.min(2, Math.floor(g)), f = g >= 3 ? 1 : g - L;
    tree.forEach((b, i) => {
      const a = node(i, L), c = node(i, L + 1);
      const k = ease(clamp((f - 0.15) / 0.7));
      b.root.position.copy(a).lerp(c, k).add(V(0, 0.06 * Math.sin(t * 3 + i), 0));
      const pinch = Math.sin(Math.PI * clamp(f * 1.3)) * (g < 3 ? 1 : 0);
      const dir = c.clone().sub(a);
      b.root.rotation.set(0.15 * Math.sin(t * 1.5 + i), 0, dir.lengthSq() > 1e-4 ? Math.atan2(dir.y, dir.x) * 0.25 : 0.1 * Math.sin(t + i));
      b.g.scale.set(1 + 0.25 * pinch, 1 - 0.12 * pinch, 1);
      b.root.visible = treeK > 0.01 && (i === 0 || g > 0.01);
      b.set(t, { open: chomp * (0.5 + 0.5 * Math.sin(t * 16)) });
    });
    roam.forEach((b, i) => {
      const u = b.root.userData;
      b.root.visible = roamK > 0.01;
      b.root.position.copy(u.p).add(V(0.4 * Math.sin(t * 0.6 * u.sp + u.ph), 0.25 * Math.sin(t * 0.9 * u.sp + u.ph * 2), 0));
      b.root.rotation.set(0.2 * Math.sin(t + i), 0.3 * Math.sin(t * 0.7 + i), 0.3 * Math.sin(t * 0.5 + u.ph));
      b.root.scale.setScalar(Math.max(0.01, roamK) * (0.75 + 0.05 * i));
      b.set(t, {});
    });
    crumbs.forEach((c, i) => {
      const u = (t * 1.2 + c.userData.ph) % 1;
      c.visible = chomp > 0.05;
      c.position.copy(MC).add(V(0.5 + c.userData.dx * u, -0.4 + c.userData.dy * Math.sin(Math.PI * u) * 0.8 - u * 0.4, 0.4));
      c.rotation.set(t * 3 + i, t * 2, 0);
    });
  };
  set(0);
  return { ...st, set, tree, main, at: (i = 0) => tree[i].root.position.clone() };
}

// ------------------------------------------------------------- inside the fridge
function zTex() {
  return canvasTex(128, 128, (g) => {
    g.font = '800 104px "Baloo 2", Fredoka, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.lineWidth = 14;
    g.strokeStyle = '#ffffff';
    g.strokeText('z', 64, 66);
    g.fillStyle = '#2f6fe0';
    g.fillText('z', 64, 66);
  });
}
export function buildFridge130() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xdaf0ff);
  scene.add(new THREE.HemisphereLight(0xf4fbff, 0x9ac0e0, 1.5));
  const key = new THREE.DirectionalLight(0xeaf6ff, 1.3);
  key.position.set(1, 5, 4);
  scene.add(key);
  const light = new THREE.PointLight(0xdff2ff, 1.2, 8);
  light.position.set(0, 3.2, 0.5);
  scene.add(light);
  const W = 3.4, H = 4.2, D = 2.2;
  const frostTex = canvasTex(512, 512, (g, w) => {
    const gr = g.createLinearGradient(0, 0, 0, w);
    gr.addColorStop(0, '#e8f6ff');
    gr.addColorStop(1, '#bfe2fa');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, w);
    const R = rng(1303);
    for (let i = 0; i < 90; i++) {
      g.fillStyle = `rgba(255,255,255,${0.3 + R() * 0.5})`;
      g.beginPath();
      g.arc(R() * w, R() * w, 2 + R() * 9, 0, Math.PI * 2);
      g.fill();
    }
  });
  const wallM = std(0xffffff, 0.7, { map: frostTex, side: THREE.BackSide });
  add(scene, new THREE.BoxGeometry(W, H, D), wallM, [0, H / 2, -D / 2 + 0.6], [0, 0, 0], [1, 1, 1], false);
  // frosty top lamp strip
  add(scene, new THREE.BoxGeometry(1.2, 0.05, 0.3), new THREE.MeshBasicMaterial({ color: 0xffffff }), [0, H - 0.04, -0.6], [0, 0, 0], [1, 1, 1], false);
  // glass shelves
  const shelfM = new THREE.MeshPhysicalMaterial({ color: 0xe8f8ff, roughness: 0.05, transparent: true, opacity: 0.6, depthWrite: false });
  for (const y of [1.25, 2.75]) {
    add(scene, new THREE.BoxGeometry(W - 0.05, 0.05, D - 0.1), shelfM, [0, y, -D / 2 + 0.6], [0, 0, 0], [1, 1, 1], false).renderOrder = 5;
    add(scene, new THREE.BoxGeometry(W - 0.05, 0.06, 0.04), std(0xffffff, 0.4), [0, y + 0.01, 0.58], [0, 0, 0], [1, 1, 1], false);
  }
  // food: covered rice bowl on the middle shelf, milk, apple, carrots
  const rb = makeRiceBowl(0.42, 1304);
  rb.bowl.position.set(0, 1.28, -0.35);
  rb.rice.position.set(0, 1.3, -0.35);
  scene.add(rb.bowl, rb.rice);
  const cling = add(scene, new THREE.SphereGeometry(0.46, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.25, clearcoat: 1, depthWrite: false }), [0, 1.65, -0.35], [0, 0, 0], [1, 0.35, 1], false);
  cling.renderOrder = 8;
  const milk = new THREE.Group();
  milk.position.set(-1.15, 1.28, -0.7);
  scene.add(milk);
  add(milk, new THREE.BoxGeometry(0.4, 0.85, 0.4), std(0xffffff, 0.5), [0, 0.425, 0]);
  add(milk, new THREE.BoxGeometry(0.41, 0.3, 0.41), std(0x2f9bff, 0.5), [0, 0.5, 0]);
  add(milk, new THREE.ConeGeometry(0.3, 0.2, 4), std(0xffffff, 0.5), [0, 0.95, 0], [0, Math.PI / 4, 0]);
  add(scene, new THREE.SphereGeometry(0.22, 20, 14), std(0xe8302a, 0.35), [1.05, 1.5, -0.5]);
  add(scene, new THREE.SphereGeometry(0.2, 20, 14), std(0x6ab83a, 0.35), [1.25, 1.47, -0.95]);
  for (let i = 0; i < 3; i++) {
    const c = add(scene, new THREE.ConeGeometry(0.08, 0.7, 12), std(0xff8a2a, 0.5), [0.6 + i * 0.25, 2.88, -0.9 + i * 0.1], [0, 0, Math.PI / 2 + 0.1 * i]);
    add(c, new THREE.ConeGeometry(0.06, 0.2, 6), std(0x4abf4a, 0.6), [0, 0.42, 0], [Math.PI, 0, 0]);
  }
  add(scene, new THREE.CylinderGeometry(0.35, 0.35, 0.3, 24), std(0xffcf33, 0.4), [-0.9, 2.93, -0.9]);
  // sleepy bacteria on the rim of the bowl
  const bac = [[-0.55, 1.95, 0.1, 0.2], [0.55, 1.88, 0.15, -0.25], [0.05, 2.18, -0.1, 0.05]].map(([x, y, z, r], i) => {
    const b = makeBacterium(BAC_COLS[i], 0.42);
    b.root.position.set(x, y, z);
    b.root.rotation.z = r;
    b.root.userData = { p: b.root.position.clone(), r };
    scene.add(b.root);
    return b;
  });
  // icicles of frost on the bacteria (little white caps)
  const capM = std(0xffffff, 0.3, { emissive: 0xcfe8ff, emissiveIntensity: 0.4 });
  const caps = bac.map((b) => add(b.g, new THREE.SphereGeometry(0.2, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2.5), capM, [0, 0.16, 0], [0, 0, 0], [2.0, 0.6, 1.0], false));
  // zzz sprites
  const zt = zTex();
  const zs = Array.from({ length: 9 }, (_, i) => {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: zt, transparent: true, depthWrite: false, opacity: 0 }));
    sp.userData = { b: i % 3, ph: Math.floor(i / 3) / 3 };
    sp.renderOrder = 10;
    scene.add(sp);
    return sp;
  });
  // snowflakes
  const R = rng(1305);
  const flakeM = std(0xffffff, 0.2, { emissive: 0xbfe0ff, emissiveIntensity: 0.5 });
  const flakes = Array.from({ length: 16 }, () => {
    const g = new THREE.Group();
    for (let k = 0; k < 3; k++) add(g, new THREE.BoxGeometry(0.22, 0.03, 0.02), flakeM, [0, 0, 0], [0, 0, (k * Math.PI) / 3], [1, 1, 1], false);
    g.userData = { x: (R() - 0.5) * 3.0, z: -0.6 + R() * 1.0, ph: R(), sp: 0.12 + R() * 0.1 };
    scene.add(g);
    return g;
  });
  // cold 0..1 (snow + caps), sleep 0..1 (eyes shut, zzz), slow (wiggle speed)
  const set = (t, { cold = 1, sleep = 1 } = {}) => {
    rb.set(t, {});
    bac.forEach((b, i) => {
      const u = b.root.userData;
      b.root.position.copy(u.p).add(V(0, 0.03 * Math.sin(t * 1.2 + i), 0));
      b.root.rotation.z = u.r + 0.05 * Math.sin(t * 0.8 + i);
      b.set(t * (1 - 0.9 * sleep), { sleep, wig: 0.3 });
      b.g.scale.set(1 + 0.04 * Math.sin(t * 2 + i), 1 - 0.04 * Math.sin(t * 2 + i), 1);
    });
    caps.forEach((c) => (c.visible = cold > 0.3));
    zs.forEach((z) => {
      const b = bac[z.userData.b].root.position;
      const u = (t * 0.35 + z.userData.ph + z.userData.b * 0.13) % 1;
      z.position.copy(b).add(V(0.25 + 0.35 * u, 0.25 + 0.7 * u, 0.2));
      const sc = 0.14 + 0.16 * u;
      z.scale.set(sc, sc, 1);
      z.material.opacity = sleep * Math.sin(Math.PI * u);
    });
    flakes.forEach((f, i) => {
      const u = f.userData;
      const y = H - ((t * u.sp + u.ph) % 1) * (H - 0.2);
      f.position.set(u.x + 0.15 * Math.sin(t * 0.8 + i), y, u.z);
      f.rotation.set(0.3 * Math.sin(t + i), t * 0.5 + i, t * 0.3);
      f.visible = cold > 0.02;
      f.scale.setScalar(cold);
    });
  };
  set(0);
  return { scene, set, rb, bac, at: (i) => bac[i].root.position.clone() };
}
