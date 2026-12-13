// Episode 126 sets:
//  - the Episode 038 kitchen (onion, knife, tears and Mama hidden) with Affan on
//    his stool; a soda can that Affan holds and opens (the tab lifts, a puff of
//    gas goes "psssh" and white foam bubbles up out of the top), the can on the
//    counter that shakes and then shoots a tall fountain of foam, and a small
//    glass with a little soda (plus a pile of sugar cubes) for the tip;
//  - the mini factory: a big clear bottle of orange soda on a conveyor belt, a
//    CO2 tank with a pump and a hose that pushes gas bubbles into the drink,
//    a red cap that screws on tight and a pressure gauge on the neck; when the
//    cap comes off the gas puffs out and the gauge needle drops;
//  - the glass close-up: a tall glass of orange soda where the tiny trapped gas
//    turns into little bubbles that rise to the top and pop;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add } from '../../shared/props.js';
import { std, canvasTex, makeStage, gradientSky } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { buildKitchen, ISLAND_TOP, AFF_POS } from '../038-bawang-menangis/worlds.js';

export { AFF_POS, ISLAND_TOP };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => 1 - Math.pow(1 - clamp(x), 3);
const AFF_SCALE = 0.52;

// ------------------------------------------------------------- textures
const bubbleTex = canvasTex(128, 128, (g, w) => {
  const c = w / 2;
  const r = g.createRadialGradient(c, c, w * 0.28, c, c, w * 0.48);
  r.addColorStop(0, 'rgba(255,255,255,0.08)');
  r.addColorStop(0.7, 'rgba(255,255,255,0.75)');
  r.addColorStop(0.9, 'rgba(255,255,255,1)');
  r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r;
  g.beginPath();
  g.arc(c, c, w * 0.48, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = 'rgba(255,255,255,0.95)';
  g.beginPath();
  g.ellipse(c - w * 0.15, c - w * 0.16, w * 0.09, w * 0.06, -0.7, 0, Math.PI * 2);
  g.fill();
});
const puffTex = canvasTex(128, 128, (g, w) => {
  const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
  r.addColorStop(0, 'rgba(255,255,255,1)');
  r.addColorStop(0.45, 'rgba(240,248,255,0.85)');
  r.addColorStop(0.8, 'rgba(190,215,240,0.4)');
  r.addColorStop(1, 'rgba(180,205,235,0)');
  g.fillStyle = r;
  g.fillRect(0, 0, w, w);
});
const ringTex = canvasTex(128, 128, (g, w) => {
  g.strokeStyle = 'rgba(255,255,255,1)';
  g.lineWidth = 10;
  g.beginPath();
  g.arc(w / 2, w / 2, w * 0.4, 0, Math.PI * 2);
  g.stroke();
});
function labelTex(word, bg0, bg1) {
  return canvasTex(1024, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, bg0);
    gr.addColorStop(1, bg1);
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,0.9)';
    g.beginPath();
    g.moveTo(0, h * 0.72);
    for (let x = 0; x <= w; x += 16) g.lineTo(x, h * 0.72 + Math.sin(x / 60) * 16);
    g.lineTo(w, h * 0.84);
    for (let x = w; x >= 0; x -= 16) g.lineTo(x, h * 0.84 + Math.sin(x / 60) * 16);
    g.fill();
    const R = rng(7);
    for (let i = 0; i < 26; i++) {
      g.strokeStyle = 'rgba(255,255,255,0.7)';
      g.lineWidth = 4;
      g.beginPath();
      g.arc(R() * w, R() * h * 0.6, 6 + R() * 14, 0, Math.PI * 2);
      g.stroke();
    }
    g.font = '900 120px Arial Black, Arial, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    for (const x of [w * 0.25, w * 0.75]) {
      g.lineWidth = 16;
      g.strokeStyle = '#7a1d12';
      g.strokeText(word, x, h * 0.4);
      g.fillStyle = '#ffffff';
      g.fillText(word, x, h * 0.4);
    }
  });
}

