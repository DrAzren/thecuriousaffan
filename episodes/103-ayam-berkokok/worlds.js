// Episode 103 sets:
//  - a rooster: tall red comb and wattles, a golden neck ruff, a dark body
//    and long shiny green-black tail feathers; it stretches up, opens its
//    beak and puffs its chest to crow;
//  - the Episode 074 kampung yard (coop, fence, nest, hen) at dawn, with a
//    sky that can run from dawn to midday to evening, a rising sun, Affan,
//    hens, other roosters, a glowing "territory" ring and a body clock that
//    shows inside the rooster;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glow } from '../../shared/props.js';
import { std, gradientSky } from '../../shared/epkit.js';
import { buildYard, makeHen, A_YARD, NEST } from '../074-telur-ayam/worlds.js';

export { A_YARD, NEST };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// rooster facing +x, about 1.9 tall to the comb
export function makeRooster({ body: bc = 0x6a2a12, neck: nc = 0xf0a030, tail: tc = 0x1a3a2a } = {}) {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const fe = std(bc, 0.6);
  add(body, new THREE.SphereGeometry(0.6, 24, 16), fe, [0, 0.8, 0], [0, 0, 0.2], [1.2, 0.95, 0.9]);
  const chest = add(body, new THREE.SphereGeometry(0.42, 20, 14), std(0x3a1a0e, 0.6), [0.38, 0.72, 0], [0, 0, 0], [0.9, 1, 0.85]);
  const tailM = std(tc, 0.3, { metalness: 0.3, emissive: 0x0a2a1a, emissiveIntensity: 0.3 });
  for (let i = 0; i < 6; i++) {
    const a = 0.6 + i * 0.22;
    add(body, new THREE.TorusGeometry(0.55 + i * 0.05, 0.05, 8, 20, Math.PI * 0.75), tailM, [-0.75, 1.05, (i - 2.5) * 0.06], [0, 0, a], [1, 1, 0.6], false);
  }
  for (const s of [-1, 1]) add(body, new THREE.SphereGeometry(0.36, 16, 10), std(0x8a3a18, 0.6), [-0.05, 0.85, s * 0.5], [0, 0, 0.3], [1.25, 0.7, 0.35]);
  const neck = new THREE.Group();
  neck.position.set(0.5, 1.15, 0);
  body.add(neck);
  add(neck, new THREE.SphereGeometry(0.26, 16, 12), std(nc, 0.6), [0.0, 0.2, 0], [0, 0, -0.2], [0.9, 1.5, 0.95]);
  const head = new THREE.Group();
  head.position.set(0.08, 0.55, 0);
  neck.add(head);
  add(head, new THREE.SphereGeometry(0.22, 18, 12), std(nc, 0.6), [0, 0, 0]);
  const red = std(0xe01a22, 0.45);
  for (let i = 0; i < 5; i++) add(head, new THREE.SphereGeometry(0.075 + 0.02 * (2 - Math.abs(i - 2)), 10, 8), red, [-0.16 + i * 0.08, 0.2 + 0.06 * (2 - Math.abs(i - 2)), 0], [0, 0, 0], [1, 1.4, 0.5]);
  const beakT = new THREE.Group();
  beakT.position.set(0.2, 0.0, 0);
  head.add(beakT);
  add(beakT, new THREE.ConeGeometry(0.06, 0.18, 10), std(0xffc23a, 0.4), [0.08, 0.025, 0], [0, 0, -Math.PI / 2], [1, 1, 1]);
  const beakB = new THREE.Group();
  beakB.position.set(0.2, -0.02, 0);
  head.add(beakB);
  add(beakB, new THREE.ConeGeometry(0.05, 0.14, 10), std(0xe8a82a, 0.4), [0.06, -0.015, 0], [0, 0, -Math.PI / 2], [1, 1, 1]);
  add(head, new THREE.SphereGeometry(0.07, 10, 8), red, [0.14, -0.2, 0], [0, 0, 0], [0.8, 1.5, 0.6]);
  for (const s of [-1, 1]) {
    add(head, new THREE.SphereGeometry(0.05, 10, 8), std(0xfff4c0, 0.3), [0.1, 0.06, s * 0.17], [0, 0, 0], [1, 1, 0.6], false);
    add(head, new THREE.SphereGeometry(0.03, 8, 6), std(0x101010, 0.3), [0.12, 0.06, s * 0.19], [0, 0, 0], [1, 1, 0.6], false);
    add(root, new THREE.CylinderGeometry(0.04, 0.035, 0.42, 8), std(0xffb02a, 0.5), [0.05, 0.2, s * 0.17]);
    add(root, new THREE.BoxGeometry(0.26, 0.03, 0.12), std(0xffb02a, 0.5), [0.12, 0.01, s * 0.17]);
  }
  // a body clock (shown on the chest)
  const clock = new THREE.Group();
  clock.position.set(0.8, 0.78, 0);
  clock.rotation.y = Math.PI / 2;
  body.add(clock);
  add(clock, new THREE.CircleGeometry(0.3, 32), new THREE.MeshBasicMaterial({ color: 0xffffff }), [0, 0, 0.02], [0, 0, 0], [1, 1, 1], false);
  add(clock, new THREE.TorusGeometry(0.3, 0.03, 8, 32), new THREE.MeshBasicMaterial({ color: 0xffcf33 }), [0, 0, 0.03], [0, 0, 0], [1, 1, 1], false);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    add(clock, new THREE.BoxGeometry(0.02, 0.05, 0.01), new THREE.MeshBasicMaterial({ color: 0x333333 }), [Math.sin(a) * 0.24, Math.cos(a) * 0.24, 0.035], [0, 0, -a], [1, 1, 1], false);
  }
  const hourH = new THREE.Group(), minH = new THREE.Group();
  clock.add(hourH, minH);
  hourH.position.z = minH.position.z = 0.04;
  add(hourH, new THREE.BoxGeometry(0.035, 0.14, 0.01), new THREE.MeshBasicMaterial({ color: 0x222222 }), [0, 0.07, 0], [0, 0, 0], [1, 1, 1], false);
  add(minH, new THREE.BoxGeometry(0.025, 0.21, 0.01), new THREE.MeshBasicMaterial({ color: 0xe01a22 }), [0, 0.1, 0.005], [0, 0, 0], [1, 1, 1], false);
  clock.visible = false;
  // crow 0..1 (stretch up, beak open, chest out); clockOn; clockT (hours)
  const set = (t, { crow = 0, clockOn = 0, clockT = 5, peck = 0 } = {}) => {
    neck.rotation.z = 0.55 * crow - 0.9 * peck * Math.max(0, Math.sin(t * 6));
    head.rotation.z = 0.45 * crow;
    const open = crow * (0.6 + 0.4 * Math.abs(Math.sin(t * 9)));
    beakT.rotation.z = 0.25 * open;
    beakB.rotation.z = -0.45 * open;
    chest.scale.set(0.9 + 0.12 * crow, 1 + 0.08 * crow, 0.85 + 0.1 * crow);
    body.rotation.z = 0.15 * crow;
    clock.visible = clockOn > 0.02;
    clock.scale.setScalar(Math.max(0.001, clockOn));
    hourH.rotation.z = -(clockT / 12) * Math.PI * 2;
    minH.rotation.z = -((clockT % 1)) * Math.PI * 2;
  };
  set(0);
  const beakTip = () => head.localToWorld(V(0.35, 0, 0));
  return { root, body, head, set, beakTip, neck };
}

