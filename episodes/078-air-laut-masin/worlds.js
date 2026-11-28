// Episode 078 sets:
//  - the Episode 069 beach with Affan (and a water bottle);
//  - the salt journey: a side view of a mountain (rocks and soil) with a rain
//    cloud, a river winding down to the sea, white salt grains carried by the
//    water, the sun warming the sea and vapour rising while the salt stays;
//  - the measuring table: a one-litre jug of sea water next to a 35 g heap of
//    salt on a little scale;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng } from '../../shared/core.js';
import { add, glow } from '../../shared/props.js';
import { std, gradientSky, makeStage, canvasTex } from '../../shared/epkit.js';
import { RoundedBoxGeometry } from '../005-bulan-ikut-kereta/worlds.js';
import { buildBeach, A_BEACH, SHORE_Z } from '../069-ombak-laut/worlds.js';
import { makeFlow } from '../077-lampu-menyala/worlds.js';

export { A_BEACH, SHORE_Z };

// ------------------------------------------------------------------ beach
export function buildBeach78() {
  const w = buildBeach();
  w.mama.root.visible = false;
  const bottle = new THREE.Group();
  add(bottle, new THREE.CylinderGeometry(0.16, 0.16, 0.6, 20), new THREE.MeshStandardMaterial({ color: 0x9fd8ff, roughness: 0.1, transparent: true, opacity: 0.7 }), [0, 0, 0]);
  add(bottle, new THREE.CylinderGeometry(0.09, 0.09, 0.12, 14), std(0x3fa2ff, 0.4), [0, 0.36, 0]);
  add(bottle, new THREE.CylinderGeometry(0.165, 0.165, 0.18, 20), std(0xffffff, 0.5), [0, -0.05, 0]);
  w.scene.add(bottle);
  return { ...w, bottle };
}