// ------------------------------------------------------------- the soda can
// origin at the bottom centre, 0.30 tall; the opening is on the +z side.
function makeCan() {
  const can = new THREE.Group();
  const silver = std(0xd9dee6, 0.25, { metalness: 0.75 });
  add(can, new THREE.CylinderGeometry(0.09, 0.09, 0.24, 36, 1, true), std(0xffffff, 0.35, { map: labelTex('SODA', '#ff8a1e', '#ff4d2e'), side: THREE.DoubleSide }), [0, 0.14, 0]);
  add(can, new THREE.CylinderGeometry(0.09, 0.075, 0.025, 36), silver, [0, 0.0125, 0]);
  add(can, new THREE.CylinderGeometry(0.078, 0.09, 0.03, 36), silver, [0, 0.275, 0]);
  add(can, new THREE.TorusGeometry(0.078, 0.008, 8, 36), silver, [0, 0.29, 0], [Math.PI / 2, 0, 0]);
  add(can, new THREE.CircleGeometry(0.076, 36), silver, [0, 0.291, 0], [-Math.PI / 2, 0, 0]);
  const hole = add(can, new THREE.CircleGeometry(0.024, 20), std(0x2a1a10, 0.8), [0, 0.293, 0.042], [-Math.PI / 2, 0, 0], [1, 1.35, 1], false);
  const tab = new THREE.Group();
  tab.position.set(0, 0.296, 0.01);
  can.add(tab);
  add(tab, new THREE.BoxGeometry(0.04, 0.006, 0.085), silver, [0, 0, -0.012], [0, 0, 0], [1, 1, 1], false);
  add(tab, new THREE.TorusGeometry(0.016, 0.005, 6, 16), silver, [0, 0.002, -0.045], [Math.PI / 2, 0, 0], [1, 1, 1], false);
  const setOpen = (k) => {
    hole.visible = k > 0.5;
    tab.rotation.x = -0.9 * Math.sin(Math.PI * clamp(k)) * (k < 1 ? 1 : 0) - 0.15 * (k >= 1 ? 1 : 0);
  };
  setOpen(0);
  return { can, setOpen, top: () => can.localToWorld(V(0, 0.3, 0.042)) };
}

