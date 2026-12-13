// Episode 125 sets:
//  - the Episode 069 beach with Affan; far out at sea a whale (Episode 072)
//    rises and blows a misty spout; a plastic bottle for the tip;
//  - under the sea (Episode 072 ocean): the whale goes see-through to show
//    two pink lungs that fill and empty, and the pink airway running from the
//    lungs up to the blowhole on top of its head;
//  - the open sea in metres: the whale at the surface, a raised blowhole with
//    two slits that open, a misty spout of warm breath and spray that shoots
//    up to 9 m, white foam where the whale breaks the water, and a little
//    island with a 3-storey building (9 m) for size;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glow, makeSky } from '../../shared/props.js';
import { std, canvasTex } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { buildBeach, A_BEACH, SHORE_Z } from '../069-ombak-laut/worlds.js';
import { makeWhale, buildOcean } from '../072-haiwan-terbesar-terkecil/worlds.js';

export { A_BEACH, SHORE_Z };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (x) => Math.max(0, Math.min(1, x));
// top of the whale's head at the blowhole (whale local units, head at +x)
export const BLOW = V(10.6, 1.35, 0);

const puffTex = canvasTex(128, 128, (g, w) => {
  const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
  r.addColorStop(0, 'rgba(255,255,255,1)');
  r.addColorStop(0.4, 'rgba(246,250,255,0.9)');
  r.addColorStop(0.75, 'rgba(205,222,240,0.45)');
  r.addColorStop(1, 'rgba(190,210,235,0)');
  g.fillStyle = r;
  g.fillRect(0, 0, w, w);
});

// a misty spout: soft white puffs rising in a column and spreading at the top,
// plus spray drops flung up that fall back. Units: metres (scale the group).
export function makeSpout(parent, n = 70, seed = 125) {
  const g = new THREE.Group();
  parent.add(g);
  const R = rng(seed);
  const puffs = Array.from({ length: n }, (_, i) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: 0xf2faff, transparent: true, opacity: 0, depthWrite: false }));
    s.userData = { ph: i / n, a: R() * Math.PI * 2, r: 0.4 + R() * 0.6, sz: 0.7 + R() * 0.6 };
    s.renderOrder = 10;
    g.add(s);
    return s;
  });
  const dropM = new THREE.MeshBasicMaterial({ color: 0xbfe8ff, transparent: true, opacity: 0.9, depthWrite: false });
  const drops = Array.from({ length: 30 }, () => {
    const m = add(g, new THREE.SphereGeometry(0.09, 8, 6), dropM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.userData = { ph: R(), a: R() * Math.PI * 2, v: 0.6 + R() * 0.5 };
    return m;
  });
  // k 0..1 strength (fades in/out), h height in metres, burst 0..1 extra spray
  const set = (t, { k = 0, h = 8, burst = 0 } = {}) => {
    g.visible = k > 0.005;
    puffs.forEach((s) => {
      const u = s.userData;
      const v = (t * 0.9 + u.ph) % 1;
      const y = h * (1 - (1 - v) * (1 - v)) * 1.02;
      const spread = h * 0.13 * Math.pow(v, 1.6) * u.r + 0.12;
      s.position.set(Math.cos(u.a + t * 0.3) * spread, y, Math.sin(u.a + t * 0.3) * spread);
      const sz = (0.5 + 2.2 * v) * u.sz * (h / 9);
      s.scale.set(sz, sz, 1);
      s.material.opacity = k * 0.95 * Math.min(1, v * 8) * Math.pow(1 - v, 0.5);
    });
    drops.forEach((m) => {
      const u = m.userData;
      const v = (t * 0.8 + u.ph) % 1;
      const up = h * 1.1 * u.v;
      m.position.set(Math.cos(u.a) * v * h * 0.25, up * 4 * v * (1 - v) * 1.0, Math.sin(u.a) * v * h * 0.25);
      m.visible = burst > 0.05 && k > 0.05;
      m.scale.setScalar(h / 9);
    });
  };
  set(0);
  return { g, set };
}

