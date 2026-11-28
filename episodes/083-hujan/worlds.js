// Episode 083 sets:
//  - the Episode 053 park on a rainy day (grey sky, rain streaks, puddle
//    ripples) with Affan and an umbrella;
//  - the water cycle: sun, sea, lake, river and a hill; vapour rising from the
//    water, a cloud that gathers and darkens, rain falling, the river flowing
//    back to the sea;
//  - the cloud close-up: tiny droplets that bump together, grow and fall;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng, lerp } from '../../shared/core.js';
import { add, glow, makeTree } from '../../shared/props.js';
import { std, gradientSky, makeStage } from '../../shared/epkit.js';
import { buildPark53, A_PK } from '../053-siang-malam/worlds.js';
import { makeFlow } from '../077-lampu-menyala/worlds.js';

export { A_PK };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// ------------------------------------------------------------------ park
export function buildPark() {
  const w = buildPark53();
  w.ball.visible = false;
  const R = rng(83);
  const rm = new THREE.MeshBasicMaterial({ color: 0xbfd8ff, transparent: true, opacity: 0.55, depthWrite: false });
  const rain = Array.from({ length: 260 }, () => {
    const m = add(w.scene, new THREE.PlaneGeometry(0.02, 0.5), rm, [0, 0, 0], [0, 0, 0.1], [1, 1, 1], false);
    m.userData = { x: A_PK.x + (R() - 0.5) * 16, z: A_PK.z - 8 + R() * 12, ph: R(), sp: 1.4 + R() * 0.6 };
    return m;
  });
  const ripples = Array.from({ length: 16 }, () => {
    const m = add(w.scene, new THREE.RingGeometry(0.05, 0.08, 24), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false }), [0, 0.03, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
    m.userData = { x: A_PK.x + (R() - 0.5) * 6, z: A_PK.z + (R() - 0.5) * 4, ph: R() };
    return m;
  });
  const umb = new THREE.Group();
  add(umb, new THREE.ConeGeometry(1.1, 0.45, 16, 1, true), std(0xff5c9a, 0.5, { side: THREE.DoubleSide }), [0, 1.0, 0]);
  add(umb, new THREE.CylinderGeometry(0.025, 0.025, 1.4, 8), std(0x30384a, 0.5), [0, 0.3, 0]);
  add(umb, new THREE.TorusGeometry(0.08, 0.02, 6, 12, Math.PI), std(0x30384a, 0.5), [0.08, -0.4, 0], [0, 0, Math.PI]);
  w.scene.add(umb);
  // r: rain strength 0..1 (also greys the sky)
  function setRain(t, r) {
    w.setNight(t, 0.28 * r);
    rain.forEach((m) => {
      const u = m.userData;
      const ph = (t * u.sp + u.ph) % 1;
      m.visible = r > 0.02;
      m.position.set(u.x - ph * 0.5, 9 - ph * 9, u.z);
      m.material.opacity = 0.55 * r;
    });
    ripples.forEach((m) => {
      const u = m.userData;
      const ph = (t * 1.3 + u.ph) % 1;
      m.visible = r > 0.02;
      m.position.set(u.x, 0.03, u.z);
      m.scale.setScalar(1 + ph * 4);
      m.material.opacity = 0.6 * r * (1 - ph);
    });
  }
  setRain(0, 0);
  return { ...w, setRain, umb };
}