// fizz around a can opening (world space): a puff of gas, foam that bubbles
// up out of the top and runs down the side, and a tall foam fountain.
function makeFizz(scene, seed = 126) {
  const g = new THREE.Group();
  scene.add(g);
  const R = rng(seed);
  const puffs = Array.from({ length: 12 }, () => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: 0xf4faff, transparent: true, opacity: 0, depthWrite: false }));
    s.userData = { a: R() * Math.PI * 2, r: 0.2 + R() * 0.8, up: 0.6 + R() * 0.6, sz: 0.6 + R() * 0.6 };
    s.renderOrder = 12;
    g.add(s);
    return s;
  });
  const foamM = std(0xffffff, 0.55, { emissive: 0xfff4e6, emissiveIntensity: 0.25 });
  const foam = Array.from({ length: 34 }, (_, i) => {
    const m = add(g, new THREE.SphereGeometry(1, 12, 8), foamM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.userData = { a: R() * Math.PI * 2, r: R(), y: R(), s: 0.6 + R() * 0.6, drip: i >= 24 };
    return m;
  });
  const jetM = std(0xffffff, 0.5, { emissive: 0xffe9d0, emissiveIntensity: 0.3 });
  const jet = Array.from({ length: 70 }, () => {
    const m = add(g, new THREE.SphereGeometry(1, 10, 8), jetM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.userData = { ph: R(), a: R() * Math.PI * 2, sp: R(), s: 0.6 + R() * 0.7 };
    return m;
  });
  // can: the can group (for the side drips); top: world point at the opening
  const set = (t, top, can, { psh = 0, foamK = 0, jet: jk = 0, jetH = 1.6, scale = 1 } = {}) => {
    g.visible = true;
    puffs.forEach((s) => {
      const u = s.userData;
      const v = clamp(psh);
      s.visible = psh > 0 && psh < 1;
      const d = ease(v) * u.r * 0.25 * scale;
      s.position.set(top.x + Math.cos(u.a) * d, top.y + ease(v) * u.up * 0.35 * scale, top.z + Math.sin(u.a) * d);
      const sz = (0.06 + 0.3 * ease(v)) * u.sz * scale;
      s.scale.set(sz, sz, 1);
      s.material.opacity = 0.95 * Math.min(1, v * 6) * (1 - v);
    });
    foam.forEach((m) => {
      const u = m.userData;
      if (foamK <= 0.01) { m.visible = false; return; }
      m.visible = true;
      if (!u.drip) {
        // a dome of foam over the opening, bigger with foamK
        const r = 0.06 * u.r * foamK * scale;
        const y = (0.01 + 0.07 * u.y * foamK + 0.004 * Math.sin(t * 9 + u.a)) * scale;
        m.position.set(top.x + Math.cos(u.a) * r, top.y + y - 0.01, top.z - 0.02 * scale + Math.sin(u.a) * r * 0.8);
        m.scale.setScalar((0.016 + 0.018 * foamK) * u.s * scale);
      } else {
        // foam running down the front of the can
        const k = clamp(foamK * 1.4 - 0.3);
        const a = (u.a - Math.PI) * 0.25;
        const yl = 0.29 - k * (0.06 + 0.12 * u.y);
        const p = can.localToWorld(V(Math.sin(a) * 0.092, yl, Math.cos(a) * 0.092));
        m.position.copy(p);
        m.visible = k > 0.02;
        m.scale.setScalar(0.016 * u.s * scale * Math.min(1, k * 3));
      }
    });
    jet.forEach((m) => {
      const u = m.userData;
      if (jk <= 0.01) { m.visible = false; return; }
      m.visible = true;
      const v = (t * 1.6 + u.ph) % 1;
      const h = jetH * jk * (0.75 + 0.25 * u.sp);
      const y = 4 * h * v * (1 - v * 0.75);
      const spread = (0.03 + 0.5 * v * v) * jk * (0.4 + u.sp);
      m.position.set(top.x + Math.cos(u.a) * spread, top.y + y, top.z + Math.sin(u.a) * spread);
      m.scale.setScalar((0.022 + 0.03 * v) * u.s);
    });
  };
  return { g, set };
}

// ------------------------------------------------------------- kitchen
export const CAN_AT = V(0.95, ISLAND_TOP, -0.62);
export function buildKitchen126() {
  const k = buildKitchen();
  for (const o of [k.onion, k.coldOnion, k.knife, k.shine, ...(k.pieces || []), ...(k.tears || [])]) if (o) o.visible = false;
  k.mama.root.visible = false;
  const s = k.scene;
  const rf = new THREE.DirectionalLight(0xfff2e6, 1.0);
  rf.position.set(-0.5, 3.0, -4.0);
  rf.target.position.set(1.75, 1.4, -0.35);
  s.add(rf, rf.target);
  const C = makeCan();
  s.add(C.can);
  const fizz = makeFizz(s);
  // sugar cubes beside the can (for the tip)
  const sugar = new THREE.Group();
  sugar.position.set(CAN_AT.x - 0.32, ISLAND_TOP, CAN_AT.z + 0.05);
  s.add(sugar);
  const cubeM = std(0xffffff, 0.75);
  [[0, 0, 0], [0.07, 0, 0.01], [0.14, 0, -0.01], [0.035, 0.062, 0], [0.105, 0.062, 0], [0.07, 0.124, 0], [-0.07, 0, 0.04], [0.2, 0, 0.05]].forEach(([x, y, z], i) =>
    add(sugar, new THREE.BoxGeometry(0.06, 0.06, 0.06), cubeM, [x, y + 0.031, z], [0, i * 0.3, 0]));
  // a small glass with a little soda (held for the tip)
  const glass = new THREE.Group();
  s.add(glass);
  add(glass, new THREE.CylinderGeometry(0.075, 0.065, 0.17, 28, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false }), [0, 0.085, 0], [0, 0, 0], [1, 1, 1], false).renderOrder = 6;
  add(glass, new THREE.CylinderGeometry(0.065, 0.065, 0.012, 28), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.5 }), [0, 0.006, 0], [0, 0, 0], [1, 1, 1], false);
  add(glass, new THREE.CylinderGeometry(0.068, 0.065, 0.05, 28), new THREE.MeshStandardMaterial({ color: 0xff8a1e, roughness: 0.2, transparent: true, opacity: 0.8 }), [0, 0.037, 0], [0, 0, 0], [1, 1, 1], false).renderOrder = 5;
  const R = rng(9);
  for (let i = 0; i < 6; i++) add(glass, new THREE.SphereGeometry(0.008, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), [(R() - 0.5) * 0.08, 0.02 + R() * 0.04, 0.03 + R() * 0.03], [0, 0, 0], [1, 1, 1], false);
  const hand = k.aff.parts.arms.R.hand;
  // held: 'can' | 'glass' | null; open 0..1 tab; psh 0..1 puff; foam 0..1;
  // shake 0..1 wobble; jet 0..1 fountain; tip: sugar cubes on show
  const set = (t, { held = null, open = 0, psh = 0, foam = 0, shake = 0, jet = 0, tip = 0 } = {}) => {
    if (held === 'can') {
      if (C.can.parent !== hand) hand.add(C.can);
      C.can.position.set(0, -0.12, 0.16);
      C.can.rotation.set(0, 0, 0);
      C.can.scale.setScalar(1.1 / AFF_SCALE);
    } else {
      if (C.can.parent !== s) s.add(C.can);
      C.can.position.copy(CAN_AT);
      C.can.position.x += 0.012 * shake * Math.sin(t * 47);
      C.can.rotation.set(0.02 * shake * Math.sin(t * 39), 0.4, 0.12 * shake * Math.sin(t * 31));
      C.can.scale.setScalar(1);
    }
    if (held === 'glass') {
      if (glass.parent !== hand) hand.add(glass);
      glass.position.set(0, -0.1, 0.16);
      glass.rotation.set(0, 0, 0);
      glass.scale.setScalar(1.2 / AFF_SCALE);
      glass.visible = true;
    } else {
      glass.visible = false;
    }
    sugar.visible = tip > 0;
    C.setOpen(open);
    k.aff.root.updateMatrixWorld(true);
    C.can.updateMatrixWorld(true);
    const sc = held === 'can' ? 1.1 : 1;
    fizz.set(t, C.top(), C.can, { psh, foamK: foam, jet, scale: sc });
  };
  set(0);
  return { ...k, can: C.can, canTop: C.top, sugar, glass, set };
}