// ------------------------------------------------------------ salt journey
export const PEAK = new THREE.Vector3(-6, 9, -2), SEA_X = 2.5;
export function buildJourney() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x6fb8f0, 0xe8f6ff, -0.2, 0.6, 300);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xfff6e0, 0x6a8a5a, 1.4));
  const key = new THREE.DirectionalLight(0xfff0d8, 2.3);
  key.position.set(-6, 16, 14);
  scene.add(key);
  const R = rng(78);
  // the mountain: a big lumpy cone with grey rocks and brown soil
  const mt = add(scene, new THREE.ConeGeometry(9, 11, 40, 6), std(0x8a7a5a, 0.95), [-7, 4.5, -3], [0, 0, 0], [1, 1, 0.7]);
  void mt;
  for (let i = 0; i < 26; i++) {
    const a = R() * Math.PI * 2, h = R();
    const r = 8.6 * (1 - h) + 0.3;
    add(scene, new THREE.DodecahedronGeometry(0.4 + R() * 0.5, 0), std([0x9aa0aa, 0x7a8088, 0xb0a890][i % 3], 0.9), [-7 + Math.cos(a) * r, -1 + h * 11 + 0.2, -3 + Math.sin(a) * r * 0.7 + 1.5], [R() * 3, R() * 3, 0]);
  }
  for (let i = 0; i < 10; i++) add(scene, new THREE.SphereGeometry(0.9 + R() * 0.6, 12, 8), std(0x4f9a3a, 0.85), [-14 + R() * 12, 0.5 + R() * 3, -1 + R() * 2], [0, 0, 0], [1.2, 0.8, 1]);
  // ground and the sea
  add(scene, new THREE.PlaneGeometry(200, 200), std(0x9ac46a, 0.95), [SEA_X - 1.8 - 100, -0.01, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  add(scene, new THREE.PlaneGeometry(200, 200), std(0x9ac46a, 0.95), [SEA_X + 9, -0.01, -106], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  add(scene, new THREE.BoxGeometry(18, 0.4, 10), std(0xe8d090, 0.9), [SEA_X + 9, -3.1, -1], [0, 0, 0], [1, 1, 1], false);
  add(scene, new THREE.BoxGeometry(60, 4, 0.2), std(0x6a5a40, 0.9), [SEA_X + 9, -2.0, -6.1], [0, 0, 0], [1, 1, 1], false);
  const seaM = new THREE.MeshStandardMaterial({ color: 0x2f8be0, roughness: 0.25, transparent: true, opacity: 0.55, emissive: 0x0a2a50, emissiveIntensity: 0.3, depthWrite: false });
  const sea = add(scene, new THREE.BoxGeometry(18, 3, 10), seaM, [SEA_X + 9, -1.45, -1], [0, 0, 0], [1, 1, 1], false);
  add(scene, new THREE.PlaneGeometry(2.4, 10), std(0xf0d89a, 0.9), [SEA_X - 0.6, 0.02, -1], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  // the river
  const rpts = [new THREE.Vector3(-6.2, 7.6, -0.4), new THREE.Vector3(-4.8, 5.2, 0.4), new THREE.Vector3(-3.6, 3.0, 0.6), new THREE.Vector3(-2.2, 1.0, 0.8), new THREE.Vector3(-0.4, 0.15, 0.9), new THREE.Vector3(SEA_X + 0.4, 0.1, 0.6)];
  const rcurve = new THREE.CatmullRomCurve3(rpts);
  add(scene, new THREE.TubeGeometry(rcurve, 120, 0.32, 8, false), new THREE.MeshStandardMaterial({ color: 0x5fb8ff, roughness: 0.2, emissive: 0x1a4a80, emissiveIntensity: 0.3 }), [0, 0, 0], [0, 0, 0], [1, 0.4, 1], false);
  const water = makeFlow(scene, rcurve, 20, 0xdff4ff, 0.45);
  const salt = makeFlow(scene, rcurve, 14, 0xffffff, 0.35);
  // the rain cloud over the mountain
  const cloud = new THREE.Group();
  cloud.position.set(-6, 12.5, -1);
  scene.add(cloud);
  for (let i = 0; i < 7; i++) add(cloud, new THREE.SphereGeometry(1.1 + R() * 0.6, 16, 12), std(0x9aa4b8, 0.9), [(i - 3) * 0.9, R() * 0.5, R() * 0.6], [0, 0, 0], [1.1, 0.8, 1]);
  const drops = Array.from({ length: 30 }, () => {
    const m = add(scene, new THREE.CapsuleGeometry(0.05, 0.3, 4, 6), new THREE.MeshBasicMaterial({ color: 0x9fd8ff, transparent: true, opacity: 0.8 }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.userData = { x: -9 + R() * 6, ph: R() };
    return m;
  });
  // the sun
  const sun = add(scene, new THREE.SphereGeometry(1.2, 32, 24), new THREE.MeshBasicMaterial({ color: 0xffe27a }), [8, 13, -3], [0, 0, 0], [1, 1, 1], false);
  const corona = glow(0xffd04a, 6, 0.8);
  corona.position.copy(sun.position);
  scene.add(corona);
  // salt grains that collect in the sea, and vapour that rises
  const grains = Array.from({ length: 60 }, () => {
    const m = add(scene, new THREE.BoxGeometry(0.3, 0.3, 0.3), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3, emissive: 0x808080, emissiveIntensity: 0.8 }), [SEA_X + 1 + R() * 15, -0.3 - R() * 2.3, 1.0 + R() * 2.6], [R() * 3, R() * 3, 0], [1, 1, 1], false);
    m.userData = { k: R() };
    return m;
  });
  const vapour = Array.from({ length: 24 }, (_, i) => {
    const s = glow(0xeaf6ff, 0.9, 0);
    s.userData = { x: SEA_X + 1.5 + (i % 8) * 1.7, ph: R() };
    scene.add(s);
    return s;
  });
  // rain 0..1; flow 0..1 (river water); saltOn 0..1; vap 0..1; fill 0..1 (salt grains in the sea)
  function set(t, { rain = 0, flow = 0, saltOn = 0, vap = 0, fill = 0 } = {}) {
    drops.forEach((d) => {
      const u = d.userData;
      const ph = (t * 1.6 + u.ph) % 1;
      d.visible = rain > 0.02;
      d.position.set(u.x, 11.5 - ph * 6, 0.6);
      d.material.opacity = 0.8 * rain;
    });
    water(t, flow, 0.12);
    salt(t, saltOn, 0.12, 0.37);
    grains.forEach((g) => (g.visible = g.userData.k < fill));
    vapour.forEach((s) => {
      const u = (t * 0.3 + s.userData.ph) % 1;
      s.position.set(s.userData.x + Math.sin(t + s.userData.ph * 6) * 0.3, 0.3 + u * 10, 0.8);
      s.material.opacity = 0.7 * vap * Math.sin(u * Math.PI);
    });
    seaM.color.setHex(0x2f8be0).lerp(new THREE.Color(0x3aa0c8), 0.4 * fill);
  }
  set(0);
  return { scene, sky, set, sea, rcurve, sun };
}

// ---------------------------------------------------------- measuring table
export function buildMeasure() {
  const st = makeStage({ top: 0xbfe6ff, bot: 0xfff4e0, floor: null });
  const s = st.scene;
  const wood = canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#d8a060';
    g.fillRect(0, 0, w, h);
    const R = rng(781);
    for (let i = 0; i < 50; i++) {
      g.strokeStyle = `rgba(140,90,40,${0.2 + R() * 0.3})`;
      g.lineWidth = 2 + R() * 4;
      const y = R() * h;
      g.beginPath();
      g.moveTo(0, y);
      g.bezierCurveTo(w * 0.3, y + 20, w * 0.6, y - 20, w, y + 10);
      g.stroke();
    }
  });
  const table = add(s, new RoundedBoxGeometry(14, 0.6, 7, 2, 0.1), std(0xffffff, 0.6, { map: wood }), [0, -0.3, 0], [0, 0, 0], [1, 1, 1], false);
  table.receiveShadow = true;
  // the jug of sea water
  const jug = new THREE.Group();
  jug.position.set(-2.4, 0, 0);
  s.add(jug);
  add(jug, new THREE.CylinderGeometry(1.4, 1.2, 4.2, 40, 1, true), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false }), [0, 2.1, 0], [0, 0, 0], [1, 1, 1], false);
  add(jug, new THREE.CylinderGeometry(1.32, 1.18, 3.4, 40), new THREE.MeshStandardMaterial({ color: 0x3fa8ff, roughness: 0.2, transparent: true, opacity: 0.75, emissive: 0x0a3a6a, emissiveIntensity: 0.3 }), [0, 1.75, 0], [0, 0, 0], [1, 1, 1], false);
  add(jug, new THREE.TorusGeometry(0.6, 0.12, 10, 24, Math.PI), std(0xffffff, 0.2, { transparent: true, opacity: 0.5 }), [1.5, 2.4, 0], [0, 0, -Math.PI / 2]);
  const lab = canvasTex(256, 128, (g, w, h) => {
    g.fillStyle = '#ffffff';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#17256b';
    g.font = '800 64px "Baloo 2", sans-serif';
    g.textAlign = 'center';
    g.fillText('1 L', w / 2, 88);
  });
  add(jug, new THREE.PlaneGeometry(1.2, 0.6), new THREE.MeshBasicMaterial({ map: lab }), [0, 2.8, 1.42], [0, 0, 0], [1, 1, 1], false);
  // the scale and the salt heap
  const scale = new THREE.Group();
  scale.position.set(2.6, 0, 0.4);
  s.add(scale);
  add(scale, new RoundedBoxGeometry(3.2, 0.5, 2.6, 2, 0.15), std(0xf6f6fa, 0.4), [0, 0.25, 0]);
  add(scale, new THREE.CylinderGeometry(1.3, 1.3, 0.1, 40), std(0xc0c4cc, 0.2, { metalness: 0.6 }), [0, 0.55, -0.1]);
  const disp = canvasTex(256, 96, (g, w, h) => {
    g.fillStyle = '#1a2a1a';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#7dff9a';
    g.font = '800 64px monospace';
    g.textAlign = 'center';
    g.fillText('35 g', w / 2, 72);
  });
  add(scale, new THREE.PlaneGeometry(1.4, 0.5), new THREE.MeshBasicMaterial({ map: disp }), [0, 0.3, 1.31], [0, 0, 0], [1, 1, 1], false);
  const heap = add(scale, new THREE.ConeGeometry(0.9, 0.8, 32), std(0xffffff, 0.8, { emissive: 0x404040, emissiveIntensity: 0.3 }), [0, 1.0, -0.1]);
  const R = rng(782);
  for (let i = 0; i < 40; i++) add(scale, new THREE.BoxGeometry(0.08, 0.08, 0.08), std(0xffffff, 0.3, { emissive: 0x606060, emissiveIntensity: 0.5 }), [(R() - 0.5) * 1.6, 0.65 + R() * 0.3, (R() - 0.5) * 1.6 - 0.1], [R() * 3, R() * 3, 0]);
  return { ...st, jug, scale, heap };
}
