// Episode 108 sets:
//  - the Episode 038 kitchen (onion, knife, tears and Mama hidden) with Affan on
//    his stool and a tall glass of red sirap on the counter; a spoonful of
//    sugar drops in, a spoon stirs and the sugar pile shrinks away;
//  - the molecule box: a sugar crystal (a little lattice of white sugar
//    molecules) in a crowd of blue water molecules that jiggle and bump; the
//    molecules break off one by one and spread evenly through the water;
//  - the cold-versus-hot pair: two molecule boxes side by side, slow water in
//    the cold one, fast water in the hot one dissolving its sugar sooner;
//  - the drying dish: a saucer of sugar water under a warm lamp; the water
//    shrinks away and sugar crystals grow back;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glow } from '../../shared/props.js';
import { std, makeStage } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { buildKitchen, ISLAND_TOP, AFF_POS } from '../038-bawang-menangis/worlds.js';

export { AFF_POS, ISLAND_TOP };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => 1 - Math.pow(1 - clamp(x), 3);

// ------------------------------------------------------------- kitchen
export const GLASS_AT = V(0.95, ISLAND_TOP, -0.6);
export function buildKitchen108() {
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
  const H = 0.42, R = 0.13;
  const glass = add(g, new THREE.CylinderGeometry(R, R * 0.9, H, 32, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.25, side: THREE.DoubleSide, depthWrite: false }), [0, H / 2, 0], [0, 0, 0], [1, 1, 1], false);
  glass.renderOrder = 5;
  add(g, new THREE.CylinderGeometry(R * 0.9, R * 0.9, 0.02, 32), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.4 }), [0, 0.01, 0], [0, 0, 0], [1, 1, 1], false);
  const liquid = add(g, new THREE.CylinderGeometry(R * 0.95, R * 0.86, H * 0.7, 32), new THREE.MeshStandardMaterial({ color: 0xff3a6a, roughness: 0.15, transparent: true, opacity: 0.6, depthWrite: false }), [0, 0.02 + H * 0.35, 0], [0, 0, 0], [1, 1, 1], false);
  liquid.renderOrder = 4;
  const pile = add(g, new THREE.ConeGeometry(0.09, 0.07, 20), std(0xffffff, 0.6), [0, 0.055, 0]);
  const sugM = std(0xffffff, 0.4);
  const grains = Array.from({ length: 14 }, (_, i) => add(g, new THREE.BoxGeometry(0.018, 0.018, 0.018), sugM, [0, 0, 0], [i, i * 2, 0], [1, 1, 1], false));
  // a spoon that stirs
  const spoon = new THREE.Group();
  g.add(spoon);
  const metal = std(0xd8dde6, 0.2, { metalness: 0.8 });
  add(spoon, new THREE.CylinderGeometry(0.008, 0.01, 0.5, 8), metal, [0, 0.25, 0]);
  add(spoon, new THREE.SphereGeometry(0.035, 12, 8), metal, [0, 0, 0], [0, 0, 0], [1, 0.35, 1.4]);
  const set = (t, { drop = 0, stir = 0, gone = 0 } = {}) => {
    grains.forEach((b, i) => {
      const u = clamp(drop * 1.6 - (i % 7) * 0.08);
      b.visible = u > 0 && u < 1;
      const a = i * 2.4;
      b.position.set(Math.cos(a) * 0.04, 0.75 - u * 0.68, Math.sin(a) * 0.04);
    });
    const p = clamp(drop * 2 - 0.6) * (1 - gone);
    pile.visible = p > 0.02;
    pile.scale.set(p, p, p);
    spoon.visible = stir > 0;
    const a = t * 7;
    spoon.position.set(Math.cos(a) * 0.05 * stir, 0.06, Math.sin(a) * 0.05 * stir);
    spoon.rotation.set(Math.sin(a) * 0.18, 0, Math.cos(a) * 0.18);
    liquid.material.opacity = 0.6 + 0.08 * gone;
  };
  set(0);
  return { ...k, glassG: g, set };
}

