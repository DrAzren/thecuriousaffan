// Episode 075 sets:
//  - the Episode 053 park on a hot day: Affan with an ice-cream cone that
//    melts and drips onto his hand (and a shady tree for the tip);
//  - the recipe stage: milk, sugar and water going into a frosty freezer;
//  - the micro stage: tiny ice crystals and air bubbles inside ice cream, hit
//    by warm air until the crystals melt into drops;
//  - the race stage: two cones side by side, one in hot sunshine and one in a
//    cool room, melting at different speeds;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng } from '../../shared/core.js';
import { add, glow, glowTex } from '../../shared/props.js';
import { std, makeStage, canvasTex } from '../../shared/epkit.js';
import { RoundedBoxGeometry } from '../005-bulan-ikut-kereta/worlds.js';
import { buildPark53, A_PK } from '../053-siang-malam/worlds.js';

export { A_PK };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

const waffle = canvasTex(256, 256, (g, w, h) => {
  g.fillStyle = '#d8964a';
  g.fillRect(0, 0, w, h);
  g.strokeStyle = '#a8662a';
  g.lineWidth = 10;
  for (let i = -w; i < w * 2; i += 48) {
    g.beginPath();
    g.moveTo(i, 0);
    g.lineTo(i + h, h);
    g.moveTo(i, h);
    g.lineTo(i + h, 0);
    g.stroke();
  }
});

// an ice-cream cone: tip at the origin, scoops on top (~1 unit tall)
export function makeCone(colors = [0xff9ac8, 0xfff4e0]) {
  const g = new THREE.Group();
  add(g, new THREE.ConeGeometry(0.22, 0.62, 24, 1, true), std(0xffffff, 0.7, { map: waffle, side: THREE.DoubleSide }), [0, 0.31, 0], [Math.PI, 0, 0]);
  const scoops = colors.map((c, i) => add(g, new THREE.SphereGeometry(0.22, 24, 16), std(c, 0.45), [0, 0.68 + i * 0.26, 0]));
  const puddle = add(g, new THREE.SphereGeometry(0.26, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), std(colors[0], 0.4), [0, 0.6, 0], [0, 0, 0], [1, 0.3, 1]);
  const drips = Array.from({ length: 5 }, (_, i) => {
    const a = (i / 5) * Math.PI * 2 + 0.3;
    const d = add(g, new THREE.CapsuleGeometry(0.035, 0.1, 4, 8), std(colors[0], 0.4), [Math.cos(a) * 0.2, 0.55, Math.sin(a) * 0.2], [0, 0, 0], [1, 1, 1], false);
    d.userData = { a };
    return d;
  });
  // melt 0..1: scoops sag and shrink, drips run down
  const melt = (t, k) => {
    scoops.forEach((s, i) => {
      const sh = 1 - 0.45 * k;
      s.scale.set(1 + 0.15 * k, sh * (1 - 0.25 * k), 1 + 0.15 * k);
      s.position.y = 0.68 + i * 0.26 * (1 - 0.6 * k) - 0.06 * k;
    });
    puddle.scale.set(1 + 0.3 * k, 0.3 + 0.2 * k, 1 + 0.3 * k);
    drips.forEach((d, i) => {
      d.visible = k > 0.1;
      const run = ((t * 0.35 + i * 0.21) % 1) * k;
      d.position.y = 0.55 - run * 0.6;
      d.scale.set(1, 1 + 2 * run, 1);
    });
  };
  melt(0, 0);
  return { g, melt, scoops };
}

// ------------------------------------------------------------------ park
export function buildPark() {
  const w = buildPark53();
  w.ball.visible = false;
  const cone = makeCone();
  cone.g.scale.setScalar(0.5);
  w.scene.add(cone.g);
  // a drip on Affan's hand
  const handDrip = add(w.scene, new THREE.SphereGeometry(0.04, 12, 8), std(0xff9ac8, 0.4), [0, 0, 0], [0, 0, 0], [1.4, 0.6, 1.4], false);
  handDrip.visible = false;
  // heat shimmer sprites
  const heat = Array.from({ length: 10 }, (_, i) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffb04a, transparent: true, opacity: 0, depthWrite: false }));
    s.userData = { ph: i / 10 };
    w.scene.add(s);
    return s;
  });
  const setHeat = (t, k, at) => heat.forEach((s, i) => {
    const f = (t * 0.6 + s.userData.ph) % 1;
    s.position.copy(at).add(V(Math.sin(i * 2.1) * 0.6, f * 1.2, Math.cos(i * 1.7) * 0.4));
    s.scale.setScalar(0.35);
    s.material.opacity = 0.5 * k * Math.sin(f * Math.PI);
  });
  return { ...w, cone, handDrip, setHeat };
}