// a bigger raised blowhole with two slits that open and close
function addBlowhole(whale) {
  const g = new THREE.Group();
  g.position.copy(BLOW);
  whale.add(g);
  const skin = std(0x4d6f96, 0.45, { emissive: 0x0a1a30, emissiveIntensity: 0.25 });
  add(g, new THREE.SphereGeometry(0.75, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), skin, [0, -0.12, 0], [0, 0, 0], [1.3, 0.42, 1.0], false);
  const slitM = std(0x0e1622, 0.6);
  const slits = [-1, 1].map((s) => add(g, new THREE.SphereGeometry(0.2, 14, 10), slitM, [-0.05, 0.17, s * 0.2], [0, s * 0.35, 0], [1.6, 0.25, 0.35], false));
  const open = (k) => slits.forEach((m) => m.scale.set(1.6, 0.25 + 0.15 * k, 0.3 + 0.5 * k));
  open(0);
  return { g, open };
}

// lungs and airway inside the whale (for the see-through view)
function addLungs(whale) {
  const g = new THREE.Group();
  whale.add(g);
  const lungM = std(0xff8fb0, 0.45, { emissive: 0xd0306a, emissiveIntensity: 0.35 });
  const lungs = [-1, 1].map((s) => {
    const geo = new THREE.SphereGeometry(1, 40, 28);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const r = 1 + 0.04 * Math.sin(x * 9 + y * 7) * Math.sin(z * 8);
      p.setXYZ(i, x * r, y * r, z * r);
    }
    geo.computeVertexNormals();
    return add(g, geo, lungM, [5.6, 0.1, s * 0.85], [0, 0, 0.12], [2.5, 1.05, 0.75], false);
  });
  const airM = std(0xffc0d0, 0.4, { emissive: 0xc04070, emissiveIntensity: 0.3 });
  const air = new THREE.CatmullRomCurve3([V(7.6, 0.55, 0), V(9.0, 0.9, 0), V(10.2, 1.15, 0), V(10.6, 1.3, 0)]);
  add(g, new THREE.TubeGeometry(air, 30, 0.16, 10), airM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  for (const s of [-1, 1]) add(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(7.6, 0.55, 0), V(7.3, 0.4, s * 0.45), V(6.9, 0.3, s * 0.8)]), 12, 0.12, 8), airM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  g.visible = false;
  const breathe = (k) => lungs.forEach((m) => m.scale.set(2.5 + 0.25 * k, 1.05 + 0.18 * k, 0.75 + 0.15 * k));
  return { g, breathe, at: () => V(5.6, 0.4, 0.9) };
}

// make the whale see-through: skin and fins fade, lungs show
function xrayKit(whale, lungs) {
  const mats = [];
  whale.traverse((o) => {
    if (!o.isMesh || mats.find((m) => m.m === o.material)) return;
    if (lungs.g.getObjectById(o.id)) return;
    mats.push({ m: o.material, o0: o.material.opacity ?? 1 });
  });
  return (k) => {
    mats.forEach(({ m }) => {
      if (m.transparent !== k > 0.001) m.needsUpdate = true;
      m.transparent = k > 0.001;
      m.opacity = 1 - 0.5 * k;
      m.depthWrite = k < 0.001;
    });
    lungs.g.visible = k > 0.001;
  };
}