// ------------------------------------------------------------- molecules
// one box of water molecules plus a sugar crystal; w x h, depth 0.8
function makeMolBox(R, w, h, nWater, n = 4, s = 0.24) {
  const g = new THREE.Group();
  const oM = new THREE.MeshStandardMaterial({ color: 0x2f8be8, roughness: 0.35 });
  const hM = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35 });
  const O = new THREE.InstancedMesh(new THREE.SphereGeometry(0.09, 14, 10), oM, nWater);
  const Hm = new THREE.InstancedMesh(new THREE.SphereGeometry(0.05, 10, 8), hM, nWater * 2);
  g.add(O, Hm);
  const water = Array.from({ length: nWater }, () => ({ b: V((R() - 0.5) * w, (R() - 0.5) * h, (R() - 0.5) * 0.8), ph: V(R() * 6, R() * 6, R() * 6), f: V(0.6 + R(), 0.6 + R(), 0.6 + R()), r: R() * 6 }));
  // sugar molecules: little white hexagon rings
  const sugGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.07, 6);
  sugGeo.rotateX(Math.PI / 2);
  const S = new THREE.InstancedMesh(sugGeo, new THREE.MeshStandardMaterial({ color: 0xff4f9a, roughness: 0.3, emissive: 0xc8206a, emissiveIntensity: 0.35 }), n * n * n);
  g.add(S);
  const sug = [];
  for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) for (let z = 0; z < n; z++) {
    const home = V((x - (n - 1) / 2) * s, (y - (n - 1) / 2) * s, (z - (n - 1) / 2) * s * 0.6);
    sug.push({ home, out: home.length(), to: V((R() - 0.5) * w * 0.9, (R() - 0.5) * h * 0.9, (R() - 0.5) * 0.6), ph: R() * 6 });
  }
  const maxOut = Math.max(...sug.map((q) => q.out));
  sug.forEach((q) => (q.order = 1 - q.out / maxOut + 0.1 * Math.sin(q.ph * 3)));
  // box walls
  const frame = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w + 0.3, h + 0.3, 1.0)), new THREE.LineBasicMaterial({ color: 0x8ab8e8 }));
  g.add(frame);
  const back = add(g, new THREE.PlaneGeometry(w + 0.3, h + 0.3), new THREE.MeshBasicMaterial({ color: 0xdff0ff }), [0, 0, -0.5], [0, 0, 0], [1, 1, 1], false);
  const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), e = new THREE.Euler(), one = V(1, 1, 1), p = V(), d = V();
  const wrap = (v, L) => ((((v + L / 2) % L) + L) % L) - L / 2;
  const set = (t, { speed = 1, dissolve = 0 } = {}) => {
    const T = t * speed;
    water.forEach((m, i) => {
      p.set(wrap(m.b.x + 0.5 * Math.sin(T * m.f.x + m.ph.x) + T * 0.12 * Math.cos(m.r), w), wrap(m.b.y + 0.5 * Math.sin(T * m.f.y + m.ph.y) + T * 0.12 * Math.sin(m.r), h), m.b.z + 0.2 * Math.sin(T * m.f.z + m.ph.z));
      m4.makeTranslation(p.x, p.y, p.z);
      O.setMatrixAt(i, m4);
      e.set(0, 0, T * 2 + m.r);
      for (const sd of [-1, 1]) {
        d.set(sd * 0.09, -0.06, 0).applyEuler(e);
        m4.makeTranslation(p.x + d.x, p.y + d.y, p.z + d.z + 0.02);
        Hm.setMatrixAt(i * 2 + (sd > 0 ? 1 : 0), m4);
      }
    });
    O.instanceMatrix.needsUpdate = true;
    Hm.instanceMatrix.needsUpdate = true;
    sug.forEach((m, i) => {
      const k = ease((dissolve * 1.25 - m.order) / 0.35);
      p.copy(m.home).lerp(m.to, k);
      p.x += 0.06 * k * Math.sin(T * 1.3 + m.ph);
      p.y += 0.06 * k * Math.cos(T * 1.1 + m.ph);
      q4.setFromEuler(e.set(0.3 * k * Math.sin(T + m.ph), 0.3 * k * Math.cos(T + m.ph), m.ph * k));
      m4.compose(p, q4, one);
      S.setMatrixAt(i, m4);
    });
    S.instanceMatrix.needsUpdate = true;
  };
  return { g, set, frame, back };
}

export function buildMolecules() {
  const st = makeStage({ top: 0xeaf6ff, bot: 0xb8dcf8, floor: null });
  st.scene.background = new THREE.Color(0xd8ecfb);
  const box = makeMolBox(rng(108), 3.4, 5.6, 80);
  st.scene.add(box.g);
  // a bump flash where water hits the crystal
  const bumps = Array.from({ length: 6 }, (_, i) => {
    const b = glow(0xffe060, 0.5, 0);
    b.userData.a = (i / 6) * Math.PI * 2 + 0.3;
    st.scene.add(b);
    return b;
  });
  const set = (t, { speed = 1, dissolve = 0, bump = 0 } = {}) => {
    box.set(t, { speed, dissolve });
    bumps.forEach((b, i) => {
      const ph = (t * 1.6 + i * 0.37) % 1;
      const r = 0.5 + 0.25 * dissolve;
      b.position.set(Math.cos(b.userData.a + t * 0.3) * r, Math.sin(b.userData.a + t * 0.3) * r, 0.5);
      b.material.opacity = bump * Math.max(0, 1 - ph * 2.5);
      b.scale.setScalar(0.3 + 0.4 * ph);
    });
  };
  set(0);
  return { ...st, set };
}

