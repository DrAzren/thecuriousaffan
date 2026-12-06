// Episode 110 sets:
//  - the Episode 038 kitchen (onion, knife, tears and Mama hidden) with Affan
//    standing at the fridge; its door swings open and cold mist rolls out;
//  - the see-through fridge: a glass body with shelves of food, a pipe loop
//    (compressor at the bottom of the back, a zigzag coil inside the top, a
//    zigzag coil on the outside of the back) and little dots of special liquid
//    running round it; inside the dots puff up into gas and pull orange heat
//    out of the food; the inside goes frosty blue; at the back the coil glows
//    hot and heat waves rise off it;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glow } from '../../shared/props.js';
import { std, makeStage } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { RoundedBoxGeometry } from '../005-bulan-ikut-kereta/worlds.js';
import { buildKitchen, FRIDGE } from '../038-bawang-menangis/worlds.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (x) => Math.max(0, Math.min(1, x));

// ------------------------------------------------------------- kitchen
const FRONT = V(Math.sin(0.35), 0, Math.cos(0.35));
const RIGHT = V(Math.cos(0.35), 0, -Math.sin(0.35));
export const A_FR = FRIDGE.clone().add(FRONT.clone().multiplyScalar(1.6)).add(RIGHT.clone().multiplyScalar(0.7));
export const FR_YAW = 0.35 + Math.PI - 0.25;
export function buildKitchen110() {
  const k = buildKitchen();
  for (const o of [k.onion, k.coldOnion, k.knife, k.shine, ...(k.pieces || []), ...(k.tears || [])]) if (o) o.visible = false;
  k.mama.root.visible = false;
  k.aff.root.scale.setScalar(0.62);
  const s = k.scene;
  // food on the fridge shelf
  const f = k.fridge;
  add(f, new THREE.BoxGeometry(0.22, 0.36, 0.22), std(0xffffff, 0.4), [-0.35, 1.4, 0.3]);
  add(f, new THREE.BoxGeometry(0.22, 0.08, 0.22), std(0x2f9bff, 0.4), [-0.35, 1.6, 0.3]);
  add(f, new THREE.SphereGeometry(0.12, 20, 14), std(0xe0302a, 0.35), [0.05, 1.34, 0.35]);
  add(f, new THREE.SphereGeometry(0.11, 20, 14), std(0x6ab83a, 0.35), [0.32, 1.33, 0.3]);
  add(f, new THREE.BoxGeometry(1.3, 0.04, 0.12), std(0xe8f4ff, 0.3), [0, 2.0, 0.66]);
  add(f, new THREE.CylinderGeometry(0.16, 0.16, 0.12, 20), std(0xffcf33, 0.4), [0.3, 2.09, 0.35]);
  // cold mist rolling out of the open door
  const R = rng(110);
  const mist = Array.from({ length: 12 }, (_, i) => {
    const g = glow(0xe8f6ff, 0.6 + R() * 0.4, 0);
    g.userData = { ph: R(), x: (R() - 0.5) * 1.0, y: 0.6 + R() * 1.8 };
    s.add(g);
    return g;
  });
  const setDoor = (t, open = 0) => {
    k.door.rotation.y = 1.9 * open;
    mist.forEach((g) => {
      const d = g.userData;
      const u = (t * 0.35 + d.ph) % 1;
      const p = f.localToWorld(V(d.x + u * 0.3, d.y - u * 0.5, 0.75 + u * 1.2));
      g.position.copy(p);
      g.material.opacity = 0.55 * open * Math.sin(Math.PI * u);
    });
  };
  setDoor(0, 0);
  // sweat drops on Affan's forehead that turn into vapour wisps
  const dropM = new THREE.MeshStandardMaterial({ color: 0x8ad0ff, roughness: 0.05, transparent: true, opacity: 0.9 });
  const drops = Array.from({ length: 6 }, () => add(s, new THREE.SphereGeometry(0.04, 12, 10), dropM, [0, 0, 0], [0, 0, 0], [1, 1.4, 1], false));
  const wisps = Array.from({ length: 8 }, (_, i) => {
    const g = glow(0xffffff, 0.16, 0);
    g.userData.ph = i / 8;
    s.add(g);
    return g;
  });
  const heatW = Array.from({ length: 5 }, (_, i) => {
    const g = glow(0xff8a2a, 0.22, 0);
    g.userData.ph = i / 5;
    s.add(g);
    return g;
  });
  const setSweat = (t, head, yaw, { show = 0, evap = 0 } = {}) => {
    const fw = V(Math.sin(yaw), 0, Math.cos(yaw)), sd = V(Math.cos(yaw), 0, -Math.sin(yaw));
    drops.forEach((d, i) => {
      const dir = fw.clone().multiplyScalar(0.85).add(V(0, 0.36 + 0.05 * Math.sin(i * 2.1), 0)).addScaledVector(sd, (i - 2.5) * 0.16).normalize();
      d.position.copy(head).addScaledVector(dir, 0.53);
      const k = show * (1 - evap);
      d.visible = k > 0.02;
      d.scale.set(k, 1.4 * k, k);
    });
    wisps.forEach((g, i) => {
      const u = (t * 0.6 + g.userData.ph) % 1;
      g.position.copy(head).addScaledVector(sd, ((i % 4) - 1.5) * 0.08).addScaledVector(fw, 0.5).add(V(0.03 * Math.sin(t * 3 + i), 0.15 + u * 0.5, 0));
      g.material.opacity = 0.8 * evap * show * Math.sin(Math.PI * u);
    });
    heatW.forEach((g, i) => {
      const u = (t * 0.5 + g.userData.ph) % 1;
      g.position.copy(head).addScaledVector(sd, (i - 2) * 0.1).addScaledVector(fw, 0.45).add(V(0, 0.35 + u * 0.55, 0));
      g.material.opacity = 0.7 * evap * show * Math.sin(Math.PI * u);
    });
  };
  setSweat(0, V(0, -9, 0), 0);
  return { ...k, setDoor, setSweat };
}

