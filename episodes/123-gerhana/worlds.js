// Episode 123 sets:
//  - the Episode 088 park with the sun in the sky (and the Episode 053
//    day-to-night sky); a dark Moon disk can slide across the sun until only
//    a glowing ring (corona) is left, and the park goes dark for a moment
//    (stars, lamp posts on); a pair of eclipse glasses for Affan;
//  - space: the Sun, the Earth (Episode 053 map) on its orbit and the Moon on
//    its little orbit round the Earth; the three can line up, with the Moon's
//    shadow falling on the Earth as a dark cone and a dark spot;
//  - the size schematic: the Earth at the bottom, a small Moon close by and a
//    big Sun far away, with sight lines (not to scale);
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glow, makeStars, makeMoon } from '../../shared/props.js';
import { std } from '../../shared/epkit.js';
import { buildPark, A_PK, SUN_SKY } from '../088-jarak-matahari/worlds.js';
import { earthTex } from '../053-siang-malam/worlds.js';

export { A_PK, SUN_SKY };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// ------------------------------------------------------------- eclipse glasses
function makeEclipseGlasses() {
  const g = new THREE.Group();
  const card = std(0xffd23a, 0.7);
  const lens = new THREE.MeshStandardMaterial({ color: 0x0a0a12, roughness: 0.15, metalness: 0.4 });
  const frame = new THREE.Shape();
  frame.moveTo(-0.72, -0.2);
  frame.lineTo(0.72, -0.2);
  frame.lineTo(0.72, 0.24);
  frame.lineTo(-0.72, 0.24);
  frame.closePath();
  for (const s of [-1, 1]) {
    const h = new THREE.Path();
    h.absellipse(s * 0.3, 0.02, 0.2, 0.15, 0, Math.PI * 2, true);
    frame.holes.push(h);
  }
  add(g, new THREE.ExtrudeGeometry(frame, { depth: 0.04, bevelEnabled: false }), card, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  for (const s of [-1, 1]) {
    add(g, new THREE.CircleGeometry(1, 24), lens, [s * 0.3, 0.02, 0.025], [0, 0, 0], [0.2, 0.15, 1], false);
    add(g, new THREE.BoxGeometry(0.04, 0.06, 0.85), card, [s * 0.7, 0.12, -0.42], [0, s * -0.25, 0], [1, 1, 1], false);
  }
  return g;
}

// ------------------------------------------------------------- park
export function buildPark123() {
  const w = buildPark();
  const s = w.scene;
  const sun = w.sunSky;
  const toA = A_PK.clone().add(V(0, 3, 0)).sub(SUN_SKY).normalize();
  const side = new THREE.Vector3().crossVectors(toA, V(0, 1, 0)).normalize();
  // the moon disk, just in front of the sun
  const moon = add(s, new THREE.SphereGeometry(2.14, 40, 24), new THREE.MeshBasicMaterial({ color: 0x15182a, fog: false }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  // corona: a bright ring and a soft glow round the covered sun
  const ring = add(s, new THREE.RingGeometry(2.1, 2.55, 64), new THREE.MeshBasicMaterial({ color: 0xfff6d8, transparent: true, opacity: 0, fog: false, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }), SUN_SKY.toArray(), [0, 0, 0], [1, 1, 1], false);
  ring.lookAt(A_PK.clone().add(V(0, 3, 0)));
  const corona = glow(0xffe8b0, 12, 0);
  corona.position.copy(SUN_SKY).addScaledVector(toA, -0.5);
  s.add(corona);
  const sunGlows = sun.children.filter((c) => c.isSprite);
  const g0 = sunGlows.map((c) => c.material.opacity);
  // cover: 0 moon off to the side, 1 moon right over the sun
  const setEclipse = (t, cover = 0) => {
    const off = (1 - cover) * 5.6;
    moon.position.copy(SUN_SKY).addScaledVector(toA, 3).addScaledVector(side, off).add(V(0, off * 0.35, 0));
    moon.visible = cover > 0.001;
    const tot = Math.max(0, (cover - 0.93) / 0.07);
    sunGlows.forEach((c, i) => (c.material.opacity = g0[i] * (1 - 0.92 * tot)));
    ring.material.opacity = tot;
    corona.material.opacity = 0.9 * tot;
    w.setNight(t, 0.82 * Math.pow(cover, 3));
  };
  setEclipse(0, 0);
  // eclipse glasses on Affan's head
  const glasses = makeEclipseGlasses();
  glasses.position.set(0, -0.1, 0.95);
  glasses.visible = false;
  w.aff.parts.head.add(glasses);
  return { ...w, moonDisk: moon, setEclipse, glasses };
}

// ------------------------------------------------------------- space
const SUN_R = 1.8, ORBIT = 5.0, EARTH_R = 0.6, MOON_R = 0.2, MOON_ORBIT = 1.3;
export function buildSpace123() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x060a22);
  const stars = makeStars(1600, 300, 123);
  const stars2 = makeStars(1600, 300, 1233);
  stars2.rotation.x = Math.PI;
  scene.add(stars, stars2);
  scene.add(new THREE.AmbientLight(0x6a7aaa, 0.55));
  const light = new THREE.PointLight(0xfff4e0, 3.2, 0, 0);
  scene.add(light);
  // the sun
  const sun = add(scene, new THREE.SphereGeometry(SUN_R, 48, 32), new THREE.MeshBasicMaterial({ color: 0xffc83a }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  const sg1 = glow(0xffa83a, SUN_R * 5, 0.85);
  const sg2 = glow(0xfff2c0, SUN_R * 2.6, 0.9);
  scene.add(sg1, sg2);
  // orbit rings
  const ringM = new THREE.MeshBasicMaterial({ color: 0x8ab8ff, transparent: true, opacity: 0.6 });
  const eOrbit = add(scene, new THREE.TorusGeometry(ORBIT, 0.035, 8, 240), ringM, [0, 0, 0], [Math.PI / 2, 0, 0], [1, 1, 1], false);
  // earth + moon
  const earthG = new THREE.Group();
  scene.add(earthG);
  const earth = add(earthG, new THREE.SphereGeometry(EARTH_R, 48, 32), new THREE.MeshStandardMaterial({ map: earthTex(), roughness: 0.8, emissive: 0x0a1a3a, emissiveIntensity: 0.5 }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  add(earthG, new THREE.SphereGeometry(EARTH_R * 1.08, 32, 20), new THREE.MeshBasicMaterial({ color: 0x6ab8ff, transparent: true, opacity: 0.2, side: THREE.BackSide, depthWrite: false }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  const mOrbitM = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6 });
  const mOrbit = add(earthG, new THREE.TorusGeometry(MOON_ORBIT, 0.018, 6, 160), mOrbitM, [0, 0, 0], [Math.PI / 2, 0, 0], [1, 1, 1], false);
  const moon = makeMoon(MOON_R);
  moon.children.filter((c) => c.isSprite).forEach((c) => (c.material.opacity *= 0.4));
  scene.add(moon);
  // the moon's shadow: a dark cone to the earth and a dark spot on it
  const beamM = new THREE.MeshBasicMaterial({ color: 0xffe08a, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  const beam = add(scene, new THREE.CylinderGeometry(1, 1, 1, 32, 1, true), beamM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  const coneM = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
  const cone = add(scene, new THREE.ConeGeometry(1, 1, 32, 1, true), coneM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  cone.renderOrder = 3;
  const spotM = new THREE.MeshBasicMaterial({ color: 0x000008, transparent: true, opacity: 0, depthWrite: false });
  const spot = add(scene, new THREE.SphereGeometry(EARTH_R * 1.012, 32, 8, 0, Math.PI * 2, 0, 0.24), spotM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  const spotHalo = add(scene, new THREE.SphereGeometry(EARTH_R * 1.008, 32, 8, 0, Math.PI * 2, 0, 0.5), new THREE.MeshBasicMaterial({ color: 0x000008, transparent: true, opacity: 0, depthWrite: false }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  // a dashed line through the three when they line up
  const dashM = new THREE.MeshBasicMaterial({ color: 0xffe066, transparent: true, opacity: 0 });
  const dashes = Array.from({ length: 22 }, () => add(scene, new THREE.CylinderGeometry(0.035, 0.035, 0.18, 8), dashM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false));
  const ePos = (a) => V(Math.cos(a) * ORBIT, 0, Math.sin(a) * ORBIT);
  // aE earth angle on its orbit, aM moon angle round the earth (0 = toward +x)
  const set = (t, { aE = Math.PI / 2, aM = 0, ringK = 1, mRingK = 1, line = 0, shadow = 0, beamK = 0 } = {}) => {
    const E = ePos(aE);
    earthG.position.copy(E);
    earth.rotation.y = t * 0.4;
    const M = E.clone().add(V(Math.cos(aM) * MOON_ORBIT, 0, Math.sin(aM) * MOON_ORBIT));
    moon.position.copy(M);
    moon.userData.ball.rotation.y = -Math.PI / 2 + Math.atan2(M.x - E.x, M.z - E.z);
    ringM.opacity = 0.6 * ringK;
    eOrbit.visible = ringK > 0.01;
    mOrbitM.opacity = 0.6 * mRingK;
    mOrbit.visible = mRingK > 0.01;
    // dashed sun-moon-earth line
    dashM.opacity = line;
    const d = E.clone().normalize();
    dashes.forEach((m, i) => {
      const u = (i + 0.5) / dashes.length;
      m.position.copy(d).multiplyScalar(SUN_R + 0.2 + u * (E.length() - SUN_R - 0.2 + EARTH_R + 0.6));
      m.quaternion.setFromUnitVectors(V(0, 1, 0), d);
      m.visible = line > 0.01;
    });
    // shadow from the moon to the earth
    const toE = E.clone().sub(M);
    const len = toE.length() - EARTH_R * 0.85;
    cone.position.copy(M).addScaledVector(toE.clone().normalize(), len / 2);
    cone.quaternion.setFromUnitVectors(V(0, 1, 0), toE.clone().normalize());
    cone.scale.set(MOON_R * 1.05, len, MOON_R * 1.05);
    // a soft band of sunlight from the sun to the earth
    const eL = E.length();
    beam.position.copy(E).multiplyScalar((SUN_R + eL) / 2 / eL);
    beam.quaternion.setFromUnitVectors(V(0, 1, 0), E.clone().normalize());
    beam.scale.set(EARTH_R * 0.95, eL - SUN_R, EARTH_R * 0.95);
    beamM.opacity = 0.16 * beamK;
    beam.visible = beamK > 0.01;
    coneM.opacity = 0.62 * shadow;
    cone.visible = shadow > 0.01;
    const n = M.clone().sub(E).normalize();
    spot.position.copy(E);
    spot.quaternion.setFromUnitVectors(V(0, 1, 0), n);
    spotHalo.position.copy(E);
    spotHalo.quaternion.setFromUnitVectors(V(0, 1, 0), n);
    spotM.opacity = 0.92 * shadow;
    spotHalo.material.opacity = 0.45 * shadow;
    spot.visible = spotHalo.visible = shadow > 0.01;
    [stars, stars2].forEach((s) => s.userData.update(t));
  };
  set(0);
  return { scene, set, sun, earthG, moon, at: { sun: () => V(0, 0, 0), earth: () => earthG.position.clone(), moon: () => moon.position.clone() }, ePos, SUN_R, EARTH_R, MOON_R, ORBIT, MOON_ORBIT };
}

// ------------------------------------------------------------- size schematic
// Earth at the bottom, a small Moon near it and a big Sun far above, both
// filling the same angle seen from the Earth (not to scale).
export const SC = { E: V(0, -7.87, 0), M: V(0, -3.13, 0), S: V(0, 3.6, 0), mR: 0.62, sR: 1.5 };
export function buildScale() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0a1030);
  const stars = makeStars(1400, 300, 1234);
  scene.add(stars);
  scene.add(new THREE.AmbientLight(0x8a9aca, 0.9));
  const key = new THREE.DirectionalLight(0xfff4e0, 2.0);
  key.position.set(0, 10, 4);
  scene.add(key);
  const sun = add(scene, new THREE.SphereGeometry(SC.sR, 48, 32), new THREE.MeshBasicMaterial({ color: 0xffc83a }), SC.S.toArray(), [0, 0, 0], [1, 1, 1], false);
  const sg = glow(0xffa83a, SC.sR * 4.2, 0.75);
  sg.position.copy(SC.S);
  scene.add(sg);
  const moon = makeMoon(SC.mR);
  moon.children.filter((c) => c.isSprite).forEach((c) => (c.material.opacity *= 0.5));
  moon.position.copy(SC.M);
  scene.add(moon);
  // the earth, seen as a big curve at the bottom, with an eye looking up
  const earth = add(scene, new THREE.SphereGeometry(4, 64, 40), new THREE.MeshStandardMaterial({ map: earthTex(), roughness: 0.8, emissive: 0x0a1a3a, emissiveIntensity: 0.5 }), [0, SC.E.y - 4.1, 0], [0.3, 2.2, 0], [1, 1, 1], false);
  const eye = new THREE.Group();
  eye.position.copy(SC.E).add(V(0, 0.05, 1.2));
  scene.add(eye);
  const flat = (c) => new THREE.MeshBasicMaterial({ color: c });
  add(eye, new THREE.CircleGeometry(1, 40), flat(0x1a1a2a), [0, 0, 0], [0, 0, 0], [0.42, 0.27, 1], false);
  add(eye, new THREE.CircleGeometry(1, 40), flat(0xffffff), [0, 0, 0.01], [0, 0, 0], [0.37, 0.22, 1], false);
  add(eye, new THREE.CircleGeometry(1, 32), flat(0x5a3a1a), [0, 0.06, 0.02], [0, 0, 0], [0.15, 0.15, 1], false);
  add(eye, new THREE.CircleGeometry(1, 32), flat(0x000000), [0, 0.08, 0.03], [0, 0, 0], [0.07, 0.07, 1], false);
  add(eye, new THREE.CircleGeometry(1, 20), flat(0xffffff), [0.04, 0.12, 0.04], [0, 0, 0], [0.03, 0.03, 1], false);
  // sight lines from the eye past the moon's edges to the sun's edges
  const lineM = new THREE.MeshBasicMaterial({ color: 0xffe066, transparent: true, opacity: 0 });
  const lines = [-1, 1].map((sd) => {
    const from = SC.E.clone().add(V(0, 0.12, 0.3));
    const to = SC.S.clone().add(V(sd * SC.sR * 0.98, 0, 0.3));
    const d = to.clone().sub(from);
    const m = add(scene, new THREE.CylinderGeometry(0.035, 0.035, 1, 8), lineM, from.clone().addScaledVector(d, 0.5).toArray(), [0, 0, 0], [1, d.length(), 1], false);
    m.quaternion.setFromUnitVectors(V(0, 1, 0), d.clone().normalize());
    return m;
  });
  // two distance bars on the right: earth to moon (short), earth to sun (long)
  const barM = [0x9fe0ff, 0xffcf33].map((c) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0 }));
  const bar = (x, y0, y1, m) => {
    const g = new THREE.Group();
    scene.add(g);
    add(g, new THREE.CylinderGeometry(0.05, 0.05, y1 - y0 - 0.5, 8), m, [x, (y0 + y1) / 2, 0.3], [0, 0, 0], [1, 1, 1], false);
    add(g, new THREE.ConeGeometry(0.18, 0.3, 12), m, [x, y1 - 0.15, 0.3], [0, 0, 0], [1, 1, 1], false);
    add(g, new THREE.ConeGeometry(0.18, 0.3, 12), m, [x, y0 + 0.15, 0.3], [Math.PI, 0, 0], [1, 1, 1], false);
    return g;
  };
  const barMoon = bar(1.25, SC.E.y + 0.35, SC.M.y, barM[0]);
  const barSun = bar(3.55, SC.E.y + 0.35, SC.S.y, barM[1]);
  const set = (t, { lineK = 0, moonBar = 0, sunBar = 0, grow = 1 } = {}) => {
    lineM.opacity = lineK;
    lines.forEach((l) => (l.visible = lineK > 0.01));
    barM[0].opacity = moonBar;
    barMoon.visible = moonBar > 0.01;
    barM[1].opacity = sunBar;
    barSun.visible = sunBar > 0.01;
    barSun.scale.y = 1;
    sun.scale.setScalar(grow);
    sg.scale.setScalar(SC.sR * 4.2 * grow);
    stars.userData.update(t);
  };
  set(0);
  return { scene, sun, moon, earth, eye, set };
}