// ------------------------------------------------------------- beach
export function buildBeach125() {
  const w = buildBeach();
  w.mama.root.visible = false;
  // whale far out at sea
  const whale = makeWhale();
  whale.scale.setScalar(0.6);
  whale.rotation.y = 0.35;
  w.scene.add(whale);
  const bh = addBlowhole(whale);
  const spout = makeSpout(whale, 60, 1251);
  spout.g.position.copy(BLOW).add(V(0, 0.2, 0));
  const foam = add(w.scene, new THREE.CircleGeometry(1, 40), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7, depthWrite: false }), [0, 0.3, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  // plastic bottle (for the tip), held in Affan's right hand
  const bottle = new THREE.Group();
  w.aff.parts.arms.R.hand.add(bottle);
  bottle.position.set(0, -0.05, 0.1);
  bottle.scale.setScalar(1.6);
  add(bottle, new THREE.CylinderGeometry(0.11, 0.11, 0.42, 20), new THREE.MeshPhysicalMaterial({ color: 0x9fdcff, roughness: 0.1, transparent: true, opacity: 0.75, clearcoat: 1 }), [0, 0.05, 0], [0, 0, 0], [1, 1, 1], false);
  add(bottle, new THREE.CylinderGeometry(0.05, 0.1, 0.12, 16), new THREE.MeshPhysicalMaterial({ color: 0x9fdcff, roughness: 0.1, transparent: true, opacity: 0.75 }), [0, 0.32, 0], [0, 0, 0], [1, 1, 1], false);
  add(bottle, new THREE.CylinderGeometry(0.055, 0.055, 0.06, 16), std(0x2f7bff, 0.4), [0, 0.41, 0], [0, 0, 0], [1, 1, 1], false);
  add(bottle, new THREE.CylinderGeometry(0.112, 0.112, 0.12, 20, 1, true), std(0xff4d5e, 0.5), [0, 0.0, 0], [0, 0, 0], [1, 1, 1], false);
  bottle.visible = false;
  const WH = V(-5, 0, -34);
  // rise 0..1 surfaces, blow 0..1 spout strength
  const set = (t, { rise = 1, blow = 0, h = 9, bottleK = 0 } = {}) => {
    w.aff.parts.torso.scale.set(1, 1, 1);
    w.sea.userData.update(t);
    w.setFoam(t);
    whale.position.set(WH.x, -0.5 - 3 * (1 - rise) + 0.1 * Math.sin(t * 0.8), WH.z);
    whale.userData.swim(t);
    bh.open(blow);
    spout.set(t, { k: blow, h: h / 0.6, burst: blow });
    whale.updateMatrixWorld(true);
    const bp = whale.localToWorld(BLOW.clone());
    const mid = whale.localToWorld(V(2, 0, 0));
    foam.position.set(mid.x, 0.3, mid.z);
    foam.rotation.z = 0.35;
    foam.scale.set(9.5 + 0.3 * Math.sin(t * 2), 2.0, 1);
    foam.visible = rise > 0.5;
    bottle.visible = bottleK > 0;
  };
  set(0);
  return { ...w, whale, set, blowAt: () => whale.localToWorld(BLOW.clone()), bottle };
}

// ------------------------------------------------------------- under the sea
export function buildUnder125() {
  const o = buildOcean();
  o.buses.forEach((b) => (b.visible = false));
  o.dino.visible = false;
  const whale = o.whale;
  const lungs = addLungs(whale);
  addBlowhole(whale);
  const xray = xrayKit(whale, lungs);
  whale.position.set(0, -2, 0);
  whale.rotation.set(0, 0, 0.3);
  const set = (t, { xr = 0, breath = 0 } = {}) => {
    o.update(t);
    whale.position.y = -2 + 0.3 * Math.sin(t * 0.7);
    xray(xr);
    lungs.breathe(breath);
    whale.updateMatrixWorld(true);
  };
  set(0);
  return { scene: o.scene, sky: o.sky, whale, set, lungAt: () => whale.localToWorld(lungs.at()), blowAt: () => whale.localToWorld(BLOW.clone()) };
}