// ------------------------------------------------------------- see-through fridge
export function buildGlassFridge() {
  const st = makeStage({ top: 0xeaf4ff, bot: 0xc8dcf0, floor: 0xdfe8f2, radius: 8 });
  const R = rng(1100);
  const W = 2.0, H = 3.6, D = 1.6;
  const body = new THREE.Group();
  st.scene.add(body);
  const glassM = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.1, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide });
  const shell = add(body, new RoundedBoxGeometry(W, H, D, 3, 0.12), glassM, [0, H / 2 + 0.1, 0], [0, 0, 0], [1, 1, 1], false);
  shell.renderOrder = 9;
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(W, H, D)), new THREE.LineBasicMaterial({ color: 0x9ab0c8 }));
  edges.position.y = H / 2 + 0.1;
  body.add(edges);
  // the frosty inside tint
  const coldM = new THREE.MeshBasicMaterial({ color: 0x7ac8ff, transparent: true, opacity: 0, depthWrite: false });
  const cold = add(body, new THREE.BoxGeometry(W - 0.1, H - 0.1, D - 0.3), coldM, [0, H / 2 + 0.1, 0.1], [0, 0, 0], [1, 1, 1], false);
  cold.renderOrder = 6;
  // shelves and food
  for (const y of [1.2, 2.2]) add(body, new THREE.BoxGeometry(W - 0.15, 0.04, D - 0.3), std(0xe8f4ff, 0.3, { transparent: true, opacity: 0.8 }), [0, y, 0.1]);
  const food = [];
  food.push(add(body, new THREE.BoxGeometry(0.3, 0.55, 0.3), std(0xffffff, 0.4), [-0.55, 1.5, 0.3]));
  add(body, new THREE.BoxGeometry(0.3, 0.1, 0.3), std(0x2f9bff, 0.4), [-0.55, 1.82, 0.3]);
  food.push(add(body, new THREE.SphereGeometry(0.2, 20, 14), std(0xe0302a, 0.35), [0.1, 1.42, 0.35]));
  food.push(add(body, new THREE.SphereGeometry(0.18, 20, 14), std(0x6ab83a, 0.35), [0.55, 1.4, 0.2]));
  food.push(add(body, new THREE.CylinderGeometry(0.3, 0.3, 0.2, 24), std(0xffcf33, 0.4), [0.2, 0.42, 0.25]));
  // compressor
  add(body, new RoundedBoxGeometry(0.6, 0.45, 0.4, 3, 0.1), std(0x4a5468, 0.5), [0.45, 0.33, -1.05]);
  // the pipe loop
  const pts = [V(0.45, 0.5, -1.05), V(-0.75, 0.6, -0.98)];
  for (let i = 0; i < 6; i++) {
    const y = 0.85 + i * 0.42;
    pts.push(V(i % 2 ? -0.75 : 0.75, y, -0.98));
  }
  pts.push(V(-0.75, 3.35, -0.98), V(-0.75, 3.35, -0.62));
  const evap0 = pts.length - 1;
  for (let i = 0; i < 5; i++) pts.push(V(i % 2 ? -0.75 : 0.75, 3.2 - i * 0.2, -0.6));
  const evap1 = pts.length;
  pts.push(V(0.85, 2.3, -0.62), V(0.85, 2.3, -1.18), V(0.85, 0.65, -1.18), V(0.6, 0.5, -1.1));
  // cumulative u of each control point
  const cum = [0];
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + pts[i].distanceTo(pts[i - 1]));
  const L = cum[cum.length - 1];
  const uAt = (i) => cum[i] / L;
  const at = (u) => {
    const d = ((u % 1) + 1) % 1 * L;
    let i = 1;
    while (i < cum.length - 1 && cum[i] < d) i++;
    const k = (d - cum[i - 1]) / (cum[i] - cum[i - 1] || 1);
    return pts[i - 1].clone().lerp(pts[i], k);
  };
  const path = new THREE.CurvePath();
  for (let i = 1; i < pts.length; i++) path.add(new THREE.LineCurve3(pts[i - 1], pts[i]));
  const pipeM = std(0xb8c4d4, 0.3, { metalness: 0.6 });
  add(body, new THREE.TubeGeometry(path, 600, 0.045, 8, false), pipeM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  // glow coats for the hot coil (back) and the cold coil (inside top)
  const hotM = new THREE.MeshBasicMaterial({ color: 0xff5a2a, transparent: true, opacity: 0, depthWrite: false });
  const coolM = new THREE.MeshBasicMaterial({ color: 0x6ad8ff, transparent: true, opacity: 0, depthWrite: false });
  const sub = (a, b, m) => {
    const p = new THREE.CurvePath();
    for (let i = a + 1; i <= b; i++) p.add(new THREE.LineCurve3(pts[i - 1], pts[i]));
    add(body, new THREE.TubeGeometry(p, 200, 0.09, 8, false), m, [0, 0, 0], [0, 0, 0], [1, 1, 1], false).renderOrder = 7;
  };
  sub(1, 8, hotM);
  sub(evap0, evap1 - 1, coolM);
  const uEv0 = uAt(evap0), uEv1 = uAt(evap1 - 1), uHot0 = uAt(1), uHot1 = uAt(8);
  // the moving dots
  const N = 70;
  const dotG = new THREE.SphereGeometry(0.06, 10, 8);
  const dotM = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3, emissive: 0x204060, emissiveIntensity: 0.3 });
  const dots = new THREE.InstancedMesh(dotG, dotM, N);
  dots.renderOrder = 8;
  body.add(dots);
  const LIQ = new THREE.Color(0x1a6ae8), GAS = new THREE.Color(0xe8fbff), HOT = new THREE.Color(0xff6a2a), c = new THREE.Color();
  // heat blobs from the food to the cold coil, and heat waves off the back
  const heat = Array.from({ length: 12 }, (_, i) => {
    const g = glow(0xff8a2a, 0.35, 0);
    g.userData = { f: food[i % food.length], ph: R() };
    body.add(g);
    return g;
  });
  const waves = Array.from({ length: 8 }, (_, i) => {
    const g = glow(0xff6a2a, 0.7, 0);
    g.userData = { ph: R(), x: (R() - 0.5) * 1.4 };
    body.add(g);
    return g;
  });
  const frost = Array.from({ length: 14 }, () => {
    const g = glow(0xffffff, 0.12, 0);
    g.position.set((R() - 0.5) * (W - 0.3), 0.4 + R() * (H - 0.6), 0.75);
    body.add(g);
    return g;
  });
  const m4 = new THREE.Matrix4();
  const set = (t, { flow = 1, evapK = 0, heatIn = 0, coldK = 0, hotK = 0, waveK = 0, speed = 0.12 } = {}) => {
    for (let i = 0; i < N; i++) {
      const u = (i / N + t * speed * flow) % 1;
      const p = at(u);
      const inEv = u >= uEv0 && u <= uEv1, inHot = u >= uHot0 && u <= uHot1;
      const after = u > uEv1 || u < uHot0;
      let s = 1;
      c.copy(LIQ);
      if (inEv) { const k = clamp(((u - uEv0) / (uEv1 - uEv0)) * 1.2) * evapK; c.lerp(GAS, k); s = 1 + 0.9 * k; }
      else if (after) { c.lerp(GAS, evapK); s = 1 + 0.9 * evapK; }
      if (inHot) { const k = (1 - (u - uHot0) / (uHot1 - uHot0)) * hotK; c.lerp(HOT, k); }
      m4.makeScale(s, s, s).setPosition(p);
      dots.setMatrixAt(i, m4);
      dots.setColorAt(i, c);
    }
    dots.instanceMatrix.needsUpdate = true;
    if (dots.instanceColor) dots.instanceColor.needsUpdate = true;
    coolM.opacity = 0.35 * evapK;
    hotM.opacity = 0.45 * hotK * (0.8 + 0.2 * Math.sin(t * 5));
    coldM.opacity = 0.22 * coldK;
    frost.forEach((g, i) => (g.material.opacity = coldK * (0.5 + 0.5 * Math.sin(t * 3 + i))));
    heat.forEach((g, i) => {
      const d = g.userData;
      const u = (t * 0.45 + d.ph) % 1;
      const from = d.f.position, to = V(from.x * 0.6, 3.0, -0.5);
      g.position.copy(from).lerp(to, u).add(V(0.08 * Math.sin(t * 3 + i), 0, 0));
      g.material.opacity = heatIn * Math.sin(Math.PI * u);
    });
    waves.forEach((g, i) => {
      const d = g.userData;
      const u = (t * 0.4 + d.ph) % 1;
      g.position.set(d.x + 0.1 * Math.sin(t * 2 + i), 1.0 + u * 3.2, -1.25 - u * 0.3);
      g.material.opacity = 0.7 * waveK * Math.sin(Math.PI * u);
    });
  };
  set(0);
  return { ...st, set, body };
}
