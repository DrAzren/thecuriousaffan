// Episode 087 sets:
//  - the Episode 031 living room with Affan (and a plate of rice for the tip);
//  - inside the tummy: a see-through body with the stomach (a J-shaped bag
//    made of rings that squeeze in waves), the coiled intestine, food balls
//    pushed along, and bubbles of air and water sloshing in the empty stomach;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng } from '../../shared/core.js';
import { AFFAN } from '../../shared/affan.js';
import { add } from '../../shared/props.js';
import { std, makeStage } from '../../shared/epkit.js';
import { buildLivingRoom } from '../031-geletek-diri-sendiri/worlds.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const A_STAND = V(0.6, 0, 0.6);

// ------------------------------------------------------------- living room
export function buildRoom() {
  const w = buildLivingRoom();
  w.kak.root.visible = false;
  const plate = new THREE.Group();
  add(plate, new THREE.CylinderGeometry(0.34, 0.28, 0.05, 28), std(0xffffff, 0.3), [0, 0, 0]);
  add(plate, new THREE.SphereGeometry(0.18, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), std(0xfff8ee, 0.7), [-0.06, 0.02, 0], [0, 0, 0], [1, 0.8, 1]);
  add(plate, new THREE.CylinderGeometry(0.1, 0.1, 0.03, 18), std(0xffffff, 0.5), [0.14, 0.04, 0.08]);
  add(plate, new THREE.CylinderGeometry(0.045, 0.045, 0.035, 14), std(0xffc21a, 0.5), [0.14, 0.05, 0.08]);
  add(plate, new THREE.BoxGeometry(0.12, 0.03, 0.06), std(0x5fc04a, 0.6), [0.1, 0.04, -0.12]);
  plate.visible = false;
  w.scene.add(plate);
  return { ...w, plate };
}

// ---------------------------------------------------------- a squeezy tube
// Spheres along a curve; squeeze(t, waves) pinches them in travelling rings.
function makeTube(parent, curve, radius, mat, n, zs = 1) {
  const segs = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    const m = add(parent, new THREE.SphereGeometry(1, 20, 14), mat, curve.getPoint(u).toArray(), [0, 0, 0], [1, 1, 1], false);
    m.userData = { u, r: radius(u) };
    m.scale.set(m.userData.r, m.userData.r, m.userData.r * zs);
    segs.push(m);
  }
  // phase: where the squeeze ring is (0..1, wraps); k: strength
  const squeeze = (phases, k) => {
    segs.forEach((m) => {
      let s = 1;
      phases.forEach((p) => {
        const d = Math.abs(m.userData.u - p);
        s -= k * 0.4 * Math.exp(-(d * d) / 0.004);
      });
      const sc = m.userData.r * Math.max(0.45, s);
      m.scale.set(sc, sc, sc * zs);
    });
  };
  return { segs, squeeze, curve };
}

