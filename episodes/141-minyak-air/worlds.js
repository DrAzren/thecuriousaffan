// Episode 141 sets:
//  - the Episode 038 kitchen (onion, knife and Mama hidden) with Affan on his
//    stool (as in Episode 108) and a clear glass on the counter: light-blue
//    water with a yellow layer of cooking oil on top; a spoon stirs, the oil
//    breaks into little yellow drops that swirl in the water, then the drops
//    rise and join into a layer on top again;
//  - the particle lab ("inside the water"): cute blue water particles with
//    faces that hold hands (little blue links between neighbours) and round
//    yellow oil particles with their own faces; they mix, the water particles
//    gather together and push the oil out to the sides, then the oil floats
//    up into a layer on top, with green "up" arrows;
//  - the washing-up: a plate with yellow oily patches, a green soap bottle
//    and a sponge with white soap bubbles that scrubs the oil away;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng, lerp, clamp } from '../../shared/core.js';
import { add, glow } from '../../shared/props.js';
import { std, makeStage, canvasTex } from '../../shared/epkit.js';
import { RoundedBoxGeometry } from '../005-bulan-ikut-kereta/worlds.js';
import { buildKitchen, ISLAND_TOP, AFF_POS } from '../038-bawang-menangis/worlds.js';

export { AFF_POS, ISLAND_TOP };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const ease = (x) => 1 - Math.pow(1 - clamp(x), 3);

