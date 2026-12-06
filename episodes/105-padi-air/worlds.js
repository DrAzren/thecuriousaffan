// Episode 105 sets:
//  - the kampung paddy field: flooded plots between earth bunds, rows of rice
//    clumps, green hills, coconut palms and a wooden house, Affan on a bund;
//    weeds that wilt and sink when the plot is flooded;
//  - the rice cutaway: water over mud, one big rice plant with a see-through
//    stem; air dots travel down its air channels to the roots, fertiliser
//    pellets dissolve and drift to the roots;
//  - the grain stage: a golden rice grain whose husk opens to show the white
//    grain, and a bowl of rice;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glow, makeHouse } from '../../shared/props.js';
import { std, gradientSky, makeStage } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { makeAffan } from '../../shared/affan.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const A_SW = V(0.6, 0.35, 3.0);
export const WATER_Y = 0.12;

// a rice clump: thin leaves fanning out, optional golden ears
export function makeRice(R, { ears = 0, h = 1.2, green = 0x5ab83a } = {}) {
  const g = new THREE.Group();
  const leaf = std(green, 0.6, { side: THREE.DoubleSide });
  const n = 9;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + R() * 0.4;
    const tilt = 0.15 + R() * 0.35;
    const l = new THREE.Group();
    l.rotation.set(Math.sin(a) * tilt, 0, Math.cos(a) * tilt);
    g.add(l);
    add(l, new THREE.ConeGeometry(0.035, h * (0.8 + R() * 0.4), 4), leaf, [0, h * 0.5, 0], [0, 0, 0], [1, 1, 0.3], false);
  }
  if (ears) {
    const grainM = std(0xe8c050, 0.6);
    for (let k = 0; k < 3; k++) {
      const e = new THREE.Group();
      e.position.set((R() - 0.5) * 0.1, h * 0.95, (R() - 0.5) * 0.1);
      e.rotation.z = 0.9 + R() * 0.4;
      e.rotation.y = R() * 6;
      g.add(e);
      for (let j = 0; j < 7; j++) add(e, new THREE.SphereGeometry(0.035, 6, 4), grainM, [0, 0.06 * j, 0], [0, 0, 0], [0.7, 1.4, 0.7], false);
    }
  }
  return g;
}

function makePalm(R) {
  const g = new THREE.Group();
  const trunk = std(0x8a6a48, 0.9);
  for (let i = 0; i < 8; i++) add(g, new THREE.CylinderGeometry(0.16, 0.19, 0.8, 8), trunk, [Math.sin(i * 0.2) * 0.3, 0.4 + i * 0.78, 0], [0, 0, -0.06]);
  const lm = std(0x3f9a3a, 0.7, { side: THREE.DoubleSide });
  for (let k = 0; k < 7; k++) {
    const p = new THREE.Group();
    p.position.set(0.6, 6.3, 0);
    p.rotation.y = (k / 7) * Math.PI * 2;
    g.add(p);
    add(p, new THREE.PlaneGeometry(2.6, 0.45), lm, [1.2, -0.25, 0], [Math.PI / 2, 0, -0.35], [1, 1, 1], false);
  }
  return g;
}