function makeRings(scene, n = 4, col = 0xffffff) {
  const rings = Array.from({ length: n }, () => {
    const m = add(scene, new THREE.TorusGeometry(0.5, 0.04, 8, 40), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0, depthWrite: false }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.renderOrder = 9;
    return m;
  });
  // dir: unit vector the sound travels along
  return (t, on, at, dir, sc = 1) => rings.forEach((m, i) => {
    const u = (t * 1.3 + i / n) % 1;
    m.visible = on > 0;
    m.position.copy(at).addScaledVector(dir, u * 2.2 * sc);
    m.quaternion.setFromUnitVectors(V(0, 0, 1), dir);
    m.scale.setScalar((0.25 + 1.5 * u) * sc);
    m.material.opacity = on * 0.85 * (1 - u);
  });
}

export const FENCE_POST = V(3.0, 1.1, -4.2);
export function buildYard103() {
  const w = buildYard();
  w.scene.remove(w.sky);
  const sky = gradientSky(0x2a3a7a, 0xffa860, -0.2, 0.6, 300);
  w.scene.add(sky);
  w.aff.root.scale.setScalar(1);
  w.hen.root.rotation.y = 0.9;
  const lights = [];
  w.scene.traverse((o) => { if (o.isLight) lights.push([o, o.intensity]); });
  const sun = glow(0xffd070, 10, 0.95);
  w.scene.add(sun);
  // the crowing rooster on the fence and friends in the yard
  const roo = makeRooster();
  roo.root.position.copy(FENCE_POST);
  roo.root.scale.setScalar(0.75);
  w.scene.add(roo.root);
  const rivals = [
    makeRooster({ body: 0xf4f0e8, neck: 0xffe8b0, tail: 0x2a2a2a }),
    makeRooster({ body: 0x2a2a2a, neck: 0x8a8a8a, tail: 0x1a1a3a }),
    makeRooster({ body: 0xa05020, neck: 0xd88a3a, tail: 0x3a2a1a }),
  ];
  rivals.forEach((r) => {
    r.root.visible = false;
    w.scene.add(r.root);
  });
  const hens = [0, 1, 2].map(() => {
    const h = makeHen();
    h.root.scale.setScalar(0.6);
    h.root.visible = false;
    w.scene.add(h.root);
    return h;
  });
  const ringM = new THREE.MeshBasicMaterial({ color: 0xffcf33, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
  const zone = add(w.scene, new THREE.RingGeometry(0.92, 1, 64), ringM, [0, 0.04, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  zone.renderOrder = 6;
  const rings = makeRings(w.scene, 4, 0xfff0a0);
  // k: 0 = before dawn, 0.35 = sunrise, 1 = midday, 2 = evening
  const top = new THREE.Color(), bot = new THREE.Color();
  const P = [[0, 0x141a40, 0x4a3a6a, 0.45, -0.3], [0.35, 0x3a5aa0, 0xffa860, 0.8, 0.1], [1, 0x5aa8f0, 0xfff4e0, 1, 1], [2, 0x4a3a8a, 0xff7a4a, 0.75, 0.05]];
  const setTime = (k) => {
    let i = 0;
    while (i < P.length - 2 && k > P[i + 1][0]) i++;
    const [k0, t0, b0, l0, s0] = P[i], [k1, t1, b1, l1, s1] = P[i + 1];
    const u = Math.min(1, Math.max(0, (k - k0) / (k1 - k0)));
    sky.material.uniforms.top.value.copy(top.set(t0).lerp(new THREE.Color(t1), u));
    sky.material.uniforms.bot.value.copy(bot.set(b0).lerp(new THREE.Color(b1), u));
    const li = l0 + (l1 - l0) * u;
    lights.forEach(([o, i0]) => (o.intensity = i0 * li));
    const h = s0 + (s1 - s0) * u;
    const ax = k < 1 ? -1 + k : (k - 1) * 1.2;
    sun.position.set(ax * 26, 2 + h * 22, -45);
    sun.visible = h > -0.25;
  };
  setTime(0.35);
  return { ...w, sky, roo, rivals, hens, zone, rings, setTime, sun };
}