// ------------------------------------------------------------- kitchen + glass
export const GLASS_AT = V(1.15, ISLAND_TOP, -0.52);
export const GH = 0.46, GR = 0.15;
export function buildKitchen141() {
  const k = buildKitchen();
  for (const o of [k.onion, k.coldOnion, k.knife, k.shine, ...(k.pieces || []), ...(k.tears || [])]) if (o) o.visible = false;
  k.mama.root.visible = false;
  const s = k.scene;
  const rf = new THREE.DirectionalLight(0xfff2e6, 1.0);
  rf.position.set(-0.5, 3.0, -4.0);
  rf.target.position.set(1.75, 1.4, -0.35);
  s.add(rf, rf.target);
  const g = new THREE.Group();
  g.position.copy(GLASS_AT);
  s.add(g);
  const glass = add(g, new THREE.CylinderGeometry(GR, GR * 0.9, GH, 32, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false }), [0, GH / 2, 0], [0, 0, 0], [1, 1, 1], false);
  glass.renderOrder = 6;
  add(g, new THREE.TorusGeometry(GR, 0.006, 6, 32), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 }), [0, GH, 0], [Math.PI / 2, 0, 0], [1, 1, 1], false);
  add(g, new THREE.CylinderGeometry(GR * 0.9, GR * 0.9, 0.02, 32), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.4 }), [0, 0.01, 0], [0, 0, 0], [1, 1, 1], false);
  // water (bottom) and oil (top layer)
  const WH = GH * 0.55, OH = GH * 0.17;
  const water = add(g, new THREE.CylinderGeometry(GR * 0.95, GR * 0.86, 1, 32), new THREE.MeshStandardMaterial({ color: 0x8fd4ff, roughness: 0.1, transparent: true, opacity: 0.55, depthWrite: false }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  water.renderOrder = 4;
  const oilM = new THREE.MeshStandardMaterial({ color: 0xffc828, roughness: 0.1, transparent: true, opacity: 0.85, emissive: 0x8a5a00, emissiveIntensity: 0.25, depthWrite: false });
  const oil = add(g, new THREE.CylinderGeometry(GR * 0.955, GR * 0.95, 1, 32), oilM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  oil.renderOrder = 5;
  const R = rng(141);
  const drops = Array.from({ length: 22 }, (_, i) => {
    const m = add(g, new THREE.SphereGeometry(0.014 + R() * 0.014, 10, 8), oilM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.renderOrder = 5;
    m.userData = { a: R() * Math.PI * 2, r: 0.02 + R() * (GR * 0.75), y: 0.04 + R() * (WH - 0.06), sp: 0.6 + R() * 0.8 };
    return m;
  });
  // the spoon
  const spoon = new THREE.Group();
  g.add(spoon);
  const metal = std(0xd8dde6, 0.2, { metalness: 0.8 });
  add(spoon, new THREE.CylinderGeometry(0.008, 0.01, 0.62, 8), metal, [0, 0.31, 0]);
  add(spoon, new THREE.SphereGeometry(0.035, 12, 8), metal, [0, 0, 0], [0, 0, 0], [1, 0.35, 1.4]);
  // mix: 0 = separate (oil layer on top), 1 = stirred (drops everywhere)
  // rise: drops float back up (used after stirring stops)
  const set = (t, { mix = 0, rise = 0, stir = 0 } = {}) => {
    const layer = clamp(1 - mix + rise * mix);
    water.scale.set(1, WH, 1);
    water.position.y = 0.02 + WH / 2;
    oil.visible = layer > 0.03;
    oil.scale.set(1, OH * Math.max(0.03, layer), 1);
    oil.position.y = 0.02 + WH + (OH * layer) / 2;
    drops.forEach((d) => {
      const u = d.userData;
      const k = mix * (1 - rise);
      const a = u.a + t * 3 * u.sp * stir;
      const yMix = u.y + 0.02 * Math.sin(t * 2 + u.a);
      const y = lerp(yMix, WH + 0.01, ease(rise * (0.6 + 0.4 * u.sp)));
      d.position.set(Math.cos(a) * u.r * (1 - 0.6 * rise), y, Math.sin(a) * u.r * (1 - 0.6 * rise));
      d.visible = k > 0.03 || (mix > 0.03 && rise < 0.98);
      d.scale.setScalar(Math.max(0.01, mix * (1 - 0.7 * rise)));
    });
    spoon.visible = stir > 0.01;
    const a = t * 8;
    spoon.position.set(Math.cos(a) * 0.05 * stir, 0.05, Math.sin(a) * 0.05 * stir);
    spoon.rotation.set(Math.sin(a) * 0.2 * stir, 0, Math.cos(a) * 0.2 * stir + 0.15);
    g.updateMatrixWorld(true);
  };
  set(0);
  return { ...k, glassG: g, set, spoonTop: () => spoon.localToWorld(V(0, 0.6, 0)), oilAt: () => g.localToWorld(V(0, 0.02 + WH + OH / 2, 0)), waterAt: () => g.localToWorld(V(0, 0.02 + WH * 0.45, 0)) };
}

// ------------------------------------------------------------- particles
function face(parent, z, col = 0x1a2040, cheek = 0xff7aa0) {
  const ink = new THREE.MeshBasicMaterial({ color: col });
  const f = new THREE.Group();
  f.position.z = z;
  parent.add(f);
  for (const s of [-1, 1]) {
    add(f, new THREE.SphereGeometry(0.035, 10, 8), ink, [s * 0.075, 0.04, 0], [0, 0, 0], [1, 1.2, 0.5], false);
    add(f, new THREE.SphereGeometry(0.012, 6, 4), new THREE.MeshBasicMaterial({ color: 0xffffff }), [s * 0.075 - 0.01, 0.055, 0.015], [0, 0, 0], [1, 1, 1], false);
    add(f, new THREE.CircleGeometry(0.03, 12), new THREE.MeshBasicMaterial({ color: cheek, transparent: true, opacity: 0.6 }), [s * 0.14, -0.02, -0.01], [0, 0, 0], [1, 0.6, 1], false);
  }
  add(f, new THREE.TorusGeometry(0.045, 0.011, 6, 14, Math.PI), ink, [0, -0.025, 0], [0, 0, Math.PI], [1, 1, 1], false);
  return f;
}
function makeWaterP() {
  const g = new THREE.Group();
  add(g, new THREE.SphereGeometry(0.24, 24, 18), std(0x4aa8ff, 0.25, { emissive: 0x1a5ad0, emissiveIntensity: 0.25 }), [0, 0, 0]);
  add(g, new THREE.SphereGeometry(0.06, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6 }), [-0.1, 0.12, 0.17], [0, 0, 0], [1, 0.6, 0.4], false);
  face(g, 0.235);
  return g;
}
function makeOilP() {
  const g = new THREE.Group();
  add(g, new THREE.SphereGeometry(0.26, 24, 18), std(0xffc828, 0.2, { emissive: 0xa86a00, emissiveIntensity: 0.25 }), [0, 0, 0], [0, 0, 0], [1.08, 0.94, 1]);
  add(g, new THREE.SphereGeometry(0.06, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6 }), [-0.1, 0.12, 0.19], [0, 0, 0], [1, 0.6, 0.4], false);
  face(g, 0.245, 0x4a2a00, 0xff9a3d);
  return g;
}
const NW = 16, NO = 8;
// layouts (x, y) for each phase
function layouts() {
  const sp = 0.6;
  // block: 4x4 water
  const block = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) block.push([(c - 1.5) * sp, (r - 1.5) * sp]);
  // mixed: 6x4 grid, oil in fixed slots
  const oilSlots = [1, 4, 8, 11, 13, 16, 20, 23];
  const mixW = [], mixO = [];
  for (let i = 0; i < 24; i++) {
    const c = i % 6, r = Math.floor(i / 6);
    const p = [(c - 2.5) * 0.62, (r - 1.5) * 0.62];
    if (oilSlots.includes(i)) mixO.push(p);
    else mixW.push(p);
  }
  // sides: oil in two columns either side of the water block
  const side = [];
  for (let i = 0; i < NO; i++) side.push([(i % 2 ? 1 : -1) * 1.62, (Math.floor(i / 2) - 1.5) * 0.62]);
  // top: two rows of four on top of the block
  const top = [];
  for (let i = 0; i < NO; i++) top.push([((i % 4) - 1.5) * sp, 1.5 * sp + 0.62 + Math.floor(i / 4) * 0.56]);
  // offscreen start for the oil (drops in from above)
  const above = mixO.map(([x, y]) => [x, y + 4.5]);
  return { block, mixW, mixO, side, top, above };
}
export const LAB_C = V(0, 1.9, 0);
export function buildLab() {
  const st = makeStage({ top: 0x7fc8ff, bot: 0xd8f0ff, floor: null });
  const s = st.scene;
  // a big soft "magnified water" disc behind
  const disc = add(s, new THREE.CircleGeometry(3.2, 64), new THREE.MeshBasicMaterial({ color: 0xbfe6ff, transparent: true, opacity: 0.6 }), [LAB_C.x, LAB_C.y, -1.2], [0, 0, 0], [1, 1, 1], false);
  add(s, new THREE.TorusGeometry(3.2, 0.09, 8, 64), std(0xffffff, 0.4), [LAB_C.x, LAB_C.y, -1.18], [0, 0, 0], [1, 1, 1], false);
  void disc;
  const R = rng(1141);
  for (let i = 0; i < 14; i++) {
    const b = glow(0xffffff, 0.25 + R() * 0.3, 0.6);
    b.position.set((R() - 0.5) * 6, LAB_C.y + (R() - 0.5) * 6, -1.1);
    s.add(b);
  }
  const W = Array.from({ length: NW }, () => {
    const p = makeWaterP();
    s.add(p);
    return p;
  });
  const O = Array.from({ length: NO }, () => {
    const p = makeOilP();
    s.add(p);
    return p;
  });
  // hand-holding links between water particles
  const linkM = std(0x2f7fe0, 0.4);
  const links = [];
  for (let i = 0; i < NW; i++) for (let j = i + 1; j < NW; j++) {
    const m = add(s, new THREE.CylinderGeometry(0.045, 0.045, 1, 8), linkM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    links.push({ i, j, m });
  }
  // up arrows for the oil
  const arrowM = std(0x2fbf5f, 0.4, { emissive: 0x2fbf5f, emissiveIntensity: 0.3 });
  const arrows = Array.from({ length: NO }, () => {
    const a = new THREE.Group();
    add(a, new THREE.CylinderGeometry(0.035, 0.035, 0.22, 8), arrowM, [0, 0.11, 0], [0, 0, 0], [1, 1, 1], false);
    add(a, new THREE.ConeGeometry(0.09, 0.14, 12), arrowM, [0, 0.28, 0], [0, 0, 0], [1, 1, 1], false);
    s.add(a);
    return a;
  });
  const L = layouts();
  const lp = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  // phase: water 0 = block, oil hidden; mixIn: oil drops in & water spreads;
  // gather: water back to block, oil to the sides; float: oil to the top
  const set = (t, { mixIn = 0, gather = 0, float = 0, linkK = 1, oilK = 0, arrowK = 0, jig = 1 } = {}) => {
    const wpos = W.map((p, i) => {
      let q = lp(L.block[i], L.mixW[i], ease(mixIn));
      q = lp(q, L.block[i], ease(gather));
      const x = LAB_C.x + q[0] + 0.03 * jig * Math.sin(t * 5 + i * 1.7);
      const y = LAB_C.y + q[1] + 0.03 * jig * Math.cos(t * 4.3 + i * 2.1);
      p.position.set(x, y, 0);
      p.rotation.set(0, 0.15 * Math.sin(t * 1.5 + i), 0.12 * Math.sin(t * 2 + i));
      return p.position;
    });
    O.forEach((p, i) => {
      let q = lp(L.above[i], L.mixO[i], ease(mixIn));
      q = lp(q, L.side[i], ease(gather));
      q = lp(q, L.top[i], ease(float));
      p.visible = oilK > 0.01;
      p.scale.setScalar(Math.max(0.01, oilK));
      p.position.set(LAB_C.x + q[0] + 0.03 * jig * Math.sin(t * 4.6 + i * 2.3), LAB_C.y + q[1] + 0.03 * jig * Math.cos(t * 5.1 + i), 0.02);
      p.rotation.set(0, 0.2 * Math.sin(t * 1.3 + i), 0.15 * Math.sin(t * 1.8 + i));
      const a = arrows[i];
      a.visible = arrowK > 0.01;
      a.scale.setScalar(Math.max(0.01, arrowK));
      a.position.copy(p.position).add(V(0.3, 0.05 + 0.06 * Math.sin(t * 6 + i), 0.15));
    });
    links.forEach(({ i, j, m }) => {
      const A = wpos[i], B = wpos[j];
      const d = A.distanceTo(B);
      const on = d < 0.72 ? linkK * clamp((0.72 - d) / 0.08) : 0;
      m.visible = on > 0.02;
      if (!m.visible) return;
      m.position.copy(A).add(B).multiplyScalar(0.5);
      m.scale.set(on, d - 0.3, on);
      m.quaternion.setFromUnitVectors(V(0, 1, 0), B.clone().sub(A).normalize());
    });
  };
  set(0);
  return { ...st, set, W, O, wAt: (i) => W[i].position.clone(), oAt: (i) => O[i].position.clone() };
}

// ------------------------------------------------------------- washing up
export function buildDish() {
  const st = makeStage({ top: 0xbfe8ff, bot: 0xfff6ea, floor: 0xe8eef4, radius: 6 });
  const s = st.scene;
  // counter tiles
  add(s, new RoundedBoxGeometry(5, 0.2, 3.2, 2, 0.05), std(0xd8e2ea, 0.5), [0, 0.1, 0]);
  const plate = new THREE.Group();
  plate.position.set(0, 0.22, 0.2);
  s.add(plate);
  add(plate, new THREE.CylinderGeometry(1.0, 0.7, 0.1, 48), std(0xffffff, 0.3), [0, 0.05, 0]);
  add(plate, new THREE.TorusGeometry(0.95, 0.05, 10, 48), std(0x6ab8ff, 0.3), [0, 0.1, 0], [Math.PI / 2, 0, 0]);
  const R = rng(2141);
  const oilM = new THREE.MeshStandardMaterial({ color: 0xffc828, roughness: 0.05, transparent: true, opacity: 0.8, emissive: 0x8a5a00, emissiveIntensity: 0.2 });
  const spots = Array.from({ length: 7 }, (_, i) => {
    const a = (i / 7) * Math.PI * 2 + R(), r = 0.2 + R() * 0.45;
    const m = add(plate, new THREE.CircleGeometry(0.1 + R() * 0.1, 20), oilM, [Math.cos(a) * r, 0.105, Math.sin(a) * r], [-Math.PI / 2, 0, 0], [1, 0.7 + R() * 0.5, 1], false);
    return m;
  });
  // soap bottle
  const bottle = new THREE.Group();
  bottle.position.set(-1.6, 0.2, -0.5);
  s.add(bottle);
  add(bottle, new RoundedBoxGeometry(0.5, 1.0, 0.32, 3, 0.1), std(0x3fcf6f, 0.2, { transparent: true, opacity: 0.9 }), [0, 0.5, 0]);
  add(bottle, new THREE.CylinderGeometry(0.08, 0.1, 0.2, 16), std(0xffffff, 0.4), [0, 1.1, 0]);
  add(bottle, new THREE.BoxGeometry(0.05, 0.05, 0.2), std(0xffffff, 0.4), [0, 1.2, 0.1]);
  const label = canvasTex(256, 160, (g2, w, h) => {
    g2.fillStyle = '#ffffff';
    g2.fillRect(0, 0, w, h);
    g2.fillStyle = '#1f8f4a';
    g2.font = '800 78px "Baloo 2", sans-serif';
    g2.textAlign = 'center';
    g2.textBaseline = 'middle';
    g2.fillText('SABUN', w / 2, h / 2 + 6, w - 20);
  });
  add(bottle, new THREE.PlaneGeometry(0.42, 0.26), new THREE.MeshBasicMaterial({ map: label }), [0, 0.5, 0.165], [0, 0, 0], [1, 1, 1], false);
  // sponge with foam
  const sponge = new THREE.Group();
  s.add(sponge);
  add(sponge, new RoundedBoxGeometry(0.6, 0.18, 0.4, 3, 0.05), std(0xffd23a, 0.9), [0, 0.09, 0]);
  add(sponge, new RoundedBoxGeometry(0.6, 0.08, 0.4, 3, 0.03), std(0x2fbf5f, 0.9), [0, 0.22, 0]);
  const foamM = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.65, clearcoat: 1, iridescence: 0.8 });
  const foam = Array.from({ length: 26 }, () => {
    const m = add(s, new THREE.SphereGeometry(0.05 + R() * 0.07, 14, 10), foamM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.userData = { a: R() * Math.PI * 2, r: R() * 0.75, h: R(), ph: R() * 6 };
    return m;
  });
  const set = (t, { spongeK = 0, scrub = 0, clean = 0, foamK = 0 } = {}) => {
    sponge.visible = spongeK > 0.01;
    const a = t * 6;
    const rr = 0.35 * scrub;
    sponge.position.set(lerp(1.6, Math.cos(a) * rr, spongeK), lerp(1.2, 0.34, spongeK), 0.2 + lerp(0, Math.sin(a) * rr * 0.6, spongeK));
    sponge.rotation.set(0, 0.3 + 0.2 * Math.sin(a), 0);
    spots.forEach((m, i) => {
      const k = clamp(clean * 1.4 - (i % 4) * 0.12);
      m.material = oilM;
      m.visible = k < 0.98;
      m.scale.x = Math.max(0.01, 1 - k);
      m.scale.y = Math.max(0.01, 1 - k);
    });
    foam.forEach((m) => {
      const u = m.userData;
      m.visible = foamK > 0.02;
      m.position.set(Math.cos(u.a) * u.r, 0.36 + u.h * 0.12 + 0.03 * Math.sin(t * 2 + u.ph), 0.2 + Math.sin(u.a) * u.r * 0.7);
      m.scale.setScalar(Math.max(0.01, foamK * (0.8 + 0.2 * Math.sin(t * 3 + u.ph))));
    });
  };
  set(0);
  return { ...st, set, plateAt: () => plate.position.clone(), bottleAt: () => bottle.position.clone().add(V(0, 1.0, 0)) };
}