// --------------------------------------------------------------- recipe
export function buildRecipe() {
  const st = makeStage({ top: 0xe0f2ff, bot: 0xf8fdff, floor: 0xd8e8f4, radius: 8 });
  const s = st.scene;
  // milk carton
  const milk = new THREE.Group();
  add(milk, new RoundedBoxGeometry(0.8, 1.4, 0.8, 2, 0.05), std(0xffffff, 0.5), [0, 0.7, 0]);
  add(milk, new THREE.ConeGeometry(0.58, 0.4, 4), std(0x3fa2ff, 0.5), [0, 1.6, 0], [0, Math.PI / 4, 0]);
  add(milk, new THREE.BoxGeometry(0.82, 0.3, 0.82), std(0x3fa2ff, 0.5), [0, 0.8, 0]);
  // sugar bowl
  const sugar = new THREE.Group();
  add(sugar, new THREE.SphereGeometry(0.5, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), std(0xff8a3d, 0.4, { side: THREE.DoubleSide }), [0, 0.5, 0]);
  add(sugar, new THREE.SphereGeometry(0.45, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), std(0xffffff, 0.8), [0, 0.42, 0], [0, 0, 0], [1, 0.3, 1]);
  // water jug
  const water = new THREE.Group();
  add(water, new THREE.CylinderGeometry(0.42, 0.38, 1.2, 24), new THREE.MeshStandardMaterial({ color: 0xbfe6ff, roughness: 0.05, transparent: true, opacity: 0.5 }), [0, 0.6, 0]);
  add(water, new THREE.CylinderGeometry(0.38, 0.35, 0.9, 24), new THREE.MeshStandardMaterial({ color: 0x5ab8ff, roughness: 0.1, transparent: true, opacity: 0.7 }), [0, 0.47, 0]);
  [milk, sugar, water].forEach((o, i) => {
    o.position.set(-2.6 + i * 1.6, 0, 1.0);
    s.add(o);
  });
  // freezer
  const fz = new THREE.Group();
  fz.position.set(2.4, 0, -0.6);
  s.add(fz);
  add(fz, new RoundedBoxGeometry(2.2, 3.2, 1.6, 3, 0.1), std(0xf4f8fc, 0.35), [0, 1.6, 0]);
  add(fz, new THREE.BoxGeometry(1.9, 2.8, 0.05), std(0xbfe8ff, 0.4, { emissive: 0x6aa0d0, emissiveIntensity: 0.5 }), [0, 1.6, 0.81]);
  const tub = new THREE.Group();
  tub.position.set(0, 1.6, 0.9);
  fz.add(tub);
  add(tub, new THREE.CylinderGeometry(0.5, 0.42, 0.5, 24), std(0xff9ac8, 0.4), [0, 0, 0]);
  add(tub, new THREE.SphereGeometry(0.45, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), std(0xfff0f6, 0.5), [0, 0.22, 0], [0, 0, 0], [1, 0.5, 1]);
  const frost = Array.from({ length: 14 }, (_, i) => {
    const g = glow(0xeaf8ff, 0.8, 0);
    g.userData = { ph: i / 14 };
    fz.add(g);
    return g;
  });
  const set = (t, into = 0, cold = 0) => {
    [milk, sugar, water].forEach((o, i) => {
      const k = Math.max(0, Math.min(1, into * 1.4 - i * 0.2));
      o.position.set(-2.6 + i * 1.6 + (4.8 - i * 1.6) * k, 1.6 * Math.sin(k * Math.PI), 1.0 - 0.4 * k);
      o.scale.setScalar(1 - 0.85 * k);
      o.visible = k < 0.98;
    });
    tub.visible = cold > 0.02;
    tub.scale.setScalar(cold);
    frost.forEach((g, i) => {
      const f = (t * 0.4 + g.userData.ph) % 1;
      g.position.set(Math.sin(i * 2.3) * 0.9, 0.4 + f * 2.6, 0.95);
      g.material.opacity = 0.8 * cold * Math.sin(f * Math.PI);
    });
  };
  set(0, 0, 0);
  return { ...st, set };
}

