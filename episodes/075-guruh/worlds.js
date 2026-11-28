// Episode 075 sets:
//  - the Episode 031 living room at night during a storm: the window flashes
//    with lightning and the room lights up;
//  - the storm stage: dark clouds, rain, a lightning bolt that strikes the
//    ground, the hot air around it glowing and bursting outward in rings
//    (the thunder), a little house far away for the light-vs-sound race;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng } from '../../shared/core.js';
import { add, glow, makeHouse, makeTree } from '../../shared/props.js';
import { std, gradientSky } from '../../shared/epkit.js';
import { buildLivingRoom } from '../031-geletek-diri-sendiri/worlds.js';

export const A_STAND = new THREE.Vector3(0.6, 0, 0.6);

// ----------------------------------------------------------- living room
export function buildRoom() {
  const w = buildLivingRoom();
  w.kak.root.visible = false;
  const s = w.scene;
  s.background = new THREE.Color(0x2a2a40);
  // the window at night: a dark stormy sky that flashes white
  const night = new THREE.MeshBasicMaterial({ color: 0x1a2040 });
  add(s, new THREE.PlaneGeometry(3.0, 3.4), night, [3.4, 4.6, -4.12], [0, 0, 0], [1, 1, 1], false);
  // rain streaks on the window
  const R = rng(75);
  const drops = Array.from({ length: 26 }, () => {
    const m = add(s, new THREE.PlaneGeometry(0.02, 0.35), new THREE.MeshBasicMaterial({ color: 0x9fb8ff, transparent: true, opacity: 0.5 }), [0, 0, -4.1], [0, 0, 0.2], [1, 1, 1], false);
    m.userData = { x: 3.4 + (R() - 0.5) * 2.8, ph: R(), sp: 1.5 + R() };
    return m;
  });
  const flashL = new THREE.PointLight(0xdfe8ff, 0, 25, 1.5);
  flashL.position.set(3.4, 4.6, -2.5);
  s.add(flashL);
  const lamp = new THREE.PointLight(0xffc880, 5, 10, 2);
  lamp.position.set(-3.5, 3.0, 0.8);
  s.add(lamp);
  const base = { key: w.key.intensity };
  // k: lightning flash strength 0..1
  function set(t, k) {
    w.key.intensity = base.key * 0.35 + 3.5 * k;
    w.key.color.setHex(0xa8b8ff);
    night.color.setHex(0x1a2040).lerp(new THREE.Color(0xf4f6ff), k);
    flashL.intensity = 60 * k;
    s.background.setHex(0x2a2a40).lerp(new THREE.Color(0xc8d0ff), 0.5 * k);
    drops.forEach((d) => {
      const u = d.userData;
      const ph = (t * u.sp + u.ph) % 1;
      d.position.set(u.x, 6.2 - ph * 3.2, -4.1);
    });
  }
  set(0, 0);
  return { ...w, set };
}
// a flash envelope: a quick double flicker starting at a
export const flashAt = (t, a) => {
  const d = t - a;
  if (d < 0 || d > 0.7) return 0;
  return Math.max(Math.exp(-d * 14), d > 0.15 ? 0.8 * Math.exp(-(d - 0.15) * 10) : 0);
};

