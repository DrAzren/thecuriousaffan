// Episode 150 sets:
//  - the Episode 052 park on a hot sunny Malaysian day, with a bright sun in
//    the sky and a water bottle for Affan (the tip);
//  - four seasons: four little round islands, each with a tree — spring
//    (pink blossom and flowers), summer (a green tree under a hot sun),
//    autumn (orange leaves falling) and winter (a bare tree, snow on the
//    ground, falling snow and a small snowman);
//  - space: the Sun in the middle of a golden orbit and the Earth (Episode 053
//    map) going round it with its spin axis tilted (always leaning the same
//    way), a dashed upright line to show the tilt, a second Earth on the far
//    side of the orbit, a coloured cap on the half that leans towards the Sun
//    (warm, summer) or away from it (cold, winter), the red equator line with
//    a Malaysia pin, sunbeams on the equator and an orbit trail for one year;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glow, glowTex, makeStars } from '../../shared/props.js';
import { std, makeStage } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { park, A_PK } from '../_lib/b3sets.js';
import { earthTex, lonLat } from '../053-siang-malam/worlds.js';

export { A_PK };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (x) => Math.max(0, Math.min(1, x));

// ------------------------------------------------------------- park
export function buildPark150() {
  const w = park();
  const sun = new THREE.Group();
  sun.position.copy(A_PK).add(V(-8, 34, -110));
  w.scene.add(sun);
  add(sun, new THREE.SphereGeometry(6, 24, 16), new THREE.MeshBasicMaterial({ color: 0xffe066, fog: false }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  sun.add(glow(0xffc83a, 50, 0.95));
  // water bottle in Affan's right hand (tip)
  const bottle = new THREE.Group();
  add(bottle, new THREE.CylinderGeometry(0.11, 0.11, 0.42, 20), std(0x4aa8ff, 0.2, { transparent: true, opacity: 0.85 }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  add(bottle, new THREE.CylinderGeometry(0.07, 0.09, 0.08, 16), std(0x2f6fff, 0.4), [0, 0.25, 0], [0, 0, 0], [1, 1, 1], false);
  add(bottle, new THREE.CylinderGeometry(0.112, 0.112, 0.12, 20), std(0xffffff, 0.5), [0, -0.02, 0], [0, 0, 0], [1, 1, 1], false);
  w.aff.parts.arms.R.hand.add(bottle);
  bottle.position.set(0, -0.15, 0.12);
  bottle.visible = false;
  return { ...w, bottle, sunSky: sun };
}

// ------------------------------------------------------------- four seasons
function makeIsland(top, side = 0x8a6a4a) {
  const g = new THREE.Group();
  add(g, new THREE.CylinderGeometry(1.0, 0.75, 0.35, 40), std(side, 0.9), [0, -0.18, 0]);
  add(g, new THREE.CylinderGeometry(1.02, 1.0, 0.08, 40), std(top, 0.85), [0, 0.02, 0]);
  return g;
}
function makeTree(crown, { bare = false, R } = {}) {
  const g = new THREE.Group();
  const bark = std(0x7a5233, 0.85);
  add(g, new THREE.CylinderGeometry(0.07, 0.11, 0.8, 10), bark, [0, 0.4, 0]);
  if (bare) {
    for (const [a, y, l] of [[0.7, 0.62, 0.45], [-0.8, 0.7, 0.4], [0.2, 0.85, 0.35], [-0.3, 0.55, 0.3]]) {
      const b = add(g, new THREE.CylinderGeometry(0.025, 0.045, l, 8), bark, [Math.sin(a) * l * 0.5, y + Math.cos(a) * l * 0.45, 0], [0, 0, -a]);
      void b;
      add(g, new THREE.SphereGeometry(0.06, 10, 8), std(0xffffff, 0.6), [Math.sin(a) * l * 0.95, y + Math.cos(a) * l * 0.9, 0], [0, 0, 0], [1.4, 0.6, 1.2]);
    }
    return g;
  }
  const cm = std(crown, 0.75, { emissive: crown, emissiveIntensity: 0.08 });
  for (const [x, y, z, r] of [[0, 1.05, 0, 0.42], [-0.3, 0.9, 0.1, 0.3], [0.3, 0.92, 0.05, 0.32], [0.05, 0.85, 0.3, 0.3], [0.1, 1.3, -0.05, 0.28]]) add(g, new THREE.SphereGeometry(r, 18, 14), cm, [x, y, z]);
  return g;
}
export const SEASON_AT = [V(-1.32, 1.45, 0), V(1.32, 1.45, 0), V(-1.32, -1.25, 0), V(1.32, -1.25, 0)];
export const SEASONS = V(0, 0, -60);
export function buildSeasons() {
  const st = makeStage({ top: 0xcfeaff, bot: 0xfff4e0, floor: null });
  const { scene } = st;
  const root = new THREE.Group();
  root.position.copy(SEASONS);
  scene.add(root);
  const R = rng(150);
  const isl = [];
  // spring
  const sp = makeIsland(0x7ad85a);
  sp.add(makeTree(0xffa8cc));
  for (let i = 0; i < 9; i++) {
    const a = R() * Math.PI * 2, r = 0.4 + R() * 0.5;
    add(sp, new THREE.CylinderGeometry(0.01, 0.01, 0.14, 4), std(0x3a9a3a), [Math.cos(a) * r, 0.12, Math.sin(a) * r], [0, 0, 0], [1, 1, 1], false);
    add(sp, new THREE.SphereGeometry(0.06, 10, 8), std([0xff6aa8, 0xffe14a, 0xffffff, 0xb08aff][i % 4], 0.5), [Math.cos(a) * r, 0.2, Math.sin(a) * r], [0, 0, 0], [1, 0.6, 1], false);
  }
  isl.push(sp);
  // summer
  const su = makeIsland(0x5ac84a);
  su.add(makeTree(0x2fa84a));
  const sunG = new THREE.Group();
  sunG.position.set(0.72, 1.55, 0.1);
  su.add(sunG);
  add(sunG, new THREE.SphereGeometry(0.2, 20, 14), new THREE.MeshBasicMaterial({ color: 0xffd23a }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    add(sunG, new THREE.ConeGeometry(0.05, 0.14, 6), new THREE.MeshBasicMaterial({ color: 0xffb02a }), [Math.cos(a) * 0.3, Math.sin(a) * 0.3, 0], [0, 0, a - Math.PI / 2], [1, 1, 1], false);
  }
  sunG.add(glow(0xffd04a, 1.1, 0.8));
  isl.push(su);
  // autumn
  const au = makeIsland(0xc8a050);
  au.add(makeTree(0xff8a2a));
  for (let i = 0; i < 5; i++) add(au, new THREE.SphereGeometry(0.06, 8, 6), std([0xff8a2a, 0xd8502a, 0xffc040][i % 3], 0.8), [(R() - 0.5) * 1.3, 0.08, (R() - 0.5) * 1.0], [0, 0, 0], [1.4, 0.3, 1], false);
  const leaves = Array.from({ length: 7 }, (_, i) => {
    const m = add(au, new THREE.CircleGeometry(0.07, 6), std([0xff8a2a, 0xd8502a, 0xffc040][i % 3], 0.8, { side: THREE.DoubleSide }), [0, 0, 0], [0, 0, 0], [1.3, 0.8, 1], false);
    return { m, x: (R() - 0.5) * 1.2, z: (R() - 0.5) * 0.6, ph: R() };
  });
  isl.push(au);
  // winter
  const wi = makeIsland(0xffffff, 0x9aa8b8);
  wi.add(makeTree(0, { bare: true }));
  const snowM = std(0xffffff, 0.6);
  const man = new THREE.Group();
  man.position.set(0.55, 0.06, 0.35);
  wi.add(man);
  add(man, new THREE.SphereGeometry(0.17, 16, 12), snowM, [0, 0.15, 0]);
  add(man, new THREE.SphereGeometry(0.12, 16, 12), snowM, [0, 0.38, 0]);
  add(man, new THREE.ConeGeometry(0.03, 0.12, 8), std(0xff8a2a, 0.5), [0, 0.38, 0.13], [Math.PI / 2, 0, 0], [1, 1, 1], false);
  for (const s of [-1, 1]) add(man, new THREE.SphereGeometry(0.018, 8, 6), std(0x111111, 0.4), [s * 0.045, 0.42, 0.105], [0, 0, 0], [1, 1, 1], false);
  add(man, new THREE.TorusGeometry(0.1, 0.03, 8, 20), std(0xff4d5e, 0.6), [0, 0.29, 0], [Math.PI / 2, 0, 0], [1, 1, 1], false);
  const flakeM = new THREE.SpriteMaterial({ map: glowTex, color: 0xffffff, transparent: true, opacity: 0.95, depthWrite: false });
  const flakes = Array.from({ length: 16 }, () => {
    const s = new THREE.Sprite(flakeM);
    s.scale.setScalar(0.12);
    wi.add(s);
    return { s, x: (R() - 0.5) * 1.8, z: (R() - 0.5) * 1.0, ph: R() };
  });
  isl.push(wi);
  isl.forEach((g, i) => {
    g.position.copy(SEASON_AT[i]);
    g.rotation.x = 0.42;
    root.add(g);
  });
  // highlight rings behind each island
  const halos = isl.map((g, i) => {
    const h = glow([0xffb0d0, 0xffe27a, 0xffa860, 0xbfe4ff][i], 3.4, 0.0);
    h.position.copy(SEASON_AT[i]).add(V(0, 0.4, -0.8));
    root.add(h);
    return h;
  });
  const set = (t, { k = [1, 1, 1, 1], glowK = [0, 0, 0, 0] } = {}) => {
    isl.forEach((g, i) => {
      g.visible = k[i] > 0.01;
      g.scale.setScalar(Math.max(0.01, k[i]));
      g.rotation.y = 0.25 * Math.sin(t * 0.6 + i);
      halos[i].material.opacity = 0.85 * glowK[i] * (0.85 + 0.15 * Math.sin(t * 5));
      halos[i].visible = glowK[i] > 0.01;
    });
    sunG.rotation.z = t * 0.6;
    leaves.forEach((l) => {
      const u = (t * 0.35 + l.ph) % 1;
      l.m.position.set(l.x + 0.12 * Math.sin(t * 2 + l.ph * 9), 1.2 - 1.1 * u, l.z);
      l.m.rotation.set(t * 2 + l.ph, t * 1.5, 0);
    });
    flakes.forEach((f) => {
      const u = (t * 0.25 + f.ph) % 1;
      f.s.position.set(f.x + 0.05 * Math.sin(t * 2 + f.ph * 9), 1.7 - 1.6 * u, f.z);
    });
  };
  set(0);
  return { scene, sky: st.sky, set, at: (i) => SEASON_AT[i].clone().add(SEASONS) };
}

// ------------------------------------------------------------- space
export const TILT = 0.41;
export const ORBIT_R = 4.2;
const MY = [110, 3];
function makeEarth(r) {
  const root = new THREE.Group();
  const tilt = new THREE.Group();
  tilt.rotation.z = -TILT; // north pole leans towards +x, always
  root.add(tilt);
  const spin = new THREE.Group();
  tilt.add(spin);
  add(spin, new THREE.SphereGeometry(r, 64, 40), new THREE.MeshStandardMaterial({ map: earthTex(), roughness: 0.8 }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  add(tilt, new THREE.SphereGeometry(r * 1.05, 48, 32), new THREE.MeshBasicMaterial({ color: 0x6ab8ff, transparent: true, opacity: 0.15, side: THREE.BackSide, depthWrite: false }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  // axis rod with a north tip
  const axisM = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 1 });
  const axis = new THREE.Group();
  tilt.add(axis);
  add(axis, new THREE.CylinderGeometry(r * 0.035, r * 0.035, r * 3.0, 8), axisM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  add(axis, new THREE.ConeGeometry(r * 0.09, r * 0.22, 12), axisM, [0, r * 1.6, 0], [0, 0, 0], [1, 1, 1], false);
  // the half that leans (north cap)
  const capM = new THREE.MeshBasicMaterial({ color: 0xff8a2a, transparent: true, opacity: 0, depthWrite: false });
  const cap = add(tilt, new THREE.SphereGeometry(r * 1.02, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), capM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  cap.renderOrder = 4;
  // equator line
  const eqM = new THREE.MeshBasicMaterial({ color: 0xff3a3a, transparent: true, opacity: 0 });
  const eq = add(tilt, new THREE.TorusGeometry(r * 1.012, r * 0.025, 8, 128), eqM, [0, 0, 0], [Math.PI / 2, 0, 0], [1, 1, 1], false);
  // Malaysia pin
  const pin = new THREE.Group();
  const p = lonLat(MY[0], MY[1], r);
  pin.position.copy(p);
  pin.quaternion.setFromUnitVectors(V(0, 1, 0), p.clone().normalize());
  spin.add(pin);
  const pinM = std(0xffcf33, 0.4, { emissive: 0xffaa00, emissiveIntensity: 0.5 });
  add(pin, new THREE.CylinderGeometry(r * 0.015, r * 0.015, r * 0.3, 6), std(0x333344, 0.5), [0, r * 0.15, 0], [0, 0, 0], [1, 1, 1], false);
  add(pin, new THREE.SphereGeometry(r * 0.07, 14, 10), pinM, [0, r * 0.32, 0], [0, 0, 0], [1, 1, 1], false);
  const myFace = -Math.atan2(p.x, p.z); // spin.y that turns Malaysia to +z
  return { root, tilt, spin, axis, axisM, cap, capM, eq, eqM, pin, myFace, pinTop: () => pin.localToWorld(V(0, r * 0.4, 0)), north: () => tilt.localToWorld(V(0, r * 0.75, 0)), eqAt: (az) => tilt.localToWorld(V(Math.sin(az) * r * 1.02, 0, Math.cos(az) * r * 1.02)), axisTip: () => tilt.localToWorld(V(0, r * 1.7, 0)) };
}
export function buildSpace150() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x050a20);
  const s1 = makeStars(1400, 300, 150);
  const s2 = makeStars(1400, 300, 250);
  s2.rotation.x = Math.PI;
  scene.add(s1, s2);
  scene.add(new THREE.AmbientLight(0x9aaada, 0.95));
  const light = new THREE.PointLight(0xfff4e0, 3.2, 0, 0);
  scene.add(light);
  // the Sun
  const sun = add(scene, new THREE.SphereGeometry(1.3, 40, 28), new THREE.MeshBasicMaterial({ color: 0xffd04a }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  const corona = glow(0xffb03a, 6.5, 0.9);
  scene.add(corona);
  // orbit ring and the one-year trail
  const ringM = new THREE.MeshBasicMaterial({ color: 0xffd23a, transparent: true, opacity: 0.55, depthWrite: false });
  const ring = add(scene, new THREE.TorusGeometry(ORBIT_R, 0.025, 8, 200), ringM, [0, 0, 0], [Math.PI / 2, 0, 0], [1, 1, 1], false);
  const trailM = new THREE.MeshBasicMaterial({ color: 0xff9a2a, transparent: true, opacity: 0.95, depthWrite: false });
  const trail = add(scene, new THREE.TorusGeometry(ORBIT_R, 0.07, 8, 200, 0.01), trailM, [0, 0, 0], [Math.PI / 2, 0, 0], [1, 1, 1], false);
  // an upright dashed line beside the axis (to show the tilt)
  const dashM = new THREE.MeshBasicMaterial({ color: 0x9adfff, transparent: true, opacity: 0, depthWrite: false });
  const dash = new THREE.Group();
  scene.add(dash);
  for (let i = 0; i < 9; i++) add(dash, new THREE.CylinderGeometry(0.02, 0.02, 0.18, 6), dashM, [0, -1.4 + i * 0.35, 0], [0, 0, 0], [1, 1, 1], false);
  const E = [makeEarth(0.7), makeEarth(0.7)];
  E.forEach((e) => scene.add(e.root));
  // sunbeams (parallel rods) for the equator
  const beamM = new THREE.MeshBasicMaterial({ color: 0xfff0a0, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  const beams = Array.from({ length: 3 }, () => {
    const g = new THREE.CylinderGeometry(0.05, 0.05, 1, 8);
    g.rotateZ(Math.PI / 2);
    g.translate(-0.5, 0, 0);
    const m = new THREE.Mesh(g, beamM);
    scene.add(m);
    return m;
  });
  const orbitPos = (a) => V(Math.cos(a) * ORBIT_R, 0, -Math.sin(a) * ORBIT_R);
  // set(t, { e: [{ a, k, scale, cap, capCol, eq, axis, spin, face }], dash, trail: [a0, a1], beamK })
  const set = (t, { e = [{}, { k: 0 }], dashK = 0, dashOn = 0, trailA = null, beamK = 0, ringK = 1 } = {}) => {
    ringM.opacity = 0.55 * ringK;
    ring.visible = ringK > 0.01;
    E.forEach((earth, i) => {
      const o = { a: Math.PI, k: 1, scale: 1, cap: 0, capCol: 0xff8a2a, eq: 0, axis: 1, spin: t * 0.5, face: null, ...(e[i] || {}) };
      earth.root.visible = o.k > 0.01;
      earth.root.position.copy(orbitPos(o.a));
      earth.root.scale.setScalar(Math.max(0.01, o.k * o.scale));
      earth.spin.rotation.y = o.face !== null ? earth.myFace + o.face : o.spin;
      earth.capM.opacity = 0.62 * o.cap;
      earth.capM.color.setHex(o.capCol);
      earth.cap.visible = o.cap > 0.01;
      earth.eqM.opacity = o.eq;
      earth.eq.visible = o.eq > 0.01;
      earth.axisM.opacity = o.axis;
      earth.axis.visible = o.axis > 0.01;
      earth.root.updateMatrixWorld(true);
    });
    const e0 = E[dashOn];
    dash.position.copy(e0.root.position);
    dash.scale.setScalar(e0.root.scale.x);
    dashM.opacity = dashK;
    dash.visible = dashK > 0.01;
    trail.visible = trailA !== null;
    if (trailA) {
      const [a0, a1] = trailA;
      const arc = Math.max(0.01, a1 - a0);
      trail.geometry.dispose();
      trail.geometry = new THREE.TorusGeometry(ORBIT_R, 0.07, 8, 200, Math.min(Math.PI * 2, arc));
      trail.rotation.set(-Math.PI / 2, 0, a0);
    }
    // beams from the sun side onto the equator of Earth 0
    const ep = E[0].root.position;
    const toSun = ep.clone().multiplyScalar(-1).normalize();
    beams.forEach((b, i) => {
      b.visible = beamK > 0.01;
      const off = (i - 1) * 0.35 * E[0].root.scale.x;
      b.position.copy(ep).addScaledVector(toSun, 0.72 * E[0].root.scale.x).add(V(0, off, 0));
      b.scale.set(2.2, 1, 1);
      b.rotation.y = Math.atan2(-toSun.z, toSun.x) + Math.PI;
    });
    beamM.opacity = 0.75 * beamK;
    corona.scale.setScalar(6.5 * (1 + 0.04 * Math.sin(t * 3)));
    [s1, s2].forEach((s) => (s.material.uniforms.uTime.value = t));
  };
  set(0);
  return { scene, set, E, sun, orbitPos };
}