// ------------------------------------------------------------- inside tummy
export function buildTummy() {
  const st = makeStage({ top: 0xffe0e8, bot: 0xfff4ee, floor: null });
  const s = st.scene;
  const R = rng(87);
  // the see-through body
  const body = new THREE.Group();
  s.add(body);
  const skin = new THREE.MeshStandardMaterial({ color: AFFAN.skin, roughness: 0.6, transparent: true, opacity: 0.22, depthWrite: false });
  add(body, new THREE.CapsuleGeometry(3.4, 5.0, 12, 32), skin, [0, 3.2, -1.2], [0, 0, 0], [1, 1, 0.5], false).renderOrder = 9;
  // stomach: esophagus comes down, J-shaped bag curving to the right then up
  const stomachCurve = new THREE.CatmullRomCurve3([V(-0.6, 7.6, 0), V(-0.7, 6.4, 0), V(-1.1, 5.2, 0), V(-0.8, 4.0, 0), V(0.4, 3.5, 0), V(1.5, 3.9, 0), V(1.9, 4.6, 0)]);
  const stomM = std(0xff8aa0, 0.45, { emissive: 0x501020, emissiveIntensity: 0.15, transparent: false });
  const stomach = makeTube(s, stomachCurve, (u) => (u < 0.22 ? 0.32 : u > 0.9 ? 0.4 : 0.32 + 0.95 * Math.sin(((u - 0.22) / 0.68) * Math.PI) ** 0.7), stomM, 70, 0.4);
  // intestine: winding below
  const ip = [V(1.9, 4.6, 0), V(2.3, 3.4, 0.2)];
  for (let i = 0; i < 4; i++) {
    const y = 2.6 - i * 0.62;
    ip.push(V(i % 2 ? 1.9 : -1.9, y, 0.2), V(i % 2 ? -1.9 : 1.9, y - 0.31, 0.2));
  }
  ip.push(V(-1.6, -0.6, 0.2));
  const intCurve = new THREE.CatmullRomCurve3(ip);
  const intM = std(0xffb08a, 0.5, { emissive: 0x402010, emissiveIntensity: 0.15 });
  const intestine = makeTube(s, intCurve, () => 0.28, intM, 160);
  // food balls, air bubbles and water drops
  const foodCols = [0xffd23a, 0x5fc04a, 0xff8a3d, 0xfff2d0];
  const food = Array.from({ length: 14 }, (_, i) => {
    const m = add(s, new THREE.SphereGeometry(0.22 + R() * 0.12, 16, 12), std(foodCols[i % 4], 0.6), [0, 0, 0]);
    m.userData = { ph: i / 14, off: V((R() - 0.5) * 0.6, (R() - 0.5) * 0.6, 0.62) };
    return m;
  });
  const airM = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.1, transparent: true, opacity: 0.75, emissive: 0xffffff, emissiveIntensity: 0.25 });
  const air = Array.from({ length: 9 }, () => {
    const m = add(s, new THREE.SphereGeometry(0.2 + R() * 0.22, 16, 12), airM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.userData = { ph: R() * 6, u: 0.35 + R() * 0.45 };
    return m;
  });
  const waterM = new THREE.MeshStandardMaterial({ color: 0x5ab8ff, roughness: 0.1, transparent: true, opacity: 0.85 });
  const water = Array.from({ length: 10 }, () => {
    const m = add(s, new THREE.SphereGeometry(0.1 + R() * 0.08, 12, 8), waterM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.userData = { ph: R() * 6, u: 0.4 + R() * 0.4 };
    return m;
  });
  // full 0..1: food in the stomach; flow: food moving along (pushed); slosh: air/water moving
  const set = (t, { full = 0, slosh = 0, squeeze = 1, rate = 0.35 } = {}) => {
    const ph = (t * rate) % 1;
    stomach.squeeze([0.25 + ph * 0.75, 0.25 + ((ph + 0.5) % 1) * 0.75], squeeze);
    intestine.squeeze([(t * 0.25) % 1, (t * 0.25 + 0.33) % 1, (t * 0.25 + 0.66) % 1], squeeze * 0.9);
    food.forEach((m) => {
      const u = m.userData;
      const k = (u.ph + t * 0.05) % 1;
      m.visible = full > 0.02 && k < full;
      const p = stomachCurve.getPoint(0.35 + 0.55 * k);
      m.position.copy(p).add(u.off);
    });
    air.forEach((m) => {
      const u = m.userData;
      m.visible = slosh > 0.02;
      const p = stomachCurve.getPoint(u.u + 0.08 * Math.sin(t * 2.4 + u.ph));
      m.position.copy(p).add(V(0.35 * Math.sin(t * 3 + u.ph), 0.3 + 0.25 * Math.cos(t * 2.6 + u.ph), 0.7));
      m.scale.setScalar(slosh * (0.85 + 0.15 * Math.sin(t * 5 + u.ph)));
    });
    water.forEach((m) => {
      const u = m.userData;
      m.visible = slosh > 0.02;
      const p = stomachCurve.getPoint(u.u + 0.1 * Math.sin(t * 2 + u.ph));
      m.position.copy(p).add(V(0.4 * Math.sin(t * 2.2 + u.ph), -0.4 + 0.15 * Math.sin(t * 3.3 + u.ph), 0.7));
      m.scale.setScalar(slosh);
    });
  };
  set(0);
  return { ...st, set, stomachCurve, intCurve };
}