// ------------------------------------------------------------ storm stage
export const BOLT_X = -1.5, CLOUD_Y = 15, HOUSE_AT = new THREE.Vector3(9, 0, -2);
function boltPoints(seed, x0, y0, x1, y1, n = 12) {
  const R = rng(seed);
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    pts.push(new THREE.Vector3(x0 + (x1 - x0) * u + (i && i < n ? (R() - 0.5) * 1.6 : 0), y0 + (y1 - y0) * u, (i && i < n ? (R() - 0.5) * 0.6 : 0)));
  }
  return pts;
}
export function buildStorm() {
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x1a1f38, 0.012);
  const sky = gradientSky(0x10142c, 0x2a3050, -0.3, 0.8);
  scene.add(sky);
  const hemi = new THREE.HemisphereLight(0x8090c0, 0x202830, 0.9);
  scene.add(hemi);
  const moonish = new THREE.DirectionalLight(0x9fb0e0, 0.8);
  moonish.position.set(-6, 10, 8);
  scene.add(moonish);
  add(scene, new THREE.PlaneGeometry(400, 400), std(0x2f5a3a, 0.95), [0, 0, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  const R = rng(751);
  // hills, trees and the little house
  for (let i = 0; i < 14; i++) {
    const tr = makeTree(R, { scale: 0.9 + R() * 0.6 });
    tr.position.set(-16 + R() * 32, 0, -8 - R() * 14);
    scene.add(tr);
  }
  const house = makeHouse(R, { scale: 1.3 });
  house.position.copy(HOUSE_AT);
  house.rotation.y = -0.5;
  scene.add(house);
  // the clouds
  const cloudM = std(0x50566e, 0.9, { emissive: 0x10121c, emissiveIntensity: 0.4 });
  const clouds = new THREE.Group();
  scene.add(clouds);
  for (let i = 0; i < 34; i++) add(clouds, new THREE.SphereGeometry(1.4 + R() * 1.8, 18, 12), cloudM, [-14 + R() * 28, CLOUD_Y + R() * 2.5, -4 + R() * 5], [0, 0, 0], [1.4, 0.8, 1], false);
  const cloudGlow = glow(0xdfe6ff, 22, 0);
  cloudGlow.position.set(BOLT_X, CLOUD_Y, 0);
  scene.add(cloudGlow);
  // the bolt
  const pts = boltPoints(7, BOLT_X + 0.5, CLOUD_Y - 0.5, BOLT_X, 0.05, 14);
  const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.05);
  const boltMat = new THREE.MeshBasicMaterial({ color: 0xfff6c0, transparent: true, opacity: 1, toneMapped: false });
  const bolt = add(scene, new THREE.TubeGeometry(curve, 120, 0.16, 8, false), boltMat, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  // branches
  const br = [boltPoints(8, pts[4].x, pts[4].y, pts[4].x + 3, pts[4].y - 4, 5), boltPoints(9, pts[8].x, pts[8].y, pts[8].x - 2.5, pts[8].y - 3, 5)];
  const branches = br.map((p) => add(scene, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p, false, 'catmullrom', 0.05), 40, 0.08, 6, false), boltMat, [0, 0, 0], [0, 0, 0], [1, 1, 1], false));
  const boltGlow = pts.filter((_, i) => i % 2 === 0).map((p) => {
    const g = glow(0xbfd0ff, 3, 0);
    g.position.copy(p);
    scene.add(g);
    return g;
  });
  const ground = glow(0xfff2c0, 8, 0);
  ground.position.set(BOLT_X, 0.4, 0);
  scene.add(ground);
  const flashL = new THREE.PointLight(0xdfe8ff, 0, 60, 1.2);
  flashL.position.set(BOLT_X, 8, 4);
  scene.add(flashL);
  // hot air around the bolt
  const hot = pts.filter((_, i) => i % 2 === 1).map((p) => {
    const g = glow(0xff7a2a, 2.5, 0);
    g.position.copy(p);
    scene.add(g);
    return g;
  });
  // the thunder: rings bursting outward from the middle of the bolt
  const mid = pts[7].clone();
  const rings = Array.from({ length: 5 }, () => add(scene, new THREE.TorusGeometry(1, 0.08, 8, 64), new THREE.MeshBasicMaterial({ color: 0xc8a8ff, transparent: true, opacity: 0, toneMapped: false, depthWrite: false }), mid.toArray(), [0, 0, 0], [1, 1, 1], false));
  // sound waves travelling towards the house (arcs on the ground plane, seen from above-front)
  const waves = Array.from({ length: 4 }, () => add(scene, new THREE.TorusGeometry(1, 0.12, 8, 64, Math.PI * 0.7), new THREE.MeshBasicMaterial({ color: 0xc8a8ff, transparent: true, opacity: 0, toneMapped: false, depthWrite: false }), [BOLT_X, 4, 0], [0, 0, -Math.PI * 0.35], [1, 1, 1], false));
  // rain
  const rain = [];
  const rm = new THREE.MeshBasicMaterial({ color: 0x9fb8ff, transparent: true, opacity: 0.45, depthWrite: false });
  for (let i = 0; i < 220; i++) {
    const m = add(scene, new THREE.PlaneGeometry(0.03, 0.9), rm, [0, 0, 0], [0, 0, 0.12], [1, 1, 1], false);
    m.userData = { x: -16 + R() * 32, z: -6 + R() * 16, ph: R(), sp: 0.9 + R() * 0.5 };
    rain.push(m);
  }
  // flash: bolt brightness 0..1; heat 0..1; ring: burst progress 0..1 (or <0 none);
  // wave: sound-wave progress 0..1 towards the house (or <0 none)
  function set(t, { flash = 0, bolt: bk = 0, heat = 0, ring = -1, wave = -1 } = {}) {
    bolt.visible = bk > 0.02;
    branches.forEach((b) => (b.visible = bk > 0.02));
    boltMat.opacity = Math.min(1, bk);
    boltGlow.forEach((g) => (g.material.opacity = 0.7 * bk));
    ground.material.opacity = 0.8 * bk;
    cloudGlow.material.opacity = 0.5 * flash;
    flashL.intensity = 400 * flash;
    hemi.intensity = 0.9 + 1.6 * flash;
    hot.forEach((g, i) => {
      g.material.opacity = 0.75 * heat;
      g.scale.setScalar(2.5 + 1.5 * heat + 0.3 * Math.sin(t * 20 + i));
    });
    rings.forEach((m, i) => {
      const u = ring - i * 0.12;
      m.visible = ring >= 0 && u > 0 && u < 1;
      if (!m.visible) return;
      m.scale.setScalar(0.8 + u * 9);
      m.material.opacity = 0.9 * (1 - u);
    });
    waves.forEach((m, i) => {
      const u = wave - i * 0.08;
      m.visible = false;
      if (!m.visible) return;
      const r = 1 + u * (HOUSE_AT.x - BOLT_X);
      m.scale.set(r, r, 1);
      m.material.opacity = 0.85 * Math.min(1, (1.05 - u) * 4);
    });
    rain.forEach((m) => {
      const u = m.userData;
      const ph = (t * u.sp + u.ph) % 1;
      m.position.set(u.x - ph * 1.0, CLOUD_Y - 1 - ph * (CLOUD_Y - 1), u.z);
    });
  }
  set(0);
  return { scene, sky, set, pts, mid, house, curve };
}
