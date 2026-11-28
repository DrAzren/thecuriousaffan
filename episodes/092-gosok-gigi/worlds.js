// Episode 092 sets:
//  - a bathroom at night: tiled wall, mirror, sink counter, a cup with a
//    toothbrush and toothpaste; Affan in front of the sink;
//  - the giant tooth (Episode 057 tooth model) with sugar crumbs, bacteria
//    that munch them and puff out acid, a hole that grows, a fluoride shield,
//    a toothbrush that sweeps everything away, and a shiny enamel shell;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng } from '../../shared/core.js';
import { add, glow } from '../../shared/props.js';
import { std, makeStage, canvasTex } from '../../shared/epkit.js';
import { makeAffan } from '../../shared/affan.js';
import { RoundedBoxGeometry } from '../005-bulan-ikut-kereta/worlds.js';
import { makeTooth } from '../057-gigi-tercabut/worlds.js';
import { makeGerm } from '../056-penapis-air/worlds.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const A_B = V(0, 0, 1.4);

export function makeBrush(paste = true) {
  const g = new THREE.Group();
  add(g, new RoundedBoxGeometry(0.12, 1.3, 0.08, 2, 0.03), std(0x3fa2ff, 0.4), [0, 0, 0]);
  add(g, new RoundedBoxGeometry(0.14, 0.34, 0.06, 2, 0.02), std(0xffffff, 0.4), [0, 0.78, 0]);
  for (let i = 0; i < 12; i++) add(g, new THREE.CylinderGeometry(0.018, 0.018, 0.14, 5), std(0xe8f6ff, 0.5), [(i % 3 - 1) * 0.04, 0.66 + Math.floor(i / 3) * 0.07, 0.09], [Math.PI / 2, 0, 0], [1, 1, 1], false);
  const p = new THREE.Group();
  p.visible = paste;
  g.add(p);
  add(p, new THREE.CapsuleGeometry(0.045, 0.22, 6, 10), std(0xffffff, 0.3), [0, 0.76, 0.19], [0, 0, 0], [1, 1, 1], false);
  add(p, new THREE.CapsuleGeometry(0.02, 0.22, 4, 8), std(0x3fd0a0, 0.3), [0, 0.76, 0.23], [0, 0, 0], [1, 1, 1], false);
  return { g, paste: p };
}

// ---------------------------------------------------------------- bathroom
export function buildBath() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xeaf4fb);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x9aa8b8, 1.3));
  const key = new THREE.DirectionalLight(0xfff6e8, 1.8);
  key.position.set(3, 6, 6);
  scene.add(key);
  const tiles = canvasTex(512, 512, (g, W, H) => {
    g.fillStyle = '#cfe8f4';
    g.fillRect(0, 0, W, H);
    g.strokeStyle = '#ffffff';
    g.lineWidth = 8;
    for (let i = 0; i <= 4; i++) {
      g.beginPath();
      g.moveTo(0, (i * H) / 4);
      g.lineTo(W, (i * H) / 4);
      g.moveTo((i * W) / 4, 0);
      g.lineTo((i * W) / 4, H);
      g.stroke();
    }
  });
  tiles.wrapS = tiles.wrapT = THREE.RepeatWrapping;
  tiles.repeat.set(6, 4);
  add(scene, new THREE.PlaneGeometry(16, 10), std(0xffffff, 0.5, { map: tiles }), [0, 5, -1.2], [0, 0, 0], [1, 1, 1], false);
  add(scene, new THREE.PlaneGeometry(16, 12), std(0xd8dce4, 0.8), [0, 0, 4], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  // counter + sink
  add(scene, new RoundedBoxGeometry(3.4, 2.0, 1.2, 3, 0.08), std(0xffffff, 0.4), [0, 1.0, -0.55]);
  add(scene, new THREE.CylinderGeometry(0.55, 0.45, 0.12, 32), std(0xdfe8f0, 0.2), [0, 2.0, -0.5], [0, 0, 0], [1, 1, 0.75], false);
  const chrome = std(0xc8ccd4, 0.15, { metalness: 0.8 });
  add(scene, new THREE.CylinderGeometry(0.05, 0.05, 0.4, 12), chrome, [0, 2.2, -1.0]);
  add(scene, new THREE.CylinderGeometry(0.04, 0.04, 0.35, 12), chrome, [0, 2.38, -0.85], [Math.PI / 2, 0, 0]);
  // mirror
  add(scene, new RoundedBoxGeometry(2.2, 1.8, 0.06, 3, 0.1), std(0xffffff, 0.4), [0, 3.7, -1.17]);
  add(scene, new THREE.PlaneGeometry(2.0, 1.6), new THREE.MeshStandardMaterial({ color: 0xbfe0f0, roughness: 0.05, metalness: 0.6 }), [0, 3.7, -1.13], [0, 0, 0], [1, 1, 1], false);
  // cup with toothbrush and toothpaste tube
  add(scene, new THREE.CylinderGeometry(0.16, 0.13, 0.36, 20), std(0xffcf33, 0.4), [1.1, 2.18, -0.6]);
  const cupBrush = makeBrush(false);
  cupBrush.g.scale.setScalar(0.5);
  cupBrush.g.position.set(1.08, 2.5, -0.6);
  cupBrush.g.rotation.z = 0.25;
  scene.add(cupBrush.g);
  const tube = add(scene, new THREE.CylinderGeometry(0.1, 0.12, 0.6, 16), std(0xffffff, 0.4), [-1.1, 2.08, -0.5], [0, 0.3, Math.PI / 2]);
  add(scene, new THREE.CylinderGeometry(0.06, 0.06, 0.1, 12), std(0x3fd0a0, 0.4), [-0.75, 2.08, -0.4], [0, 0.3, Math.PI / 2]);
  // Affan and the brush in his hand
  const aff = makeAffan();
  scene.add(aff.root);
  const brush = makeBrush(true);
  brush.g.scale.setScalar(0.55);
  scene.add(brush.g);
  return { scene, aff, brush, cupBrush };
}

