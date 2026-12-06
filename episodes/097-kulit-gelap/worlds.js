// Episode 097 sets:
//  - the Episode 069 beach with a sun hat for Affan (for the tip);
//  - the skin cells: a row of skin cells with purple nuclei, UV rays (purple
//    arrows) coming down from the sun, melanin makers at the bottom sending
//    brown melanin up to sit over each nucleus like a tiny umbrella; the skin
//    can darken, or burn red;
//  - the arm: a forearm with a sleeve that slides back to show the pale skin
//    that stayed covered;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glow } from '../../shared/props.js';
import { std, makeStage, canvasTex } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { buildBeach, A_BEACH } from '../069-ombak-laut/worlds.js';

export { A_BEACH };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

export function buildBeach97() {
  const w = buildBeach();
  w.mama.root.visible = false;
  const hat = new THREE.Group();
  w.aff.parts.head.add(hat);
  const straw = std(0xf2d48a, 0.8);
  add(hat, new THREE.CylinderGeometry(1.45, 1.45, 0.05, 40), straw, [0, 0.62, 0]);
  add(hat, new THREE.CylinderGeometry(0.78, 0.86, 0.55, 32), straw, [0, 0.9, 0]);
  add(hat, new THREE.CylinderGeometry(0.87, 0.87, 0.16, 32), std(0xff5c9a, 0.6), [0, 0.72, 0]);
  hat.visible = false;
  // skin material(s) to tan in the hook
  const skins = [];
  w.aff.root.traverse((o) => {
    if (o.isMesh && o.material && o.material.color) {
      const c = o.material.color;
      if (c.r > 0.75 && c.g > 0.45 && c.g < 0.78 && c.b > 0.3 && c.b < 0.62 && !skins.find((s) => s.m === o.material)) skins.push({ m: o.material, c0: c.clone() });
    }
  });
  const TAN = new THREE.Color(0x9a6038);
  const setTan = (k) => skins.forEach((s) => s.m.color.copy(s.c0).lerp(TAN, k));
  return { ...w, hat, setTan };
}