export function buildSawah() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x6ab4f0, 0xfff4e0, -0.2, 0.6, 300);
  scene.add(sky);
  scene.fog = new THREE.Fog(0xe0f0ff, 30, 110);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x5a7a4a, 1.3));
  const sun = new THREE.DirectionalLight(0xfff0d8, 2.2);
  sun.position.set(6, 14, 9);
  scene.add(sun);
  const R = rng(105);
  add(scene, new THREE.PlaneGeometry(300, 300), std(0x6a5a3a, 0.95), [0, -0.05, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  const water = add(scene, new THREE.PlaneGeometry(80, 60), std(0x7ab8c8, 0.08, { metalness: 0.35, transparent: true, opacity: 0.9 }), [0, WATER_Y, -20], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  // bunds (batas)
  const bundM = std(0x8a7048, 0.9);
  add(scene, new THREE.BoxGeometry(80, 0.35, 1.2), bundM, [0, 0.17, A_SW.z]);
  for (const x of [-12, -4, 4, 12]) add(scene, new THREE.BoxGeometry(0.8, 0.3, 40), bundM, [x, 0.15, -17]);
  add(scene, new THREE.BoxGeometry(80, 0.3, 0.8), bundM, [0, 0.15, -9]);
  // rice rows: one merged clump geometry, instanced
  const clumpGeo = (h) => {
    const parts = [];
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      const tilt = 0.2 + 0.25 * ((i * 7) % 3) / 2;
      const gg = new THREE.ConeGeometry(0.035, h * (0.85 + 0.1 * (i % 3)), 4);
      gg.scale(1, 1, 0.3);
      gg.translate(0, h * 0.5, 0);
      gg.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(Math.sin(a) * tilt, a, Math.cos(a) * tilt)));
      parts.push(gg);
    }
    return mergeGeometries(parts);
  };
  const earGeo = (() => {
    const parts = [];
    for (let k = 0; k < 3; k++) for (let j = 0; j < 6; j++) {
      const gg = new THREE.SphereGeometry(0.035, 6, 4);
      gg.scale(0.7, 1.4, 0.7);
      gg.translate(0, 0.06 * j, 0);
      gg.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0, k * 2.1, 1.0)));
      gg.translate(0, 1.0, 0);
      parts.push(gg);
    }
    return mergeGeometries(parts);
  })();
  const spots = [];
  for (let z = 1.6; z > -22; z -= 0.75) for (let x = -16; x < 16; x += 0.7) {
    if ([-12, -4, 4, 12].some((b) => Math.abs(x - b) < 0.5) || Math.abs(z + 9) < 0.5) continue;
    spots.push([x + (R() - 0.5) * 0.1, z, R()]);
  }
  const young = spots.filter((p) => p[1] > -9), ripe = spots.filter((p) => p[1] <= -9);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion();
  const inst = (geo, mat, list) => {
    const im = new THREE.InstancedMesh(geo, mat, list.length);
    list.forEach(([x, z, r], i) => {
      q.setFromEuler(new THREE.Euler(0, r * 6, 0));
      m4.compose(V(x, WATER_Y - 0.05, z), q, V(1, 0.9 + r * 0.25, 1));
      im.setMatrixAt(i, m4);
    });
    scene.add(im);
    return im;
  };
  const rice = inst(clumpGeo(1.0), std(0x5ab83a, 0.6, { side: THREE.DoubleSide }), young);
  inst(clumpGeo(1.05), std(0x9ac040, 0.6, { side: THREE.DoubleSide }), ripe);
  inst(earGeo, std(0xe8c050, 0.6), ripe);
  // hills, palms and a house
  for (let i = 0; i < 6; i++) add(scene, new THREE.SphereGeometry(10 + R() * 8, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), std(0x4a8a4a, 0.9), [-40 + i * 16, -2, -60 - R() * 10], [0, 0, 0], [1.4, 0.6, 1], false);
  for (const [x, z] of [[-9, 5.5], [10, 6.5], [15, -28], [-17, -27]]) {
    const p = makePalm(R);
    p.position.set(x, 0, z);
    scene.add(p);
  }
  const house = makeHouse(R, { scale: 1.3 });
  house.position.set(-7, 0, 8.5);
  house.rotation.y = 0.5;
  scene.add(house);
  // weeds in the front plot
  const weeds = [];
  const weedM = std(0x7ab83a, 0.6, { side: THREE.DoubleSide });
  const weedC = new THREE.Color(0x7ab83a), brownC = new THREE.Color(0x8a6a3a);
  for (let i = 0; i < 9; i++) {
    const w = new THREE.Group();
    w.position.set(-2.0 + R() * 2.6, WATER_Y, 0.1 + R() * 1.5);
    for (let k = 0; k < 5; k++) {
      const p = new THREE.Group();
      p.rotation.y = (k / 5) * Math.PI * 2 + R();
      w.add(p);
      add(p, new THREE.CircleGeometry(0.13, 16), weedM, [0.15, 0.06, 0], [-Math.PI / 2 + 0.5, 0, 0], [1.4, 1, 1], false);
    }
    add(w, new THREE.CylinderGeometry(0.015, 0.015, 0.35, 5), weedM, [0, 0.17, 0]);
    add(w, new THREE.SphereGeometry(0.05, 8, 6), std(0xffe040, 0.5), [0, 0.36, 0]);
    scene.add(w);
    weeds.push(w);
  }
  // k: weeds 0..1 grown, flood 0..1 (wilt and sink)
  const setWeeds = (t, show, flood = 0) => weeds.forEach((w, i) => {
    w.visible = show > 0.01;
    w.scale.setScalar(Math.max(0.01, 1.15 * show * (1 - 0.5 * flood)));
    w.position.y = WATER_Y - 0.12 * flood;
    w.rotation.z = 0.5 * flood * (i % 2 ? 1 : -1);
    weedM.color.copy(weedC).lerp(brownC, flood);
  });
  setWeeds(0, 0);
  const aff = makeAffan();
  scene.add(aff.root);
  return { scene, sky, aff, water, rice, setWeeds };
}