// ------------------------------------------------------------- the factory
// bottle units: 3.0 tall, centred on x = 0, standing on the belt at y = 0.
const NECK_Y = 2.85;
export function buildFactory126() {
  const st = makeStage({ top: 0x8fd0ff, bot: 0xfff2dc, floor: 0xcfd9e8, radius: 10 });
  const scene = st.scene;
  const R = rng(1260);
  // back wall with big turning gears
  const wall = add(scene, new THREE.PlaneGeometry(30, 14), std(0xe6f1ff, 0.9), [0, 5, -5], [0, 0, 0], [1, 1, 1], false);
  wall.receiveShadow = true;
  const gears = [];
  const gear = (x, y, r, col, dir) => {
    const gg = new THREE.Group();
    gg.position.set(x, y, -4.8);
    scene.add(gg);
    const m = std(col, 0.5);
    add(gg, new THREE.CylinderGeometry(r, r, 0.2, 32), m, [0, 0, 0], [Math.PI / 2, 0, 0]);
    add(gg, new THREE.CylinderGeometry(r * 0.3, r * 0.3, 0.24, 20), std(0xffffff, 0.5), [0, 0, 0], [Math.PI / 2, 0, 0]);
    const n = Math.round(r * 9);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      add(gg, new THREE.BoxGeometry(0.3, 0.32, 0.2), m, [Math.cos(a) * (r + 0.1), Math.sin(a) * (r + 0.1), 0], [0, 0, a]);
    }
    gears.push([gg, dir / r]);
  };
  gear(-4.2, 5.4, 1.3, 0xffcf33, 1);
  gear(-2.2, 6.6, 0.8, 0xff8a5a, -1);
  gear(4.0, 5.8, 1.1, 0x5ac8a0, -1);
  gear(5.6, 4.2, 0.7, 0x8f7aff, 1);
  // pipes along the wall
  add(scene, new THREE.CylinderGeometry(0.16, 0.16, 30, 16), std(0xb8c4d6, 0.4, { metalness: 0.3 }), [0, 8.2, -4.6], [0, 0, Math.PI / 2]);
  // conveyor belt
  const beltY = -0.05;
  add(scene, new THREE.BoxGeometry(14, 0.3, 1.8), std(0x3c4454, 0.7), [0, beltY - 0.15, 0]);
  add(scene, new THREE.BoxGeometry(14, 0.05, 1.9), std(0xffcf33, 0.5), [0, beltY - 0.32, 0]);
  const rollers = [];
  for (let i = 0; i < 14; i++) rollers.push(add(scene, new THREE.CylinderGeometry(0.12, 0.12, 1.85, 12), std(0x9aa4b4, 0.3, { metalness: 0.5 }), [-6.5 + i, beltY - 0.42, 0], [Math.PI / 2, 0, 0]));
  for (const x of [-6, 6]) add(scene, new THREE.BoxGeometry(0.2, 1.6, 1.6), std(0x6a7488, 0.6), [x, -0.9, 0]);

  // a bottle profile (lathe)
  const prof = [[0.001, 0], [0.5, 0], [0.56, 0.08], [0.56, 1.85], [0.5, 2.15], [0.3, 2.5], [0.19, 2.66], [0.19, NECK_Y]];
  const lathe = (sc, y0 = 0, ymax = 99) => new THREE.LatheGeometry(prof.filter((p) => p[1] <= ymax).map(([r, y]) => new THREE.Vector2(r * sc, y0 + y * sc)), 40);
  const glassM = new THREE.MeshPhysicalMaterial({ color: 0xe8f6ff, roughness: 0.05, transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false, clearcoat: 1 });
  const makeBottle = (x, scale, withLiquid = true) => {
    const b = new THREE.Group();
    b.position.set(x, beltY, 0);
    b.scale.setScalar(scale);
    scene.add(b);
    add(b, lathe(1), glassM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false).renderOrder = 6;
    add(b, new THREE.TorusGeometry(0.2, 0.03, 8, 30), glassM, [0, NECK_Y - 0.02, 0], [Math.PI / 2, 0, 0], [1, 1, 1], false);
    if (withLiquid) {
      const liq = add(b, new THREE.CylinderGeometry(0.53, 0.5, 1.95, 40), new THREE.MeshStandardMaterial({ color: 0xff9a1e, roughness: 0.15, transparent: true, opacity: 0.55, depthWrite: false }), [0, 0.06 + 0.975, 0], [0, 0, 0], [1, 1, 1], false);
      liq.renderOrder = 4;
      add(b, new THREE.CylinderGeometry(0.565, 0.565, 0.42, 40, 1, true), std(0xffffff, 0.4, { map: labelTex('SODA', '#ff4d5e', '#d8283a'), side: THREE.DoubleSide }), [0, 0.55, 0], [0, 0, 0], [1, 1, 1], false);
    }
    return b;
  };
  const bottle = makeBottle(0, 1);
  const side = [makeBottle(-3.4, 0.62), makeBottle(3.4, 0.62)];
  // side bottles already have red caps
  const capM = std(0xff3b4e, 0.4);
  const makeCap = (parent) => {
    const c = new THREE.Group();
    parent.add(c);
    add(c, new THREE.CylinderGeometry(0.23, 0.23, 0.22, 32), capM, [0, 0.11, 0]);
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      add(c, new THREE.BoxGeometry(0.025, 0.2, 0.03), std(0xd8283a, 0.5), [Math.cos(a) * 0.232, 0.11, Math.sin(a) * 0.232], [0, -a, 0], [1, 1, 1], false);
    }
    add(c, new THREE.CylinderGeometry(0.2, 0.2, 0.01, 32), std(0xffffff, 0.4), [0, 0.224, 0], [0, 0, 0], [1, 1, 1], false);
    return c;
  };
  side.forEach((b) => makeCap(b).position.y = NECK_Y - 0.12);
  const cap = makeCap(bottle);

  // CO2 tank + pump on the left
  const tank = new THREE.Group();
  tank.position.set(-2.3, 0, -0.5);
  scene.add(tank);
  const co2Tex = canvasTex(512, 512, (g, w) => {
    g.fillStyle = '#3fa2ff';
    g.fillRect(0, 0, w, w);
    g.fillStyle = '#ffffff';
    g.font = '900 150px Arial Black, Arial, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('CO', w * 0.46, w * 0.5);
    g.font = '900 90px Arial Black, Arial, sans-serif';
    g.fillText('2', w * 0.78, w * 0.6);
  });
  add(tank, new THREE.CylinderGeometry(0.55, 0.55, 2.2, 32), std(0xffffff, 0.35, { map: co2Tex }), [0, 1.3, 0], [0, -Math.PI / 2, 0]);
  add(tank, new THREE.SphereGeometry(0.55, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), std(0x3fa2ff, 0.35), [0, 2.4, 0]);
  add(tank, new THREE.CylinderGeometry(0.62, 0.62, 0.2, 32), std(0x2f6fd8, 0.4), [0, 0.1, 0]);
  add(tank, new THREE.CylinderGeometry(0.1, 0.1, 0.35, 16), std(0x9aa4b4, 0.3, { metalness: 0.6 }), [0, 3.0, 0]);
  // pump box with a plunger
  const pumpBox = add(tank, new THREE.BoxGeometry(0.7, 0.5, 0.6), std(0xffcf33, 0.45), [0, 3.35, 0]);
  void pumpBox;
  const plunger = new THREE.Group();
  plunger.position.set(0, 3.6, 0);
  tank.add(plunger);
  add(plunger, new THREE.CylinderGeometry(0.05, 0.05, 0.6, 12), std(0x9aa4b4, 0.3, { metalness: 0.6 }), [0, 0.3, 0]);
  add(plunger, new THREE.BoxGeometry(0.6, 0.1, 0.14), std(0x2a2f3a, 0.5), [0, 0.62, 0]);
  // hose from the pump over to the bottle mouth (in world space)
  const hoseG = new THREE.Group();
  scene.add(hoseG);
  const hoseCurve = new THREE.CatmullRomCurve3([V(-1.95, 3.35, -0.5), V(-1.2, 3.75, -0.25), V(-0.35, 3.95, 0), V(0, 3.6, 0), V(0, 3.05, 0)]);
  add(hoseG, new THREE.TubeGeometry(hoseCurve, 40, 0.09, 12), new THREE.MeshPhysicalMaterial({ color: 0xbfe6ff, roughness: 0.1, transparent: true, opacity: 0.4, depthWrite: false }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false).renderOrder = 7;
  add(hoseG, new THREE.CylinderGeometry(0.13, 0.09, 0.22, 16), std(0x9aa4b4, 0.3, { metalness: 0.6 }), [0, 3.02, 0]);
  // gas bubbles (blue-ish rings)
  const gasM = new THREE.SpriteMaterial({ map: bubbleTex, color: 0x9fdcff, transparent: true, depthWrite: false });
  const hoseB = Array.from({ length: 16 }, (_, i) => {
    const sp = new THREE.Sprite(gasM);
    sp.userData = { ph: i / 16 };
    sp.renderOrder = 9;
    scene.add(sp);
    return sp;
  });
  // gas inside the drink: tiny dots squeezed in, later bubbles that rise
  const inM = new THREE.SpriteMaterial({ map: bubbleTex, color: 0xffffff, transparent: true, depthWrite: false });
  const inside = Array.from({ length: 140 }, () => {
    const sp = new THREE.Sprite(inM);
    const a = R() * Math.PI * 2, r = Math.sqrt(R()) * 0.44;
    sp.userData = { x: Math.cos(a) * r, z: Math.sin(a) * r * 0.6 + 0.1, y: 0.15 + R() * 1.75, o: R(), sp: 0.6 + R() * 0.7 };
    sp.renderOrder = 8;
    scene.add(sp);
    return sp;
  });
  // pressure gauge on a little pipe from the neck
  const gauge = new THREE.Group();
  gauge.position.set(0.85, beltY + 2.55, 0.1);
  scene.add(gauge);
  add(scene, new THREE.CylinderGeometry(0.05, 0.05, 0.6, 12), std(0x9aa4b4, 0.3, { metalness: 0.6 }), [0.5, beltY + 2.55, 0.05], [0, 0, Math.PI / 2]);
  const faceTex = canvasTex(512, 512, (g, w) => {
    const c = w / 2;
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.arc(c, c, w * 0.48, 0, Math.PI * 2);
    g.fill();
    const a0 = Math.PI * 0.75, a1 = Math.PI * 2.25;
    const seg = [['#2fbf5f', 0, 0.4], ['#ffcf33', 0.4, 0.7], ['#ff4d5e', 0.7, 1]];
    for (const [col, u0, u1] of seg) {
      g.strokeStyle = col;
      g.lineWidth = 46;
      g.beginPath();
      g.arc(c, c, w * 0.36, a0 + (a1 - a0) * u0, a0 + (a1 - a0) * u1);
      g.stroke();
    }
    g.strokeStyle = '#2a2f3a';
    g.lineWidth = 8;
    for (let i = 0; i <= 10; i++) {
      const a = a0 + ((a1 - a0) * i) / 10;
      g.beginPath();
      g.moveTo(c + Math.cos(a) * w * 0.25, c + Math.sin(a) * w * 0.25);
      g.lineTo(c + Math.cos(a) * w * 0.3, c + Math.sin(a) * w * 0.3);
      g.stroke();
    }
  });
  add(gauge, new THREE.CylinderGeometry(0.42, 0.42, 0.12, 40), std(0x9aa4b4, 0.3, { metalness: 0.6 }), [0, 0, -0.06], [Math.PI / 2, 0, 0]);
  add(gauge, new THREE.CircleGeometry(0.37, 40), new THREE.MeshBasicMaterial({ map: faceTex }), [0, 0, 0.005], [0, 0, 0], [1, 1, 1], false);
  add(gauge, new THREE.TorusGeometry(0.39, 0.04, 10, 40), std(0x6a7488, 0.3, { metalness: 0.6 }), [0, 0, 0.01]);
  const needle = new THREE.Group();
  needle.position.z = 0.03;
  gauge.add(needle);
  add(needle, new THREE.BoxGeometry(0.03, 0.3, 0.015), new THREE.MeshBasicMaterial({ color: 0x2a2f3a }), [0, 0.13, 0], [0, 0, 0], [1, 1, 1], false);
  add(needle, new THREE.CylinderGeometry(0.045, 0.045, 0.03, 16), new THREE.MeshBasicMaterial({ color: 0xff3b4e }), [0, 0, 0.01], [Math.PI / 2, 0, 0], [1, 1, 1], false);
  // the gas puff when the cap comes off
  const puffs = Array.from({ length: 16 }, () => {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: 0xeaf6ff, transparent: true, opacity: 0, depthWrite: false }));
    sp.userData = { a: R() * Math.PI * 2, r: R(), up: 0.6 + R() * 0.6, sz: 0.6 + R() * 0.6 };
    sp.renderOrder = 11;
    scene.add(sp);
    return sp;
  });

  // pump 0..1 (gas flowing); fill 0..1 (gas squeezed in); hose 0..1 (hose in
  // place; 0 = lifted away); cap: 0 above, 1 screwed on; uncap 0..1 cap
  // unscrews and lifts away; pressure 0..1 needle; psh 0..1 puff; rise 0..1
  // trapped gas turns into rising bubbles
  const set = (t, { pump = 0, fill = 0, hose = 1, cap: ck = 0, uncap = 0, pressure = 0, psh = 0, rise = 0 } = {}) => {
    gears.forEach(([gg, w]) => (gg.rotation.z = t * 0.6 * w));
    rollers.forEach((r) => (r.rotation.y = t * 3));
    plunger.position.y = 3.6 - 0.25 * pump * (0.5 + 0.5 * Math.sin(t * 12));
    const hy = (1 - ease(hose)) * 1.5;
    hoseG.position.set(-(1 - ease(hose)) * 0.6, hy, 0);
    hoseG.visible = hose > 0.01;
    hoseB.forEach((b) => {
      const v = (t * 0.9 + b.userData.ph) % 1;
      b.visible = pump > 0.05 && hose > 0.99;
      if (!b.visible) return;
      if (v < 0.85) {
        b.position.copy(hoseCurve.getPoint(v / 0.85));
        b.scale.setScalar(0.17);
      } else {
        const u = (v - 0.85) / 0.15;
        b.position.set(0, 2.95 - u * 1.0, 0.05);
        b.scale.setScalar(0.17 * (1 - 0.6 * u));
      }
    });
    // cap: comes down, then turns as it screws on; uncap turns it back and lifts it away
    const down = ease(clamp(ck * 1.6));
    const turn = clamp(ck * 1.6 - 0.6);
    const u = clamp(uncap);
    const lift = ease(clamp(u * 1.6 - 0.5));
    cap.position.set(lift * 0.9, NECK_Y - 0.12 + (1 - down) * 1.4 + lift * 0.7, lift * 0.2);
    cap.rotation.set(0, turn * Math.PI * 3 - clamp(u * 1.6) * Math.PI * 2, -lift * 0.6);
    cap.visible = ck > 0.01;
    needle.rotation.z = -(-0.75 + 1.5 * clamp(pressure)) * Math.PI * 0.95 + 0.02 * Math.sin(t * 30) * pressure;
    inside.forEach((sp, i) => {
      const d = sp.userData;
      const on = i / inside.length < fill;
      sp.visible = on;
      if (!on) return;
      if (rise > 0.01) {
        const v = (t * 0.35 * d.sp + d.o) % 1;
        const y = d.y + (2.05 - d.y) * v * rise;
        sp.position.set(d.x * 1.0, beltY + Math.min(y, 2.0), d.z);
        sp.scale.setScalar(0.035 + 0.07 * rise * (0.5 + 0.5 * v));
      } else {
        sp.position.set(d.x + 0.006 * Math.sin(t * 20 + i), beltY + d.y, d.z);
        sp.scale.setScalar(0.04);
      }
    });
    const top = V(0, beltY + NECK_Y + 0.05, 0);
    puffs.forEach((sp) => {
      const d = sp.userData;
      const v = clamp(psh);
      sp.visible = psh > 0 && psh < 1;
      const r = ease(v) * d.r * 0.7;
      sp.position.set(top.x + Math.cos(d.a) * r, top.y + ease(v) * d.up * 1.1, top.z + Math.sin(d.a) * r * 0.5);
      const sz = (0.2 + 1.0 * ease(v)) * d.sz;
      sp.scale.set(sz, sz, 1);
      sp.material.opacity = 0.95 * Math.min(1, v * 6) * (1 - v);
    });
  };
  set(0);
  return { scene, sky: st.sky, set, bottleTop: () => V(0, beltY + NECK_Y + 0.15, 0), gauge: () => gauge.position.clone(), tank: () => V(-2.3, 2.0, 0), mid: () => V(0, 1.1, 0.3) };
}