// ------------------------------------------------------------- open sea (metres)
function makeBuilding() {
  const g = new THREE.Group();
  const cols = [0xffd166, 0xff9a7a, 0x8fd0ff];
  for (let f = 0; f < 3; f++) {
    add(g, new THREE.BoxGeometry(6, 3, 5), std(cols[f], 0.7), [0, 1.5 + f * 3, 0]);
    add(g, new THREE.BoxGeometry(6.3, 0.18, 5.3), std(0xffffff, 0.6), [0, 3 + f * 3, 0]);
    for (const x of [-1.8, 0, 1.8]) add(g, new THREE.PlaneGeometry(1.1, 1.3), std(0x3a6aa8, 0.3, { emissive: 0x1a3a6a, emissiveIntensity: 0.3 }), [x, 1.6 + f * 3, 2.51], [0, 0, 0], [1, 1, 1], false);
  }
  add(g, new THREE.PlaneGeometry(1.2, 2.0), std(0x7a4e33, 0.7), [0, 1.0, 2.52], [0, 0, 0], [1, 1, 1], false);
  return g;
}
export const ISLAND = V(18, 0, -6);
export function buildSea125() {
  const scene = new THREE.Scene();
  const sky = makeSky({ top: 0x3d86e0, mid: 0x7db8f4, horizon: 0xdff0ff, bottom: 0x8ac8f0, radius: 900 });
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x4a8ac0, 1.3));
  const sun = new THREE.DirectionalLight(0xfff2dc, 2.2);
  sun.position.set(-20, 40, 30);
  scene.add(sun);
  const sunDisc = glow(0xfff6c0, 120, 0.8);
  sunDisc.position.set(-200, 260, -700);
  scene.add(sunDisc);
  // water
  const seaGeo = new THREE.PlaneGeometry(1600, 1600, 160, 160);
  seaGeo.rotateX(-Math.PI / 2);
  const seaM = std(0x2a9ad8, 0.25, { emissive: 0x0a3a6a, emissiveIntensity: 0.3, metalness: 0.1, transparent: true, opacity: 0.78, depthWrite: false });
  const sea = add(scene, seaGeo, seaM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  sea.renderOrder = 2;
  const base = seaGeo.attributes.position.array.slice();
  // whale
  const whale = makeWhale();
  scene.add(whale);
  const bh = addBlowhole(whale);
  const spout = makeSpout(whale, 80, 1252);
  spout.g.position.copy(BLOW).add(V(0, 0.15, 0));
  // foam ring where the whale breaks the surface
  const foamM = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.75, depthWrite: false });
  const foam = add(scene, new THREE.RingGeometry(0.75, 1.0, 48), foamM, [0, 0.12, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  foam.renderOrder = 3;
  // the island with a 3-storey building
  const isl = new THREE.Group();
  isl.position.copy(ISLAND);
  scene.add(isl);
  add(isl, new THREE.CylinderGeometry(6.5, 7.5, 1.2, 40), std(0xf0d9a0, 0.9), [0, -0.3, 0]);
  const bld = makeBuilding();
  bld.position.set(0, 0.3, 0);
  bld.rotation.y = -0.35;
  isl.add(bld);
  const leaf = std(0x3a9a4a, 0.7, { side: THREE.DoubleSide });
  for (const [x, z] of [[-4.2, 2.5], [4.4, 1.8]]) {
    add(isl, new THREE.CylinderGeometry(0.2, 0.28, 5, 8), std(0x9a7a4a, 0.8), [x, 2.6, z], [0, 0, 0.12]);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      add(isl, new THREE.SphereGeometry(1, 10, 6), leaf, [x + 0.3 + Math.cos(a) * 1.3, 5.1, z + Math.sin(a) * 1.3], [0, -a, -0.5], [1.6, 0.08, 0.38]);
    }
  }
  isl.visible = false;
  // y: whale centre height; blow, h, open; isle 0/1
  const set = (t, { y = -1.6, blow = 0, h = 8, open = 0, isle = 0, roll = 0 } = {}) => {
    const p = seaGeo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = base[i * 3], z = base[i * 3 + 2];
      p.setY(i, 0.12 * Math.sin(x * 0.18 + t * 1.3) + 0.1 * Math.sin(z * 0.23 - t * 1.1));
    }
    p.needsUpdate = true;
    seaGeo.computeVertexNormals();
    whale.position.set(0, y + 0.08 * Math.sin(t * 0.9), 0);
    whale.rotation.set(roll, 0, 0.03 * Math.sin(t * 0.5));
    whale.userData.swim(t);
    bh.open(open);
    spout.set(t, { k: blow, h, burst: blow });
    whale.updateMatrixWorld(true);
    const near = clamp((y + 2.6) / 1.0);
    foam.visible = near > 0.01;
    foamM.opacity = 0.75 * near;
    foam.scale.set(15 + 0.4 * Math.sin(t * 2), 3.4 + 0.2 * Math.sin(t * 2.6), 1);
    foam.position.set(0.5, 0.14, 0);
    isl.visible = isle > 0;
  };
  set(0);
  return { scene, sky, whale, set, blowAt: () => whale.localToWorld(BLOW.clone()), top: () => ISLAND.clone().add(V(0, 9.3, 0)) };
}