export function buildCut() {
  const st = makeStage({ top: 0xdff4ff, bot: 0xa8d8f0, floor: null });
  st.scene.background = new THREE.Color(0xcfeaf8);
  // mud and water blocks
  add(st.scene, new THREE.BoxGeometry(6, 2.6, 1.2), std(0x6a4a2a, 0.95), [0, -1.3, -0.3]);
  const water = add(st.scene, new THREE.BoxGeometry(6, 1.4, 1.2), new THREE.MeshPhysicalMaterial({ color: 0x6ab8e0, roughness: 0.1, transparent: true, opacity: 0.35, depthWrite: false }), [0, 0.7, -0.3], [0, 0, 0], [1, 1, 1], false);
  water.renderOrder = 7;
  const R = rng(1050);
  // the plant: a see-through stem with air channels, leaves above water, roots in mud
  const stemM = new THREE.MeshPhysicalMaterial({ color: 0x8ad870, roughness: 0.3, transparent: true, opacity: 0.45, depthWrite: false, side: THREE.DoubleSide });
  const stem = add(st.scene, new THREE.CylinderGeometry(0.22, 0.26, 3.4, 24, 1, true), stemM, [0, 1.3, 0.35], [0, 0, 0], [1, 1, 1], false);
  stem.renderOrder = 8;
  const chanM = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, depthWrite: false });
  for (const x of [-0.09, 0.09]) add(st.scene, new THREE.CylinderGeometry(0.05, 0.05, 3.3, 10), chanM, [x, 1.3, 0.35], [0, 0, 0], [1, 1, 1], false).renderOrder = 9;
  const leafM = std(0x5ab83a, 0.6, { side: THREE.DoubleSide });
  for (let i = 0; i < 7; i++) add(st.scene, new THREE.ConeGeometry(0.09, 2.6, 4), leafM, [0, 3.6, 0.35], [0, (i / 7) * 3, (i - 3) * 0.16], [1, 1, 0.3]);
  const rootM = std(0xf4ead0, 0.7);
  const roots = [];
  for (let i = 0; i < 9; i++) {
    const a = -1.2 + (i / 8) * 2.4;
    const r = add(st.scene, new THREE.CylinderGeometry(0.025, 0.012, 1.4 + R() * 0.6, 6), rootM, [Math.sin(a) * 0.5, -0.7, 0.4], [0, 0, a * 0.7], [1, 1, 1], false);
    roots.push(r);
  }
  // air dots down the channels; nutrient dots to the roots; pellets
  const airM = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const air = Array.from({ length: 16 }, () => add(st.scene, new THREE.SphereGeometry(0.045, 8, 6), airM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false));
  const nutM = new THREE.MeshBasicMaterial({ color: 0x3fdc6a });
  const nut = Array.from({ length: 20 }, () => add(st.scene, new THREE.SphereGeometry(0.05, 8, 6), nutM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false));
  const pellets = Array.from({ length: 6 }, (_, i) => add(st.scene, new THREE.SphereGeometry(0.09, 10, 8), std(0xffffff, 0.4), [-2.2 + i * 0.35 + (i > 2 ? 2.6 : 0), 0, 0.4], [0, 0, 0], [1, 1, 1], false));
  const glowR = glow(0xffffa0, 2.6, 0.0);
  glowR.position.set(0, -0.9, 0.5);
  st.scene.add(glowR);
  const set = (t, { airK = 0, feed = 0, rootGlow = 0 } = {}) => {
    air.forEach((d, i) => {
      d.visible = airK > 0;
      const u = (t * 0.5 + i / air.length) % 1;
      const y = 2.9 - u * 3.6;
      const x = (i % 2 ? 0.09 : -0.09);
      if (y < -0.3) d.position.set(Math.sin(i * 1.7) * 0.5 * ((-0.3 - y) / 0.7), y, 0.45);
      else d.position.set(x, y, 0.4);
    });
    pellets.forEach((p, i) => {
      p.visible = feed > 0 && feed < 0.6;
      p.position.y = 1.6 - 1.4 * Math.min(1, feed * 2.2);
      p.scale.setScalar(Math.max(0.01, 1 - Math.max(0, feed - 0.35) * 4));
    });
    nut.forEach((d, i) => {
      d.visible = feed > 0.35;
      const u = (t * 0.4 + i / nut.length) % 1;
      const sx = -2.2 + (i % 6) * 0.35 + ((i % 6) > 2 ? 2.6 : 0);
      d.position.set(sx * (1 - u), 0.2 - u * 1.2, 0.45);
    });
    glowR.material.opacity = 0.6 * rootGlow;
  };
  set(0);
  return { ...st, set };
}