// ---------------------------------------------------------- micro stage
export function buildMicro() {
  const st = makeStage({ top: 0xffe8f2, bot: 0xfff8fb, floor: null });
  const s = st.scene;
  const R = rng(75);
  const cream = add(s, new THREE.SphereGeometry(4, 40, 24), std(0xffd8e8, 0.6, { transparent: true, opacity: 0.35, depthWrite: false, side: THREE.BackSide }), [0, 2, -2]);
  const crystalGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.22, 6);
  const crystals = Array.from({ length: 16 }, () => {
    const m = add(s, crystalGeo, new THREE.MeshStandardMaterial({ color: 0xcfeeff, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.85, emissive: 0x6ab0e0, emissiveIntensity: 0.25 }), [(R() - 0.5) * 6, 0.3 + R() * 4, (R() - 0.5) * 1.5], [R() * 3, R() * 3, R() * 3], [1, 1, 1], false);
    m.userData = { p: m.position.clone(), r: m.rotation.clone(), ph: R() * 6 };
    return m;
  });
  const drops = crystals.map((c) => {
    const d = add(s, new THREE.SphereGeometry(0.18, 14, 10), new THREE.MeshStandardMaterial({ color: 0x7ac8ff, roughness: 0.05, transparent: true, opacity: 0.8 }), [0, 0, 0], [0, 0, 0], [1, 1.25, 1], false);
    d.visible = false;
    return d;
  });
  const bubbles = Array.from({ length: 22 }, () => {
    const m = add(s, new THREE.SphereGeometry(0.15 + R() * 0.2, 14, 10), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.1, transparent: true, opacity: 0.6, emissive: 0xffffff, emissiveIntensity: 0.3 }), [(R() - 0.5) * 6.5, 0.2 + R() * 4.4, (R() - 0.5) * 1.5], [0, 0, 0], [1, 1, 1], false);
    m.userData = { p: m.position.clone(), ph: R() * 6 };
    return m;
  });
  const heat = Array.from({ length: 24 }, (_, i) => {
    const g = glow(0xff8a2a, 0.9, 0);
    g.userData = { y: 0.3 + (i % 8) * 0.55, ph: R() };
    s.add(g);
    return g;
  });
  // heatK 0..1 warm air streams in; melt 0..1 crystals turn into drops; bub 0..1 bubbles highlighted
  const set = (t, { heatK = 0, melt = 0, bub = 0.6 } = {}) => {
    crystals.forEach((c, i) => {
      const u = c.userData;
      const k = Math.max(0, Math.min(1, melt * 1.6 - (i % 5) * 0.12));
      c.visible = k < 0.98;
      c.position.copy(u.p).add(V(0.05 * Math.sin(t + u.ph), 0, 0));
      c.rotation.set(u.r.x + t * 0.2, u.r.y + t * 0.3, u.r.z);
      c.scale.setScalar(1 - k);
      drops[i].visible = k > 0.4;
      drops[i].position.copy(u.p).add(V(0, -0.8 * Math.max(0, k - 0.4), 0));
      drops[i].scale.setScalar(Math.min(1, (k - 0.4) * 2.5));
    });
    bubbles.forEach((b) => {
      const u = b.userData;
      b.position.copy(u.p).add(V(0, 0.06 * Math.sin(t * 1.5 + u.ph), 0));
      b.material.opacity = 0.25 + 0.6 * bub;
    });
    heat.forEach((g) => {
      const u = g.userData;
      const f = (t * 0.5 + u.ph) % 1;
      g.position.set(-5 + f * 10, u.y, 1.2);
      g.material.opacity = 0.85 * heatK * Math.sin(f * Math.PI);
    });
  };
  set(0);
  return { ...st, set, cream };
}

// ----------------------------------------------------------- race stage
export function buildRace() {
  const st = makeStage({ top: 0xfff4d8, bot: 0xeaf6ff, floor: 0xf0e6d8, radius: 8 });
  const s = st.scene;
  const hot = makeCone([0xff9ac8, 0xfff4e0]);
  const cool = makeCone([0x8ad8ff, 0xfff4e0]);
  for (const [c, x] of [[hot, -1.5], [cool, 1.5]]) {
    c.g.scale.setScalar(2.2);
    c.g.position.set(x, 0, 0);
    s.add(c.g);
    add(s, new THREE.CylinderGeometry(0.5, 0.5, 0.2, 24), std(0xffffff, 0.4), [x, 0.1, 0]);
  }
  hot.g.position.y = 0.2;
  cool.g.position.y = 0.2;
  const sunGlow = glow(0xffc23a, 7, 0.8);
  sunGlow.position.set(-2.6, 5.2, -1);
  s.add(sunGlow);
  const sunDisc = add(s, new THREE.SphereGeometry(0.6, 24, 16), new THREE.MeshBasicMaterial({ color: 0xffe27a }), [-2.6, 5.2, -1], [0, 0, 0], [1, 1, 1], false);
  const coolGlow = glow(0x8ad8ff, 6, 0.6);
  coolGlow.position.set(2.6, 4.6, -1);
  s.add(coolGlow);
  const flakes = Array.from({ length: 6 }, (_, i) => {
    const g = new THREE.Group();
    for (let k = 0; k < 3; k++) add(g, new THREE.BoxGeometry(0.5, 0.05, 0.05), std(0xffffff, 0.3, { emissive: 0xbfe8ff, emissiveIntensity: 0.6 }), [0, 0, 0], [0, 0, (k * Math.PI) / 3], [1, 1, 1], false);
    g.userData = { ph: i / 6 };
    s.add(g);
    return g;
  });
  const set = (t, hk, ck) => {
    hot.melt(t, hk);
    cool.melt(t, ck);
    flakes.forEach((g, i) => {
      const f = (t * 0.25 + g.userData.ph) % 1;
      g.position.set(2.0 + Math.sin(i * 2) * 1.0, 5 - f * 3, -0.5);
      g.rotation.z = t + i;
    });
    sunDisc.scale.setScalar(1 + 0.05 * Math.sin(t * 3));
  };
  set(0, 0, 0);
  return { ...st, set, hot, cool };
}