// ------------------------------------------------------------- glass close-up
export function buildGlass126() {
  const scene = new THREE.Scene();
  scene.add(gradientSky(0xffe7b8, 0xfff8ee, -0.2, 0.6));
  scene.add(new THREE.HemisphereLight(0xffffff, 0xd8c8b0, 1.4));
  const key = new THREE.DirectionalLight(0xfff4e8, 2.0);
  key.position.set(-3, 6, 6);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xdcecff, 0.7);
  fill.position.set(4, 3, 5);
  scene.add(fill);
  // table top
  add(scene, new THREE.BoxGeometry(14, 0.3, 6), std(0xf2c18f, 0.6), [0, -0.15, 0]);
  add(scene, new THREE.BoxGeometry(14.2, 0.06, 6.2), std(0xffffff, 0.35), [0, 0.02, 0]);
  const R = rng(1261);
  const H = 3.0, RT = 1.0, RB = 0.85, LH = 2.45;
  const glassM = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.04, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false, clearcoat: 1 });
  add(scene, new THREE.CylinderGeometry(RT, RB, H, 48, 1, true), glassM, [0, 0.05 + H / 2, 0], [0, 0, 0], [1, 1, 1], false).renderOrder = 9;
  add(scene, new THREE.CylinderGeometry(RB, RB, 0.1, 48), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.45 }), [0, 0.1, 0], [0, 0, 0], [1, 1, 1], false);
  add(scene, new THREE.TorusGeometry(RT, 0.03, 8, 48), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.6 }), [0, 0.05 + H, 0], [Math.PI / 2, 0, 0], [1, 1, 1], false);
  const rAt = (y) => RB + ((RT - RB) * (y - 0.05)) / H;
  const liq = add(scene, new THREE.CylinderGeometry(rAt(0.15 + LH) - 0.03, RB - 0.03, LH, 48), new THREE.MeshStandardMaterial({ color: 0xff9a1e, roughness: 0.15, transparent: true, opacity: 0.62, depthWrite: false }), [0, 0.15 + LH / 2, 0], [0, 0, 0], [1, 1, 1], false);
  liq.renderOrder = 4;
  const SURF = 0.15 + LH;
  add(scene, new THREE.CircleGeometry(rAt(SURF) - 0.03, 48), new THREE.MeshStandardMaterial({ color: 0xffc070, roughness: 0.1, transparent: true, opacity: 0.7, depthWrite: false }), [0, SURF, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false).renderOrder = 5;
  // a striped straw
  const strawTex = canvasTex(64, 512, (g, w, h) => {
    for (let i = 0; i < 16; i++) {
      g.fillStyle = i % 2 ? '#ffffff' : '#ff4d5e';
      g.fillRect(0, (i * h) / 16, w, h / 16);
    }
  });
  add(scene, new THREE.CylinderGeometry(0.06, 0.06, 3.6, 16), std(0xffffff, 0.4, { map: strawTex }), [0.55, 2.0, -0.45], [0.12, 0, -0.18]);
  // foam band at the top
  const foamM = std(0xffffff, 0.55, { emissive: 0xfff4e6, emissiveIntensity: 0.25 });
  const foam = Array.from({ length: 60 }, (_, i) => {
    const a = (i / 60) * Math.PI * 2 + R() * 0.1;
    const r = rAt(SURF) - 0.08 - R() * 0.12;
    return add(scene, new THREE.SphereGeometry(0.05 + R() * 0.04, 10, 8), foamM, [Math.cos(a) * r, SURF + 0.02, Math.sin(a) * r], [0, 0, 0], [1, 1, 1], false);
  });
  // bubbles: rise from the bottom (and from little spots on the glass)
  const bM = new THREE.SpriteMaterial({ map: bubbleTex, color: 0xffffff, transparent: true, depthWrite: false });
  const N = 170;
  const bubbles = Array.from({ length: N }, () => {
    const sp = new THREE.Sprite(bM);
    const a = R() * Math.PI * 2, r = Math.sqrt(R()) * 0.75;
    sp.userData = { x: Math.cos(a) * r, z: Math.sin(a) * r, y0: 0.2 + R() * 0.3, ph: R(), sp: 0.7 + R() * 0.6, sz: 0.6 + R() * 0.7, y: 0.25 + R() * 2.1 };
    sp.renderOrder = 8;
    scene.add(sp);
    return sp;
  });
  // pops: little rings at the surface
  const pops = Array.from({ length: 18 }, () => {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: ringTex, color: 0xffffff, transparent: true, opacity: 0, depthWrite: false }));
    const a = R() * Math.PI * 2, r = Math.sqrt(R()) * 0.75;
    sp.userData = { x: Math.cos(a) * r, z: Math.sin(a) * r, ph: R() };
    sp.renderOrder = 12;
    scene.add(sp);
    return sp;
  });
  const dropM = new THREE.MeshBasicMaterial({ color: 0xffe0b0, transparent: true, opacity: 0.9 });
  const drops = pops.map((p) => add(scene, new THREE.SphereGeometry(0.03, 8, 6), dropM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false));
  // rise 0..1: trapped gas becomes rising bubbles; pop 0..1 surface popping
  const set = (t, { rise = 0, pop = 0, trapped = 1 } = {}) => {
    bubbles.forEach((sp) => {
      const d = sp.userData;
      if (rise < 0.01) {
        // tiny trapped gas, scattered through the drink
        sp.visible = trapped > 0.01;
        sp.position.set(d.x + 0.01 * Math.sin(t * 13 + d.ph * 9), d.y, d.z);
        sp.scale.setScalar(0.04);
        return;
      }
      sp.visible = true;
      const v = (t * 0.42 * d.sp + d.ph) % 1;
      // trapped ones first drift up from where they were, then the loop
      const y = d.y0 + (SURF - 0.06 - d.y0) * v;
      sp.position.set(d.x + 0.03 * Math.sin(t * 4 + d.ph * 20), y, d.z);
      sp.scale.setScalar((0.05 + 0.1 * v) * d.sz * (0.4 + 0.6 * rise));
    });
    pops.forEach((p, i) => {
      const d = p.userData;
      const v = (t * 1.3 + d.ph) % 1;
      p.visible = pop > 0.01;
      p.position.set(d.x, SURF + 0.06, d.z);
      p.scale.setScalar(0.06 + 0.3 * v);
      p.material.opacity = pop * (1 - v);
      const dr = drops[i];
      dr.visible = pop > 0.01 && v < 0.5;
      dr.position.set(d.x + 0.1 * v, SURF + 0.08 + 0.9 * v * (1 - 2 * v) + 0.25 * v, d.z);
    });
    foam.forEach((m, i) => (m.position.y = SURF + 0.02 + 0.015 * Math.sin(t * 6 + i) * pop));
  };
  set(0);
  return { scene, set, surf: () => V(0, SURF, 0), mid: () => V(0, 1.3, 0) };
}