export function buildHotCold() {
  const st = makeStage({ top: 0xf4f8ff, bot: 0xdfe8f4, floor: null });
  st.scene.background = new THREE.Color(0xeef2f8);
  const cold = makeMolBox(rng(1081), 1.5, 3.4, 30, 3, 0.24);
  const hot = makeMolBox(rng(1082), 1.5, 3.4, 30, 3, 0.24);
  cold.g.position.x = -0.95;
  hot.g.position.x = 0.95;
  cold.back.material.color.setHex(0xd4ecff);
  hot.back.material.color.setHex(0xffe0d0);
  hot.frame.material.color.setHex(0xff8a5a);
  st.scene.add(cold.g, hot.g);
  // steam wisps above the hot box
  const steam = Array.from({ length: 5 }, (_, i) => {
    const s = glow(0xffffff, 0.5, 0.6);
    s.userData.x = 0.95 + (i - 2) * 0.28;
    st.scene.add(s);
    return s;
  });
  const set = (t, { dc = 0, dh = 0, hotK = 1 } = {}) => {
    cold.set(t, { speed: 0.5, dissolve: dc });
    hot.set(t, { speed: 0.5 + 1.6 * hotK, dissolve: dh });
    steam.forEach((s, i) => {
      const u = (t * 0.5 + i * 0.21) % 1;
      s.position.set(s.userData.x + 0.1 * Math.sin(t * 2 + i), 1.95 + u * 1.0, 0);
      s.material.opacity = 0.7 * hotK * Math.sin(Math.PI * u);
    });
  };
  set(0);
  return { ...st, set };
}

// ------------------------------------------------------------- drying dish
export function buildDish() {
  const st = makeStage({ top: 0xfff4e0, bot: 0xffd8a0, floor: 0xf2e2c8, radius: 6 });
  const R = rng(1083);
  const dish = new THREE.Group();
  st.scene.add(dish);
  add(dish, new THREE.CylinderGeometry(1.5, 1.1, 0.18, 48), std(0x7ac8e8, 0.3), [0, 0.09, 0]);
  add(dish, new THREE.TorusGeometry(1.5, 0.05, 8, 48), std(0x6ab8d8, 0.3), [0, 0.18, 0], [Math.PI / 2, 0, 0], [1, 1, 1], false);
  const water = add(dish, new THREE.CircleGeometry(1.4, 48), new THREE.MeshStandardMaterial({ color: 0x9ad8ff, roughness: 0.05, transparent: true, opacity: 0.7 }), [0, 0.2, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  const crys = Array.from({ length: 22 }, (_, i) => {
    const a = R() * Math.PI * 2, r = Math.sqrt(R()) * 1.15;
    const c = add(dish, new THREE.BoxGeometry(0.16, 0.16, 0.16), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.1, transmission: 0.3, transparent: true, opacity: 0.92, emissive: 0xffffff, emissiveIntensity: 0.15 }), [Math.cos(a) * r, 0.24, Math.sin(a) * r], [R(), R(), R()]);
    c.userData.d = r / 1.15;
    c.userData.s = 0.6 + R() * 0.9;
    return c;
  });
  // a warm lamp glow and little vapour wisps
  const sun = glow(0xffd070, 3.0, 0.8);
  sun.position.set(-1.2, 3.4, -1.5);
  st.scene.add(sun);
  const wisps = Array.from({ length: 6 }, (_, i) => {
    const s = glow(0xffffff, 0.45, 0);
    st.scene.add(s);
    return s;
  });
  const set = (t, { dry = 0 } = {}) => {
    water.scale.setScalar(Math.max(0.001, 1 - 0.85 * dry));
    water.material.opacity = 0.7 * (1 - dry) + 0.05;
    crys.forEach((c) => {
      const k = clamp((dry - (1 - c.userData.d) * 0.5) * 2);
      c.visible = k > 0.01;
      c.scale.setScalar(k * c.userData.s);
    });
    wisps.forEach((s, i) => {
      const u = (t * 0.45 + i / 6) % 1;
      s.position.set(-0.9 + i * 0.36, 0.4 + u * 1.6, 0.2 * Math.sin(i));
      s.material.opacity = 0.6 * (1 - dry) * Math.sin(Math.PI * u) * clamp(dry * 6);
    });
  };
  set(0);
  return { ...st, set, dish };
}