export function buildGrain() {
  const st = makeStage({ top: 0xfff4e0, bot: 0xf0c890, floor: null });
  st.scene.background = new THREE.Color(0xfbe8c8);
  const g = new THREE.Group();
  st.scene.add(g);
  const huskM = std(0xd8a840, 0.6, { side: THREE.DoubleSide });
  const husk = [-1, 1].map((s) => {
    const p = new THREE.Group();
    g.add(p);
    add(p, new THREE.SphereGeometry(0.5, 28, 16, 0, Math.PI), huskM, [0, 0, 0], [Math.PI / 2, s > 0 ? 0 : Math.PI, 0], [0.62, 1.6, 0.62]);
    for (let i = 0; i < 4; i++) add(p, new THREE.TorusGeometry(0.3, 0.008, 4, 20, Math.PI), std(0xb88a30, 0.6), [0, -0.5 + i * 0.3, 0], [Math.PI / 2, s > 0 ? 0 : Math.PI, 0], [1.0, 1, 1], false);
    return { p, s };
  });
  const rice = add(g, new THREE.SphereGeometry(0.42, 24, 16), std(0xfaf8f0, 0.35), [0, 0, 0], [0, 0, 0], [0.62, 1.55, 0.55]);
  // bowl of rice
  const bowl = new THREE.Group();
  bowl.position.set(0, -2.4, 0);
  st.scene.add(bowl);
  add(bowl, new THREE.SphereGeometry(1.2, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), std(0x3a8ad8, 0.35, { side: THREE.DoubleSide }), [0, 0.8, 0]);
  const R = rng(1051);
  for (let i = 0; i < 90; i++) {
    const a = R() * Math.PI * 2, r = Math.sqrt(R()) * 1.05;
    add(bowl, new THREE.SphereGeometry(0.06, 8, 6), std(0xffffff, 0.4), [Math.cos(a) * r, 0.78 + 0.35 * (1 - r) + R() * 0.06, Math.sin(a) * r], [R(), R(), R()], [0.7, 1.6, 0.7], false);
  }
  const set = (t, { open = 0, bowlK = 0 } = {}) => {
    husk.forEach(({ p, s }) => {
      p.position.x = s * 0.9 * open;
      p.rotation.z = s * 0.5 * open;
    });
    g.rotation.y = 0.3 * Math.sin(t * 0.8);
    bowl.visible = bowlK > 0.01;
    bowl.scale.setScalar(Math.max(0.01, bowlK));
  };
  set(0);
  return { ...st, set, grain: g, rice };
}