// ---------------------------------------------------------- water cycle
export const SEA_C = V(6, 0, 0), HILL = V(-7, 0, -2), CLOUD_AT = V(-3.5, 11, 0);
export function buildCycle() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x6fb8f0, 0xe8f6ff, -0.2, 0.6, 300);
  scene.add(sky);
  const hemi = new THREE.HemisphereLight(0xfff6e0, 0x6a8a5a, 1.4);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xfff0d8, 2.2);
  key.position.set(8, 18, 14);
  scene.add(key);
  const R = rng(831);
  add(scene, new THREE.PlaneGeometry(200, 200), std(0x8ac46a, 0.95), [-100 + 2, -0.01, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  const seaM = new THREE.MeshStandardMaterial({ color: 0x2f8be0, roughness: 0.2, emissive: 0x0a2a50, emissiveIntensity: 0.3 });
  add(scene, new THREE.PlaneGeometry(60, 200), seaM, [SEA_C.x + 28, 0.01, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  add(scene, new THREE.PlaneGeometry(2.4, 200), std(0xf0d89a, 0.9), [3.0, 0.02, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  // hill with trees and a lake
  add(scene, new THREE.SphereGeometry(6, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), std(0x6aa84a, 0.9), HILL.toArray(), [0, 0, 0], [1.3, 0.9, 0.8]);
  for (let i = 0; i < 8; i++) {
    const tr = makeTree(R, { scale: 0.7 + R() * 0.4 });
    const a = R() * Math.PI;
    tr.position.set(HILL.x + Math.cos(a) * 5, 0.5 + Math.sin(a) * 2.5, HILL.z - 1.5 + R());
    scene.add(tr);
  }
  add(scene, new THREE.CircleGeometry(1.6, 32), new THREE.MeshStandardMaterial({ color: 0x3f9ae0, roughness: 0.15 }), [-1.5, 0.03, 2.2], [-Math.PI / 2, 0, 0], [1.4, 1, 1], false);
  // river from the hill to the sea
  const rc = new THREE.CatmullRomCurve3([V(-6.5, 4.2, 0.5), V(-4.5, 2.0, 1.2), V(-2.5, 0.4, 1.4), V(0, 0.08, 1.2), V(3.2, 0.06, 1.0)]);
  add(scene, new THREE.TubeGeometry(rc, 100, 0.3, 8, false), new THREE.MeshStandardMaterial({ color: 0x5fb8ff, roughness: 0.2, emissive: 0x1a4a80, emissiveIntensity: 0.3 }), [0, 0, 0], [0, 0, 0], [1, 0.4, 1], false);
  const riverFlow = makeFlow(scene, rc, 16, 0xdff4ff, 0.45);
  // the sun
  const sun = add(scene, new THREE.SphereGeometry(1.3, 32, 24), new THREE.MeshBasicMaterial({ color: 0xffe27a }), [9, 14, -4], [0, 0, 0], [1, 1, 1], false);
  const corona = glow(0xffd04a, 7, 0.8);
  corona.position.copy(sun.position);
  scene.add(corona);
  // vapour rising from the sea, lake and river
  const vap = Array.from({ length: 30 }, (_, i) => {
    const s = glow(0xffffff, 1.8, 0);
    s.userData = { x: i < 20 ? 3.5 + (i % 10) * 0.9 : -2.5 + (i % 10) * 0.4, z: 0.5 + (i % 3) * 0.5, ph: R() };
    scene.add(s);
    return s;
  });
  // the cloud: spheres that appear as droplets gather, and darken with weight
  const cloudM = std(0xffffff, 0.9, { emissive: 0xffffff, emissiveIntensity: 0.25 });
  const cloud = new THREE.Group();
  cloud.position.copy(CLOUD_AT);
  scene.add(cloud);
  const puffs = Array.from({ length: 12 }, (_, i) => {
    const m = add(cloud, new THREE.SphereGeometry(1.0 + R() * 0.6, 18, 12), cloudM, [(i - 5.5) * 0.75, R() * 0.6, R() * 0.8], [0, 0, 0], [1.2, 0.8, 1], false);
    m.userData = { k: i / 12 };
    return m;
  });
  const drops = Array.from({ length: 50 }, () => {
    const m = add(scene, new THREE.CapsuleGeometry(0.06, 0.32, 4, 6), new THREE.MeshBasicMaterial({ color: 0x6cc6ff, transparent: true, opacity: 0.85 }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.userData = { x: CLOUD_AT.x + (R() - 0.5) * 8, ph: R(), z: (R() - 0.5) * 2 };
    return m;
  });
  // vapour 0..1; form 0..1 (cloud size); dark 0..1; rain 0..1; river 0..1
  function set(t, { vapour = 0, form = 0, dark = 0, rain = 0, river = 0 } = {}) {
    vap.forEach((s) => {
      const u = (t * 0.25 + s.userData.ph) % 1;
      s.visible = vapour > 0.02;
      s.position.set(s.userData.x + Math.sin(t + s.userData.ph * 6) * 0.3, 0.3 + u * (CLOUD_AT.y - 1), s.userData.z);
      s.material.opacity = 0.95 * vapour * Math.sin(u * Math.PI);
    });
    puffs.forEach((m) => {
      const k = Math.max(0, Math.min(1, (form - m.userData.k * 0.8) / 0.2));
      m.visible = k > 0.01;
      m.scale.set(1.2 * k, 0.8 * k, k);
    });
    cloudM.color.setHex(0xffffff).lerp(new THREE.Color(0x6a7080), dark);
    cloudM.emissiveIntensity = 0.25 * (1 - dark);
    hemi.intensity = 1.4 - 0.4 * dark;
    drops.forEach((d) => {
      const u = d.userData;
      const ph = (t * 1.2 + u.ph) % 1;
      d.visible = rain > 0.02;
      d.position.set(u.x, CLOUD_AT.y - 1 - ph * (CLOUD_AT.y - 1), u.z);
      d.material.opacity = 0.85 * rain;
    });
    riverFlow(t, river, 0.15);
  }
  set(0);
  return { scene, sky, set, sun, cloud };
}

// -------------------------------------------------------- cloud close-up
export function buildDroplets() {
  const st = makeStage({ top: 0xb8c8dc, bot: 0xe8eef6, floor: null });
  const s = st.scene;
  const R = rng(832);
  for (let i = 0; i < 18; i++) {
    const b = glow(0xffffff, 3 + R() * 4, 0.35);
    b.position.set((R() - 0.5) * 20, -2 + R() * 14, -8 - R() * 6);
    s.add(b);
  }
  const wm = new THREE.MeshStandardMaterial({ color: 0x8fd0ff, roughness: 0.05, transparent: true, opacity: 0.85, emissive: 0x2a6aa0, emissiveIntensity: 0.3 });
  const small = Array.from({ length: 24 }, (_, i) => {
    const m = add(s, new THREE.SphereGeometry(0.22, 18, 14), wm, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    const a = (i / 24) * Math.PI * 2;
    m.userData = { a, r: 2.2 + R() * 2.0, y: 4 + (R() - 0.5) * 3, ph: R() * 6 };
    return m;
  });
  const big = add(s, new THREE.SphereGeometry(1, 32, 24), wm, [0, 4, 0], [0, 0, 0], [1, 1, 1], false);
  const hi = add(big, new THREE.SphereGeometry(0.25, 12, 10), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 }), [-0.35, 0.4, 0.75], [0, 0, 0], [1, 1, 0.3], false);
  void hi;
  // merge 0..1 (small drops fly into the big one, which grows); fall 0..1 (big drop falls)
  function set(t, merge, fall) {
    small.forEach((m, i) => {
      const u = m.userData;
      const k = Math.max(0, Math.min(1, merge * 1.6 - (i / small.length) * 0.6));
      const orbit = V(Math.cos(u.a + t * 0.4) * u.r, u.y + 0.3 * Math.sin(t + u.ph), Math.sin(u.a + t * 0.4) * 1.2);
      m.position.copy(orbit.lerp(V(0, 4, 0), k));
      m.visible = k < 0.98;
    });
    const sz = 0.45 + 0.9 * merge;
    big.scale.set(sz, sz * (1 + 0.15 * fall), sz);
    big.position.set(0, 4 - fall * fall * 9, 0);
  }
  set(0, 0, 0);
  return { ...st, set, big };
}
void lerp;