// ------------------------------------------------------------- the tooth
export function buildTooth() {
  const st = makeStage({ top: 0xffe8ee, bot: 0xfff8f8, floor: null });
  const s = st.scene;
  // gum
  add(s, new THREE.SphereGeometry(4, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), std(0xf08a9a, 0.55), [0, -3.2, 0], [0, 0, 0], [1.4, 0.6, 0.8]);
  const tooth = makeTooth();
  tooth.g.scale.setScalar(3.2);
  tooth.g.position.set(0, -1.2, 0);
  s.add(tooth.g);
  const R = rng(92);
  // a hole (dark patch) on the crown
  const hole = add(s, new THREE.SphereGeometry(0.45, 20, 14), std(0x3a2418, 0.8), [0.3, 1.24, 0.35], [0, 0, 0], [1, 0.3, 1], false);
  // sugar crumbs
  const crumbs = Array.from({ length: 14 }, (_, i) => {
    const x = (R() - 0.5) * 2.0, z = -0.3 + R() * 1.1;
    const m = add(s, new THREE.BoxGeometry(0.26, 0.26, 0.26), std([0xffffff, 0xff9ad0, 0xffe08a][i % 3], 0.4), [x, 1.32 - 0.22 * (x * x + z * z), z], [R() * 3, R() * 3, 0], [1, 1, 1], false);
    m.userData = { p: m.position.clone() };
    return m;
  });
  // bacteria
  const bugs = Array.from({ length: 6 }, (_, i) => {
    const g = makeGerm([0xa05ae0, 0x7ad84a, 0xff7ab8][i % 3]);
    g.scale.setScalar(0.85);
    g.userData.home = V(-2.0 + i * 0.8, 1.9 + (i % 2) * 0.6, 0.6);
    s.add(g);
    return g;
  });
  // acid puffs
  const acid = Array.from({ length: 24 }, (_, i) => {
    const g = glow(0xd8e020, 0.5, 0);
    g.userData = { k: i % bugs.length, ph: R() };
    s.add(g);
    return g;
  });
  // fluoride shield and enamel shine
  const shield = add(s, new THREE.SphereGeometry(2.4, 40, 24), new THREE.MeshBasicMaterial({ color: 0x5ae0c0, transparent: true, opacity: 0, depthWrite: false }), [0, 0.3, 0.1], [0, 0, 0], [1, 0.8, 0.8], false);
  const shine = glow(0xffffff, 6, 0);
  shine.position.set(-0.4, 0.8, 1.4);
  s.add(shine);
  const brush = makeBrush(true);
  brush.g.scale.setScalar(2.4);
  brush.g.rotation.set(0, 0, Math.PI / 2);
  brush.g.visible = false;
  s.add(brush.g);
  // sugar 0..1 crumbs shown; bugs 0..1 visible; munch: bugs move to crumbs;
  // acid 0..1; hole 0..1; shield 0..1; brush: -1 off, else sweep phase; clean 0..1
  const set = (t, { sugar = 0, bugsOn = 0, munch = 0, acidOn = 0, holeK = 0, shieldK = 0, sweep = -1, clean = 0, shineK = 0 } = {}) => {
    crumbs.forEach((m, i) => {
      m.visible = sugar > 0.02 && clean < 0.95;
      m.position.copy(m.userData.p).add(V(clean * (6 + i * 0.3), 0, 0));
      m.scale.setScalar(Math.max(0.01, sugar * (1 - 0.5 * munch)));
    });
    bugs.forEach((g, i) => {
      g.visible = bugsOn > 0.02 && clean < 0.95;
      const target = crumbs[i * 2].userData.p.clone().add(V(0.25, 0.3, 0));
      g.position.copy(g.userData.home).lerp(target, munch).add(V(clean * (6 + i * 0.4), 0.05 * Math.sin(t * 4 + i), 0));
      g.scale.setScalar(0.85 * bugsOn);
      g.rotation.z = 0.2 * Math.sin(t * 5 + i);
    });
    acid.forEach((a) => {
      const u = a.userData;
      const k = (t * 0.6 + u.ph) % 1;
      const b = bugs[u.k];
      a.position.copy(b.position).add(V(0.4 * Math.sin(u.ph * 9), -0.2 - k * 0.3, 0.3 * Math.cos(u.ph * 7)));
      a.material.opacity = 0.9 * acidOn * Math.sin(k * Math.PI) * (1 - clean);
    });
    hole.visible = holeK > 0.02;
    hole.scale.set(holeK, holeK, 0.3 * holeK);
    shield.material.opacity = 0.35 * shieldK;
    shine.material.opacity = 0.9 * shineK;
    brush.g.visible = sweep >= 0;
    if (sweep >= 0) brush.g.position.set(-4 + 9 * sweep, 1.3 + 0.15 * Math.sin(t * 14), 0.4);
  };
  set(0);
  return { ...st, set, tooth };
}