export function buildCells() {
  const st = makeStage({ top: 0xfff0d8, bot: 0xfff8ee, floor: null });
  const R = rng(97);
  const g = new THREE.Group();
  st.scene.add(g);
  const cellM = std(0xffd8b8, 0.6);
  const nucM = std(0x9a7cd8, 0.5);
  const melM = std(0x6a3a1a, 0.7);
  const cells = [];
  for (let i = 0; i < 7; i++) {
    const x = -4.2 + i * 1.4;
    const c = add(g, new THREE.SphereGeometry(0.66, 24, 18), cellM, [x, 2.2, 0], [0, 0, 0], [1, 0.85, 0.7]);
    add(g, new THREE.SphereGeometry(0.26, 16, 12), nucM, [x, 2.15, 0.35], [0, 0, 0], [1, 1, 0.6]);
    // melanin cap (umbrella) over the nucleus
    const cap = add(g, new THREE.SphereGeometry(0.3, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), melM, [x, 2.32, 0.38], [0, 0, 0], [1, 0.55, 0.6]);
    cells.push({ c, cap, x });
  }
  // melanin makers at the bottom
  const makers = [];
  for (let i = 0; i < 3; i++) {
    const m = new THREE.Group();
    m.position.set(-2.8 + i * 2.8, 1.0, 0.2);
    g.add(m);
    add(m, new THREE.SphereGeometry(0.34, 16, 12), std(0x8a5a3a, 0.6), [0, 0, 0]);
    for (let k = 0; k < 5; k++) {
      const a = -0.4 + k * 0.4 + Math.PI / 2;
      add(m, new THREE.CylinderGeometry(0.05, 0.05, 0.8, 6), std(0x8a5a3a, 0.6), [Math.cos(a) * 0.5, Math.sin(a) * 0.5, 0], [0, 0, a - Math.PI / 2]);
    }
    makers.push(m);
  }
  const dots = Array.from({ length: 21 }, (_, i) => {
    const d = add(g, new THREE.SphereGeometry(0.06, 8, 6), melM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    d.userData = { from: makers[i % 3].position.clone(), to: cells[i % 7].cap.position.clone(), ph: R() };
    return d;
  });
  // the skin surface line on top
  const top = add(g, new THREE.BoxGeometry(10.5, 0.25, 1.6), std(0xffc8a0, 0.6), [0, 3.0, -0.2]);
  // UV rays
  const sun = glow(0xfff2a0, 3.2, 0.9);
  sun.position.set(0, 7.5, -1);
  st.scene.add(sun);
  const uvM = new THREE.MeshBasicMaterial({ color: 0xa070ff, transparent: true, opacity: 0.9 });
  const rays = Array.from({ length: 7 }, (_, i) => {
    const r = new THREE.Group();
    g.add(r);
    add(r, new THREE.CylinderGeometry(0.05, 0.05, 1.2, 8), uvM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    add(r, new THREE.ConeGeometry(0.16, 0.32, 10), uvM, [0, -0.72, 0], [Math.PI, 0, 0], [1, 1, 1], false);
    r.userData = { x: -4.2 + i * 1.4, ph: i / 7 };
    return r;
  });
  const PALE = new THREE.Color(0xffc8a0), TANC = new THREE.Color(0xa06a40), BURN = new THREE.Color(0xf05a4a);
  // uv 0..1, mel 0..1 (melanin made), burn 0..1
  const set = (t, { uv = 0, mel = 0, burn = 0 } = {}) => {
    rays.forEach((r) => {
      const u = (t * 0.9 + r.userData.ph) % 1;
      r.visible = uv > 0.01;
      r.position.set(r.userData.x, 6.4 - u * 3.0, 0.3);
      r.scale.setScalar(uv);
    });
    cells.forEach(({ cap }) => {
      cap.visible = mel > 0.02;
      cap.scale.set(Math.max(0.001, mel), 0.55 * Math.max(0.001, mel), 0.6 * Math.max(0.001, mel));
    });
    dots.forEach((d) => {
      const u = ((t * 0.5 + d.userData.ph) % 1);
      d.visible = mel > 0.02 && mel < 0.98;
      d.position.copy(d.userData.from).lerp(d.userData.to, u);
    });
    top.material.color.copy(PALE).lerp(TANC, 0.7 * mel).lerp(BURN, burn);
    cellM.color.setHex(0xffd8b8).lerp(BURN, 0.6 * burn);
  };
  set(0);
  return { ...st, g, set };
}

export function buildArm97() {
  const st = makeStage({ top: 0xfff2d0, bot: 0xfffaf0, floor: null });
  const tex = canvasTex(128, 512, (g, W, H) => {
    const grad = g.createLinearGradient(0, H, 0, 0);
    grad.addColorStop(0, '#a86c42');
    grad.addColorStop(0.55, '#a86c42');
    grad.addColorStop(0.62, '#f0c8a0');
    grad.addColorStop(1, '#f0c8a0');
    g.fillStyle = grad;
    g.fillRect(0, 0, W, H);
  });
  const arm = new THREE.Group();
  st.scene.add(arm);
  add(arm, new THREE.CapsuleGeometry(0.9, 7, 12, 32), std(0xa86c42, 0.6), [0, 0, 0], [0, 0, 0], [1, 1, 0.8]);
  add(arm, new THREE.CylinderGeometry(0.915, 0.915, 3.4, 32, 1, true), std(0xf0c8a0, 0.6), [0, 2.1, 0], [0, 0, 0], [1, 1, 0.8]);
  add(arm, new THREE.SphereGeometry(0.915, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), std(0xf0c8a0, 0.6), [0, 3.8, 0], [0, 0, 0], [1, 1, 0.8]);
  const sleeve = add(arm, new THREE.CylinderGeometry(1.08, 1.08, 3.6, 32, 1, true), std(0x2f9bff, 0.8, { side: THREE.DoubleSide }), [0, 2.2, 0], [0, 0, 0], [1, 1, 0.85]);
  const set = (k) => { sleeve.position.y = 2.2 + 4.5 * k; };
  set(0);
  return { ...st, arm, sleeve, set };
}
